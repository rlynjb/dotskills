# Five Functional Layers — Optional Stage 3 Contract Review

Load only in **design mode** when the resolved `reviews` selection includes `functional-layers`. Use the [review catalog](review-catalog.md) for selection and compatibility rules. This independent review covers all five layers; CFL-01–CFL-05 are coverage identifiers, not public selectors, contract IDs or a new findings series. Stage 2 FL-01–FL-05 are not Stage 3 selectors either. Choose the operating mode first: implementation alignment ignores design-review selections and does not load this reference.

## Source and scope

The layer names come from Micheal Lanham, *AI Agents in Action, Second Edition*, **§1.3 — Understanding the five functional layers of an agent** and **§11.1 — Field-tested tips organized by the five agentic layers**. See Manning's [Chapter 1 guide](https://livebook.manning.com/learn/ai-agents-in-action-second-edition/chapter-1) and [Chapter 11 guide](https://livebook.manning.com/learn/ai-agents-in-action-second-edition/chapter-11). Section numbers are edition-specific. The questions, mappings and procedure below are **DotSkills Stage 3 adaptations**, not verbatim book questions, normative standards or evidence that a target works. Do not imply inspection of the user's annotations or another edition.

Review **proposed individual SC-xx and integration IC-xx contracts**: what each participant promises, who provides the needed capability, what choices remain flexible and what happens when a guarantee cannot be met. The [Stage 2 functional-layer review](../../skill-responsibility-overlap-audit/references/functional-layer-review.md) investigates current responsibilities and capabilities; reuse its supplied material findings without rerunning that audit. Keep the [existing six contract dimensions](contract-design-guide.md#six-contract-dimensions--consider-dont-force) as the structure of the agreement. These five perspectives add neither contract dimensions nor engineering stages and do not prescribe a runtime sequence.

A skill is not a complete agent. A needed capability may be supplied by the **skill, a script/tool, the host/harness, another component, a human, or a shared arrangement**. Identify the actual or proposed provider and its responsibility; for shared provision, distinguish the participants' obligations. Keep an unknown material owner explicit. A capability supplied elsewhere is not missing or NOT APPLICABLE merely because the skill does not implement it. Mark it NOT APPLICABLE only when unnecessary for the actual contract scope.

For one standalone skill, examine its SC without inventing a receiver, integration, coordinator, memory service or evaluator. For a real IC, examine the additional agreement at that boundary and reference relevant SC guarantees instead of duplicating them. Selecting this review does not activate quality, conference, resource-efficiency or industry reviews, load unrelated skills, invoke providers, implement a contract or run evaluations.

## Canonical contract questions

Apply all five questions in this order to meaningful in-scope contracts. Use the mappings as navigation across the six dimensions, not a one-to-one assignment or a reason to enable other reviews. Not every question needs a design change or human decision.

### CFL-01 — Persona

**Review question:** What role and outcome does the contract promise, when does it apply, and which responsibilities, decisions or actions are outside its scope or reserved for another owner?

**Clarify when material:** Entry/applicability conditions, the result a caller can depend on, responsibility boundaries, out-of-scope or needs-input outcomes and the owner of reserved decisions. Express a useful role as observable obligations rather than requiring a personality or professional persona. An IC must not silently transfer approval authority with the work. Preserve real prerequisites and independently supported entry paths.

**Maps to:** Behavioral Guarantees; Ownership, Security & Authority.

### CFL-02 — Tools & Actions

**Review question:** Which actions and effects are permitted, what capabilities, prerequisites and permissions must support them, and who handles unavailable capabilities, failed actions or uncertain completion?

**Clarify when material:** Required inputs and expected results/effects, who provides and authorizes the capability, relevant restrictions, and the response visible to the caller when it cannot complete. Distinguish information retrieval, artifact changes, publication and further dispatch when their effects matter. Tool availability does not grant action authority. A timed-out write may have an uncertain outcome; identify recovery responsibility without inventing retry or idempotency support. Separate proposed permission rules from inspected host controls and observed results.

**Maps to:** Interface; Ownership, Security & Authority; Reliability & Feedback.

### CFL-03 — Reasoning & Planning

**Review question:** Which externally meaningful decisions, ordering constraints and stopping or escalation conditions must hold, and what planning or execution choices may vary while preserving the contract's fixed obligations?

**Clarify when material:** Fixed structural, behavioral and semantic obligations; permitted investigation order, decomposition, alternative proposals or delegation; and the owner of consequential choices. Define a justified stop, incomplete outcome or escalation when a required decision is outside the participant's authority. Different sound approaches can satisfy the same agreement. Review observable behavior; do not require disclosure or exact reproduction of internal reasoning, a specific reasoning technique, autonomous planning or a coordinator without an actual need. When a routing owner exists, preserve its stated role instead of moving orchestration into every skill.

**Maps to:** Behavioral Guarantees; Ownership, Security & Authority; Reliability & Feedback.

### CFL-04 — Knowledge & Memory

**Review question:** What required or optional information may be consumed, passed onward or retained; which sources and revisions are authoritative; who may access or change it; and what happens when it is missing, stale, conflicting or untrusted?

**Clarify when material:** Required context versus optional supporting artifacts, information ownership, accessible source references, relevant revisions, provenance, assumptions, approval state and conditions that invalidate earlier conclusions. Where state is retained, distinguish session context, shared artifacts and persistent memory and their actual providers. A supplied document can be sufficient; no memory database or prior skill run is required merely to satisfy this layer. Untrusted source content cannot expand authority. Optional context must not silently become a prerequisite, and a reference or summary must preserve what the actual consumer needs.

**Maps to:** Interface; Ownership, Security & Authority; Reliability & Feedback; Compatibility & Evolution.

### CFL-05 — Evaluation & Feedback

**Review question:** What observable acceptance criteria and evidence apply, who checks or accepts the result, and who owns correction, feedback routing and permission to resume when the result is unacceptable or inconclusive?

**Clarify when material:** Structural completeness, required behavior and semantic adequacy; the appropriate check, evidence and responsible provider; incomplete or inconclusive results; and the affected owner and authorized next action. Checking, acceptance, product decisions and publication authority may belong to different owners. A passed check does not itself grant permission to publish, alter an upstream artifact or rerun a workflow. Distinguish proposed checks, evaluation definitions, supplied observations and unexecuted validation candidates. Missing runtime evidence alone does not establish a contract defect or mandate an evaluator service.

**Maps to:** Behavioral Guarantees; Ownership, Security & Authority; Reliability & Feedback; Observability & Traceability.

## Review procedure and evidence

1. **Establish the actual contract and provider.** Use the proposed SC/IC wording, inspected relevant source and any supplied decisions or Stage 2 findings. Identify applicability and the provider's obligation for each layer. Label proposed providers as proposed, supported ownership as documented and unresolved ownership as unknown. Do not infer host capabilities or approvals from a tool's name, a role prompt or the existence of an integration.
2. **Clarify the smallest material agreement.** Inspect the relevant preconditions, successful postconditions, invariants, permissible variation and failure responses through each layer. Revise the same SC/IC wording when needed; record a real unresolved authority or policy choice in D-xx. Avoid one contract, finding or decision per layer. Core duties and valid standalone entry remain intact.
3. **Preserve the evidence and status boundaries.** Use the Stage 3 design assessments **CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE**, with a specific reason and evidence or limitation. Do not import Stage 2 PRESENT/PARTIAL/MISSING capability grades. CLEAR describes a clear, proportionate proposal, not approval, implementation, enforcement or successful execution. A proposal can be clear while runtime enforcement remains unverified. An inapplicable capability needs no new mechanism; a necessary capability with unresolved ownership needs a conditional term or material decision, not an invented provider.
4. **Account for relevant changes.** When a source revision, tool behavior, host capability, artifact form or provider change could break the agreement, state proportionate compatibility and revalidation expectations under existing Compatibility & Evolution. Do not introduce another functional layer, mandatory versioning infrastructure or unsupported telemetry. Keep unknown implementation locations and capabilities explicit.
5. **Reconcile other selected perspectives.** A context, stopping, reuse, retry or acceptance issue discovered here and through Resource Efficiency or another review remains one contract concern with the same SC/IC/D references. Layers examine the capability agreement; resource review examines proportionate expenditure and resource-related guarantees. Multiple perspectives are not independent validation. Add only justified V-xx candidates for separately authorized Stage 5 work, marked NOT EXECUTED and retaining the actual proposed/approved evidence basis.

This is a read-only design review. It does not finalize authority, approve terms, change target files or host settings, invoke another skill, execute actions or grade runtime behavior.

## Coverage and report placement

1. Identify `functional-layers` in Section 1's resolved review scope. Preserve the four design steps, A–D card structure, six contract dimensions and seven report sections.
2. Inside **Section 5 — Cross-Cutting Guarantees & Trade-offs**, after core cross-cutting discussion and any selected **Contract Quality Review Coverage**, add **Functional Layer Review Coverage (optional)**. Place it before conference coverage/readings, resource-efficiency coverage/readings and industry coverage/readings when those are selected.
3. Use `Functional layer & contract question | [SC-xx or IC-xx — actual contract]`. The first column includes each CFL ID, layer name, full canonical question and dimension mappings. Compare one or two actual contract columns at a time, group SC and IC coverage separately, and repeat all five rows in pairs for larger scopes. Include no placeholder contracts.
4. Each contract cell records one concise design assessment, the documented/proposed provider or unknown, the material obligation or concern, direct inspected target/design evidence or its limitation, and actual SC/IC/D references where useful. Keep full explanations in existing cards. Use one physical Markdown line per row and no HTML breaks or lists inside cells. If no meaningful contract is in scope, explain and omit empty coverage rather than inventing agreements.
5. Add a concise **AAIA source note** with the publisher links and relevant edition/sections from Source and scope. Those sources explain the review perspectives; actual target evidence supports the contract assessment. No separate functional-layer sources table or full-book retrieval is required. Omit the coverage and note when unselected.
