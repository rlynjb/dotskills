# Product-to-Sprint: Reference Engineering Workflow

## Purpose

This diagram describes how four Agent Arcade skills may support work from product framing through sprint selection. The six phases represent **responsibilities and handoffs**, not a mandatory step-by-step execution script. Teams may tailor the sequence to a ticket's scope and available evidence, while keeping ownership, decision records, and human authorization clear.

## Engineering workflow — primary phases with secondary feedback routing

The six phases form the primary visual path. Feedback is consolidated into a secondary reference panel below the workflow, using phase-number references rather than crossing return arrows. Macro feedback identifies where to revisit work; the proposed micro loop illustrates a local exchange subject to human approval. Neither panel defines automatic dispatch.

```mermaid
flowchart TB
    subgraph MAIN["PRIMARY ENGINEERING WORKFLOW"]
        direction TB
        A["01 · Product Framing<br/>PRD Development"]
        B["02 · Requirements Refinement<br/>Refine Requirements"]
        C["03 · Technical Readiness<br/>Technical Design — optional"]
        D["04 · Delivery Planning<br/>Jira Ticket Decomposition"]
        E["05 · Governance & Review<br/>Human Approval"]
        F["06 · Sprint Planning<br/>Sprint Assessment"]
        G["Sprint Selection<br/>Human Decision"]

        A -->|"Optional product context"| B
        B -->|"Broader technical context needed"| C
        B -->|"Design not needed"| D
        C -->|"Technical findings"| D
        D -->|"Ticket drafts for review"| E
        E -->|"Authorized tickets"| F
        F --> G
    end

    subgraph SECONDARY["SECONDARY — FEEDBACK ROUTING"]
        direction TB
        M["MACRO · Workflow level<br/>04 → 03: Unresolved technical choice<br/>05 → 04: Ticket revisions required<br/>06 → 02: Unclear requirements<br/>06 → 03: Missing or changed contract<br/>06 → 04: Oversized or poorly divided tickets"]
        N["MICRO · Skill level (proposed)<br/>02 → Responsible product owner review → 01<br/>Material product scope change<br/>Return only if approved"]
        M ~~~ N
    end

    %% Invisible layout link; this is not a workflow handoff.
    G ~~~ M

    classDef skill fill:#dbeafe,stroke:#4478b5,color:#16385d,stroke-width:2px
    classDef activity fill:#fef3c7,stroke:#b78b34,color:#594316
    classDef human fill:#dcfce7,stroke:#38865b,color:#154b30,stroke-width:2px
    classDef secondary fill:#f3f4f6,stroke:#9ca3af,color:#374151,stroke-dasharray:4 4
    class A,B,D,F skill
    class C activity
    class E,G human
    class M,N secondary
    linkStyle 0,1,3,4,5,6 stroke-width:2px
    style SECONDARY fill:none,stroke:#9ca3af,stroke-dasharray:4 4
```

**Legend:** Blue = agent skill; yellow = collaborative activity; green = human approval or decision. Solid arrows show forward handoffs as labeled; the branch around Technical Design is a requirements-only shortcut. The muted secondary panel lists conditional return paths by phase number, not automatic invocation. The five macro routes are reference routes; the micro loop is an illustrative proposal, not an approved integration or observed execution.

**Phase responsibilities and outputs:**

| Phase | Responsibility and expected output or decision |
| --- | --- |
| 01 — Product Framing | Define goals, scope, and success measures; produce product context or a PRD. |
| 02 — Requirements Refinement | Clarify requirements, evidence, and open questions; produce a requirements brief. |
| 03 — Technical Readiness | Explore approach, contracts, risks, and decisions as needed; human owners confirm material decisions. |
| 04 — Delivery Planning | Organize stories, tasks, and acceptance criteria; produce ticket drafts and open decisions. |
| 05 — Governance & Review | Review and authorize ticket publication. |
| 06 — Sprint Planning | Assess estimates, dependencies, and readiness; humans confirm sprint priorities against team capacity. |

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
