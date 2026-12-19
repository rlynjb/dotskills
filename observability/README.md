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

## Run remotely with GitHub Actions

The [DotSkills Observability workflow](../.github/workflows/observability.yml) is a **manually dispatched** development smoke test, separate from repository CI. It never runs from a push, pull request, schedule or deployment. Each intentional dispatch uses live model API calls, so API usage charges apply even in local-trace-only mode.

1. In an approved OpenAI API project, create an API key with the required permissions and spending controls.
2. In DotSkills, open **Settings → Secrets and variables → Actions → New repository secret** ([repository Secrets settings](https://github.com/rlynjb/dotskills/settings/secrets/actions)). Name the secret `OPENAI_API_KEY` and save the key there. Do not paste it in chat or commit it.
3. Open [Actions → DotSkills Observability](https://github.com/rlynjb/dotskills/actions/workflows/observability.yml), select **Run workflow**, choose the `main` branch, and enter:
   - `skill` (default `refine-requirements`): an existing skill directory name.
   - `model` (default `gpt-4.1-mini`): an available, approved Responses API model.
   - `dashboard` (default on): export redacted spans to the OpenAI dashboard in addition to generating local JSON.
4. Open the workflow run summary to find the trace ID, [OpenAI Traces dashboard](https://platform.openai.com/traces), and normalized JSON artifact download link. The artifact is also listed under **Artifacts** on the run page. Verify dashboard receipt separately.

The job installs the lockfile, checks types and runs the offline mock tests before the live smoke. It supplies one synthetic ticket and only the skill entrypoint (not a complete Codex execution); the three-turn and output-token limits are not hard billing caps. It uses read-only repository permissions and exposes the API key only to the live step. It uploads only the adapter's sanitized JSON, not prompts, tool outputs, raw traces, or environment files, with **7-day retention**. If live execution fails after trace capture starts, any generated failure metadata is still uploaded; an early failure may leave no artifact.

**Public repository warning:** GitHub Actions logs and artifacts may be accessible to other GitHub users. This workflow deliberately permits only the fixed synthetic smoke case, never enables `--include-payloads`, and does not accept custom input text, real tickets, or production repository evidence. Do not extend artifact capture to sensitive inputs on this public repository. Runtime trace files remain out of Git; the downloaded JSON can be fed into Profile Agent Workflow as described below. A clean offline test does not prove hosted dashboard delivery or live model availability.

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
