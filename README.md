# DotSkills

**DotSkills** is a harness-agnostic library of reusable agent skills for any compatible agent harness.

## Observability

Optional [OpenAI Agents SDK observability proof of concept](observability/README.md): run a synthetic skill smoke test, inspect SDK traces, and feed normalized metadata to Profile Agent Workflow. Skills remain standalone and tracing is opt-in.

## Skill catalog

Skills are grouped by use.

### Workflows

- **Skill:** [product-framing](skills/product-framing/SKILL.md)  
  **Purpose:** Turn product ideas, stakeholder input or existing specs into a proportionate product brief or PRD with outcome measures, scope, sourced FR/NFRs and open decisions.  
  **Core capabilities:** Evidence classification, stable requirement IDs, optional collaborative refinement and readiness-for-refinement handoff. No technical architecture, ticket creation or approval.  
  **What you'll learn:** Product framing, outcome-based success criteria and separating assumptions from approved scope.

- **Skill:** [reazn](skills/reazn/SKILL.md)  
  **Purpose:** Understand an existing system, assess a requested change, or reason about a new design using the same evidence-backed four-step SDI assessment. Verify current behavior, examine design and contract boundaries, and explain trade-offs across software, agent skills, and workflows. Read-only and one-pass; optional `learn: on` adds selective book chapters.  
  **Core capabilities:** Explicit assessment intent; input-agnostic system/subsystem scoping; source-based classification of requirements, observations, proposals and unknowns; stable FR/NFR and decision traceability; optional learning references.  
  **What you'll learn:** Problem framing, separating evidence from assumptions, system design reasoning, interfaces and invariants, and explaining engineering decisions.

- **Skill:** [slice](skills/slice/SKILL.md)  
  **Purpose:** Turn feature requirements or a REAZN assessment into the smallest set of independently testable, vertically sliced delivery outcomes. Draft tracker-agnostic stories with keyed acceptance criteria, optional subtasks or a parent, and explicit dependencies and unresolved decisions—without publishing tickets.  
  **Core capabilities:** Vertical outcome slicing; Story/Task/Subtask classification with slicing rationale; INVEST Story-quality checks; `ST-xx` / `AC-xx` criteria linked to `FR/NFR/D` evidence; proportionate subtasks, dependencies and provisional readiness.  
  **What you'll learn:** Defining independently verifiable delivery boundaries, applying INVEST to Story quality, translating technical assessments into actionable work, and preserving acceptance traceability.

- **Skill:** [sprint-assessment](skills/sprint-assessment/SKILL.md)  
  **Purpose:** Evaluate one or many existing or proposed backlog items for sprint readiness; isolate item-level failures and optionally forecast scope against supplied team capacity.  
  **Core capabilities:** Type-aware readiness, batch coverage, evidence-backed statuses, dependency checks, remediation recommendations and conditional sprint fit. No automatic skill dispatch, Jira writes or binding sprint commitments.  
  **What you'll learn:** Definition of Ready, backlog quality, capacity feasibility and exception-based governance.

- **Skill:** [review-implementation](skills/review-implementation/SKILL.md)  
  **Purpose:** Use **after [reazn](skills/reazn/SKILL.md) and after implementation**, before a merge request. Inspect → Understand → Challenge → Verify the actual changes against requirements, contracts, and risks. A prior REAZN report helps but is not required.  
  **What you'll learn:** Taking ownership of AI-generated or human-written changes, checking design/contract alignment, investigating failure modes, verifying tests, and assessing readiness for human review.

---

### AI-assisted application QA

**Value:** Verify completed frontend and backend changes using actionable test instructions, reproducible execution evidence, and human-in-the-loop validation before merge. These skills are independently callable; the workflow is guidance, not automatic orchestration.

#### Frontend QA

**Workflow:** Implemented change → QA instructions → manual QA and/or Playwright execution → evidence review → targeted revalidation.

- **Skill:** [generate-qa-instructions](skills/generate-qa-instructions/SKILL.md)  
  **Purpose:** Produce actionable frontend QA instructions, acceptance-linked scenarios, human and agent prerequisites, and screenshot checkpoints before execution.  
  **Core capabilities:** Manual/browser ownership, stable QA IDs, expected results, and evidence handoff; no test execution.  
  **What you'll learn:** Test planning, risk-based coverage, acceptance traceability, and human-in-the-loop validation.

