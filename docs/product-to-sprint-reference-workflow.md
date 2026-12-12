# Product-to-Sprint: Reference Engineering Workflow

## Purpose

This diagram describes how four Agent Arcade skills may support work from product framing through sprint selection. The six phases represent **responsibilities and handoffs**, not a mandatory step-by-step execution script. Teams may tailor the sequence to a ticket's scope and available evidence, while keeping ownership, decision records, and human authorization clear.

## Engineering workflow — six phases with integrated feedback

The workflow and feedback routes are consolidated into a single diagram. Forward handoffs and conditional return paths connect the actual participating phases and skills. Workflow-level (macro) feedback identifies where an issue belongs; the proposed skill-level (micro) loop illustrates how participating skills may handle a material product-scope change. Neither feedback level implies automatic dispatch.

```mermaid
flowchart TD
    subgraph P1["PHASE 1 — PRODUCT FRAMING"]
        A["SKILL: PRD Development<br/>Define goals, scope, and success measures<br/>Output: Product context / PRD"]
    end

    subgraph P2["PHASE 2 — REQUIREMENTS REFINEMENT"]
        B["SKILL: Refine Requirements<br/>Clarify requirements, evidence, and open questions<br/>Output: Requirements brief"]
    end

    subgraph P3["PHASE 3 — TECHNICAL READINESS"]
        C["ACTIVITY: Technical Design — as needed<br/>Explore approach, contracts, risks, and decisions<br/>Human owners confirm material decisions"]
    end

    subgraph P4["PHASE 4 — DELIVERY PLANNING"]
        D["SKILL: Jira Ticket Decomposition<br/>Organize stories, tasks, and acceptance criteria<br/>Output: Ticket drafts and open decisions"]
    end

    subgraph P5["PHASE 5 — GOVERNANCE & REVIEW"]
        E["HUMAN APPROVAL REQUIRED<br/>Review and authorize ticket publication"]
    end

    subgraph P6["PHASE 6 — SPRINT PLANNING"]
        F["SKILL: Sprint Assessment<br/>Assess estimates, dependencies, and readiness"]
        G["HUMAN DECISION: Sprint Selection<br/>Confirm priorities against team capacity"]
    end

    H["HUMAN REVIEW<br/>Responsible product decision owner"]

    %% Forward handoffs (edges 0–6)
    A -->|"Optional product context, when supplied"| B
    B -->|"Broader technical context needed"| C
    B -->|"Requirements sufficiently defined"| D
    C -->|"Technical findings, where applicable"| D
    D -->|"Ticket drafts for review"| E
    E -->|"Authorized tickets"| F
    F --> G

    %% Workflow-level (macro) feedback (edges 7–11)
    D -.->|"MACRO: Unresolved technical choice"| C
    E -.->|"MACRO: Ticket revisions required"| D
    F -.->|"MACRO: Unclear requirements"| B
    F -.->|"MACRO: Missing or changed contract"| C
    F -.->|"MACRO: Oversized or poorly divided tickets"| D

    %% Skill-level (micro) feedback — proposed local loop (edges 12–13)
    B -.->|"MICRO: Material product scope change proposed"| H
    H -.->|"MICRO: If approved, revisit affected product work"| A

    classDef skill fill:#dbeafe,stroke:#4478b5,color:#16385d
    classDef activity fill:#fef3c7,stroke:#b78b34,color:#594316
    classDef human fill:#dcfce7,stroke:#38865b,color:#154b30
    class A,B,D,F skill
    class C activity
    class E,G,H human
    linkStyle 7,8,9,10,11 stroke:#c27725,stroke-width:2px
    linkStyle 12,13 stroke:#7861b5,stroke-width:2px
```

**Legend:** Blue nodes = agent skills; yellow nodes = collaborative activity; green nodes = human approval or decision. Solid arrows = common or optional forward handoffs as labeled; orange dashed arrows = workflow-level (macro) feedback; purple dashed arrows = proposed skill-level (micro) feedback. Dashed arrows are conditional return paths, not automatic invocation. The branch around Technical Design remains a requirements-only shortcut. The five macro routes are reference routes; the micro loop is an illustrative proposal, not an approved integration or observed execution.

