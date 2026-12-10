# Skill Responsibility & Overlap Audit

A focused, **read-only Stage 2 investigation skill** for clarifying responsibilities before writing integration contracts. Works with one skill or any set of skills in a repository-aware coding agent.

## Communication style

Use [Senior Engineer → Junior Developer Communication Guideline](../../docs/senior-engineer-mentoring-communication.md) for clear, evidence-based explanation of significant findings. The audit's `SKILL.md` simply references this guideline and retains only the task-specific formatting and evidence boundaries. The referenced file must be accessible to the agent. This is a communication approach, not a separate teaching skill or extra audit step.

## What it produces

1. Individual reviews of the same **six considerations**: Inputs, Responsibilities, Outputs, Handoffs, Boundaries and Feedback. The first three receive deeper analysis; the last three identify future design questions.
2. **Side-by-side comparisons** with matching compact C1–C3 and C4–C6 tables; each cell has only a short observation and F-xx pointer. Significant **Finding, Evidence, Assessment, Why, Recommendation** fields are shown on **separate Markdown bullet lines immediately beneath the relevant table**, linked by F-xx.
3. **Optional connection documentation proposals, per affected skill** when Handoffs, Boundaries, or Feedback reveal a material issue. Keep each skill independently usable with complete inputs, workflow and outputs; suggest passing the other skill's result as optional context only, never as an automatic invocation.
4. Evidence-backed classification of legitimate shared behavior, complementary roles, duplication, conflicts and unclear ownership.
5. **Optional coordinator assessment** when multiple skills have a material combined-workflow routing, sequencing, context or feedback problem. Explain why a separate coordinator is needed—or why optional handoff docs and copyable prompts are enough.
6. Missing responsibilities/gaps, High/Medium/Low recommendations, and questions for human review.

Assessment labels describe preliminary engineering judgment, not evidence certainty, High/Medium/Low priority or approval. **KEEP** is a useful no-change result; **VERIFY** means collect evidence before proposing a fix. The final recommendations reference the F-xx identifiers inside the consideration rows without repeating every explanation.

When a meaningful issue comes from ambiguous instructions, its **Current wording, Concern, Recommended wording — PROPOSED** appear on **separate Markdown bullet lines** in the same F-xx note directly below the relevant comparison table. That makes the text readable without putting long quotes in table cells. It is optional, not a seventh consideration or another stage.

It does **not** decide the future architecture, draft contracts, execute skills, run evaluations, make repository edits, or mark recommendations as approved.

## Optional broader reviews — opt in

The **default** remains the established six-consideration, four-step, seven-section audit. It does not load extra questions or generate a new quality checklist.

- **Ten questions:** `quality_review: on` asks Q-01–Q-10, using [quality-review-questions.md](references/quality-review-questions.md); `quality_questions: Q-06,Q-07` reviews only those Qs. Coverage is an optional **side-by-side table** within report Section 2, displaying **every selected question's complete wording**, each skill's status and evidence, and any related F-xx (Cx) findings. Significant questions use the **same** existing F-xx finding format instead of a second findings system.
- **Five functional layers:** `functional_layer_review: on` adds an independent review of Persona, Tools & Actions, Reasoning & Planning, Knowledge & Memory, and Evaluation & Feedback using [functional-layer-review.md](references/functional-layer-review.md). Revisit target evidence after C1–C6 and any requested Q review; attribute responsibilities to the skill, tool, harness, human or other component as applicable. Report the five questions, statuses, ownership and evidence in Section 2, sharing existing F-xx (Cx) findings rather than duplicating them. Off by default; it does not activate other review options or execute tests.
- **Conference-derived lenses:** `review_lenses: [context-engineering, security-and-trust]` selects named perspectives and `review_lenses: relevant` selects only applicable ones. Existing five lenses now include questions on source authority, unnecessary context transfer, delegation, handoff states, coordinator responsibility, actionable findings, instruction drift and portability. The Section 2 **Review Lens Coverage** table retains direct inspected-skill evidence and existing **F-xx (Cx)** links. A lens-only review does not turn on Q-01–Q-10.
- **Conference sources:** Lens-enabled reports now include a **Conference Sources & Further Reading** table right after Review Lens Coverage, with session topic, title, speaker, direct PDF link and matched YouTube link when available. These readings explain the review lenses, not the audited skill's observed behavior.
- **Combined reviews:** Within Section 2, show C1–C6 findings, core Behavioral Expectations & Variability, optional Quality Review Coverage, optional Functional Layer Review Coverage, optional conference Review Lens Coverage and its source table, then optional industry coverage and sources in that order. Reuse F-xx (Cx) and never infer runtime enforcement or passing evals from instructions alone.