- **Skill:** [frontend-visual-qa](skills/frontend-visual-qa/SKILL.md)  
  **Purpose:** Prepare an authorized frontend runtime, execute Playwright browser checks, capture screenshots, and report functional and visual evidence for human review.  
  **Core capabilities:** Runtime readiness, browser assertions, screenshot evidence, blocked-case handling, and optional approved-baseline comparison.  
  **What you'll learn:** Browser automation, visual inspection vs visual regression, reproducible evidence, and QA feedback loops.

#### Backend / API endpoint QA

**Workflow:** New or changed endpoint → select test strategy → generate tests → optional authorized execution → evidence review.

- **Skill:** [api-endpoint-qa](skills/api-endpoint-qa/SKILL.md)  
  **Purpose:** Generate targeted tests for new or changed microservice endpoints, with focused, smoke, and regression modes and optional authorized execution.  
  **Core capabilities:** Project-native HTTP tests, contract assertions, negative and authorization cases, integration coverage where needed, and human run instructions.  
  **What you'll learn:** API functional testing, smoke vs contract/integration coverage, test isolation, and backend evidence.

| Option | Behavior |
| --- | --- |
| `mode: focused` (default) | Targeted functional, API contract, negative, authorization and relevant integration checks. |
| `mode: smoke` | Quick checks of reachability and agreed critical response; not comprehensive verification. |
| `mode: regression` | Verify previously supported behavior or reproduce a known defect. |
| `execution: generate` (default) | Generate test code and human run instructions without executing tests. |
| `execution: run` | Execute explicitly authorized tests in a suitable nonproduction environment and report evidence. |

**Human checkpoint:** Confirm intended behavior, environment and permissions; review actual results and screenshots. Missing evidence remains unverified. No automatic fixes, merge approvals, or baseline updates.

See [AI-assisted application QA — Human-in-the-loop validation](docs/ai-assisted-application-qa.md) for the two frontend skills, independent backend path, handoffs, invocation examples and initial validation candidates.

---

### Study

- **Skill:** [refine-documentation](skills/refine-documentation/SKILL.md)  
  **Purpose:** Clean up existing documents with a minimal editorial pass: remove repetition and jargon without adding facts or losing decisions.  
  **What you'll learn:** Clear editing, information preservation, and concise technical writing.

- **Skill:** [study-mcpa](skills/study-mcpa/SKILL.md)  
  **Purpose:** Study for Linux Foundation MCPA with a selectable topic menu, guided practice, mock questions, and optional hands-on DotSkills MCP Server labs.  
  **What you'll learn:** MCP fundamentals, protocol security, integrations, and hands-on server concepts.

- **Skill:** [track-working-groups](skills/track-working-groups/SKILL.md)  
  **Purpose:** Track public working-group updates, manage group metadata and private checkpoints, and prepare source-backed meeting briefings.  
  **What you'll learn:** Technical governance, working-group processes, and source-backed research.

---

### Skill development and assessment

Skills are ordered by the five-stage engineering workflow. Use the skills independently when appropriate; the sequence is guidance, not automatic orchestration or a mandatory dependency chain.

#### Stage 1 — Architecture

**Value:** Establish a clear direction before investing in implementation, reducing unnecessary complexity, misaligned responsibilities, and costly architectural rework.

Define the problem, workflow, skill boundaries, and high-level flow. No dedicated skill in this category is assigned to this stage.

#### Stage 2 — Investigation and skill cleanup

**Value:** Make each skill's responsibilities and boundaries clear, reducing duplicated decisions, hidden dependencies, and unnecessary coupling while preserving independent usability.

- **Skill:** [skill-responsibility-overlap-audit](skills/skill-responsibility-overlap-audit/SKILL.md)  
  **Purpose:** Focused read-only investigation of skill inputs, ownership, outputs, handoffs, boundaries, and feedback. Shows two or more skills side by side; identifies overlap and gaps **before** contract design.  
  **What you'll learn:** Comparing evidence across skills, separating shared context from duplicated decisions, identifying unowned responsibilities, distinguishing required behavior from permissible AI variability, and forming proposals for human review.

