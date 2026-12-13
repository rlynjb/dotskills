# Product-to-Sprint: Reference Engineering Workflow

## Purpose

This diagram describes how four Agent Arcade skills may support work from product framing through sprint selection. The six phases represent **responsibilities and handoffs**, not a mandatory step-by-step execution script. Teams may tailor the sequence to a ticket's scope and available evidence, while keeping ownership, decision records, and human authorization clear.

## Engineering workflow — primary phases with explicit conditional feedback

### Mermaid renderer version (GitHub compatibility check)

GitHub renders this diagnostic using its active Mermaid version. Check the displayed version before testing the Grid Layout source. This checks the version only, not whether Grid Layout is enabled.

```mermaid
info
```

The six numbered phases are the primary workflow. Purple feedback nodes identify each condition; dashed purple arrows connect its origin to the responsible earlier phase. Solid arrows show forward handoffs, including the optional Technical Design bypass. The three Sprint Assessment returns are alternatives selected by the finding.

![Aligned product-to-sprint workflow and conditional feedback](product-to-sprint-workflow-aligned.svg)

The SVG above is a fixed-layout representation of the workflow, not a Mermaid export. It keeps the phases on the left and the feedback conditions on the right in GitHub regardless of its Mermaid renderer.

The [Mermaid Grid Layout source](product-to-sprint-workflow-grid.mmd) assigns every node an explicit row and column, using a unique cell for each node. Use Mermaid 12.4.0 or later (the Grid feature is listed in the 12.4.0 release notes). Its exact edge routing depends on the renderer. The Grid rendering has not yet been visually verified. The standard Mermaid version below remains available as a compatibility fallback; its automatic layout may scatter nodes. When changing the architecture, synchronize the SVG, Grid source, and compatibility diagram.

<details>
<summary>Standard Mermaid fallback (automatic layout)</summary>

```mermaid
flowchart TB
    A("01 · Product Framing<br/>PRD Development")
    B("02 · Requirements Refinement<br/>Refine Requirements")
    C["03 · Technical Readiness<br/>Technical Design — optional"]
    D("04 · Delivery Planning<br/>Jira Ticket Decomposition")
    E{"05 · Governance & Review<br/>Human approval"}
    F("06 · Sprint Planning<br/>Sprint Assessment")
    G{"Sprint Selection<br/>Human decision"}

    R1{{"02 → 01<br/>Product scope change<br/>Product owner review"}}
    R2{{"04 → 03<br/>Unresolved technical choice"}}
    R3{{"05 → 04<br/>Ticket revisions required"}}
    R4{{"06 → 02<br/>Unclear requirements"}}
    R5{{"06 → 03<br/>Missing or changed contract"}}
    R6{{"06 → 04<br/>Oversized or poorly divided tickets"}}

    %% Primary workflow (edges 0–6)
    A -->|"Optional context"| B
    B -->|"Design needed"| C
    B -->|"Skip design"| D
    C --> D
    D --> E
    E -->|"Authorized tickets"| F
    F --> G

    %% Conditional feedback (edges 7–18)
    B -.-> R1
    R1 -.->|"If approved"| A
    D -.-> R2
    R2 -.-> C
    E -.-> R3
    R3 -.-> D
    F -.-> R4
    R4 -.-> B
    F -.-> R5
    R5 -.-> C
    F -.-> R6
    R6 -.-> D

    classDef skill fill:#dbeafe,stroke:#4478b5,color:#16385d,stroke-width:2px
    classDef activity fill:#fef3c7,stroke:#b78b34,color:#594316,stroke-width:2px
    classDef gate fill:#dcfce7,stroke:#38865b,color:#154b30,stroke-width:2px
    classDef feedback fill:#ede9fe,stroke:#8b5bbd,color:#4c2879,stroke-width:1.5px
    class A,B,D,F skill
    class C activity
    class E,G gate
    class R1,R2,R3,R4,R5,R6 feedback
    linkStyle 0,1,2,3,4,5,6 stroke:#64748b,stroke-width:2px
    linkStyle 7,8,9,10,11,12,13,14,15,16,17,18 stroke:#8b5bbd,stroke-width:1.5px,stroke-dasharray:6 4,color:#8b5bbd
```

</details>

**Legend:** Blue rounded rectangles = agent skills; yellow rectangle = collaborative technical activity; green diamonds = human decision gates; purple hexagons = conditional feedback. Solid gray arrows = forward workflow; dashed purple arrows = conditional feedback and return path. The five macro routes remain reference routes, and the product-scope return is a proposed local loop. The diagram does not authorize automatic invocation or imply that local integration contracts have been implemented.

<details>
<summary>Graphviz alternative — aligned columns with rank-independent feedback</summary>

![Graphviz product-to-sprint workflow](product-to-sprint-workflow-graphviz.svg)

[Graphviz DOT source](product-to-sprint-workflow.dot). Rendered with Graphviz 2.42.4 using `rankdir=TB`, `splines=ortho`, same-rank constraints and separate node groups. Conditional feedback edges use `constraint=false` so they do not affect rank assignment. Invisible spacer nodes and edges control layout only; they do not represent workflow steps. The visible graph preserves the seven forward paths and twelve conditional edges in the Mermaid source.

To regenerate from the `docs/` directory:

```sh
dot -Tsvg product-to-sprint-workflow.dot -o product-to-sprint-workflow-graphviz.svg
```

This is an alternative presentation, not a new execution model. If adopted, keep the source and exported SVG synchronized with the workflow architecture.

</details>

**Local-loop design basis:** Product-scope review (02 → human review → 01 → 02) is the existing illustrative micro loop. Requirements clarification and reassessment (06 → 02 → 06 as needed) is already described in the [coworker discussion notes, integration-level architecture](prd-to-sprint-coworker-discussion-next-steps.md#architecture-at-different-levels). The technical-choice, ticket-revision, contract-clarification, and ticket-decomposition exchanges are additional proposed local mechanics for the existing macro routes, not new workflow-level routes. The three Sprint Assessment branches are alternatives selected by the finding, not mandatory parallel or sequential work.

All local returns are conditional: if a finding cannot be resolved, retain the open decision and follow the applicable stop, defer, or escalation rule. Material scope or technical decisions require the appropriate human owner; any revised ticket requiring publication must return through the applicable approval process before reassessment or sprint selection. The initiator and handoff authority, payload, stop conditions, and invalidated approvals remain subject to Stage 3 contract design.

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
