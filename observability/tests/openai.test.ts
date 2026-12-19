import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { responseUsage } from "../adapters/openai.ts";
import { runSmoke } from "../smoke.ts";

test("usage preserves known counts, not inferred zero or invalid cached tokens", () => {
  assert.deepEqual(responseUsage(undefined), {});
  assert.deepEqual(responseUsage({ input_tokens: 5, output_tokens: 0, input_tokens_details: { cached_tokens: 6 } }), {
    input_tokens: 5, output_tokens: 0,
  });
  assert.deepEqual(responseUsage({ input_tokens: 50, output_tokens: 10, input_tokens_details: { cached_tokens: 0 } }), {
    input_tokens: 50, output_tokens: 10, cached_input_tokens: 0,
  });
});

test("real SDK lifecycle with mocked Responses API: tool, models, privacy, profiler", async () => {
  const originalFetch = globalThis.fetch;
  const key = process.env.OPENAI_API_KEY;
  const base = process.env.OPENAI_BASE_URL;
  process.env.OPENAI_API_KEY = "test-only-no-network";
  delete process.env.OPENAI_BASE_URL;
  const folder = await mkdtemp(join(tmpdir(), "dotskills-trace-"));
  let calls = 0;
  // All traffic is intercepted; unexpected network destinations fail the test.
  globalThis.fetch = async (input, init) => {
    assert.equal(String(input), "https://api.openai.com/v1/responses");
    assert.equal(init?.method, "POST");
    calls++;
    assert.ok(calls <= 2);
    const output = calls === 1
      ? [{ id: "fc_test", type: "function_call", call_id: "call_test", name: "get_example_ticket", arguments: "{}", status: "completed" }]
      : [{ id: "msg_test", type: "message", role: "assistant", status: "completed", content: [{ type: "output_text", text: "PRIVATE_TEST_OUTPUT", annotations: [] }] }];
    const response = Response.json({
      id: "resp_test_" + calls, object: "response", created_at: 123, status: "completed",
      model: "gpt-4.1-mini", output, error: null, incomplete_details: null,
      usage: { input_tokens: 100, output_tokens: 15, total_tokens: 115,
        input_tokens_details: { cached_tokens: 10 }, output_tokens_details: { reasoning_tokens: 0 } },
    });
    Object.defineProperty(response, "url", { value: String(input) });
    return response;
  };
  try {
    const result = await runSmoke({ skill: "refine-requirements", model: "gpt-4.1-mini",
      dashboard: false, includePayloads: false, outputRoot: folder });
    assert.equal(result.trace.source.status, "completed");
    assert.equal(result.failed, false);
    assert.equal(calls, 2);
    const jsonText = await readFile(result.path, "utf8");
    assert.ok(!jsonText.includes("PRIVATE_TEST_OUTPUT"));
    assert.ok(!jsonText.includes("Synthetic ticket DEMO-001:"));
    assert.ok(!jsonText.includes("test-only-no-network"));
    assert.ok(!jsonText.includes("resp_test_"));
    const events = result.trace.events;
    assert.equal(events.filter(e => e.type === "agent_start").length, 1);
    assert.equal(events.filter(e => e.type === "tool_call").length, 1);
    const models = events.filter(e => e.type === "model_call");
    assert.equal(models.length, 2);
    assert.deepEqual(models.map(e => e.usage), [
      { input_tokens: 100, output_tokens: 15, cached_input_tokens: 10 },
      { input_tokens: 100, output_tokens: 15, cached_input_tokens: 10 },
    ]);
    assert.equal(result.trace.coverage.model_usage_complete, false);
    assert.ok(result.trace.spans.every(s => !s.parent_id || result.trace.spans.some(p => p.id === s.parent_id)));
    const profiler = fileURLToPath(new URL("../../skills/profile-agent-workflow/scripts/profile_trace.py", import.meta.url));
    const policy = fileURLToPath(new URL("../examples/smoke-policy.json", import.meta.url));
    const report = JSON.parse(execFileSync("python3", [profiler, "--trace", result.path, "--policy", policy], { encoding: "utf8" }));
    assert.equal(report.observed_event_counts.model_call, 2);
    assert.equal(report.usage.execution.observed_input_tokens, 200);
    assert.equal(report.usage.execution.observed_output_tokens, 30);
    assert.equal(report.usage.execution.observed_cached_input_tokens, 20);
  } finally {
    globalThis.fetch = originalFetch;
    if (key === undefined) delete process.env.OPENAI_API_KEY; else process.env.OPENAI_API_KEY = key;
    if (base === undefined) delete process.env.OPENAI_BASE_URL; else process.env.OPENAI_BASE_URL = base;
    await rm(folder, { recursive: true, force: true });
  }
});