**Review methodology — Multi-perspective review:** Inspired by methodological triangulation, the audit investigates the same skill or set of skills through complementary sets of diagnostic questions. The six core considerations establish the baseline investigation; behavioral expectations and all five AAIA functional layers apply by default to cross-check findings, uncover overlooked issues and challenge earlier interpretations. Optional quality, conference, resource-efficiency and industry review lenses offer additional perspectives. Material findings are consolidated by source evidence rather than duplicated across reviews. Agreement across lenses strengthens analytical coverage, but does not constitute independent runtime validation.

**Default review — Behavioral Expectations & Variability** (always included; no flag required)

A cross-cutting review of the existing six considerations, not an additional consideration or optional quality review. Identifies what the skill must do consistently, what may vary across runs, and where its instructions are ambiguous, missing, conflicting, or unnecessarily restrictive.

- **Fixed expectations:** Required information, approval boundaries, mandatory actions, and quality criteria that must hold when applicable.
- **Flexible behavior:** Permitted variation in reasoning, investigation methods, wording, findings, and recommendations within those boundaries.
- **Expectation types:** Structural (information and format), behavioral (actions and decisions), and semantic (meaning, accuracy, and evidence).

The report classifies material expectations by type, variability (FIXED / FLEXIBLE / UNCLEAR), clarity, and evidence/enforcement. It distinguishes documented instructions from inspected controls and observed runtime evidence. Material gaps feed into Stage 3; no new contracts are approved and no tests are run here. See the [audit report template](skills/skill-responsibility-overlap-audit/references/report-template.md).

**Default review — Five Functional Layers** (always included; no flag required)

The [AAIA functional-layer review](skills/skill-responsibility-overlap-audit/references/functional-layer-review.md) applies Persona, Tools & Actions, Reasoning & Planning, Knowledge & Memory, and Evaluation & Feedback to each target. Assess applicability and responsible providers; keep findings consolidated under C1–C6. A skill need not implement every layer itself.

**Optional reviews — one `reviews` list**

Choose review groups or individual IDs in a single list. Omit `reviews` or use `reviews: []` for the default audit, including Behavioral Expectations & Variability and all five functional layers. Optional reviews add questions to the same investigation; they do not invoke other skills or run evaluations.

| Value in `reviews` | Scope |
| --- | --- |
| `quality` | All ten Q-01–Q-10 quality questions. |
| `functional-layers` (compatibility only) | Already included by default; no duplicate coverage. |
| `conference` | All five existing conference-derived lenses. |
| `resource-efficiency` | Eight [resource-efficiency screening questions](skills/skill-responsibility-overlap-audit/references/resource-efficiency-review.md), informed by AAIA and official engineering references. |
| `industry` | All fifteen industry-framework and engineering-practice entries, considered proportionately. |
| `conference:relevant` or `industry:relevant` | Select applicable entries from that catalog and explain the choice. |
| An individual ID, such as `Q-06`, `context-engineering` or `design-by-contract` | Include exactly that question, lens or framework/practice. |

```text
Use skill-responsibility-overlap-audit on skills/first-skill and skills/second-skill.
reviews: [context-engineering, industry:relevant]
```

For resource-efficiency screening in addition to the default audit:

```text
Use skill-responsibility-overlap-audit on skills/first-skill.
reviews: [resource-efficiency]
```

The resource-efficiency lens examines potential unnecessary work in the documented design while preserving required behavior and quality. It is selected independently of the conference and industry groups. Detailed budgets and optimization plans belong to the separate [Resource Efficiency skill](skills/resource-efficiency/SKILL.md); observed resource use comes from supplied traces, and savings remain unverified without runtime evidence.

Selections combine and duplicates count once: `reviews: [quality, Q-06]` includes Q-06 once. Explicitly named entries remain selected when combined with `:relevant`. The report identifies the resolved review scope, preserves the six considerations and seven sections, and consolidates shared concerns into existing F-xx findings.

