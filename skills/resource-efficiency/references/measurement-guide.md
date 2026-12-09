# Resource measurement and planning guide

Load only for budget calculations or comparison. Use provider/gateway documentation or user-supplied policy and price data applicable to the actual model and billing period; do not assume that a gateway's monthly allocation is a raw token quota or that an application enforces it.

## Measurement contract

| Metric | Interpretation |
| --- | --- |
| Input tokens | Context and instruction volume, including cached input when the source defines it that way |
| Cached input | Reused subset or separate bucket per source semantics; not extra input if already included |
| Output tokens | Generated volume; may include billed reasoning depending on provider |
| Reasoning tokens | Report separately when available; never add twice to output |
| Model calls / tool calls / agent starts | Separate counts; not interchangeable with token counts or cost |
| Retry and failure counts | Include all attempts within the declared workload |
| Execution cost | Observed billed spend or a clearly labeled estimate |
| Grading cost | Report separately; include in combined experiment cost only with known coverage |
| Quality / success | Use approved assertions, trusted action evidence or human-reviewed outcomes |
| Latency | Distinguish per-unit wall time, total workflow time and parallel execution |

Use one authoritative level of accounting per resource and reconcile breakdowns. For each model call, if input totals include cached input, uncached input = total input - cached input. Check that the difference is nonnegative and the bucket definitions agree.

For disjoint billable categories with prices per million tokens:

Estimated cost = sum(tokens in each disjoint category × applicable price per million / 1,000,000) + separately billed fees.

Account for different models, tiers, cache writes/reads or other billing units separately where applicable. Reasoning may be billed in output; verify first. Do not fabricate prices, cache hit rates or hidden calls. Prefer reconciled actual billed cost. Do not sum both per-call costs and their aggregate. Label partial coverage and currency.

## Budget planning

Use an approved allocation and planning horizon. Work with like units.

- Remaining budget = allocation - known spend (complete coverage required for exact value).
- Planned working budget = remaining budget - reserved amount; if negative, report a deficit rather than suggesting more spend.
- Average remaining daily allowance = working budget / remaining working days (if positive and specified).
- Estimated workload cost = sum(expected unit count × estimated all-attempt cost per unit), plus shared overhead not already included.
- Projected period consumption = observed spend + estimated remaining workload.

Make the reserve, workdays, workload, warning thresholds and escalation policies explicit assumptions or human decisions. If usage coverage is incomplete, known spend is a lower bound, not an exact remaining allowance. If a limit is hard and cannot be safely met, stop and report the blocked task; do not bypass it. Budget planning is not runtime enforcement.

## Compare efficiency without sacrificing quality

For each comparable baseline/candidate:
- Record case set, attempts, successful units, cost, token counts, model/settings, skill revision, cache conditions, evidence coverage and quality criteria.
- Report execution cost per successful unit = total execution spend across all attempts / confirmed successful units. When zero successful units, report undefined (not zero). When data is incomplete, report unknown. Include evaluation overhead separately.
- Report pass rate = successful units / evaluated eligible units, with denominator and exclusions. Distinguish unit success from individual attempt success.
- Relative cost reduction = (baseline cost - candidate cost) / baseline cost × 100%, using equivalent units and nonzero baseline; disclose negative values and confounds.
- A cheaper candidate is acceptable only if required quality, safety, reliability and approval constraints are satisfied. A cost/quality comparison is not statistical proof from one run. Use repeated paired cases where variation matters.

Illustrative only: two strategies each process 10 matched units. A costs 5 currency units across all attempts and succeeds on 10 (0.50/success); B costs 3 but succeeds on 5 (0.60/success). B has lower total spend but higher cost per success and lower success rate. If all 10 must succeed, B fails that gate. These are synthetic numbers, not measured savings or a recommended threshold.

## Minimal comparison experiment

Choose one question, e.g. whether concise structured instructions reduce cost relative to an unstructured prompt while preserving requirements. Match case sets, model version, tool permissions, evaluation rubric, and cache conditions. Record failures and repeats. In a second comparison, hold the optimized instructions fixed and test an alternative authorized model. Use supplied traces or separately approved evals only. Do not claim that the fixed format itself caused savings if other factors changed.
