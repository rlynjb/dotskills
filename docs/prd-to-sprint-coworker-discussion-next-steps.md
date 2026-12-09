# PRD-to-Sprint Workflow — Coworker Discussion & Next Steps

**Table of contents**

- [1. Progress overview](#1-progress-overview)
- [2. Discussion questions](#2-discussion-questions)
  - [A. Intended usage](#a-intended-usage)
  - [B. Execution patterns and routing](#b-execution-patterns-and-routing)
    - [Architecture at different levels](#architecture-at-different-levels)
    - [Architectural consideration — Pattern 3 vs. Pattern 4](#architectural-consideration--pattern-3-vs-pattern-4)
    - [Proposed architectural direction](#proposed-architectural-direction)
    - [Questions](#questions)
  - [C. Routing and feedback](#c-routing-and-feedback)
  - [D. Batch processing and dispatch](#d-batch-processing-and-dispatch)
  - [E. Department standards and plugin deployment](#e-department-standards-and-plugin-deployment)
- [3. Planned next steps](#3-planned-next-steps)
- [4. Expected meeting outcomes](#4-expected-meeting-outcomes)
- [Related references](#related-references)

**Purpose:** Share progress, gather the team's intended usage and routing requirements, and align on upcoming engineering tasks. Keep detailed contract design and implementation outside the meeting for independent follow-up.

**Primary focus:** All participating skills within the PRD-to-Sprint workflow, including their independent use and interactions.

---

## 1. Progress overview

The PRD-to-Sprint workflow follows a five-stage engineering process. Stages 1 and 2 have been completed; Stage 3 is the next task.

**Stage 1 — Architecture:** A top-down approach was taken, starting with the overall workflow architecture, skill interactions, human approval checkpoints, and feedback paths. The architecture separates specialized skill responsibilities from human decisions and technical activities, preserving independent entry points and composability.

| FODE / APOSD | AAIA | Workflow application | Audit methodology | Actual source instructions (`SKILL.md`) | Engineering finding / coverage |
| --- | --- | --- | --- | --- | --- |
| Modularity | Control; decision-making | Preserve four independently usable skills within the six-phase architecture. Keep each skill independently invocable; assign reasoning authority within its own scope. | • C1 — Inputs<br />• C2 — Responsibilities<br />• C3 — Outputs<br />• C4 — Handoffs | [Step 1, lines 164–167](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L164-L167) — Check standalone inputs, complete workflow and meaningful outputs; another skill's output must not silently become required. | DIRECT — Independent-use assessment is built into the audit. Workplace evidence: standalone entry/exit instructions and any mandatory dependencies; actual independent execution is not verified. |
| Loose coupling | Control; communication | Avoid unnecessary cross-skill invocation dependencies; support optional handoffs. Separate authorization and invocation from domain logic; transfer only required context through optional handoffs. | • C1 — Inputs<br />• C4 — Handoffs<br />• C5 — Boundaries | [Step 1, lines 164–174](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L164-L174) — Consider optional connections, retain independent decisions and avoid converting genuine prerequisites into optional inputs. | DIRECT — Coupling and optional-handoff checks are documented. Workplace evidence: producer/consumer instructions, required versus optional dependencies, and any proposed clarification. |
| Separation of concerns | Decision-making; control | Distinguish product framing, requirements refinement, ticket construction, readiness assessment, and human decisions. Define who identifies findings, chooses next phases, routes issues, and approves material decisions; distinguish human approval from agent execution. | • C2 — Responsibilities<br />• C5 — Boundaries<br />• C6 — Feedback<br />• Step 2 — Cross-skill responsibility and overlap analysis | [Step 1, lines 153–170](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L153-L170) — Check owned decisions, competing authority, responsibility leakage and owner-reviewed feedback. [Step 2, lines 178–188](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L178-L188) — Classify shared or conflicting responsibilities. | DIRECT — Responsibility and authority separation is audited. Workplace evidence: ownership comparison, overlapping duties and affected decision owners. |
| Composability | Communication; control | Allow standalone skills to participate in a larger workflow through agreed interfaces. Map artifact flow, phase outputs, handoffs, macro feedback and context boundaries so skills can participate without relying on one another's internals. | • C1 — Inputs<br />• C3 — Outputs<br />• C4 — Handoffs<br />• C6 — Feedback | [Step 1, lines 152–170](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L152-L170) — Identify producer-consumer relationships, optional context, complete outputs and feedback ownership. | DIRECT — Composability is assessed through documented interfaces and handoffs. Workplace evidence: actual outputs, consumers and useful optional connections; formal contracts are deferred. |
| System-wide complexity | Decision-making; control; communication | Avoid unnecessary architectural components and evaluate whether combining or separating functionality simplifies the overall workflow. Compare manual routing, direct delegation and optional coordination; add mechanisms only when they reduce total complexity. | • C4 — Handoffs<br />• C5 — Boundaries<br />• C6 — Feedback<br />• Step 4 — Recommended changes for human review | [Optional coordinator assessment, lines 216–234](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L216-L234) — Compare simpler manual handoffs with additional coordination; justify an optional coordinator only for a material combined-workflow problem. | DIRECT — Simplicity/trade-off review is documented for coordination. Workplace evidence: specific routing burden, alternative and recommendation; total complexity reduction is not measured. |

**Stage 2 — Investigation:** The focus shifted to component-level investigation. Each skill was examined through six considerations: inputs, responsibilities, outputs, handoffs, boundaries, and feedback. Overlapping responsibilities were identified and addressed during the initial cleanup, with remaining gaps to be resolved during contract design.

| APOSD | AAIA | Workflow application | Audit methodology | Actual source instructions (`SKILL.md`) | Engineering finding / coverage |
| --- | --- | --- | --- | --- | --- |
| Cohesion | Decision-making; control | Keep related responsibilities together within a skill, rather than fragmenting functionality unnecessarily. Check whether related reasoning and execution responsibilities are grouped coherently within a skill's scope. | • C2 — Responsibilities<br />• C5 — Boundaries<br />• Step 2 — Cross-skill responsibility and overlap analysis | [Step 1, lines 152–159](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L152-L159) — Check purpose, owned activities, exclusions, competing authority and responsibility leakage. [Skill cleanup, lines 210–214](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L210-L214) — Recommend the smallest responsibility clarification. | DIRECT — Related responsibility and scope checks are documented. Workplace evidence: source-backed ownership/scope finding and proposed cleanup. |
| Responsibility ownership | Decision-making; control | Identify who owns a responsibility, who reports findings, and who approves changes. Identify who detects issues, recommends action, decides, invokes skills, dispatches workers, modifies artifacts and authorizes changes. Flag unclear or duplicate authority. | • C2 — Responsibilities<br />• C5 — Boundaries<br />• C6 — Feedback<br />• Step 3 — Missing responsibilities and gaps | [Step 1, lines 153–170](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L153-L170) — Identify decision owners, edit/publish/invocation authority and owner-reviewed feedback. [Step 3, lines 190–192](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L190-L192) — Investigate orphaned activities and ambiguous authority. | DIRECT — Ownership and decision-boundary review is explicit. Workplace evidence: named responsibilities, conflicting or missing owners, and human decision requirements. |
| Information hiding | Communication | Examine where internal design knowledge belongs and identify duplicated ownership across skills. Check whether internal knowledge is exposed unnecessarily or whether receiving skills depend on another skill's implementation. | • C1 — Inputs<br />• C4 — Handoffs<br />• C5 — Boundaries | [Step 1, lines 152–170](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L152-L170) — Inspect dependencies, context crossing boundaries, producer-consumer exchanges and retained authority. | PARTIAL — Information exchange and boundaries are reviewed; comprehensive hiding of internal design complexity is not an explicit audit requirement. Workplace evidence: unnecessary exposure or dependencies, if identified. |
| Interface vs. implementation | Communication; control | Examine each skill's inputs, outputs, responsibilities, handoffs, boundaries, and feedback to distinguish external expectations from internal execution. Audit required and produced context, handoff triggers, and authorized execution; distinguish observable behavior from internal reasoning. | • C1 — Inputs<br />• C3 — Outputs<br />• C4 — Handoffs<br />• C5 — Boundaries | [Step 1, lines 148–176](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L148-L176) — Separate input/output and interaction assessment from design of schemas and runtime controls. [Behavioral Expectations & Variability, lines 57–64](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L57-L64) — Distinguish documented expectations, programmatic controls and observed evidence. | DIRECT — External expectations and enforcement limits are explicitly assessed; internal implementation and formal contracts are not fully designed here. Workplace evidence: documented input/output expectations and evidence of actual implementation when available. |
| Elimination of unnecessary duplication | Decision-making; communication | Identify and address redundant responsibilities or implementation where justified. Identify duplicate decision rights, redundant reasoning, repeated context transfer and unnecessary shared information. | • C2 — Responsibilities<br />• C3 — Outputs<br />• C4 — Handoffs<br />• Step 2 — Cross-skill responsibility and overlap analysis | [Step 2, lines 178–188](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L178-L188) — Classify unnecessary duplication, conflicting instructions, complementary work and shared checks; require evidence of cost or conflict risk. | DIRECT — Redundant responsibilities and decision authority are explicitly investigated. Workplace evidence: duplicated passages, workflow effect and proposed owner clarification. |
| Intentional overlap and independent verification | Decision-making; communication | Distinguish conflicting ownership from useful checks performed for different purposes; preserve independent verification where warranted. Preserve independent checks with distinct resolution ownership and evidence-based feedback; avoid conflicting decisions. | • C2 — Responsibilities<br />• C3 — Outputs<br />• C5 — Boundaries<br />• C6 — Feedback<br />• Step 2 — Cross-skill responsibility and overlap analysis | [Step 2, lines 180–188](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L180-L188) — Preserve intentional/shared checks and complementary roles; do not treat downstream use of an upstream output as duplication. [Step 4, lines 200–203](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L200-L203) — Consider no change when overlap is reasonable. | DIRECT for intentional overlap; independent verification is a design intention, not a proven runtime result. Workplace evidence: distinct check purposes, resolution owner and justification to retain the overlap. |
| General-purpose vs. special-purpose functionality | Control; communication | Examine which capabilities are reusable and which responsibilities belong to a specialized skill; avoid premature extraction. Distinguish reusable dispatch or context mechanisms from specialized skill logic; avoid premature extraction and excess execution scope. | • C2 — Responsibilities<br />• C5 — Boundaries<br />• Step 4 — Recommended changes for human review | [Purpose, lines 10–16](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L10-L16) — The audit itself accepts skills from any domain and separates audit ownership from contract design. [Skill cleanup, lines 210–214](https://github.com/rlynjb/dotskills/blob/main/skills/skill-responsibility-overlap-audit/SKILL.md#L210-L214) — Prefer the smallest evidence-backed change; defer integration structure. | PARTIAL — Domain-agnostic design is documented for the audit itself; no comprehensive reusable-versus-specialized functionality assessment is mandated for every target. Workplace evidence: concrete reusable capability or specialization trade-off, if identified. |

**Architectural objective:** Preserve loose coupling and independent execution while promoting cohesion within skills, clear responsibility ownership, and simple interfaces. Evaluate separation and consolidation based on total system complexity, not merely the number of components.

```txt
Stage 1 — Architecture
  | Define workflow and feedback paths
  v
Stage 2 — Investigation
  | Audit responsibilities, overlaps,
  | gaps, boundaries and AI variability
  v
DISCUSSION  <-- Current focus
  | Confirm intended usage
  | Discuss execution and routing
  | Gather team requirements
  v
Stage 3 — Skill Contract Design
  | Finalize cleanup and design contracts
  | Consider applicable industry practices
  v
Human approval checkpoint
  |
  v
Stage 4 — Implementation
  | Apply approved changes
  | Implementation Alignment Review
  v
Stage 5 — Behavioral Validation
    Evaluate behavior and profile efficiency
```

**Current discussion:** Determine whether standalone execution and optional handoffs are sufficient, or whether automated routing through a separate coordinator is needed.

**Quick mental anchor:** High cohesion within skills. Loose coupling between skills. Simple interfaces. Minimal system-wide complexity.

---

## 2. Discussion questions

**Overview:** Establish how the team intends to use the skills, both independently and together. Clarify preferred execution patterns, routing, feedback handling, and batch dispatch to determine whether additional coordination is necessary. Identify any departmental standards for Codex plugin deployment and maintenance.

The findings will inform Stage 3 contract design while preserving loose coupling and avoiding unnecessary complexity. The discussion focuses on requirements, not technical contract design.

**Discussion topics at a glance**

| Topic | Focus |
| --- | --- |
| A. Intended usage | How the skills will be used independently and together. |
| B. Execution patterns and routing | • Pattern 1 — Standalone execution<br />• Pattern 2 — Optional handoff<br />• Pattern 3 — Automatic routing<br />• Pattern 4 — Coordinator-based execution<br />• Pattern 5 — Collaboration (optional) |
| C. Routing and feedback | How findings, issues and follow-up work should be routed. |
| D. Batch processing and dispatch | How work is distributed and managed where batch execution applies. |
| E. Department standards and plugin deployment | Departmental conventions for Codex plugin development, distribution and maintenance. |

### A. Intended usage

- How are developers and project managers expected to use these skills?
- What are the primary use cases for each participating skill?
- Should the skills remain independently usable?
- Under what conditions should the skills work together?
- Which existing usage patterns should be preserved?

### B. Execution patterns and routing

**Pattern 1 — Standalone execution**

```txt
User          User          User
  |             |             |
  v             v             v
Skill A       Skill B       Skill C ...
```

Users invoke the skill they need independently.

**Agentic AI architecture lens**

- **AAIA pattern:** Not applicable (single-agent execution).
- **Pattern interpretation:** Single-agent baseline; outside the three multi-agent patterns if only one agent runs.
- **Decision-making and control:** User invokes; skill-running agent reasons and acts within its scope.
- **Communication:** User input, tools and local artifacts.

**Pattern 2 — Optional handoff**

```txt
Skill A
   |
   v
Recommend next action
   |
   v
User decides
   |
   v
Skill B
```

The skill recommends a next action; the user controls execution.

**Agentic AI architecture lens**

- **AAIA pattern:** Agent flow (assembly line) — human-coordinated variant.
- **Pattern interpretation:** Human-coordinated flow.
- **Decision-making and control:** Skill recommends; user decides and initiates next execution.
- **Communication:** Relevant handoff artifacts or findings passed downstream.

**Pattern 3 — Automatic routing**

```txt
Skill A
   |
   | Condition satisfied
   v
Skill B
   |
   v
Return findings
```

A participating skill owns the routing instructions and delegates work to another skill under defined conditions, where supported by the runtime.

**Agentic AI architecture lens**

- **AAIA pattern:** Agent flow (assembly line) — conditional variant, if distinct agents execute the steps.
- **Pattern interpretation:** Conditional agent flow if independent agents are invoked; may be a delegated call depending on runtime.
- **Decision-making and control:** Participating skill or explicit rule selects the route and initiates authorized work.
- **Communication:** Scoped handoff; findings returned as applicable.

**Pattern 4 — Coordinator-based execution**

```txt
           User
             |
             v
        Coordinator
             |
      +------+------+
      |      |      |
      v      v      v
  Skill A Skill B Skill C ...
```

A separate component selects skills and manages interactions.

**Agentic AI architecture lens**

- **AAIA pattern:** Orchestrator (hub-and-spoke).
- **Pattern interpretation:** Orchestrator if a central component manages agent delegation.
- **Decision-making and control:** Optional coordinator selects and delegates work within authorized limits; humans retain approval rights.
- **Communication:** Coordinator supplies relevant context and collects results.

**Pattern 5 — Collaboration (optional)**

```txt
              Agent A
              /     \
             /       \
            v         v
        Agent B <---> Agent C
             ^         ^
             |_________|

       Peer-to-peer exchanges
       Shared goal and scoped context
```

Specialized agents work toward a shared goal, exchange findings, and coordinate their next actions as peers rather than relying on a central coordinator to route every interaction. Each agent retains its own responsibility and acts within defined permissions. Human approval remains required for material decisions.

**Agentic AI architecture lens**

- **AAIA pattern:** Collaboration (peer-to-peer).
- **Pattern interpretation:** Distributed coordination among independently executing agents. Unlike automatic routing, collaboration allows peers to exchange findings and revise their work iteratively rather than simply following a defined downstream transition.
- **Decision-making and control:** Agents make local decisions within their assigned responsibilities and coordinate through agreed rules. Contracts must define ownership, conflict resolution, escalation, termination conditions and human approval boundaries.
- **Communication:** Bidirectional exchanges of scoped context, findings, questions and revisions through supported messaging or shared artifacts. Avoid unrestricted access or unnecessary context sharing.

**PRD-to-Sprint example:** An agent using Sprint Assessment identifies an ambiguous requirement and exchanges evidence with an agent using Refine Requirements. The latter investigates and returns clarifications or open decisions; the assessment agent reassesses the affected ticket. Both remain within their respective responsibilities, and any material scope change requires human approval.

**Trade-off:** Peer collaboration may help when a problem genuinely requires iterative reasoning across specialties. It also increases coordination complexity, potential conflicting decisions, repeated execution and context costs. Establish clear communication contracts, bounded iterations and escalation rules before adoption.

**Status:** Optional architectural alternative for team discussion, not an approved or implemented execution pattern. Existing macro and micro feedback loops support iterative collaboration between roles, but are not evidence of actual peer-to-peer agent execution. Runtime support and behavioral validation are required.

#### Architecture at different levels

A single system can combine architectural patterns at different scopes. Distinguish the overall workflow structure, cross-skill integration, and the internal execution of each skill. These are architectural scopes, not additional engineering stages or workflow phases.

**Level 1 — Workflow-level architecture**

**Question:** How is work organized across the entire PRD-to-Sprint workflow?

**AAIA pattern:** Agent flow (assembly line), with conditional paths and feedback, if the participating skills run as distinct agents. Otherwise, this is a skill-based workflow flow.

```txt
        Product Framing
        PRD Development
               |
               v
      Requirements Refinement
        Refine Requirements
               |
        Technical design?
           /        \
         Yes         No
          |           |
          v           |
   Technical Readiness|
   (Design + review)  |
          |           |
          +-----+-----+
                |
                v
        Delivery Planning
    Jira Ticket Decomposition
                |
                v
       Governance & Review
          (Human approval)
                |
                v
          Sprint Planning
         Sprint Assessment
                |
                v
       Human sprint selection

   Feedback may return affected
   work to an earlier phase.
```

The workflow defines the phase sequence, requirements-only shortcut, expected artifacts, human decisions and macro feedback routes. It does not by itself specify who invokes the next skill.

**Level 2 — Skill-level architecture**

**Question:** How does an individual skill execute its responsibilities internally?

**AAIA pattern:** Orchestrator (hub-and-spoke), where a parent agent delegates ticket assessment to independently executing workers.

```txt
          Sprint Assessment
             Parent agent
                  |
         Batch of Jira tickets
                  |
       +----------+----------+
       |          |          |
       v          v          v
    Agent 1    Agent 2    Agent N
    Ticket 1   Ticket 2   Ticket N
       |          |          |
       +----------+----------+
                  |
                  v
      Aggregate findings and
      per-ticket execution status
```

Sprint Assessment's documented one-subagent-per-ticket strategy is a manager-worker example. Actual dispatch, parallelism, result aggregation and failure isolation must be verified in the runtime. Other skills may execute with a single agent and do not necessarily need internal orchestration.

**Level 3 — Integration-level architecture**

**Question:** How do independently usable skills exchange information, hand off work and handle feedback?

**AAIA pattern:** Depends on the selected execution option: agent flow, orchestrator or collaboration, where genuine multi-agent execution is supported.

```txt
   Sprint Assessment
           |
           | Ambiguous requirement
           | Finding + ticket + evidence
           v
    Handoff / routing decision
    (User or authorized mechanism)
           |
           v
    Refine Requirements
           |
           | Clarification or open decision
           v
    Review affected ticket
           |
           v
   Sprint Assessment (if needed)
```

This illustrates a conditional micro feedback loop. A user may initiate the handoff manually, an approved coordinator may route it, or collaborating agents may exchange findings if peer-to-peer execution is justified. Material product-scope changes still require human approval. The trigger, payload, authority and rerun rules belong in Stage 3 Skill Contract Design.

**How the levels coexist**

| Architecture level | Scope | Example in this project |
| --- | --- | --- |
| Workflow | Entire product-to-sprint process | Sequential/conditional flow with human checkpoints and macro feedback |
| Skill | Internal execution of one skill | Sprint Assessment parent-agent delegation and aggregation |
| Integration | Interactions between independently usable skills | Optional handoffs, automatic routing, optional coordinator or peer collaboration |

For example, the overall workflow may remain sequential while Sprint Assessment uses internal orchestration, and cross-skill handoffs remain human-controlled. Selecting an internal orchestrator does not require adding a workflow-level orchestrator.

Patterns can coexist. A skill is reusable instructions/capability, not automatically a separately executing agent. A coordinator may also be deterministic rather than agentic. Classify the actual architecture by runtime behavior, not names.

**Selection principle:** Start with standalone use and simple handoffs. Add automation, centralized coordination or peer collaboration only when usage and evidence justify the additional complexity. Preserve independent skill use and human approval boundaries. The proposed coordinator and collaboration pattern are not approved decisions.

#### Architectural consideration — Pattern 3 vs. Pattern 4

Skill responsibilities were intentionally separated to preserve loose coupling and standalone usability. Embedding automatic cross-skill routing inside individual skills (Pattern 3) risks reintroducing coupling at the execution level and undermining that original design objective.

A standalone invocation should not necessarily trigger another skill when an issue is detected. A standalone mode or routing parameter could prevent this behavior, but workflow coordination rules and dependencies would still reside inside the domain skill.

With Pattern 4, a separate, optional coordinator owns routing, sequencing, handoffs and feedback. Individual skills focus on their own responsibilities and report findings; the coordinator decides what to execute next within the authorized workflow. Users can still invoke skills directly.

| Consideration | Pattern 3 — Direct automatic routing | Pattern 4 — Coordinator |
| --- | --- | --- |
| Routing ownership | Inside participating skills | Separate coordination component |
| Standalone use | May need explicit routing restrictions | Can bypass the coordinator |
| Coupling | May introduce cross-skill invocation dependencies | Domain skills depend on agreed interfaces rather than direct invocation |
| Maintenance | Routing rules may be spread across skills | Routing rules can be managed centrally |
| Trade-off | Simpler for a small, bounded transition | Additional component to maintain and evaluate |

```txt
Pattern 3: routing inside the skill

User
  |
  v
Skill A [Domain + routing logic]
  |
  | Automatic invocation
  v
Skill B

Pattern 4: routing separated

User -- standalone --> Individual skill
  |
  +-- integrated --> Optional Coordinator
                         |
                         +--> Skill A
                         +--> Skill B
                         +--> Skill C ...
```

#### Proposed architectural direction

Keep standalone execution and optional human-controlled handoffs available. If the team needs automated cross-skill execution, consider an optional coordinator rather than embedding workflow routing in every individual skill. Direct routing is not inherently incompatible with loose coupling, but it needs explicit boundaries to preserve independent use. A coordinator also needs well-defined contracts and actual harness/runtime support; a `SKILL.md` alone does not guarantee orchestration.

This is a proposed architectural preference for discussion, not an approved team decision. The main question is whether the team's actual usage justifies the extra coordination component.

#### Questions

- Which execution patterns are preferred?
- Should multiple execution patterns be supported?
- Who should determine the next action: the user, the skill, a coordinator or collaborating agents within agreed boundaries?
- Is there a real need for automatic orchestration or peer collaboration, or are manual handoffs sufficient?

These patterns are discussion alternatives, not approved design decisions.

### C. Routing and feedback

```txt
Participating skill
        |
        v
Identifies an issue
        |
        +-- Unclear requirements
        +-- Missing technical details
        +-- Oversized ticket
        +-- Unresolved dependencies
        |
        v
What should happen next?
```

- When a skill discovers an issue outside its responsibility, should it recommend the appropriate skill or next action?
- Which issues should each skill investigate independently, and which should be handed off?
- Should feedback automatically trigger another skill or require a user decision?
- Should re-execution be limited to affected work items or artifacts after an issue is resolved?
- Who determines when the workflow proceeds?

### D. Batch processing and dispatch

```txt
      Batch-capable skill
              |
       Batch of work items
              |
     +--------+--------+
     |        |        |
     v        v        v
  Agent A  Agent B  Agent C ...
     |        |        |
     +--------+--------+
              |
       Combined result
```

Applies to skills that process batches of work, such as Jira ticket assessment. Discuss existing dispatch strategies without assuming that every skill requires subagents or batch processing.

- Where one subagent per work item is already used, should that strategy be retained?
- Should subagents be dispatched for every work item or only when necessary?
- Are there concerns about token consumption or execution time?
- What issues have been observed with the current approach?
- Are there opportunities to simplify execution and isolate individual work-item failures?

### E. Department standards and plugin deployment

**Purpose:** Identify existing departmental standards and expectations for developing, distributing, and maintaining the skills as a Codex plugin.

- Are there established departmental standards or conventions for developing Codex plugins?
- How will the plugin be distributed and made available to developers?
- Are there requirements for configuration, permissions, or external tool integrations?
- How will plugin updates, versioning and maintenance be managed?
- Is there an existing review or approval process before making the plugin available to the department?

```txt
Skill Development
       |
       v
Plugin Packaging
       |
       | Department standards
       | Configuration and permissions
       v
Distribution & Deployment
       |
       v
Department-wide Usage
       |
       v
Maintenance & Updates
```

Existing departmental requirements, if any, should inform the contract design and deployment approach. No new standards or deployment mechanisms are assumed.

---

## 3. Planned next steps

**Stage 3 — Skill Contract Design (next task)**

- [ ] **Finalize skill cleanup:** Resolve remaining overlaps, ambiguities and responsibility gaps.
- [ ] **Define individual skill contracts:** Establish inputs, outputs, responsibilities and behavioral guarantees.
- [ ] **Define fixed contractual expectations:** Establish consistent output structures, required behaviors, approval boundaries and quality criteria.
- [ ] **Define flexible non-deterministic behavior:** Allow findings, recommendations, and investigation approaches to vary within contractual boundaries.
- [ ] **Define integration contracts:** Establish handoffs, ownership, failure handling, and feedback between skills.
- [ ] **Consider applicable industry standards and practices:** Design by Contract, Agent Skills specifications, structured interfaces, guardrails and evaluation-driven development. Adopt selectively.
- [ ] **Contract approval checkpoint:** Review and approve material design decisions before implementation.

Focus: Interface and integration design — formalize boundaries, simplify interactions, and establish behavioral expectations. These are design objectives, not completed or approved implementation changes.

| APOSD | AAIA | Workflow application | Contract design methodology | Actual source instructions (`SKILL.md`) | Engineering finding / coverage |
| --- | --- | --- | --- | --- | --- |
| Abstraction and encapsulation | Communication; control | Expose the information users and other skills need without requiring them to manage internal execution details. Specify the information and authorized actions exposed to callers without revealing unnecessary execution details. | • Step 2 — High-level interactions and responsibility boundaries<br />• Step 3 — Design the minimal applicable contracts<br />• Dimension 1 — Interface<br />• Dimension 2 — Behavioral Guarantees | [Step 3, lines 122–126](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L122-L126) — Specify observable obligations and permissible variability without prescribing internal reasoning unnecessarily. [Contract dimensions, lines 143–146](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L143-L146) — Define exchanged artifacts and required behavior at the boundary. | DIRECT — Boundary-level interfaces and behavioral guarantees are explicit in the design methodology. Actual encapsulation of target skills remains to be designed, implemented and validated. |
| Deep modules | Communication; control | Aim for simple external interfaces that encapsulate meaningful internal functionality; verify this through later behavioral validation. Define simple invocation and handoff interfaces that encapsulate internal reasoning; validate behavior later. | • Step 1 — Scope, baseline and unresolved decisions<br />• Step 3 — Design the minimal applicable contracts<br />• Dimension 1 — Interface<br />• Dimension 2 — Behavioral Guarantees | [Contract scope, lines 95–105](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L95-L105) — Limit contracts to material guarantees and connections; preserve independent entry. [Step 3, lines 122–126](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L122-L126) — Avoid prescribing internal reasoning and imposing unnecessary rigid schemas. [Contract vocabulary, lines 143–146](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L143-L146) — Keep simple contracts short and define observable boundaries. | PARTIAL — The methodology favors simple external agreements and leaves internal reasoning flexible, but does not explicitly measure interface complexity relative to implementation functionality. Deep-module design remains a design objective; no runtime result is established. |
| Information ownership | Decision-making; communication | Formalize authoritative sources of shared information and define ownership in the contracts. Define decision owners, authoritative information, allowed recommendations, escalation conditions and source/version references. | • Step 2 — High-level interactions and responsibility boundaries<br />• Step 3 — Design the minimal applicable contracts<br />• Dimension 3 — Ownership, Security & Authority<br />• Dimension 5 — Observability & Traceability<br />• Step 4 — Trade-offs, human decision gate and Stage 4 handoff | [Step 2, lines 112–115](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L112-L115) — Identify proposed decision/result owners, producers, consumers, verifiers, approvers and feedback boundaries. [Contract dimensions, lines 147–150](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L147-L150) — Specify authority, source IDs, revisions and evidence status. [Step 4, lines 170–176](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L170-L176) — Record material unresolved decisions and human approval. | DIRECT — Ownership and traceable information exchange are explicit design requirements. Target-specific authoritative sources, owners and approval decisions remain to be established in SC-xx/IC-xx and D-xx records. |
| Interface simplification | Communication; control | Define clear inputs, outputs, handoffs, and necessary guarantees without exposing unnecessary implementation details. Specify required inputs and outputs, structured findings, handoff schemas, minimum sufficient context and preconditions for invocation. | • Step 1 — Scope, baseline and unresolved decisions<br />• Step 3 — Design the minimal applicable contracts<br />• Dimension 1 — Interface<br />• Dimension 2 — Behavioral Guarantees<br />• Dimension 6 — Compatibility & Evolution | [Contract scope, lines 95–101](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L95-L101) — Avoid inventing integrations or duplicating individual guarantees in integration contracts. [Step 3, lines 124–127](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L124-L127) — Specify fixed versus flexible expectations and justify any schema or controls. [Contract vocabulary, lines 143–150](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L143-L150) — Use only applicable dimensions and supported forms; omit filler. | DIRECT — Minimal, consumer-facing interfaces and required/optional inputs are explicitly designed. Target contract wording, necessary artifacts and compatibility choices are not yet approved or implemented. |
| Separation of concerns | Decision-making; control | Keep reusable mechanisms, domain-specific reasoning, and workflow-specific coordination policies distinct where justified. Separate fixed routing policy from flexible agent reasoning; define delegation limits, permissions, approval gates, stopping conditions, fault isolation and authorized re-execution. | • Step 2 — High-level interactions and responsibility boundaries<br />• Step 3 — Design the minimal applicable contracts<br />• Dimension 2 — Behavioral Guarantees<br />• Dimension 3 — Ownership, Security & Authority<br />• Dimension 4 — Reliability & Feedback | [Contract scope, lines 100–101](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L100-L101) — Separate individual skill guarantees from additional interaction agreements. [Step 2, lines 113–118](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L113-L118) — Keep coordinator routing and context passing distinct from substantive component decisions. [Step 3, lines 124–127](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L124-L127) — Distinguish fixed obligations from permitted reasoning variability and specify proportionate enforcement. [Contract dimensions, lines 147–148](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L147-L148) — Define authority, prohibited side effects, failure and feedback. | DIRECT — Distinct domain, interaction and authority responsibilities are part of the contract-design methodology. Actual delegation, approval enforcement and fault isolation require approved designs and later validation. |
| System-wide complexity and trade-offs | Decision-making; control; communication | Compare manual handoffs, direct routing, and an optional coordinator based on total usage and maintenance complexity. Compare coordination patterns, routing triggers, authority boundaries and context-transfer costs; adopt only justified contracts. | • Step 2 — High-level interactions and responsibility boundaries<br />• Step 3 — Design the minimal applicable contracts<br />• Step 4 — Trade-offs, human decision gate and Stage 4 handoff<br />• Section 5 — Cross-Cutting Guarantees & Trade-offs | [Step 2, lines 114–118](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L114-L118) — Compare material interaction patterns; prefer simpler optional handoffs unless coordination is justified. [Step 4, lines 170–176](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L170-L176) — Present a minimum option, alternatives, downsides, human decisions and the smallest implementation handoff. [Output contract, lines 184–191](https://github.com/rlynjb/dotskills/blob/main/skills/skill-contract-design/SKILL.md#L184-L191) — Consolidate material cross-cutting risks and trade-offs. | DIRECT — Minimality and alternative/trade-off analysis are explicit design instructions. Whether a coordinator or another pattern reduces overall system complexity remains an unresolved team and design decision. |

**DCC contract coverage:** Specify decision authority and acceptable reasoning variability, execution authorization and failure behavior, and required context and evidence. The axes complement rather than replace contractual guarantees.

Example: Sprint Assessment can identify an unclear requirement and return evidence; a user or approved coordinator may initiate Refine Requirements; Refine Requirements owns clarification within scope. A material product-scope change requires the appropriate human decision. Contract design must specify the actual trigger, payload, owner, and approval boundary. This is illustrative, not a verified integration.

**Stage 3 decision lens:** Who decides? Who executes? What information is exchanged? Compare direct routing and optional orchestration using all three axes alongside the traditional software engineering trade-offs. Formalize only justified and approved contracts.

**Design considerations for Stage 3:** Establish authoritative information ownership; simplify skill interfaces; separate reusable capabilities from specialized skill reasoning and workflow-specific routing; and consider a coordinator only if it removes more complexity than it introduces. Preserve necessary human approval and trust boundaries. These are design objectives, not approved implementation decisions.

**Stage 4 — Implementation**

- [ ] Apply authorized contract changes.
- [ ] Conduct Implementation Alignment Review against the approved contracts.

**Agentic AI engineering lens — implementation**

Apply approved decision rules and authorization gates, supported runtime dispatch, and scoped communication interfaces. Alignment review checks whether implementation matches the agreed DCC responsibilities; instructions alone do not establish permission enforcement or runtime orchestration.

**Stage 5 — Behavioral Validation**

- [ ] Evaluate standalone and integrated behavior, fixed guarantees and acceptable variability. Verify more than output structure alone.
- [ ] Profile dispatch and resource efficiency separately.

**Agentic AI engineering lens — behavioral validation**

| Architectural axis | Stage 5 validation focus |
| --- | --- |
| Decision-making | Correct routing and escalation under representative and ambiguous scenarios; human decisions are not silently overridden. |
| Control | Correct invocation and dispatch, approval enforcement, no unauthorized execution, safe termination and isolated work-item failures. |
| Communication | Required context arrives accurately; handoffs handle missing/invalid data; context sharing is appropriately scoped; profile token and latency costs. |

Evaluate both standalone and integrated execution. Distinguish contract compliance from permissible variability and support conclusions with actual test results or traces.

**Status:** The reusable methodology has been expanded in DotSkills; workplace integration and behavioral validation remain pending.

---

## 4. Expected meeting outcomes

| Information needed | Expected outcome |
| --- | --- |
| Intended usage | Clear use cases and independent entry points |
| Execution patterns | Preferred manual, automatic or coordinator-based routing |
| Feedback routing | Expectations for handling discovered issues |
| Dispatch behavior | Direction for batch processing and worker assignment where applicable |
| Department standards and deployment | Plugin conventions, distribution, configuration, approvals and maintenance expectations |
| Next steps | Alignment on upcoming engineering work |

**Decision capture — complete after the meeting**

| Topic | Agreement or open question | Follow-up |
| --- | --- | --- |
| Skill usage | TBD | TBD |
| Execution and routing | TBD | TBD |
| Feedback and re-entry | TBD | TBD |
| Batch dispatch | TBD | TBD |
| Department standards and plugin deployment | TBD | TBD |

**Reminder:** Gather requirements for the integration design rather than conduct a joint contract-design session. Feed the findings into Stage 2/3, prepare proposed agreements independently, and return material decisions for review before implementation.

## Related references

- [PRD-to-Sprint Workflow — Detailed Reference Notes (November 2026)](https://app.notion.com/p/424d17bf3893812e99e8d325ec7dc0e0)
- [DotSkills — root README](https://github.com/rlynjb/dotskills/blob/main/README.md)
- [Stage 2 — Skill Responsibility & Overlap Audit](https://github.com/rlynjb/dotskills/tree/main/skills/skill-responsibility-overlap-audit)
- [Stage 3 — Skill Contract Design](https://github.com/rlynjb/dotskills/tree/main/skills/skill-contract-design)
- [Latest standards-informed engineering update](https://github.com/rlynjb/dotskills/commit/bf901dbcc85abb66b44958a985f6b01654f9282e)
