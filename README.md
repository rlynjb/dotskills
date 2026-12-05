# DotSkills

**DotSkills** is a harness-agnostic library of reusable agent skills for any compatible agent harness.

## Skill catalog

Skills are grouped by use.

### Workflows

- **Skill:** [reazn](skills/reazn/SKILL.md)  
  **Purpose:** Understand an existing system, assess a requested change, or reason about a new design using the same evidence-backed four-step SDI assessment. Verify current behavior, examine design and contract boundaries, and explain trade-offs across software, agent skills, and workflows. Read-only and one-pass; optional `learn: on` adds selective book chapters.  
  **Core capabilities:** Explicit assessment intent; input-agnostic system/subsystem scoping; source-based classification of requirements, observations, proposals and unknowns; stable FR/NFR and decision traceability; optional learning references.  
  **What you'll learn:** Problem framing, separating evidence from assumptions, system design reasoning, interfaces and invariants, and explaining engineering decisions.

- **Skill:** [slice](skills/slice/SKILL.md)  
  **Purpose:** Turn feature requirements or a REAZN assessment into the smallest set of independently testable, vertically sliced delivery outcomes. Draft tracker-agnostic stories with keyed acceptance criteria, optional subtasks or a parent, and explicit dependencies and unresolved decisions—without publishing tickets.  
  **Core capabilities:** Vertical outcome slicing; Story/Task/Subtask classification with slicing rationale; INVEST Story-quality checks; `ST-xx` / `AC-xx` criteria linked to `FR/NFR/D` evidence; proportionate subtasks, dependencies and provisional readiness.  
  **What you'll learn:** Defining independently verifiable delivery boundaries, applying INVEST to Story quality, translating technical assessments into actionable work, and preserving acceptance traceability.

- **Skill:** [review-implementation](skills/review-implementation/SKILL.md)  
  **Purpose:** Use **after [reazn](skills/reazn/SKILL.md) and after implementation**, before a merge request. Inspect → Understand → Challenge → Verify the actual changes against requirements, contracts, and risks. A prior REAZN report helps but is not required.  
  **What you'll learn:** Taking ownership of AI-generated or human-written changes, checking design/contract alignment, investigating failure modes, verifying tests, and assessing readiness for human review.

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

Define the problem, workflow, skill boundaries, and high-level flow. No dedicated skill in this category is assigned to this stage.

#### Stage 2 — Investigation and skill cleanup

- **Skill:** [skill-responsibility-overlap-audit](skills/skill-responsibility-overlap-audit/SKILL.md)  
  **Purpose:** Focused read-only investigation of skill inputs, ownership, outputs, handoffs, boundaries, and feedback. Shows two or more skills side by side; identifies overlap and gaps **before** contract design.  
  **What you'll learn:** Comparing evidence across skills, separating shared context from duplicated decisions, identifying unowned responsibilities, and forming proposals for human review.

**Optional broader review (Stages 2–3):** Use the following combined audit when a guided responsibility and preliminary contract review is useful, rather than treating it as a required additional step.

- **Skill:** [audit-skill](skills/audit-skill/SKILL.md)  
  **Purpose:** Junior-developer-friendly, overview-first skill review: explains Q-01–Q-10 findings, proposes responsibility boundaries and handoff contracts with reasons, then guides human decisions and separate validation preparation. Read-only.  
  **What you'll learn:** Engineering reasoning through senior-to-junior explanations: who owns what, why overlaps and contracts matter, trade-offs, human decisions, trust/security boundaries, and evaluation readiness.

#### Stage 3 — Integration design and contracts

- **Skill:** [skill-integration-contracts](skills/skill-integration-contracts/SKILL.md)  
  **Purpose:** Stage 3 read-only integration design: turn Stage 2 findings and current skill evidence into minimal producer-consumer contracts, clear ownership/approval boundaries, optional handoffs, and a human decision ledger before implementation.  
  **What you'll learn:** Interface and behavioral contracts, pre/postconditions and invariants, reliability and trust boundaries, design trade-offs, and traceable integration decisions.

#### Stage 4 — Implementation

Implement the approved changes using your chosen coding harness. No dedicated implementation skill in this category is assigned to this stage. After implementation, optionally reuse [skill-integration-contracts](skills/skill-integration-contracts/SKILL.md) with `implementation_alignment_review: on` to review source alignment before runtime validation.

#### Stage 5 — Validation and evaluation

- **Skill:** [evaluate-skill](skills/evaluate-skill/SKILL.md)  
  **Purpose:** Evaluate and improve agent skills through guided tests, evidence-based diagnosis, and approved changes.  
  **What you'll learn:** LLM evals, test cases, assertions, grading, and regression analysis.

- **Skill:** [profile-agent-workflow](skills/profile-agent-workflow/SKILL.md)  
  **Purpose:** Read-only analysis of approved dispatch rules and normalized agent traces: detect routing violations, measure token/cost/tool usage, flag repeat candidates, and propose bounded efficiency tests without running agents.  
  **What you'll learn:** Dispatch correctness, resource budgeting, trace coverage, evidence-based optimization, and separating profiler findings from eval results.

Use evaluation to test behavior and profile supplied traces to assess dispatch and resource efficiency. Profiling is complementary, not a required subsequent step or proof of an eval pass.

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
