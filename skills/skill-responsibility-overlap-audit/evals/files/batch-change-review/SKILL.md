---
name: batch-change-review
description: "Synthetic read-only review of a batch of service-change tickets and diffs."
---
# Batch Change Review

Accept one or more tickets, their diffs, affected-service names, source revisions and current acceptance criteria. Review whether each change has sufficient evidence to proceed to human review. Do not edit code, execute the changes, approve release or publish tickets.

## Context and responsibility

Before reviewing each ticket, load the complete repository documentation and all previous service-review reports, including reports for unaffected services. Preserve source revisions and distinguish approved requirements from provisional notes.

Use the host's supplied field validator for mechanical checks such as required ticket identifiers and output fields. Review meaning and evidence yourself; a valid shape does not establish acceptance-criteria coverage. If the validator is unavailable, report that limitation. Request additional specialist analysis only for a concrete unresolved technical question; this skill does not automatically invoke another skill.

## Results and reuse

Return one concise status row per ticket, source links, unresolved questions and material reasoning. Preserve required evidence and all relevant acceptance criteria. Previously accepted results may be reused when their input revisions and dependencies are unchanged; changed dependencies require revalidation.

If one ticket's result fails a check, repeat the review of the entire batch before returning the final report, including tickets whose checks have already passed.

## Stops and authority

Count review attempts across batch reruns. Stop after two attempts for any ticket and report it as incomplete if required checks still fail. Retain valid partial results; do not remove required evidence or relax quality checks to finish within a budget.

The calling harness owns any hard token or call limit and supplies its remaining allowance when available. If the host reports BUDGET_STOP, cease additional work and return partial results with the blocked reason. The supplied [host capability note](host-capabilities.md) describes that responsibility; this instruction file cannot enforce the limit itself.

Human owners decide whether to proceed, request further work or change an allocation. This fixture supplies no execution traces, token accounting, provider prices or model-comparison results.
