# Review Selection Catalog

Use one public option, `reviews`, to select additional investigation perspectives. This catalog defines selection; the linked references own the diagnostic questions, evidence requirements and coverage layout. The six C1–C6 considerations, Behavioral Expectations & Variability, and all five functional layers always apply.

## Contents

- [Selection rules](#selection-rules)
- [Groups and relevance selection](#groups-and-relevance-selection)
- [Individual review IDs](#individual-review-ids)
- [Examples](#examples)
- [Compatibility with existing prompts](#compatibility-with-existing-prompts)

## Selection rules

1. Accept `reviews` as a list of strings. An explicit `reviews: []` selects the default audit (C1–C6, Behavioral Expectations & Variability, and FL-01–FL-05) without additional optional reviews. Omission has the same default unless a legacy-only or unambiguous natural-language request selects additional reviews. `functional-layers` is a redundant compatibility alias; deduplicate it against the default. This baseline cannot be disabled through review selectors. A scalar, unknown ID, unsupported selector or contradictory explicit request is a selection error: identify it and suggest supported values before optional review work. Do not silently drop it, broaden scope or claim the requested review is complete.
2. Resolve groups, exact IDs and relevance selectors below. Combine their selected entries and remove duplicates. Groups and individual IDs are additive: `reviews: [quality, Q-06]` includes Q-06 once. An individual ID never narrows a group selected in the same list.
3. For `conference:relevant` or `industry:relevant`, first inspect the target and use this index to choose applicable entries. Read the selected family's reference for the chosen questions; do not load unrelated families. State which entries were selected and why. A relevant selector adds entries; it never removes explicit entries or reduces an explicitly selected group. If it adds none, briefly explain; preserve other selections and omit only genuinely empty coverage/source tables.
4. A full group includes all its entries for proportionate consideration, with NOT APPLICABLE where justified. An explicitly selected but inapplicable item remains visible as NOT APPLICABLE. A relevant topic need not produce a defect. Never manufacture findings to fill a selected group.
5. Render default functional-layer coverage and selected optional entries in their existing canonical order: optional Q questions, all five default functional layers, selected focused conference lenses and readings, selected resource efficiency and readings, then selected industry entries and readings. Keep all default and optional coverage inside existing report Section 2; briefly identify the resolved scope in Section 1. Cross-mappings to other questions do not activate those questions.
6. Consolidate the same underlying concern into one existing F-xx (Cx) finding across all selected perspectives. Selection deduplication and finding deduplication are separate obligations. Multiple perspectives are not independent runtime verification.

These are invocation instructions for the skill, not a new executable parser, workflow engine or permission mechanism. Unambiguous natural-language requests such as “include the five functional layers” map to the same selections. An ordinary “full audit” does not silently mean every optional review.

## Groups and relevance selection

| Selector | Scope | Reference (functional layers always loaded) |
| --- | --- | --- |
| `quality` | All ten Q-01–Q-10 questions. | [Quality questions](quality-review-questions.md) |
| `functional-layers` (compatibility only) | All five FL-01–FL-05 perspectives are always included; the alias adds no extra coverage. Individual FL IDs are coverage identifiers, not separate selectors. | [Functional layers](functional-layer-review.md) |
| `conference` | All five focused lenses listed below, retaining their conference sources. | [Focused lenses](review-lenses.md) |
| `industry` | All fifteen framework, specification and practice entries listed below. | [Industry entries](industry-framework-review-lenses.md) |
| `conference:relevant` | Only target-relevant entries from the five focused lenses. | [Focused lenses](review-lenses.md) |
| `industry:relevant` | Only target-relevant entries from the fifteen industry entries. | [Industry entries](industry-framework-review-lenses.md) |

No global `all`, `auto` or `relevant` selector is defined. Source categories organize the catalog; select an individual item directly without another enable flag. Existing exact IDs are globally unique.

## Individual review IDs

### Quality questions

| ID | Topic |
| --- | --- |
| `Q-01` | Purpose & boundaries |
| `Q-02` | Activation & discovery |
| `Q-03` | Structure, inputs & dependencies |
| `Q-04` | Workflow & orchestration |
| `Q-05` | Contracts & outputs |
| `Q-06` | Context & trust |
| `Q-07` | Permissions & effects |
| `Q-08` | Failure & stop behavior |
| `Q-09` | Evals & observability |
| `Q-10` | Lifecycle & portability |

### Focused review lenses

| ID | Topic |
| --- | --- |
| `context-engineering` | Source authority, provenance, trust and context exchange |
| `security-and-trust` | Permissions, delegation, approval and enforcement |
| `reliability-and-workflow` | Proceed/stop conditions, failed handoffs, escalation and coordination |
| `evaluation-and-observability` | Evaluation evidence, traces, outcomes and resource claims |
| `lifecycle-and-portability` | Ownership, versions, canonical instructions and host compatibility |

### Resource efficiency

| ID | Topic and reference |
| --- | --- |
| `resource-efficiency` | Avoidable resource demand across context, responsibilities, execution, outputs, reuse, stopping, correction and quality evidence. Read [Resource Efficiency Review](resource-efficiency-review.md) only when selected. |

This is one independent review informed by AAIA and primary engineering guidance. It is not part of `conference`, `conference:relevant`, `industry` or `industry:relevant`; those groups retain their existing membership. It covers all eight RE-Q01–RE-Q08 questions proportionately. Those IDs are coverage labels, not selectors or a new findings system. Selecting this review does not invoke the separate Resource Efficiency skill. An unambiguous request to include a resource-efficiency review selects this ID under the same natural-language rules as other optional reviews.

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
| `design-by-contract` | Prerequisites, guarantees, invariants and failure obligations |
| `workflow-patterns` | Sequencing, routing, parallel work and dependencies |
| `degrees-of-freedom` | Task-appropriate constraints and permitted variability |
| `runtime-guardrails` | Written restrictions, inspected controls and violation responses |
| `evaluation-driven-development` | Representative cases, baselines and regression criteria |
| `contract-versioning` | Consumer dependencies and compatibility across revisions |

## Examples

Broad review:

```yaml
reviews: [quality]
```

Focused review across categories:

```yaml
reviews: [Q-06, context-engineering, design-by-contract]
```

Focused resource review, usable for one skill or a collection:

```yaml
reviews: [resource-efficiency]
```

Combine independent perspectives:

```yaml
reviews: [quality, resource-efficiency]
```

Explicit selection plus applicable industry perspectives:

```yaml
reviews: [runtime-guardrails, "industry:relevant"]
```

## Compatibility with existing prompts

Keep the following legacy options as compatibility aliases. Teach `reviews` in new examples. Normalize legacy options only when the `reviews` key is absent; supplying that key together with any legacy selector is a selection conflict, including `reviews: []` or legacy `off` values. Report the conflicting keys and request one selection format; do not guess precedence or run optional reviews. This rule does not apply to ordinary prose that consistently explains a selection.

| Legacy-only input | Equivalent selection |
| --- | --- |
| `quality_review: on` | `reviews: [quality]` |
| `quality_questions: Q-06,Q-07` or a list of Q IDs | `reviews: [Q-06, Q-07]` |
| `functional_layer_review: on` or `off` | No change to the default: all five layers are included. For legacy `off`, explain that functional-layer coverage is now baseline. |
| `review_lenses: context-engineering` or a list of lens IDs | `reviews: [context-engineering]` or the supplied lens IDs |
| `review_lenses: relevant` | `reviews: ["conference:relevant"]` |
| `industry_framework_review: on` | `reviews: [industry]` |
| `industry_framework_review: relevant` | `reviews: ["industry:relevant"]` |
| `industry_frameworks: [design-by-contract, runtime-guardrails]` | `reviews: [design-by-contract, runtime-guardrails]` |
| Other legacy `off`, `review_lenses: none`, or an empty legacy subset | No additional entries from that option; the default audit remains included. |

For legacy-only requests, an explicit `quality_questions` subset takes precedence over `quality_review` within that family; an explicit `industry_frameworks` subset takes precedence over `industry_framework_review` within its family. An explicitly empty subset selects none from that family. Other families still combine. Validate every supplied legacy selector/value and family-specific ID; unsupported values remain errors, even if another legacy setting would take precedence. Do not accept `review_lenses: on` as an undocumented whole-catalog alias.

After normalization, apply the same selection, loading, ordering and deduplication rules as `reviews`. Briefly show the normalized selection when helpful; do not repeat this compatibility table in an audit report. These aliases belong to this Stage 2 audit; this change does not redefine options on Skill Contract Design or other skills.
