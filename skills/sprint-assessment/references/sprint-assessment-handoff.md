# Sprint assessment handoff (v0.1)

## Baseline readiness checks

Use a supplied team's criteria if documented; the following baseline is a pragmatic recommendation, not a universal Jira or Scrum requirement. Check applicability by item type. Give source-backed PASS, GAP (evidenced deficiency), UNKNOWN (evidence absent/unverified) or N/A (reason). Summarize the passing checks; concentrate detail on exceptions.

- Purpose/value and link to product or operational objective; scope/exclusions and dependencies are clear enough to act.
- Acceptance/completion evidence is observable; relevant quality, authorization or failure constraints are accounted for. Do not demand generic NFRs for all tickets.
- No unresolved mandatory product, technical, policy or contract choice prevents starting. Approval state is reported separately.
- Work appears bounded for one sprint based on team evidence or explicitly acknowledged unknowns. Story estimates and priority follow local conventions; missing size may be a conditional item, not fabricated points.
- Known prerequisites and cross-ticket dependencies can be satisfied, with owner/state evidence or explicit uncertainty.
- Apply INVEST only as a Story heuristic. A task does not need a user-story sentence; a bug need not have a new feature PRD.
- Definition of Done applies to completed increments; a readiness check is not proof of completion or a substitute for team acceptance.

## Status semantics (one per item)

Apply in order:
1. **ERROR**: malformed/conflicting input cannot be interpreted reliably or an item-level processing failure occurred; retain ID and exact failure.
2. **NOT_ASSESSED**: inaccessible item, skipped/out of scope, budget stopped, or no actual assessment took place; state reason.
3. **BLOCKED**: evidenced unmet mandatory prerequisite/approval, critical unresolved scope/decision, explicit blocking dependency, or evidence that work cannot fit the iteration as scoped.
4. **CONDITIONAL**: meaningful gaps or UNKNOWN material checks remain, but no evidenced hard blocker; name what is required before selection. Required unknown evidence cannot be treated as a pass.
5. **READY**: applicable material readiness checks supported; no hard blockers or conditions. Ready means ready for team selection discussion, not approved, estimated by the AI, or scheduled.

Record scope-specific criteria and decision rationale. Missing optional data (such as team capacity in readiness-only mode) does not itself make all tickets conditional. If a missing mandatory field prevents any interpretation, use ERROR rather than inventing content.

## Fixed output shape

1. **Assessment snapshot** — source/revision, mode, sprint goal/context, baseline or team policy, input coverage, batch size, exclusions and limits.
2. **Readiness summary** — unique known input count; assessed count (READY + CONDITIONAL + BLOCKED); separate counts of all five statuses; explicit partial coverage and unlisted input uncertainty; one concise assessment conclusion.
3. **Per-item assessment** — repeat in input order using stable item ID/title, type, status, evidence/check summary, material gap(s), linked FR/NFR/D/Q/AC where available, dependency/size if known, minimal next action and suggested decision role. ERROR and NOT_ASSESSED use a short reason and recovery action; no invented fields. Retain original source/revision and issue IDs, not new tracker keys.
4. **Cross-item dependencies & risks** — shared blockers, dependency graph/order/cycles if evidenced, conflicting assumptions, priority/approval uncertainty. A dependency being listed is not proof it is complete.
5. **Sprint-fit forecast** — NOT REQUESTED in readiness mode. In forecast mode list sourced capacity/sprint/team/units/baseline, current load and candidate estimates; show arithmetic when comparable, proposed scope/goal alignment, deferred items/reasons and remaining capacity. Forecast NOT VERIFIED if essential inputs are absent or inconsistent. A dependency included in proposed work is not inherently ready; do not select blocked work unconditionally. If a constraint requires a decision, show alternatives and responsible role rather than inventing a commitment.
6. **Exception queue / handoff** — concise references to item IDs; gap, suggested next action/destination, blocking condition, evidence needed and proposed decision role. Mark policy-triggered review, otherwise not required for generating the assessment. Approval/commitment/publishing remain separate. No automatic routing; report is suitable for a human or future coordinator.

## Industry references

- [Scrum Guide (2020)](https://scrumguides.org/scrum-guide.html): ongoing refinement, team sizing and collaborative sprint planning informed by capacity and prior performance. Sprint selection and delivery plan belong to the team; this report is an input.
- [Agile Alliance: Definition of Ready](https://agilealliance.org/glossary/definition-of-ready/), [INVEST](https://agilealliance.org/glossary/invest/): useful optional readiness and Story-quality heuristics, adapted to actual local practice.
- Atlassian [capacity and velocity](https://support.atlassian.com/jira-software-cloud/docs/what-are-capacity-and-velocity-in-advanced-roadmaps/), [velocity report](https://support.atlassian.com/jira-software-cloud/docs/what-is-the-velocity-report/), [story points](https://support.atlassian.com/jira-software-cloud/docs/what-are-story-points/): explain estimation units, history-informed forecasts and planning context. Jira configurations/plans vary; do not assume features, units, fields, or default values.
- Atlassian [plan construction](https://support.atlassian.com/jira-software-cloud/docs/build-out-your-plan-in-advanced-roadmaps/): draft planning and explicit commitment are distinct. This skill never writes back to Jira.