**Standalone behavior:** The optional product-context handoff does not require Refine Requirements to wait for a PRD when its normal starting inputs are available. A material proposed change to product scope goes to the responsible human owner. If approved, revisit only the affected product work and use revised context when needed; otherwise follow the applicable stop, defer, or continuation rule. Genuine prerequisites remain mandatory.

## How macro and micro feedback work together

**Macro feedback — where should the issue be resolved?** A workflow-level finding routes back to the responsible phase. For example, unclear requirements discovered during Sprint Assessment return from Phase 6 to Phase 2.

**Micro feedback — how should the participating skills handle the issue?** A local integration contract governs the exchange, trigger, required versus optional context, ownership, failure/stop behavior, and human approval boundary. For example, Refine Requirements may propose a product-scope change for human review and a possible return to PRD Development.

For example, Sprint Assessment may return an unclear requirement to Refine Requirements (macro). If refinement reveals a proposed material product-scope change, the responsible human owner reviews it (micro). If approved, PRD Development revisits the affected product work, revised context flows back to Refine Requirements when needed, and only affected downstream work is revisited.

This is an illustrative proposed scenario, not a required sequence. If the issue can be resolved within Phase 2, the local return is unnecessary. If a revision is declined or deferred, follow the applicable approved continuation or stop rule. Revisit only affected work and re-obtain approvals where changes invalidate them.

The two feedback levels describe scope and responsibility, not merely the number of phases crossed. A workflow-level route may connect two skills directly; a local contract may define the mechanics supporting that route. Not every skill pair needs a feedback loop, and a local loop must not override the broader workflow's governance.

## Why this is a reference workflow, not a rigid script

Different Jira tickets need different levels of refinement and technical design. Requiring every decision and feedback condition to be encoded in the diagram would create unnecessary coupling and imply that the team has agreed to exhaustive routing rules. Instead, the diagram establishes stable **responsibilities, expected handoffs, and human authorization boundaries**, leaving each phase free to adapt its methods, evidence gathering, and depth of analysis.

## Design decisions

- **Six phases, four skills.** Phases describe responsibilities; not every phase needs a standalone skill.
- **Technical Design is conditional.** Requirements can move directly to ticket decomposition when deeper design is not needed.
- **Feedback is normal and multilevel.** Preserve the five workflow-level reference routes. Define local feedback agreements only when evidence or intended design warrants them, keeping independently useful skills loosely coupled. The shown routes are examples, not a complete decision tree.
- **Selective re-entry.** Resolve issues within the smallest appropriate ownership boundary, then revisit affected downstream artifacts and approvals; do not rerun the entire workflow by default.
- **Human control stays explicit.** Ticket publication requires authorization, and sprint selection is a team decision. Material technical decisions are confirmed with their owners as appropriate.
- **Contracts remain important.** Each skill should identify its responsibility, the information it needs, and the findings or artifacts it provides. The detailed execution rules belong in the skill instructions and associated contracts, not in this high-level diagram. Stage 1 establishes macro routing; Stage 2 investigates current responsibilities and feedback evidence; Stage 3 defines individual skill guarantees and justified local handoffs using [Skill Contract Design](../skills/skill-contract-design/SKILL.md); Stage 4 implements explicitly approved agreements; Stage 5 evaluates standalone, integration, and end-to-end feedback behavior.

**Implementation note:** This is a proposed reference presentation based on the existing Agent Arcade product-to-sprint diagram. It does not establish that every handoff or feedback route has already been implemented or evaluated in Codex. Changes to published tickets should pass through the applicable review and authorization process again.

## Short team presentation description

> This is a reference workflow, not a fixed execution script. We use six phases to clarify who owns each type of work, four existing agent skills to support the process, and explicit human checkpoints for publishing and sprint selection. Teams can skip unnecessary technical design and revisit earlier phases when new information appears. We distinguish broader workflow-level feedback (where to return) from local skill-level feedback (how to handle the return), preserving human authority and revisiting only affected work. The goal is flexibility within clear responsibilities and boundaries.
