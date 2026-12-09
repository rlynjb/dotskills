# PRD-to-Sprint Workflow — Coworker Discussion & Next Steps

**Table of contents**

- [1. Progress overview](#1-progress-overview)
  - [Verbal explanation — meeting practice](#verbal-explanation--meeting-practice)
- [2. Discussion questions](#2-discussion-questions)
  - [A. Intended usage](#a-intended-usage)
  - [B. Execution patterns and routing](#b-execution-patterns-and-routing)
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

**Engineering concepts and design rationale**

| Engineering concept | Application to the PRD-to-Sprint workflow |
| --- | --- |
| Modularity | Preserve four independently usable skills within the six-phase architecture. |
| Loose coupling | Avoid unnecessary cross-skill invocation dependencies; support optional handoffs. |
| Separation of concerns | Distinguish product framing, requirements refinement, ticket construction, readiness assessment, and human decisions. |
| Composability | Allow standalone skills to participate in a larger workflow through agreed interfaces. |
| System-wide complexity | Avoid unnecessary architectural components and evaluate whether combining or separating functionality simplifies the overall workflow. |

**Stage 2 — Investigation:** The focus shifted to component-level investigation. Each skill was examined through six considerations: inputs, responsibilities, outputs, handoffs, boundaries, and feedback. Overlapping responsibilities were identified and addressed during the initial cleanup, with remaining gaps to be resolved during contract design.

**Engineering concepts and design rationale**

| Engineering concept | Application to the PRD-to-Sprint workflow |
| --- | --- |
| Cohesion | Keep related responsibilities together within a skill, rather than fragmenting functionality unnecessarily. |
| Responsibility ownership | Identify who owns a responsibility, who reports findings, and who approves changes. |
| Information hiding | Examine where internal design knowledge belongs and identify duplicated ownership across skills. |
| Interface vs. implementation | Examine each skill's inputs, outputs, responsibilities, handoffs, boundaries, and feedback to distinguish external expectations from internal execution. |
| Elimination of unnecessary duplication | Identify and address redundant responsibilities or implementation where justified. |
| Intentional overlap and independent verification | Distinguish conflicting ownership from useful checks performed for different purposes; preserve independent verification where warranted. |
| General-purpose vs. special-purpose functionality | Examine which capabilities are reusable and which responsibilities belong to a specialized skill; avoid premature extraction. |

**Illustrative boundary:** Refine Requirements can clarify ambiguous requirements, while Sprint Assessment can independently detect and report remaining ambiguities. Both may analyze the same information, but they need not own the same resolution responsibility. This is an example of the intended distinction, not a verified source-code finding.

**Note:** These principles are grouped by their primary application, not exclusive to a single stage. The Stage 1 and Stage 2 entries explain the rationale and review lens for completed work; they do not establish that every principle has been verified in the implementation.

**Architectural objective:** Preserve loose coupling and independent execution while promoting cohesion within skills, clear responsibility ownership, and simple interfaces. Evaluate separation and consolidation based on total system complexity, not merely the number of components.

```text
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

### Verbal explanation — meeting practice

> So far, I've completed the first two stages of the PRD-to-Sprint engineering workflow.
>
> For Stage 1, I took a top-down approach, starting with the overall architecture before getting into the individual skills. My primary design considerations were modularity, loose coupling, separation of concerns, and composability.
>
> I wanted each skill to remain independently usable while still being able to participate in a larger workflow, with clear responsibilities, human approval checkpoints, and feedback paths.
>
> For Stage 2, I shifted to a component-level approach. I examined the individual skills based on six considerations: inputs, responsibilities, outputs, handoffs, boundaries, and feedback. I identified unnecessary overlapping responsibilities and performed some initial cleanup.
>
> The objective wasn't to eliminate all overlap. It was to establish clear responsibility ownership and improve cohesion while preserving useful independent verification. Just because two skills analyze the same information doesn't necessarily mean they should own the same responsibility.
>
> Ideally, each skill should encapsulate its internal complexity behind a relatively simple interface. At the same time, I want to make sure we aren't introducing unnecessary complexity by separating responsibilities too much. Ultimately, the goal is to minimize the complexity of the overall system, not just the complexity of each skill.
>
> Moving into Stage 3, I'd like to understand how the team intends to use these skills before formalizing their interfaces and contracts, and determining whether additional coordination would actually simplify the workflow.

**Quick mental anchor:** High cohesion within skills. Loose coupling between skills. Simple interfaces. Minimal system-wide complexity.

---

## 2. Discussion questions

**Overview:** Establish how the team intends to use the skills, both independently and together. Clarify preferred execution patterns, routing, feedback handling, and batch dispatch to determine whether additional coordination is necessary. Identify any departmental standards for Codex plugin deployment and maintenance.

The findings will inform Stage 3 contract design while preserving loose coupling and avoiding unnecessary complexity. The discussion focuses on requirements, not technical contract design.

**Discussion topics at a glance**

| Topic | Focus |
| --- | --- |
| A. Intended usage | How the skills will be used independently and together. |
| B. Execution patterns and routing | Standalone execution, optional handoffs, direct automatic routing and coordinator-based execution. |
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

```text
User          User          User
  |             |             |
  v             v             v
Skill A       Skill B       Skill C ...
```

Users invoke the skill they need independently.

**Pattern 2 — Optional handoff**

```text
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

**Pattern 3 — Automatic routing**

```text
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

**Pattern 4 — Coordinator-based execution**

```text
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

**Architectural consideration — Pattern 3 vs. Pattern 4**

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

```text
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

**Proposed architectural direction:** Keep standalone execution and optional human-controlled handoffs available. If the team needs automated cross-skill execution, consider an optional coordinator rather than embedding workflow routing in every individual skill. Direct routing is not inherently incompatible with loose coupling, but it needs explicit boundaries to preserve independent use. A coordinator also needs well-defined contracts and actual harness/runtime support; a `SKILL.md` alone does not guarantee orchestration.

This is a proposed architectural preference for discussion, not an approved team decision. The main question is whether the team's actual usage justifies the extra coordination component.

**Questions**

- Which execution patterns are preferred?
- Should multiple execution patterns be supported?
- Who should determine the next action: the user, the skill or a coordinator?
- Is there a real need for automatic orchestration, or are manual handoffs sufficient?

These patterns are discussion alternatives, not approved design decisions.

### C. Routing and feedback

```text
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

```text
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

```text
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

**Engineering concepts and design rationale**

Focus: Interface and integration design — formalize boundaries, simplify interactions, and establish behavioral expectations. These are design objectives, not completed or approved implementation changes.

| Engineering concept | Application to the PRD-to-Sprint workflow |
| --- | --- |
| Abstraction and encapsulation | Expose the information users and other skills need without requiring them to manage internal execution details. |
| Deep modules | Aim for simple external interfaces that encapsulate meaningful internal functionality; verify this through later behavioral validation. |
| Information ownership | Formalize authoritative sources of shared information and define ownership in the contracts. |
| Interface simplification | Define clear inputs, outputs, handoffs, and necessary guarantees without exposing unnecessary implementation details. |
| Separation of concerns | Keep reusable mechanisms, domain-specific reasoning, and workflow-specific coordination policies distinct where justified. |
| System-wide complexity and trade-offs | Compare manual handoffs, direct routing, and an optional coordinator based on total usage and maintenance complexity. |

**Design considerations for Stage 3:** Establish authoritative information ownership; simplify skill interfaces; separate reusable capabilities from specialized skill reasoning and workflow-specific routing; and consider a coordinator only if it removes more complexity than it introduces. Preserve necessary human approval and trust boundaries. These are design objectives, not approved implementation decisions.

**Stage 4 — Implementation**

- [ ] Apply authorized contract changes.
- [ ] Conduct Implementation Alignment Review against the approved contracts.

**Stage 5 — Behavioral Validation**

- [ ] Evaluate standalone and integrated behavior, fixed guarantees and acceptable variability. Verify more than output structure alone.
- [ ] Profile dispatch and resource efficiency separately.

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