See the [review catalog](skills/skill-responsibility-overlap-audit/references/review-catalog.md) for all selectors, focused examples and selection rules. The functional-layer reference always loads; other detailed questions and source readings load only for selected optional review families. Existing flags remain [compatibility aliases](skills/skill-responsibility-overlap-audit/references/review-catalog.md#compatibility-with-existing-prompts) when `reviews` is absent; use one syntax per request.

#### Stage 3 — Contract design

**Value:** Make behavior predictable without exposing or overprescribing internal implementation details. Clear guarantees let users and consuming skills know what they can rely on, without duplicating adequate existing agreements.

- **Skill:** [skill-contract-design](skills/skill-contract-design/SKILL.md)  
  **Purpose:** Define evidence-backed guarantees for individual skills (SC-xx) and meaningful integrations (IC-xx), with scope-aware coverage and human decisions before implementation.  
  **What you'll learn:** Behavioral contracts, pre/postconditions and invariants, interface guarantees, authority and failure boundaries, permissible variability, and traceable design decisions.  

  - **Individual skill contracts:** What each skill guarantees about its own inputs, outputs, behavior and authority.
  - **Integration contracts:** What connected skills guarantee to one another, including handoffs, feedback and compatibility.

**Default design consideration — Behavioral Guarantees & Permissible Variability** (always included; no flag required)

Reuse the Stage 2 expectation inventory when available, confirm relevant source evidence, and formalize the applicable terms within the existing SC-xx/IC-xx contract dimensions.

| Expectation type | Fixed obligation (example) | Flexible within bounds (example) |
| --- | --- | --- |
| Structural | Include required output information | Wording or format of supplementary explanations |
| Behavioral | Respect the human approval checkpoint | Choose an allowed investigation strategy |
| Semantic | Preserve approved intent and ground findings in evidence | Offer different supported technical recommendations |

These are illustrative examples, not universal requirements. Define what MUST hold and what MAY vary, identify unresolved human decisions, and select proportionate instruction-based guidance, programmatic validation or permission controls, semantic rubrics, and/or human review. Carry observable validation criteria into Stage 5. A valid result need not be identical across executions; a documented guarantee is not proof of enforcement.

See the [contract design guide](skills/skill-contract-design/references/contract-design-guide.md#contracts-for-non-deterministic-skills--two-independent-dimensions) and [report template](skills/skill-contract-design/references/report-template.md).

**Default design consideration — Standards-informed contract design** (always included proportionally; no new flag)

| Consideration | Design question |
| --- | --- |
| Applicable standards and patterns | Which specification or practice addresses a material need, and why is adoption justified? |
| Enforcement mechanism | What guidance, schema, deterministic validator, permission or approval control protects the guarantee, who owns it, and what happens on violation? |
| Compatibility and versioning | What forms/revisions can consumers rely on, and how are breaking changes, migration, approval and revalidation handled? |
| Verification method | What observable assertion, action evidence, semantic rubric or human review establishes whether the guarantee and acceptable variability are satisfied? |

These checks fit the existing SC/IC dimensions and evidence/decisions fields, not new mandatory sections. Choose risk-proportionate controls, preserve independent entry paths, distinguish design from demonstrated behavior, and use supplied baseline evidence or propose separately authorized early evaluations. Stage 2 and Stage 3 remain read-only and run no tests.

**Optional Stage 3 design reviews — one `reviews` list**

Select review groups or exact question, lens and framework IDs for the proposed **SC-xx individual and IC-xx integration contracts**. Use `reviews: []` for core contract design only; with no optional-review request, omission has the same default.

| Value in `reviews` | Scope |
| --- | --- |
| `quality` | All six contract-quality questions, CQ-01–CQ-06. |
| `functional-layers` | All five [AAIA functional-layer perspectives](skills/skill-contract-design/references/functional-layer-review.md), applied to proposed SC/IC guarantees and their providers. |
| `conference` | All five conference-derived design lenses. |
| `resource-efficiency` | Eight [resource-efficiency contract questions](skills/skill-contract-design/references/resource-efficiency-review.md), applied to proposed SC/IC agreements. |
| `industry` | All fifteen industry-framework and engineering-practice entries, considered proportionately. |
| `conference:relevant` or `industry:relevant` | Select applicable entries from that catalog and explain the choice. |
| An individual ID, such as `CQ-03`, `context-engineering` or `design-by-contract` | Include exactly that contract-quality question, lens or framework/practice. |

```text
Use skill-contract-design on skills/first-skill and skills/second-skill.
reviews: [quality, functional-layers, "industry:relevant"]
```

Use `reviews: [functional-layers]` for functional-layer review alone, or `reviews: [functional-layers, resource-efficiency]` to combine both. The five perspectives examine proposed guarantees, provider/authority, context and state validity, allowed variation, failure/stopping and acceptance/correction ownership. Providers may sit inside or outside the skill; the layers are neither execution stages nor five components every skill must implement. Only the selected review references load.

Use `reviews: [resource-efficiency]` to select only that optional review. It examines proportionate context, outputs, execution ownership, resource limits, reuse, recovery, stopping and quality evidence. The review is independent of the other review families; its reference loads only when selected. Simple skills do not acquire mandatory numeric budgets, telemetry, caching or coordinators.

The Stage 2 audit screens current instructions; this Stage 3 review examines proposed agreements. The separate [Resource Efficiency skill](skills/resource-efficiency/SKILL.md) owns detailed budgeting and optimization. No specialist is invoked automatically, and proposed agreements do not establish measured savings.

Selections combine and duplicates count once; `reviews: [quality, CQ-03]` includes CQ-03 once. Explicitly named entries stay selected alongside `:relevant`. Section 5 retains contract-quality coverage, functional-layer coverage with a brief AAIA source note, conference coverage and sources, resource-efficiency coverage and sources, then industry coverage and sources; concerns remain linked to the actual SC/IC cards, D-xx decisions and justified V-xx candidates. The six contract dimensions, A–D card structure and seven design-report sections remain intact.

See the [Stage 3 review catalog](skills/skill-contract-design/references/review-catalog.md) for selectors and focused examples. Existing flags remain [compatibility aliases](skills/skill-contract-design/references/review-catalog.md#compatibility-with-existing-prompts) when `reviews` is absent; use one design-selection syntax per request. Unambiguous review requests in prose use the same selection rules.

**Implementation alignment is a separate operating mode.** `implementation_alignment_review: on` takes precedence and uses only its five-section alignment report. Requested `reviews` or legacy design-review options are disclosed as unused in that mode. Design review and source alignment remain read-only and do not establish runtime correctness.

**Checkpoint — Approve the design before implementation**

Review Section 6 (Human Decision Ledger & Open Questions) and Section 7 (Stage 4 Implementation Handoff & Stage 5 Candidates) of the Skill Contract Design report.

- **Approve:** Resolve the relevant design decisions and confirm the contracts and implementation scope.
- **Revise:** Remain in Stage 3 and refine the proposed agreements.
- **Defer or reject:** Do not implement the affected changes.

Design approval does not itself authorize repository edits or test execution. Explicitly authorize the Stage 4 implementation before applying changes; the contract-design skill does not automatically implement them.

#### Stage 4 — Implementation

**Value:** Turn approved designs and contracts into working behavior through focused changes, reducing implementation guesswork and preserving unaffected functionality.

Implement the approved changes from Stage 3 using your chosen coding harness. No dedicated implementation skill is required.

**Implementation workflow**

1. Apply only the explicitly authorized changes from the Stage 3 implementation handoff. Preserve unaffected behavior and avoid introducing new contract or architecture decisions.
2. Once the changes are applied, optionally invoke [skill-contract-design](skills/skill-contract-design/SKILL.md) again with implementation alignment review enabled. Provide the approved contracts and updated skill files or repository diff.

   ```text
   Use skill-contract-design to review the applied changes.
   implementation_alignment_review: on
   Compare the current implementation against the approved contracts.
   ```

3. Review the source-alignment results, including whether fixed obligations and permitted variability match the applicable design basis. Source alignment does not prove that the AI follows those expectations at runtime:
   - **ALIGNED:** The implementation reflects the approved contract at the inspected source level.
   - **PARTIALLY ALIGNED:** Some guarantees are missing or ambiguous.
   - **MISMATCH:** The implementation contradicts an approved contract.
   - **NOT VERIFIED:** Available evidence is insufficient to determine alignment.

**Checkpoint — Ready for Stage 5?**

Resolve material implementation discrepancies in Stage 4 and repeat the alignment review when appropriate. Return to Stage 3 if the contract itself needs revision and obtain new design approval before implementing revised terms. If the approved baseline is unavailable, the review may compare against a provisional design or assess current source, but must not claim approved-contract alignment.

Proceed to Stage 5 when the implementation is ready for separately authorized behavioral evaluation. Alignment review is optional, read-only, and does not prove runtime correctness.

#### Stage 5 — Validation and evaluation

**Value:** Replace assumptions about correctness and efficiency with evidence, identify regressions and failure modes, and guide targeted improvements before trusting the workflow.

- **Skill:** [evaluate-skill](skills/evaluate-skill/SKILL.md)  
  **Purpose:** Evaluate and improve agent skills through guided tests, evidence-based diagnosis, and approved changes.  
  **What you'll learn:** LLM evals, test cases, assertions, grading, and regression analysis.

- **Skill:** [profile-agent-workflow](skills/profile-agent-workflow/SKILL.md)  
  **Purpose:** Read-only analysis of approved dispatch rules and normalized agent traces: detect routing violations, measure token/cost/tool usage, flag repeat candidates, and propose bounded efficiency tests without running agents.  
  **What you'll learn:** Dispatch correctness, resource budgeting, trace coverage, evidence-based optimization, and separating profiler findings from eval results.

- **Skill:** [resource-efficiency](skills/resource-efficiency/SKILL.md)  
  **Purpose:** Plan and assess token and monetary budgets, identify avoidable inference work, compare cost and quality, and propose bounded optimizations without running target agents or changing budgets.  
  **Core capabilities:** COST (Constrain, Optimize, Select, Track); design-only, budget planning and comparison modes; fixed vs flexible behavior; progressive disclosure, caching, model routing, bounded execution, and cost per successful unit.  
  **What you'll learn:** Resource-aware skill design, token vs monetary budgeting, cost-quality trade-offs, and evidence-driven optimization.

**Resource efficiency is a cross-cutting quality attribute.** Use this skill independently at design time or with supplied Stage 5 evidence. Profile Agent Workflow measures observed dispatch and resource use; Evaluate Skill validates behavior; Resource Efficiency turns those inputs into budget plans and prioritized optimization proposals. No automatic chaining or live execution.

Use Stage 3 validation candidates to test fixed structural requirements, observable behavioral obligations, and semantic quality while allowing contract-compliant variation. Use deterministic checks, trusted action evidence, grounded rubrics and/or human review as applicable. Where nondeterminism matters, plan representative input variations and repeated comparable authorized runs; do not require identical output unless the contract specifically requires it. Use Evaluate Skill when its execution prerequisites are met, or an appropriately controlled manual/integration test when needed; do not claim a test ran without evidence.

Profile supplied traces separately to assess dispatch and resource efficiency. Profiling is complementary, not a required subsequent step or proof of an eval pass.

---

### Decision support

- **Skill:** [buffr-decision-support](skills/buffr-decision-support/SKILL.md)  
  **Purpose:** Explore Buffr's M0–M7 decision-support workflow and use its modules when an authorized runtime is available.  
  **What you'll learn:** Modular agent workflows, evidence-based decisions, experiments, and evaluation.

See [`catalog.json`](catalog.json) for machine-readable categories and exposure settings, and [`source-lock.json`](source-lock.json) for upstream provenance.

---

## Shared communication guideline

[Senior Engineer → Junior Developer Communication Guideline](docs/senior-engineer-mentoring-communication.md) gives REAZN, SLICE, and Skill Responsibility & Overlap Audit a consistent teaching voice: senior-level evidence and trade-off reasoning explained in plain English. It is **not another skill**. Each participating `SKILL.md` links to this canonical document and keeps only skill-specific requirements. Repository-local use needs no adapter; when distributing a skill separately, copy the shared document with it and update the reference path.

---

## Quick start

1. Choose a skill above and read its `SKILL.md`.
2. Install or package the **runtime skill files**, including `SKILL.md` and `references/` but excluding evaluator-only `evals/` and generated workspaces, for your chosen harness. For OpenAI harnesses, see the [OpenAI adapter](adapters/openai/README.md); for the Claude Code CLI, see the [Claude Code adapter](adapters/claude/README.md). Other harness guidance lives under [adapters](adapters/README.md).
3. Load additional reference documents on demand. A skill is not automatically executable merely because it exists in a Git repository.
4. Check the library before edits:

```bash
python3 scripts/validate_skill_repository_integrity.py
```

Static CI checks package/source integrity, skill-local eval JSON structure, and adapter behavior; it is **not** an LLM evaluation pipeline.
