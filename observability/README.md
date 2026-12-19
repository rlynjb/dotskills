# DotSkills Observability

**Status:** Stage 1 proof of concept — initialize the OpenAI Agents SDK, inspect native spans, save a normalized trace and exercise Profile Agent Workflow. This is a development harness, not a production execution engine or a replacement for Codex.

## Architecture

```text
DotSkills skill (canonical SKILL.md; synthetic ticket)
                     |
              OpenAI Agents SDK
                 /          \
      SDK trace exporter     OpenAI trace adapter
      (opt in --dashboard)   (sanitized v1 JSON)
                 |                   |
      OpenAI Traces           traces/<skill>/<trace-id>.json
                                     |
                             Profile Agent Workflow
```

- **SDK:** owns native agent execution, spans and optional dashboard export.
- **Adapter:** owns provider-specific extraction and normalization. The consumer contract remains [Profile Agent Workflow v1](../skills/profile-agent-workflow/references/trace-contract.md).
- **Profile Agent Workflow:** consumes the local JSON and separately supplied routing policy offline. It never runs agents or talks to OpenAI.
- **Resource Efficiency / Evaluate Skill:** retain their existing recommendation / evaluation responsibilities. No automatic dispatch.

The existing root [adapters/](../adapters/) package skills for their respective harnesses; these new adapters are for observability only.

## Setup

Requirements: Node.js 22.18+ (24 LTS recommended), npm, Python 3, a project API key and enabled model access. ChatGPT/Codex authentication alone is not an API key. This proof of concept uses the official OpenAI Responses API. No Bifrost/Codex telemetry is enabled by it.

From the DotSkills repository root:

```bash
npm --prefix observability ci
npm --prefix observability run typecheck
npm --prefix observability test
```

The tests intercept model HTTP requests with synthetic responses; they use the real SDK lifecycle and run the actual offline profiler. They do not require API credentials, upload traces or consume model tokens.

## First live run — local trace only

Use an approved API project. Do not paste API keys into chat, source or Git.

```bash
read -rs OPENAI_API_KEY
export OPENAI_API_KEY
export DOTSKILLS_MODEL=gpt-4.1-mini  # example; choose an available approved model
npm --prefix observability run smoke -- --live
```

The explicit `--live` flag permits model calls (API charges apply). The runner reads the canonical `skills/refine-requirements/SKILL.md` and supplies one synthetic ticket via a deterministic in-memory tool. At most three agent turns are allowed, with a 900-output-token setting per model request; this is not a hard total token/cost budget or a retry cap.

Use `--skill <skill-directory-name>` to load another local entrypoint, but this sample deliberately exposes no real repository, Jira, MCP, shell or reference-file tools. Only the selected entrypoint is loaded. It is a smoke test of telemetry, not a complete harness-compatible execution or skill correctness evaluation.

## Visualize in the OpenAI dashboard

Only with approved credentials and approved test inputs:

```bash
npm --prefix observability run smoke -- --live --dashboard
```

- Open [OpenAI Traces](https://platform.openai.com/traces) and select the API project used for export. Find the printed trace ID or workflow name `DotSkills / refine-requirements`.
- Inspect the parent-child span hierarchy, model calls, tool span, timings and reported errors. The SDK may emit handoff and guardrail spans when used; this first single-agent smoke does not configure handoffs or guardrails.
- The CLI flushes pending traces before returning. A local trace does not establish successful hosted ingestion; confirm receipt in the dashboard.
- Local-only mode replaces the default exporter; dashboard mode keeps it and adds the local processor. Both modes make the model API calls.
- Sensitive payload capture is disabled by default. For this **synthetic** demo only, pass `--include-payloads` with `--dashboard` to inspect prompt/tool inputs and outputs. OpenAI may still retain response identifiers with redacted tracing; check project data policies. Never use unapproved company data.

## Analyze local trace with Profile Agent Workflow

Each invocation writes a distinct, metadata-only file:

```text
observability/
  adapters/openai.ts
  examples/smoke-policy.json
  smoke.ts
  traces/                         # ignored, never skill-packaged
    refine-requirements/
      trace_<id>.json
    <another-skill>/
      trace_<id>.json
```

Use the exact path printed by the runner (replace the placeholder):

```bash
python3 skills/profile-agent-workflow/scripts/profile_trace.py \
  --trace observability/traces/refine-requirements/trace_<id>.json \
  --policy observability/examples/smoke-policy.json
```

The example policy contains no approved routing expectations or resource budgets; it is for measurements only. Later provide a reviewed policy with the corresponding workflow revision.

### Mapping and limitations

| Native SDK evidence | Local normalized record |
| --- | --- |
| Agent span | `agent_start` |
| Completed function span | `tool_call` (observed span, not proof of side effects) |
| Responses API span | `model_call` |
| Matching returned response ID + raw usage | Input/output/cached input counts; omitted if unknown |
| Span error | `error`, without message/payload |
| Task, turn, handoff, guardrail, other spans | Metadata in additional `spans` array |
| Trace ID / parent span ID | Run correlation / span hierarchy |

The adapter deduplicates start/end span callbacks and usage by response ID. Aggregate task/turn token counts are not added to model-call usage. No prices, fingerprints, missing dispatch decisions, or missing token fields are invented. Coverage flags intentionally remain false: a POC cannot certify full dispatch coverage, invisible retries, complete model billing, or actual tool execution. Failed runs may have missing usage. Below-threshold claims will therefore be UNKNOWN, as intended by the tracer contract. Raw prompts, tool arguments/results, error text, credentials and response bodies are never written into the local trace.

Trace files are grouped by skill under the shared observability directory (rather than inside the distributable skill directory), to avoid packaging runtime data with installed skills. Runtime logs are ignored by Git; only approved sanitized fixtures should ever be committed.

## Next implementation steps

1. Run the live smoke and verify the hosted trace, then compare its fields with the local JSON.
2. Add an explicit workflow coordinator and instrument actual dispatch and skip decisions with unit IDs; retain one correlated workflow trace as well as skill-level views.
3. Validate other source mappings independently in `observability/adapters/` (for example OpenTelemetry or Codex JSON events). The common contract stays provider-neutral; no speculative adapters are shipped.
4. Add approved routing policies and paired evals, then compare measurements and resource efficiency.

References: [OpenAI Agents SDK tracing](https://openai.github.io/openai-agents-js/guides/tracing/) · [Running agents](https://openai.github.io/openai-agents-js/guides/running-agents/) · [Profile Agent Workflow](../skills/profile-agent-workflow/README.md)