test("failed model request preserves incomplete metadata without inventing usage", async () => {
  const originalFetch = globalThis.fetch;
  const key = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = "test-only-no-network";
  const folder = await mkdtemp(join(tmpdir(), "dotskills-error-"));
  globalThis.fetch = async (input) => {
    assert.equal(String(input), "https://api.openai.com/v1/responses");
    return Response.json({ error: { message: "PRIVATE_ERROR", type: "invalid_request_error" } }, { status: 400 });
  };
  try {
    const result = await runSmoke({ skill: "refine-requirements", model: "gpt-4.1-mini",
      dashboard: false, includePayloads: false, outputRoot: folder });
    assert.equal(result.failed, true);
    assert.equal(result.trace.source.status, "failed");
    assert.equal(result.trace.coverage.model_usage_complete, false);
    assert.ok(result.trace.events.some(e => e.type === "error"));
    assert.ok(result.trace.events.filter(e => e.type === "model_call").every(e => e.usage === undefined));
    assert.ok(!(await readFile(result.path, "utf8")).includes("PRIVATE_ERROR"));
  } finally {
    globalThis.fetch = originalFetch;
    if (key === undefined) delete process.env.OPENAI_API_KEY; else process.env.OPENAI_API_KEY = key;
    await rm(folder, { recursive: true, force: true });
  }
});

test("dashboard mode fans out to mock hosted ingestion and local JSON", async () => {
  const originalFetch = globalThis.fetch;
  const key = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = "test-only-no-network";
  const folder = await mkdtemp(join(tmpdir(), "dotskills-dashboard-"));
  const hostedBodies: string[] = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url === "https://api.openai.com/v1/traces/ingest") {
      hostedBodies.push(String(init?.body));
      return Response.json({});
    }
    assert.equal(url, "https://api.openai.com/v1/responses");
    const response = Response.json({
      id: "resp_dashboard", object: "response", created_at: 123, status: "completed",
      model: "gpt-4.1-mini", error: null, incomplete_details: null,
      output: [{ id: "msg_test", type: "message", role: "assistant", status: "completed", content: [{ type: "output_text", text: "PRIVATE_TEST_OUTPUT", annotations: [] }] }],
      usage: { input_tokens: 10, output_tokens: 5, total_tokens: 15,
        input_tokens_details: { cached_tokens: 0 }, output_tokens_details: { reasoning_tokens: 0 } },
    });
    Object.defineProperty(response, "url", { value: url });
    return response;
  };
  try {
    const result = await runSmoke({ skill: "refine-requirements", model: "gpt-4.1-mini",
      dashboard: true, includePayloads: false, outputRoot: folder });
    assert.equal(result.failed, false);
    assert.equal(result.trace.source.dashboard_requested, true);
    assert.ok(hostedBodies.length > 0);
    assert.ok(hostedBodies.some(body => body.includes(result.trace.run_id)));
    assert.ok(hostedBodies.every(body => !body.includes("PRIVATE_TEST_OUTPUT") && !body.includes("test-only-no-network")));
  } finally {
    globalThis.fetch = originalFetch;
    if (key === undefined) delete process.env.OPENAI_API_KEY; else process.env.OPENAI_API_KEY = key;
    await rm(folder, { recursive: true, force: true });
  }
});
