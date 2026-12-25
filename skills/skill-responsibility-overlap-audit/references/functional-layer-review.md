# Five Functional Layers — Default Stage 2 Review Lens

Load and apply on every audit, regardless of the `reviews` selection. This bundle covers all five layers; individual FL IDs are not selection options. The former `functional-layers` selector remains a redundant compatibility alias and does not duplicate coverage. Use the [review catalog](review-catalog.md) for additional optional review selection.

## Source and scope

Adapted from Micheal Lanham, *AI Agents in Action, Second Edition* (Manning, 2026), [Chapter 1, §1.3 — Understanding the five functional layers of an agent](https://livebook.manning.com/book/ai-agents-in-action-second-edition/chapter-1/72) and [Chapter 11, §11.1 — Field-tested tips organized by the five agentic layers](https://livebook.manning.com/book/ai-agents-in-action-second-edition/chapter-11/11). These five layer names come from the book; the diagnostic questions, C/Q mappings and coverage procedure below are DotSkills adaptations for read-only skill investigation, not verbatim book questions, a prescribed skill format or a certification standard.

A skill is not a complete agent. The layers describe functional capabilities rather than a required execution sequence. A capability may reside in the skill instructions, a script, an authorized host/harness, another component, a human, or be unnecessary for the task. Do not require all five layers to be implemented inside every skill, or assume a particular host provides a capability without evidence.

## Canonical diagnostic questions

Read the six-consideration (C1–C6) findings and evidence inventory first. Then revisit each accessible target from the following five perspectives in order, using the actual source rather than simply agreeing with the earlier findings. For multi-skill cases consider a relationship only where it materially affects a layer; do not fabricate peers. The C/Q mapping is a navigation aid, not a one-to-one rule or implicit activation of Q review.

### FL-01 — Persona

**Review question:** Is the skill's intended role, objective, activation scope, responsibility and prohibited or out-of-scope behavior clear? Can it identify when a request is outside its capability, when it must defer to a human, and what a successful outcome means?

**Maps to:** C2, C3, C5. Related optional questions: Q-01, Q-02.

### FL-02 — Tools & Actions

**Review question:** Which tools, scripts, integrations or host capabilities does the skill actually require, for what purpose and under whose authority? Are inputs/results, permitted effects, missing dependencies and failures addressed, with documented restrictions distinguished from inspected enforcement?

**Maps to:** C1, C2, C3, C5. Related optional questions: Q-03, Q-07, Q-08.

### FL-03 — Reasoning & Planning

**Review question:** Does the documented procedure provide sufficient guidance to accomplish the goal, including task decomposition when needed, evidence-based decisions, fixed obligations versus permitted reasoning variability, and proportionate stopping or escalation conditions? Do any steps conflict, duplicate another owner or unnecessarily constrain valid approaches?

**Maps to:** C2, C4, C5, C6. Related optional questions: Q-04, Q-05, Q-08.

### FL-04 — Knowledge & Memory

**Review question:** What information is required, retrieved or retained; which sources and revisions are authoritative; and how are missing, contradictory or untrusted context handled? Where applicable, who owns session context, shared artifacts or persistent state, and what information may cross a handoff or be changed?

**Maps to:** C1, C3, C4, C5, C6. Related optional questions: Q-03, Q-06, Q-10.

### FL-05 — Evaluation & Feedback

**Review question:** What documented success criteria, output checks, feedback, correction and escalation responsibilities apply? Who performs them, and what evidence distinguishes written checks, evaluation definitions and genuine observed results? Are material errors or unresolved findings returned to an appropriate owner?

**Maps to:** C2, C3, C5, C6. Related optional questions: Q-05, Q-08, Q-09.

## Procedure and evidence

1. Establish applicability and the responsible provider per layer: skill, script/tool, host/harness, another component, human, shared responsibility, or unknown. Record the actual inspected evidence and any scope limits. Mark a missing layer only when the target's purpose or a real requirement makes it necessary.
2. Re-examine the source using the canonical question, compare against the core C1–C6 and any enabled Q/lens findings, and identify corroborated concerns, materially new concerns, and contradictions or uncertainty. Reusing the same source across multiple perspectives does not make the evidence independent and does not prove behavior.
3. Reconcile by existing F-xx (Cx) and evidence. If multiple questions identify the same source problem, keep one finding with multiple review references. Add a new F-xx under the applicable existing consideration only for a distinct material issue supported by evidence. If review changes an earlier assessment, explain the reason in that finding; do not silently overwrite or invent an issue.
4. Preserve the existing evidence/assessment rules. Distinguish PRESENT, PARTIAL, MISSING, NOT VERIFIED, NOT APPLICABLE and NOT ASSESSED (inaccessible source) in coverage cells. NOT VERIFIED is not automatically a VERIFY recommendation. Lack of a tool, memory subsystem, evaluation runner or autonomous planning capability is not a defect when unnecessary or appropriately owned elsewhere. Do not execute, grade, redesign or impose new contracts.
5. Inside Section 2, after the core **Behavioral Expectations & Variability** view and any selected **Quality Review Coverage**, add **Functional Layer Review Coverage (default)**. Use `Functional layer & diagnostic question | Skill A` for one target, adding a second skill column for two targets; for three or more, repeat the five rows in groups of at most two skill columns. Include all FL-01–FL-05 titles, complete canonical questions and C/Q mappings above, in order. Each skill cell records one concise status from step 4, responsible provider or unknown, direct inspected source/evidence limitation, and existing F-xx (Cx) only when material. Keep one physical Markdown line per row; no HTML breaks, lists in cells or new numbered section. Keep full findings in the core C1–C6 vertical notes. Carry only grounded design questions and materially justified, unexecuted validation candidates into Section 7.

**Source distinction:** The book informs the review questions. Findings about a target must be supported by inspected target evidence or genuine supplied runtime results. Include the publisher links above in the functional-layer coverage heading or a concise source note beneath the table; do not use them as evidence that any particular skill works. Default functional-layer coverage does not activate Q, conference, resource-efficiency or industry reviews.
