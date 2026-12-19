import { createHash } from "node:crypto";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import {
  Agent, Runner, OpenAIProvider, tool, addTraceProcessor, setTraceProcessors,
  generateTraceId, getGlobalTraceProvider, setTracingDisabled, setDefaultOpenAITracingExporter,
} from "@openai/agents";
import { z } from "zod";
import { OpenAITraceAdapter } from "./adapters/openai.ts";

const root = dirname(fileURLToPath(import.meta.url));
const ticket = "Synthetic ticket DEMO-001: Users can save and retrieve a preferred dashboard view. No actual Jira or repository evidence is supplied; accessibility and cross-device behavior are unresolved.";

export async function runSmoke(options: {
  skill: string; model: string; dashboard: boolean; includePayloads: boolean;
  outputRoot?: string;
}) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(options.skill))
    throw new Error("Invalid skill name.");
  if (options.includePayloads && !options.dashboard)
    throw new Error("--include-payloads requires --dashboard.");
  const skillPath = join(root, "..", "skills", options.skill, "SKILL.md");
  const instructions = await readFile(skillPath, "utf8");
  const digest = createHash("sha256").update(instructions).digest("hex");

  const traceId = generateTraceId();
  const adapter = new OpenAITraceAdapter(traceId);
  // Global configuration is safe in this dedicated single-run CLI process.
  // Never replace processors inside an existing production host.
  setTracingDisabled(false);
  if (options.dashboard) {
    setDefaultOpenAITracingExporter();
    addTraceProcessor(adapter);
  } else setTraceProcessors([adapter]); // Local only; no hosted trace export.

  const getExampleTicket = tool({
    name: "get_example_ticket",
    description: "Return one synthetic requirements ticket; no external access.",
    parameters: z.object({}),
    execute: async () => ticket,
  });
  const agent = new Agent({
    name: options.skill,
    instructions: instructions + "\n\nObservability smoke test only: use the synthetic ticket; do not claim evidence, tool access, approvals, or completed implementation that you do not have. Work in requirements-only mode where available. No repository, Jira, shell, or network tools are provided.",
    model: options.model,
    tools: [getExampleTicket],
    modelSettings: { maxTokens: 900, preserveRawUsage: true },
  });
  const runner = new Runner({
    modelProvider: new OpenAIProvider({ useResponses: true, useResponsesWebSocket: false }),
    workflowName: "DotSkills / " + options.skill,
    traceId,
    traceIncludeSensitiveData: options.includePayloads,
    tracingDisabled: false,
    tracing: { includeTaskAndTurnSpans: true },
  });

  const started = performance.now();
  let status: "completed" | "failed" = "failed";
  let failure = false;
  let flushFailure = false;
  let durationMs = 0;
  try {
    const result = await runner.run(agent,
      "Call get_example_ticket once, then apply the skill to that synthetic ticket. Produce a brief initial finding; do not proceed to implementation.",
      { maxTurns: 3 });
    adapter.recordResponses(result.rawResponses);
    status = "completed";
  } catch {
    // Do not echo potentially sensitive provider errors into terminal logs.
    failure = true;
  } finally {
    durationMs = Math.round(performance.now() - started);
    try { await getGlobalTraceProvider().forceFlush(); }
    catch { flushFailure = true; }
  }

  const trace = adapter.toTrace({
    skill: options.skill, unitId: "DEMO-001", model: options.model,
    skillDigest: digest, status, durationMs,
    dashboard: options.dashboard,
  });
  const folder = join(options.outputRoot ?? join(root, "traces"), options.skill);
  await mkdir(folder, { recursive: true, mode: 0o700 });
  const path = join(folder, traceId + ".json");
  await writeFile(path, JSON.stringify(trace, null, 2) + "\n", { flag: "wx", mode: 0o600 });
  return { path, trace, failed: failure || flushFailure || !trace.source.trace_ended
    || !trace.events.some(event => event.type === "model_call") };
}

async function main() {
  const { values } = parseArgs({
    options: {
      help: { type: "boolean", short: "h" },
      live: { type: "boolean", default: false },
      dashboard: { type: "boolean", default: false },
      "include-payloads": { type: "boolean", default: false },
      skill: { type: "string", default: "refine-requirements" },
    },
  });
  if (values.help) {
    console.log("npm run smoke -- --live [--dashboard] [--skill refine-requirements] [--include-payloads]\nRequires OPENAI_API_KEY and DOTSKILLS_MODEL. Live calls incur API usage.");
    return;
  }
  if (!values.live) throw new Error("Pass --live to authorize a paid model run.");
  if (!process.env.OPENAI_API_KEY || !process.env.DOTSKILLS_MODEL)
    throw new Error("Set OPENAI_API_KEY and DOTSKILLS_MODEL in your shell first.");
  if (process.env.OPENAI_BASE_URL && process.env.OPENAI_BASE_URL !== "https://api.openai.com/v1")
    throw new Error("This initial POC supports the official OpenAI Responses API only.");
  const result = await runSmoke({
    skill: values.skill!, model: process.env.DOTSKILLS_MODEL,
    dashboard: values.dashboard!, includePayloads: values["include-payloads"]!,
  });
  console.log("Trace:", result.path);
  console.log("Run:", result.trace.run_id, "Status:", result.trace.source.status);
  if (values.dashboard)
    console.log("Dashboard (verify receipt): https://platform.openai.com/traces");
  if (result.failed) {
    console.error("Run or trace capture did not finish successfully; inspect local metadata.");
    process.exitCode = 1;
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch(error => {
    console.error(error instanceof Error ? error.message : "Smoke initialization failed.");
    process.exitCode = 1;
  });
}
