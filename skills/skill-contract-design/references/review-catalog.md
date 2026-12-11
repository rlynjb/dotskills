# Contract Design Review Selection Catalog

Use one public option, `reviews`, to select additional perspectives in **default contract-design mode**. This catalog defines selection; the linked references own the questions, evidence requirements and coverage layout. Core contract dimensions, fixed/flexible expectations, standards-informed design checks and human decisions still apply without optional reviews.

**Operating mode first:** `implementation_alignment_review: on` selects the separate five-section alignment workflow. In that mode, disclose supplied `reviews` or legacy design-review options as unused without normalizing or validating them; do not load this catalog or design-review question files for those inactive selections. The alignment flag is not a legacy review selector or an item in `reviews`.

## Contents

- [Selection rules](#selection-rules)
- [Groups and relevance selection](#groups-and-relevance-selection)
- [Individual review IDs](#individual-review-ids)
- [Examples](#examples)
- [Compatibility with existing prompts](#compatibility-with-existing-prompts)

## Selection rules

1. Accept `reviews` as a list of strings. An explicit `reviews: []` selects core design only. When omitted, default to core unless a legacy-only or unambiguous natural-language request selects additional reviews. A scalar, unknown ID, unsupported selector or contradictory explicit request is a selection error: identify it and suggest supported values before optional review work. Do not silently drop it, broaden scope or claim the review is complete.
2. Expand groups, combine exact IDs and relevance-selected entries, and remove duplicates. Groups and individual IDs are additive: `reviews: [quality, CQ-03]` covers all six questions with CQ-03 once. An exact ID never narrows a group in the same list.
3. For `conference:relevant` or `industry:relevant`, use the short catalog and actual proposed contract/target context to select applicable entries before reading that family's detailed questions. Explain the choice briefly. Relevance adds entries; it never removes explicit selections. If it adds none, explain and retain explicitly selected entries; omit only empty coverage/source tables.
4. Consider a full group's entries proportionately, marking selected inapplicable entries NOT APPLICABLE. A review need not produce a design change. If no meaningful SC/IC contract is in scope, explain and omit empty coverage rather than inventing cards.
5. State the resolved scope in Section 1. In design report Section 5, after core cross-cutting discussion and before Section 6, render selected CQ questions, functional layers with a concise AAIA source note, conference lenses and readings, resource-efficiency questions and readings, then industry entries and readings in their references' canonical order. Review **proposed individual SC-xx and integration IC-xx cards**, not target skills independently. Group mixed scope by contract type and compare at most two contract columns per table.
6. Keep material changes and decisions in existing SC/IC/D records, referencing supplied Stage 2 F-xx only when real. One underlying concern remains one proposed guarantee/decision across reviews. Selection deduplication and issue deduplication are separate obligations. Extra perspectives do not establish independent runtime validation or approval.

These are skill invocation instructions, not an executable parser or permission mechanism. Unambiguous natural-language requests map to the same selections. Ordinary full-design or full-workflow wording does not enable every optional review. Cross-mappings to CQ questions or contract dimensions do not activate another review.

## Groups and relevance selection

| Selector | Scope | Read when selected |
| --- | --- | --- |
| `quality` | All six CQ-01–CQ-06 contract-quality questions. | [Contract quality questions](contract-quality-review-questions.md) |
| `functional-layers` | All five CFL-01–CFL-05 perspectives on proposed guarantees and their responsible providers. | [Functional-layer questions](functional-layer-review.md) |
| `conference` | All five conference-derived lenses below. | [Conference lenses](review-lenses.md) |
| `resource-efficiency` | All eight CRE-Q01–CRE-Q08 contract questions, considered proportionately. | [Resource-efficiency questions](resource-efficiency-review.md) |
| `industry` | All fifteen framework, specification and practice entries below. | [Industry entries](industry-framework-review-lenses.md) |
| `conference:relevant` | Only applicable entries from the five conference lenses. | [Conference lenses](review-lenses.md) |
| `industry:relevant` | Only applicable entries from the fifteen industry entries. | [Industry entries](industry-framework-review-lenses.md) |

No global `all`, `auto` or `relevant` selector is defined. Exact IDs are globally unique within this skill. Stage 2 Q-01–Q-10 are not Stage 3 CQ selectors; do not translate them by number. Selecting an individual entry needs no separate enable flag.

`functional-layers` and `resource-efficiency` are independent of each other, `quality`, `conference` and `industry`; no group or relevance selector implicitly adds either. CFL-01–CFL-05 and CRE-Q01–CRE-Q08 are internal coverage labels, not individually selectable IDs or finding IDs. Stage 2 FL-01–FL-05 and RE-Q01–RE-Q08 are not selectors here either; do not translate them into a group or CQ question. Both reviews reuse SC/IC/D/V records and do not invoke the Stage 2 audit, standalone Resource Efficiency skill, providers, profiling or evaluation execution.

## Individual review IDs

### Contract-quality questions

| ID | Topic |
| --- | --- |
| `CQ-01` | Interface Clarity |
| `CQ-02` | Behavioral Guarantees |
| `CQ-03` | Ownership & Authority |
| `CQ-04` | Reliability & Feedback |
| `CQ-05` | Evidence & Traceability |
| `CQ-06` | Compatibility & Flexibility |

### Conference-derived review lenses

| ID | Topic |
| --- | --- |
| `context-engineering` | Interface context, provenance and source trust |
| `security-and-trust` | Authority, approval and enforcement boundaries |
| `reliability-and-workflow` | Handoff outcomes, feedback ownership and coordinator limits |
| `evaluation-and-observability` | Evidence continuity and diagnostic visibility |
| `lifecycle-and-portability` | Compatibility, revisions and host assumptions |

### Frameworks, specifications and engineering practices

| ID | Topic |
| --- | --- |
| `iso-25010` | ISO/IEC 25010 software product quality |
| `aws-agentic-ai-lens` | AWS Well-Architected Agentic AI Lens |
| `nist-ai-rmf` | NIST AI risk management |
| `cmu-sei-atam` | Architecture trade-off analysis |
| `owasp-agentic-top10-2026` | OWASP agentic application security risks |
| `agent-skills-spec` | Skill packaging, references and host dependencies |
| `mcp` | Tool/resource integration and protocol boundaries |
| `a2a` | Independent agent systems and interoperability |
| `json-schema` | Structured interfaces and validation |
| `design-by-contract` | Preconditions, postconditions, invariants and permissible variation |
| `workflow-patterns` | Sequencing, routing, parallel work and dependencies |
| `degrees-of-freedom` | Task-appropriate constraints and permitted variability |
| `runtime-guardrails` | Controls, enforcement owners and violation responses |
| `evaluation-driven-development` | Observable assertions, representative cases and regression checks |
| `contract-versioning` | Consumer dependencies and compatibility across revisions |

## Examples

Five functional-layer contract perspectives:

```yaml
reviews: [functional-layers]
```

Functional guarantees and resource-efficiency review together:

```yaml
reviews: [functional-layers, resource-efficiency]
```

Resource-efficiency contract review only:

```yaml
reviews: [resource-efficiency]
```

Contract quality, resource efficiency and applicable industry guidance:

```yaml
reviews: [quality, resource-efficiency, "industry:relevant"]
```

All contract-quality questions plus applicable industry guidance:

```yaml
reviews: [quality, "industry:relevant"]
```

Focused review across families:

```yaml
reviews: [CQ-03, context-engineering, design-by-contract]
```

Full conference coverage and one explicit industry practice:

```yaml
reviews: [conference, runtime-guardrails]
```

Core design only:

```yaml
reviews: []
```

For post-implementation source alignment, use the existing `implementation_alignment_review: on` mode instead. Its approved, provisional and source-based evidence choices and five-section report are unchanged.

## Compatibility with existing prompts

In **design mode**, normalize legacy selectors only when the `reviews` key is absent. Supplying that key together with any legacy selector is a selection conflict, including `reviews: []` or a legacy `off` value. Identify the conflicting keys and request one format; do not guess precedence or perform optional review work. Consistent explanatory prose is not a second selection format.

Functional layers and resource efficiency have no legacy enable flags in Stage 3. Select them through `reviews` or an unambiguous natural-language review request under the same scope rules. Stage 2's `functional_layer_review` flag is not a Stage 3 compatibility alias; identify it as unsupported and point to `reviews: [functional-layers]` rather than silently translating it.

| Legacy-only input | Equivalent selection |
| --- | --- |
| `quality_review: on` or `contract_quality_review: on` | `reviews: [quality]` |
| `quality_questions: CQ-03,CQ-06` or a list of CQ IDs | `reviews: [CQ-03, CQ-06]` |
| `review_lenses: context-engineering` or a list of conference lens IDs | `reviews: [context-engineering]` or the supplied lens IDs |
| `review_lenses: relevant` | `reviews: ["conference:relevant"]` |
| `industry_framework_review: on` | `reviews: [industry]` |
| `industry_framework_review: relevant` | `reviews: ["industry:relevant"]` |
| `industry_frameworks: [design-by-contract, runtime-guardrails]` | `reviews: [design-by-contract, runtime-guardrails]` |
| Legacy `off`, `review_lenses: none`, or an empty legacy subset | No entries from that option. |

For legacy-only design requests, an explicit `quality_questions` subset takes precedence over the quality mode within that family, and `industry_frameworks` takes precedence over its industry mode. An explicitly empty subset selects none from that family; other families still combine. If both `quality_review` and `contract_quality_review` are supplied, require their on/off values to agree; conflicting aliases are a selection error even with a subset. Validate every supplied legacy value and family-specific ID, including values overridden by a subset. Do not accept `review_lenses: on` as an undocumented whole-group alias.

After normalization, apply the same selection, loading, order and deduplication rules as `reviews`. Briefly show the normalized scope when useful without repeating this compatibility table in reports. With alignment mode on, follow operating-mode precedence instead: disclose inactive design options without normalization/validation or optional coverage, and preserve the separate alignment report and its evidence basis.
