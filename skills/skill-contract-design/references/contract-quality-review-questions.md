# Contract Quality Review Questions — CQ-01–CQ-06

**Optional reference for `skill-contract-design` (Stage 3).** These questions review the **design quality of proposed individual and integration contracts**, not the overall quality of underlying skills (Stage 2 Q-01–Q-10) or actual runtime behavior (Stage 5). They do not create six mandatory contracts or new engineering stages.

Load only in **design mode**, when the resolved `reviews` selection includes `quality` or individual CQ IDs. Select the operating mode before resolving reviews; alignment mode ignores design-review selectors and does not load this reference or the catalog. In design mode, use the [review catalog](review-catalog.md) for selection rules and [compatibility with existing prompts](review-catalog.md#compatibility-with-existing-prompts).

**Source:** The six questions preserve the wording proposed in the Stage 3 discussion. The mappings and evidence prompts are explanatory design-review guidance, not independent standards.

## Canonical six questions

- **CQ-01 — Interface Clarity:** Are required and optional information clearly distinguished?
- **CQ-02 — Behavioral Guarantees:** Are preconditions, postconditions, and invariants clear and necessary?
- **CQ-03 — Ownership & Authority:** Are decision owners, permissions, and human approval boundaries explicit?
- **CQ-04 — Reliability & Feedback:** Are important failure conditions and feedback responsibilities defined?
- **CQ-05 — Evidence & Traceability:** Can contract decisions be traced to source evidence and Stage 2 findings?
- **CQ-06 — Compatibility & Flexibility:** Does the contract preserve standalone skill behavior without unnecessary coupling?

## Mapping to the six contract dimensions

### CQ-01 — Interface Clarity

- **Question:** Are required and optional information clearly distinguished?
- **Maps to:** Interface.
- **Inspect:** Check the handoff trigger and required versus optional context; avoid inventing mandatory dependencies.
- **Evidence:** SC-xx/IC-xx interface; producer/consumer source.
- **Boundary:** Assess the proposed contract, not actual implementation or runtime enforcement. Do not add unnecessary requirements merely to satisfy the question.

### CQ-02 — Behavioral Guarantees

- **Question:** Are preconditions, postconditions, and invariants clear and necessary?
- **Maps to:** Behavior.
- **Inspect:** Check what must be true before/after this handoff and what must stay unchanged without constraining internal reasoning.
- **Evidence:** SC-xx/IC-xx behavior, assumptions and source.
- **Boundary:** Assess the proposed contract, not actual implementation or runtime enforcement. Do not add unnecessary requirements merely to satisfy the question.

### CQ-03 — Ownership & Authority

- **Question:** Are decision owners, permissions, and human approval boundaries explicit?
- **Maps to:** Security, authority and trust.
- **Inspect:** Distinguish who proposes from who approves, and instructions from enforced runtime permissions.
- **Evidence:** SC-xx/IC-xx approval terms; D-xx owner decision; inspected source.
- **Boundary:** Assess the proposed contract, not actual implementation or runtime enforcement. Do not add unnecessary requirements merely to satisfy the question.

### CQ-04 — Reliability & Feedback

- **Question:** Are important failure conditions and feedback responsibilities defined?
- **Maps to:** Failure, feedback and fault isolation.
- **Inspect:** Check missing/conflicting information, safe standalone continuation or BLOCKED/NEEDS HUMAN, and return ownership.
- **Evidence:** SC-xx/IC-xx error/feedback terms; owner and source.
- **Boundary:** Assess the proposed contract, not actual implementation or runtime enforcement. Do not add unnecessary requirements merely to satisfy the question.

### CQ-05 — Evidence & Traceability

- **Question:** Can contract decisions be traced to source evidence and Stage 2 findings?
- **Maps to:** Observability and evidence.
- **Inspect:** Require actual inspected source links and supplied F-xx (Cx) if available; don't require or invent a Stage 2 audit.
- **Evidence:** SC-xx/IC-xx source evidence; D-xx links; real Stage 2 F-xx (Cx) when supplied.
- **Boundary:** Assess the proposed contract, not actual implementation or runtime enforcement. Do not add unnecessary requirements merely to satisfy the question.

### CQ-06 — Compatibility & Flexibility

- **Question:** Does the contract preserve standalone skill behavior without unnecessary coupling?
- **Maps to:** Compatibility and evolution.
- **Inspect:** Check independent starting paths, proportional version assumptions and optional rather than mandatory cross-skill context.
- **Evidence:** Each target SKILL.md standalone entry/outputs; SC-xx/IC-xx optional trigger and trade-off.
- **Boundary:** Assess the proposed contract, not actual implementation or runtime enforcement. Do not add unnecessary requirements merely to satisfy the question.

## Optional review and coverage rules

- **Default: off.** `reviews: [quality]` selects all six contract-quality questions; `reviews: [CQ-03, CQ-06]` selects those questions only. These options do not activate Stage 2 Q-01–Q-10.
- **Resolved selection:** expand groups, combine individual IDs and deduplicate; selecting `quality` with `CQ-03` still assesses all six once. Apply the resolved CQ IDs in canonical order against **each actual proposed SC-xx/IC-xx card**. Other review families do not activate CQ questions through cross-references. Do not silently widen or narrow the selection.
- **Output:** Under report **Section 5 — Cross-Cutting Guarantees & Trade-offs**, after its usual concise material considerations and **before Section 6 — Human Decision Ledger**, add **Contract Quality Review Coverage (optional)** as a Markdown comparison table. First column: CQ ID + title + **complete original question text**. Other columns: proposed SC-xx/IC-xx contracts (at most two contract columns per group; for more contracts repeat selected CQ rows). For one contract, use only one contract column. Keep one physical Markdown line per row, no HTML breaks or lists within cells. Any selected functional-layer coverage and AAIA source note follows CQ coverage, then conference coverage/readings, resource-efficiency coverage/readings and industry coverage/readings. If no meaningful contract exists, explain and omit an empty table.
- **Cell assessment:** `CLEAR` (clear and proportional as a **proposal**, not approved); `NEEDS CLARIFICATION` (material ambiguous/overprescriptive design); `NEEDS HUMAN` (unresolved owner/approval design decision); `NOT VERIFIED` (unavailable source or other required design evidence); or `NOT APPLICABLE` (whole criterion genuinely irrelevant). Pair the label with concise evidence/reason.
- **IDs:** Include the actual `SC-xx/IC-xx`, real `D-xx` when a human decision matters, and supplied Stage 2 `F-xx (Cx)` only when it exists. Don't invent a Stage 2 audit or a second issue-ID scheme. Full explanation and proposed wording stay in the existing SC/IC and D cards; the table points to them instead of duplicating.
- **Certainty versus approval:** A source may be DOCUMENTED, an IC is PROPOSED, a D may be unresolved, and enforcement may be UNVERIFIED. A CQ status of `CLEAR` is **not** an APPROVED contract, code implementation, security guarantee or passed evaluation. Don't automatically create Stage 5 tests because ordinary traces were not supplied.
- **Minimality:** Keep standalone capabilities intact, preserve real required safety gates, and avoid forced coordinator adoption, mandatory version systems or excessive schemas. The quality review is a design-check, not a license to make all six dimensions equally detailed.

## Example cell values (illustrative only)

- `CLEAR — IC-01; [documented handoff source]`
- `NEEDS CLARIFICATION — IC-01; optional context described as required; D-01`
- `NEEDS HUMAN — IC-02; D-02 approval authority unresolved; [source]`
- `NOT VERIFIED — IC-01; producer source unavailable`

These are format examples, not actual evaluated skills or approved contracts.

**Mixed contract coverage:** When both individual and integration cards are in scope, group columns by contract type (at most two contract columns per group), retain actual card IDs including legacy IDs, and mark genuinely inapplicable cross-skill questions NOT APPLICABLE rather than inventing a handoff. Keep the original selected questions and mapped evidence; do not duplicate findings or turn this review into a Stage 2 audit.
