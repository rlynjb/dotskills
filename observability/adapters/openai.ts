// OpenAI-specific ingestion. The output conforms to the existing
// Profile Agent Workflow v1 contract; no SDK types cross that boundary.
import type { ModelResponse, Span, Trace, TracingProcessor } from "@openai/agents";

type Usage = {
  input_tokens?: number;
  output_tokens?: number;
  cached_input_tokens?: number;
};

type SafeSpan = {
  id: string;
  parent_id: string | null;
  type: string;
  start: string | null;
  end: string | null;
  error: boolean;
  name?: string;
  from_agent?: string;
  to_agent?: string;
  triggered?: boolean;
  response_id?: string;
};

type Event = {
  id: string;
  unit_id: string;
  type: "agent_start" | "model_call" | "tool_call" | "error";
  skill?: string;
  tool?: string;
  purpose?: "execution";
  usage?: Usage;
  parent_id: string | null;
  started_at: string | null;
  ended_at: string | null;
};

function count(value: unknown): number | undefined {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value : undefined;
}

// Missing provider data stays missing. Do not substitute SDK's default
// zero values, estimate costs, or count aggregated task/turn totals twice.
export function responseUsage(raw: Record<string, unknown> | undefined): Usage {
  const input = count(raw?.input_tokens);
  const output = count(raw?.output_tokens);
  const details = raw?.input_tokens_details;
  const cached = details && typeof details === "object"
    ? count((details as Record<string, unknown>).cached_tokens) : undefined;
  return {
    ...(input !== undefined ? { input_tokens: input } : {}),
    ...(output !== undefined ? { output_tokens: output } : {}),
    ...(cached !== undefined && input !== undefined && cached <= input
      ? { cached_input_tokens: cached } : {}),
  };
}

/** Captures ONE explicitly scoped SDK trace in memory; never saves payloads. */
export class OpenAITraceAdapter implements TracingProcessor {
  readonly traceId: string;
  private spans = new Map<string, SafeSpan>();
  private usageByResponse = new Map<string, Usage>();
  private started = false;
  private ended = false;

  constructor(traceId: string) {
    this.traceId = traceId;
  }

  async onTraceStart(trace: Trace) {
    if (trace.traceId === this.traceId) this.started = true;
  }
  async onTraceEnd(trace: Trace) {
    if (trace.traceId === this.traceId) this.ended = true;
  }

  private capture(span: Span<any>) {
    if (span.traceId !== this.traceId) return;
    const data = span.spanData;
    // Strict allowlist. Never serialize span.toJSON(), prompts, tool arguments,
    // outputs, errors/messages, metadata, or provider response bodies.
    const record: SafeSpan = {
      id: span.spanId, parent_id: span.parentId, type: data.type,
      start: span.startedAt, end: span.endedAt, error: Boolean(span.error),
    };
    if (["agent", "function", "guardrail", "task"].includes(data.type)
        && typeof data.name === "string") record.name = data.name;
    if (data.type === "handoff") {
      if (typeof data.from_agent === "string") record.from_agent = data.from_agent;
      if (typeof data.to_agent === "string") record.to_agent = data.to_agent;
    }
    if (data.type === "guardrail") record.triggered = data.triggered === true;
    // Used only for correlation to the run's returned Responses API usage;
    // omitted from the saved file below.
    if (data.type === "response" && typeof data.response_id === "string")
      record.response_id = data.response_id;
    this.spans.set(span.spanId, record);
  }

  async onSpanStart(span: Span<any>) { this.capture(span); }
  async onSpanEnd(span: Span<any>) { this.capture(span); }
  async forceFlush() {}
  async shutdown() {}

  recordResponses(responses: ModelResponse[]) {
    for (const response of responses) {
      if (response.responseId && response.rawUsage)
        this.usageByResponse.set(response.responseId, responseUsage(response.rawUsage));
    }
  }

  toTrace(options: {
    skill: string; unitId: string; model: string; skillDigest: string;
    status: "completed" | "failed"; durationMs: number; dashboard: boolean;
  }) {
    const events: Event[] = [];
    // The map preserves the order in which spans started, while end updates
    // enrich those same records without adding duplicate call events.
    const spans = [...this.spans.values()];
    const seenResponses = new Set<string>();
    for (const span of spans) {
      const base = {
        id: span.id, unit_id: options.unitId, parent_id: span.parent_id,
        started_at: span.start, ended_at: span.end,
      };
      if (span.type === "agent" && span.name)
        events.push({ ...base, type: "agent_start", skill: span.name });
      if (span.type === "function" && span.name && span.end)
        events.push({ ...base, type: "tool_call", tool: span.name });
      // This first adapter supports SDK OpenAI Responses API calls only.
      if (span.type === "response") {
        const responseId = span.response_id;
        const usage = responseId && !seenResponses.has(responseId)
          ? this.usageByResponse.get(responseId) : undefined;
        if (responseId) seenResponses.add(responseId);
        events.push({ ...base, type: "model_call", purpose: "execution",
          ...(usage && Object.keys(usage).length ? { usage } : {}) });
      }
      if (span.error)
        events.push({ ...base, id: span.id + ":error", type: "error" });
    }

    return {
      schema_version: 1,
      run_id: this.traceId,
      workflow_revision: "observability-smoke-v1",
      // Deliberately conservative: the smoke harness does not attest to
      // routing decisions, internal retries, blocked tools or billing.
      coverage: { dispatch_complete: false, tool_complete: false, model_usage_complete: false },
      events,
      source: {
        provider: "openai-agents-sdk", adapter_version: "0.1.0",
        sdk_version: "0.24.0", skill: options.skill, model: options.model,
        skill_sha256: options.skillDigest, status: options.status,
        duration_ms: options.durationMs, dashboard_requested: options.dashboard,
        trace_started: this.started, trace_ended: this.ended,
      },
      spans: spans.map(({ response_id: _responseId, ...safe }) => safe),
    };
  }
}
