# Synthetic Requested Batch Policy

These are supplied requirements for a proposed design, not an implemented or tested runner.

- The requester allocates at most **12 model calls per batch**, shared across participating skills. The accounting includes delegated model calls and retries; it is not 12 calls per ticket, a token allowance or a dollar budget.
- The calling harness owns enforcing the call ceiling and reporting the remaining allowance. No enforcing code or run evidence is supplied. Calls made by a separate authorized evaluator are outside this batch allocation and need separately stated accounting.
- The desired exhaustion response is to stop new work, preserve valid partial results and identify incomplete units and their reasons. A human may authorize a new allocation; the agent cannot raise its own limit or remove required checks to continue.
- Retry limits, output limits, cache freshness bounds and safe recovery of ambiguous draft-store writes remain unresolved design choices. No values or idempotency guarantees are approved for them.
- No usage traces, elapsed-time measurements, cache-hit evidence, model-quality comparisons, provider prices or billed spend are available.