**Industry framework review (independent optional perspective):** [Industry Framework Review Lenses](references/industry-framework-review-lenses.md) supplements the core audit with **ISO/IEC 25010:2023**, **AWS Well-Architected Agentic AI Lens**, **NIST AI RMF**, **CMU SEI ATAM**, and **OWASP Agentic Top 10 (2026)**. These are different kinds of industry references, not five formal certification standards.

- `industry_framework_review: relevant` — select the smallest source-justified set and explain selection.
- `industry_framework_review: on` — consider all five briefly, marking inapplicable categories.
- `industry_frameworks: [aws-agentic-ai-lens, cmu-sei-atam]` — select only the named framework IDs.
- Without this parameter the new reference and tables stay **off**; it does not trigger Q, functional-layer or conference review automatically.

**Report output:** Section 2 includes **Industry Framework Review Coverage** after the other optional reviews if requested, then **Official Industry Framework Sources & Further Reading** with type, publisher/version, topic and direct official links. Issues point back to existing **F-xx (Cx)** source-backed findings; no extra certification verdict, test run or Stage 3 contract is implied.

```text
Use skill-responsibility-overlap-audit on:
- PRD Development
- Refine Requirements

industry_framework_review: relevant
```

**Stage 3 / Stage 5 preparation:** Section 7 can include brief contract questions and proposed `Given / When / Then` validation candidates, explicitly **NOT EXECUTED**. Designing contracts and running evals remain separate activities.

```text
Use skill-responsibility-overlap-audit on skills/first-skill and skills/second-skill.
quality_review: on
functional_layer_review: on
review_lenses: [context-engineering, evaluation-and-observability]
Keep the core report layout; do not edit source files or run evaluations.
```

## Handoffs: evidence limitations versus findings

Stage 2 distinguishes documented handoff instructions from observed execution. **Absent traces alone are a scope limitation**, not a defect, mandatory F-xx VERIFY, or reason to add a coordinator. Mention the limitation once in the Executive Summary.

Use KEEP for a meaningful, clearly documented safeguard; CLARIFY/REVISE for actual wording or responsibility ambiguity; VERIFY for unsupported explicit automatic-execution claims, user-requested assurance or a concrete material security/approval/reliability risk. Any VERIFY should identify specific evidence to inspect later under authorization, not claim that execution failed.

## Example invocation

```text
Use skill-responsibility-overlap-audit on:
- skills/first-skill
- skills/second-skill
- skills/third-skill

Goal: identify responsibilities, overlaps, and missing ownership
before integration design.

Use direct file/line evidence and show comparisons side by side.
Do not make edits or draft integration contracts.
```

An optional workflow description or harness name helps explain which handoffs matter, but neither is required. Supply commit/branch revisions when reproducibility matters.

## How to interpret overlap

- **Shared input:** two skills read the same requirements for different reasons. Often healthy.
- **Duplicated decision:** both independently claim the final authority on the same requirement. May create conflicting results.
- **Handoff gap:** a skill expects information no preceding skill promises to produce.
- **Unverified:** the evidence does not establish a capability or missing capability. A documented promise alone is not runtime proof.

## Optional connections preserve standalone skills

Suppose one skill produces a product brief and another refines requirements. **Illustrative only:** either skill may be run on its own from its supported inputs. If a brief already exists, a human may pass it to refinement as useful context. Refinement can suggest changes to the brief, but does not silently revise it; the brief's owner reviews any proposed updates. Neither skill must invoke or automatically run the other.

