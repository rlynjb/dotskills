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

## Optional reviews — one selector

Use a `reviews` list to select groups, individual questions or named lenses. Omit it or use `reviews: []` for the core six-consideration, four-step, seven-section audit, including **Behavioral Expectations & Variability**.

| Value in `reviews` | What it adds |
| --- | --- |
| `quality` | All ten [quality questions](references/quality-review-questions.md), Q-01–Q-10. |
| `functional-layers` | All five [AAIA functional-layer perspectives](references/functional-layer-review.md): Persona, Tools & Actions, Reasoning & Planning, Knowledge & Memory, Evaluation & Feedback. |
| `conference` | All five [conference-derived lenses](references/review-lenses.md). |
| `resource-efficiency` | Eight [resource-efficiency screening questions](references/resource-efficiency-review.md), selected independently of the other groups. |
| `industry` | All fifteen [industry-framework and engineering-practice entries](references/industry-framework-review-lenses.md), considered proportionately. |
| `conference:relevant` or `industry:relevant` | Select applicable entries from the specified catalog and explain why. |
| An individual ID | Include exactly that question, lens or framework/practice, such as `Q-06`, `context-engineering` or `design-by-contract`. |

**Common review:**

```text
Use skill-responsibility-overlap-audit on skills/first-skill and skills/second-skill.
reviews: [quality, functional-layers]
```

**Focused review:**

```text
Use skill-responsibility-overlap-audit on skills/first-skill.
reviews: [Q-06, context-engineering, design-by-contract]
```

**Resource-efficiency screening:**

```text
Use skill-responsibility-overlap-audit on skills/first-skill.
reviews: [resource-efficiency]
```

This review examines whether documented context, computation, outputs, handoffs and execution limits are proportionate to the required outcome. Its eight questions connect resource demand to responsibility, quality and evidence; shorter prompts or cheaper models are not automatically improvements. `RE-Q01`–`RE-Q08` identify coverage inside the report, not individual selectors. Select the complete lens with `resource-efficiency`; it can also be combined with other reviews.

**Select applicable industry guidance:**

```text
Use skill-responsibility-overlap-audit on:
- PRD Development
- Refine Requirements

reviews: [functional-layers, industry:relevant]
```

Selections combine and duplicates count once. `reviews: [quality, Q-06]` includes Q-06 once; a named entry stays selected even if a combined `:relevant` selector adds no entries. The five functional layers are selected as a group. Consult the [review catalog](references/review-catalog.md) for all supported selectors, selection rules and examples. Unsupported values or mixed old/new syntax produce a selection error rather than silently changing scope.

**Compatibility:** Existing flags remain accepted only when `reviews` is absent. Use one syntax per request; the [compatibility mapping](references/review-catalog.md#compatibility-with-existing-prompts) preserves saved prompts without adding separate public switches to new examples.

**Report output:** Record the resolved review scope in the existing report. Within Section 2, keep C1–C6 findings, core Behavioral Expectations & Variability, then selected quality, functional-layer, conference, resource-efficiency and industry coverage in that order. Resource Efficiency Review Coverage and Resource Efficiency Sources & Further Reading follow the conference coverage/readings and precede industry coverage/readings. Use the complete selected questions and source evidence, and reuse the same F-xx (Cx) for shared concerns. Attribute capabilities to the skill, tool, harness, human or other component as applicable; every skill need not implement all five functional layers.

Conference coverage includes relevant session titles, speakers, direct PDFs and matched YouTube links when available. Resource-efficiency coverage includes AAIA and official engineering references. Industry coverage includes official sources with their type, publisher/version and topic. Learning sources explain the questions; inspected skill files and genuine supplied results support findings. Load detailed references only for selected families, and omit unselected coverage and source tables.

**Stage 3 / Stage 5 preparation:** Section 7 can include grounded contract questions and proposed `Given / When / Then` validation candidates, explicitly **NOT EXECUTED**. Selecting reviews does not authorize edits, invoke other skills, finalize contracts or run evaluations.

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

- **This skill:** investigates current responsibilities and gaps, including optional resource-efficiency design screening. It proposes source-backed follow-up questions; without runtime evidence it does not claim measured usage or savings.
- **[Skill Contract Design](../skill-contract-design/SKILL.md):** separate Stage 3 individual and integration contract design and human-reviewed proposals. Q-01–Q-10 remain available in this Stage 2 skill as an optional review.
- **[Resource Efficiency](../resource-efficiency/SKILL.md):** detailed resource assessment, budget planning, optimization proposals and interpretation of supplied cost/quality comparisons.
- **[Evaluate Skill](../evaluate-skill/SKILL.md):** separately authorized behavioral and quality evaluations and evidence-based skill improvements, where a suitable runner exists.
- **[Profile Agent Workflow](../profile-agent-workflow/SKILL.md):** read-only analysis of supplied dispatch and resource traces against approved routing rules.

These are optional handoffs with independent owners; the audit does not invoke these skills automatically.

The smaller scope is deliberate: first investigate **who owns what**, then address **how skills communicate and what they guarantee** in a separate design stage.

## Files

- [SKILL.md](SKILL.md) — installable skill instructions.
- [Review catalog](references/review-catalog.md) — unified `reviews` selection, complete selector index and compatibility aliases.
- [Report template](references/report-template.md) — aligned comparison layout.
- [Quality Review Questions](references/quality-review-questions.md) — optional Q-01–Q-10.
- [Five Functional Layers Review](references/functional-layer-review.md) — optional FL-01–FL-05, adapted from *AI Agents in Action, Second Edition*.
- [Conference Review Lenses](references/review-lenses.md) — optional AGNTCon/MCPCon perspectives.
- [Resource Efficiency Review](references/resource-efficiency-review.md) — optional design screening with eight coverage questions, AAIA and official engineering references.
- [Industry Framework Review Lenses](references/industry-framework-review-lenses.md) — optional industry framework analysis and official sources.
- [Evaluation cases](evals/evals.json) — static expected-behavior cases; not evidence of an evaluation run.

DotSkills catalog registration makes the skill discoverable; it is not automatically installed in Codex, ChatGPT, or another harness. Check that environment's packaging and available tools.