When the audit finds handoff, boundary, or feedback issues, it may recommend **wording for each affected skill** under five labels: *Standalone use*, *Optional handoff*, *Responsibilities*, *Boundaries*, and *Feedback*. These are **proposals for human review**, not edits to the audited skills or formal contracts.

If inspection shows a skill actually requires a partner's output, the report must **not** pretend it already supports standalone use. Changing a documented required dependency would be a separate design decision. Security or authorization rules may also require enforcement beyond documentation.

### Stage 2 focuses on cleaning up skill responsibilities

The audit identifies missing, overlapping or ambiguous responsibilities, inputs, outputs, boundaries, and feedback. It may propose concise wording for an affected skill when a finding justifies it. If the connection is future work, label it **PLANNED / PROPOSED — NOT IMPLEMENTED**. Keep standalone behavior and human ownership intact.

**Defer integration design to Stage 3.** Do not decide handoff filenames, folder structure, file placement, links, new reference artifacts or interaction patterns in the audit. Existing paths may be cited as evidence, not as a proposed layout. [Skill Contract Design](../skill-contract-design/SKILL.md) designs those details; Stage 4 implements the approved plan. No target files are edited by the audit itself.

### When to recommend an optional coordinator skill

The audit now checks **whether multiple skills need more than an optional handoff**. A missing field or unclear ownership by itself doesn't justify a new coordinator.

- **NOT NEEDED:** Each skill's own handoff instructions plus copyable next-step prompts are enough.
- **OPTIONAL COORDINATOR RECOMMENDED:** A requested combined workflow repeatedly needs to select a starting skill, sequence stages, retain source/requirement IDs and revisions, manage human-reviewed returns, or report the end-to-end result. Explain why that work should be owned in one optional entry-point skill rather than spread across the individual skills.
- **DEFER / UNVERIFIED:** The coordination need, supporting source evidence or host execution capability is unclear.

When warranted, the audit may identify a separate optional coordination responsibility: choosing where to start, preserving context, presenting next actions and routing proposed updates to their owners. It **must not** take over the individual skills' decisions or remove their standalone invocation. Compare with the simpler manual/copyable-prompt route. Defer the specific pattern, entry-point filename, directory and contract to Stage 3. The audit **does not create the coordinator** or claim Markdown alone guarantees runtime dispatch.

## How this differs from other DotSkills skills

- **This skill:** investigates current responsibilities and gaps, with optional broader Q/lens review and proposed next-stage questions; stops before integration design.
- **[Skill Contract Design](../skill-contract-design/SKILL.md):** separate Stage 3 individual and integration contract design and human-reviewed proposals. Q-01–Q-10 remain available in this Stage 2 skill as an optional review.
- **[Evaluate Skill](../evaluate-skill/SKILL.md):** guided evaluations and evidence-based skill improvements, where an authorized runner exists.
- **[Profile Agent Workflow](../profile-agent-workflow/SKILL.md):** read-only analysis of dispatch and resource traces against approved routing rules.

The smaller scope is deliberate: first investigate **who owns what**, then address **how skills communicate and what they guarantee** in a separate design stage.

## Files

- [SKILL.md](SKILL.md) — installable skill instructions.
- [Report template](references/report-template.md) — aligned comparison layout.
- [Quality Review Questions](references/quality-review-questions.md) — optional Q-01–Q-10.
- [Five Functional Layers Review](references/functional-layer-review.md) — optional FL-01–FL-05, adapted from *AI Agents in Action, Second Edition*.
- [Conference Review Lenses](references/review-lenses.md) — optional AGNTCon/MCPCon perspectives.
- [Industry Framework Review Lenses](references/industry-framework-review-lenses.md) — optional industry framework analysis and official sources.
- [Evaluation cases](evals/evals.json) — static expected-behavior cases; not evidence of an evaluation run.

DotSkills catalog registration makes the skill discoverable; it is not automatically installed in Codex, ChatGPT, or another harness. Check that environment's packaging and available tools.
