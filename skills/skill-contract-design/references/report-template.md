# Skill Contract Design — Stage 3 Report Template

This is the **default contract-design output template**, not a source of target facts or approvals. Replace brackets with actual inspected evidence. Keep the seven numbered section titles and the source-backed junior-friendly explanations. `F-xx (Cx)` refers only to real prior Stage 2 findings; `SC-xx/IC-xx`, `D-xx` and `V-xx` are report-local Stage 3 references.

**Choose the mode first:** When `implementation_alignment_review: on` is explicitly selected, use [implementation-alignment-review.md](implementation-alignment-review.md) and its **separate five-section source alignment report** instead of these seven design-mode sections. Ignore and disclose supplied `reviews` or legacy design-review selectors without normalizing or validating them or loading their catalog/references. Don't silently rerun contract design, revise an approved baseline, change skill files or perform Stage 5 tests.

**Design-mode selections:** Resolve optional review requests through the [review catalog](review-catalog.md), with [compatibility handling](review-catalog.md#compatibility-with-existing-prompts) only when `reviews` is absent. Core-only requests do not load the catalog or optional question files. Example tables below do not activate review families; render only the resolved entries, deduplicated and in their canonical order. Invalid selectors or mixed new/legacy syntax are selection errors in design mode.

## 1. Executive Summary

- **Goal and contract scope:** [Individual skill(s), specific integration(s), or full workflow/both; identify included/excluded targets and relevant connections, assumptions and missing sources.]
- **Optional reviews:** [Resolved groups/IDs, or none. Identify any entries selected by `conference:relevant` or `industry:relevant`; explain their applicability here or once beside the corresponding Section 5 coverage.]
- **Inspected sources:** [Exact skill paths/revisions, Stage 1 reference if supplied, Stage 2 report if supplied, current contracts if any.]
- **Recommendation:** [Smallest adequate individual guarantees or manual/optional handoff or bounded coordinator choice, according to scope; status PROPOSED.]
- **Important uncertainty:** [Missing owner/permission decisions, absent source data or host evidence; don't invent a runtime failure.]

## 2. Current Skill Boundaries & Stage 2 Evidence

For 2–3 skills, keep a **compact side-by-side table**; don't put long findings inside cells:

| Consideration | [Skill A] | [Skill B] |
| --- | --- | --- |
| Starting inputs | [Own required/optional inputs + direct source] | [Own required/optional inputs + direct source] |
| Owned responsibility | [What it decides + source] | [What it decides + source] |
| Independent outputs | [Complete standalone artifact + source] | [Complete standalone artifact + source] |
| Existing connection | [Documented vs proposed optional output; source] | [Documented vs proposed consumption; source] |
| Approval / feedback | [Decision authority + source] | [Return route + source] |

**Material Stage 2 findings carried forward:** [`F-01 (C4)` → affected contract/decision, direct audited source, or `No Stage 2 findings supplied`.] Treat original recommendations as *proposals*, not adopted design.

For a single skill, use a short vertical profile instead of inventing a second table column. For four or more, group by actual interaction when applicable, or by selected skill for independent-only review. Use skill names as column labels; producer/consumer labels apply only to actual connections.

**Relevant expectation classifications:** Reuse the Stage 2 core inventory where available: fixed obligations, flexible behavior, structural/behavioral/semantic types and material unclear boundaries. Cite actual source and existing F-xx (Cx); if no audit exists, state the limited source-review basis. Do not repeat the full Stage 2 audit or infer approvals.

## 3. Proposed Interaction & Ownership Map

Describe **only the connection(s) actually under review**; a local interaction is not necessarily the full workflow. **Choose details based on inspected source, supplied findings, justified design proposals or explicit user intent**, and identify DOCUMENTED vs PROPOSED paths. Keep the existing broader architecture intact unless a change is explicitly designed and approved.

- **Intended connection / standalone entry:** [Actual producer → consumer or one skill's own entry/exit; optional versus genuinely required context; avoid inventing a partner or independent behavior.]
- **Relevant interaction pattern — only if explanatory value:** [Name the **evidenced or explicitly proposed** behavior, e.g. direct handoff, conditional next-step branch, human approval gate, justified sequence, fan-out/fan-in, optional coordinator or conditional feedback. In **one or two sentences**, state **what initiates the path, what happens/which owner chooses, why it helps, and one material trade-off or constraint**. Label PROPOSED or NOT VERIFIED where appropriate; no pattern catalogue or mandatory new architecture. If no distinct pattern matters, **omit this item**.]
- **Proposed decision owner:** [Who produces, consumes, clarifies or approves a consequential change; do not guess.]
- **Conditional feedback route — include only when material:** [Identify an evidenced or specifically proposed return for clarification/revision: triggering finding, owner, approval requirement, what may change if authorized, and whether to revisit the affected step or continue without changes. Label a newly suggested loop PROPOSED. If no meaningful feedback path applies, **omit this bullet and the feedback branch, but retain the required map for a meaningful cross-skill handoff**.]
- **Why standalone skills matter — include only when relevant:** [One or two team-facing sentences **only if** independent invocation, optional handoff or selective re-entry is supported by the evidence or is a justified design choice. Explain the practical branching/iteration benefit, and retain contract, actual prerequisite and human-approval boundaries. If standalone use is unsupported, contradictory or not relevant, describe the real dependency/uncertainty instead; **do not assert flexibility as a fact**.]
- **Simpler path vs coordinator — only if a coordination choice is material:** [NOT NEEDED / CONDITIONAL PROPOSAL / DEFER, with evidence and trade-off. Feedback alone does not require a coordinator.]
- **Human checkpoints — when applicable:** [Actual/proposed approval boundaries; distinguish a suggestion from an authorized change.]
- **ASCII interaction map — required for meaningful cross-skill integrations:** [Include a compact map in a fenced `text` code block for meaningful scoped documented or proposed integrations, even a simple direct or optional forward handoff. Combine related connections in one readable map where practical; group complex scopes only if necessary. Show participants, handoff direction, relevant trigger and owner, optional/required context, and applicable decision/approval/feedback paths. Use short labels, narrow vertical layout and simple ASCII connectors (`|`, `v`, `-->`, `+--`); **never Mermaid or render-dependent diagrams**. Identify documented versus proposed routing. Explain the map in prose, not instead of it. When no meaningful return is supported, omit only that return branch, not the map. For standalone-only scope without a meaningful cross-skill connection, a diagram is optional when useful. If no meaningful connection is established, state the evidence/scope limit; do not invent one.]

**Illustrative plain-ASCII example — simple optional forward handoff (adapt to actual scope):**

```text
[Producer skill result]
       |
       | optional, user-chosen context
       v
[Consumer skill]
       ^
       |
[Standalone starting inputs, if supported]
```

Use a one-way map when no return path is supported. The standalone entry shown here is illustrative, not a requirement to add one to every design.

**Illustrative plain-ASCII example — add a conditional return only when a material feedback path applies:**

```text
[Skill A result]
       |
       | optional, user-chosen handoff
       v
[Skill B result]
       |
       v
{Material change needed?}
  | No  --> [Continue selected path]
  |
  + Yes --> [Owner reviews proposal]
                  |
                  v
           {Revision approved?}
             | No  --> [Defer / continue]
             |
             + Yes --> [Update owned artifact]
                            |
                            +--> [Revisit affected step
                                  only if necessary]
```

These are **ASCII interaction maps**, meant to remain readable directly in chat without rendering. A meaningful cross-skill integration always gets a map, but the illustrated feedback loop is not mandatory. If no material feedback path is supported, include the shorter one-way map adapted to the actual connection. Prose must accompany rather than replace a required map. Do not imply that a Markdown skill file executes dispatch, that an upstream revision was approved, or that an observed run occurred.

**Conditional, team-ready rationale (include only when the inspected interaction supports it):** "These skills can be used independently, with explicit handoffs when chosen. That lets us return a material finding to the responsible owner and revisit only affected work, without forcing one rigid sequence. Contracts and approvals still govern every connection." Adapt the statement to actual capabilities; never present it as a generic guarantee about all skills.

## 4. Proposed Contract Design

Use the two subsections below in order, following the selected scope. Individual-only: one card per selected skill; specific integration: only relevant IC cards plus individual guarantees needed for the connection, using existing SC references or compact new SC cards only as warranted; full workflow: one proportional SC per in-scope skill then one IC per material connection. State briefly when a group is not in scope or not applicable; identify inaccessible targets as NOT ASSESSED. Do not invent partners or cards. Use the same vertical A–D card format for both types; keep short labels, concise bullets and whitespace. Reference individual guarantees from integration cards instead of repeating them. Existing approved IDs and meanings are immutable, including legacy individual IC-xx; label legacy IDs in the correct group and allocate unused IDs for new cards.

### 4.1 Individual Skill Contracts

For each in-scope individual skill, use a descriptive card heading such as `SC-01 — [Skill] standalone entry/exit`. Name the owning skill, actual entry/output, behavioral and authority guarantees, failure behavior and applicable assumptions. Preserve real required prerequisites; do not invent a producer/consumer. If only a specific integration was requested, reference existing individual guarantees or draft a compact SC only when a material new individual guarantee is needed.

### 4.2 Integration Contracts

For each actual material connection, use a descriptive card heading such as `IC-01 — [Producer] → [Consumer]`. Name the exchange and the additional cross-boundary guarantees, with related SC references or documented individual guarantees only when relevant. Do not restate the complete individual contracts. Use the shared card format below for both groups (do not print a third subsection or placeholder card in the actual report).

**Shared A–D card format (apply under 4.1 or 4.2):**

#### [SC-xx or IC-xx — Descriptive contract title]

**Contract type and scope:** [Individual — owning skill and entry/exit; or Integration — producer → consumer and related existing SC/source references where applicable.]

**A. Understanding the proposed contract**

[In one short paragraph, explain what we are proposing, what problem it solves, why the skill or consumer benefits, and the main trade-off or alternative if material. Start with the reader's mental model, not the technical specification. Identify the proposal as such; do not imply current implementation.]

**B. How it would work in practice — only when helpful**

[One representative, clearly labeled hypothetical/proposed scenario. Use short prose or a few steps: starting situation/input → trigger and who chooses/initiates → information passed and how the receiving skill uses it → outcome. Show an alternate standalone, missing-input, failure or human-review path only if it matters. If a diagram adds clarity beyond Section 3, use narrow ASCII in a fenced `text` block only. Omit this whole subsection if A already gives a sufficient mental picture. Do not invent execution traces, automatic dispatch, source fields or actual approvals.]

**C. Technical contract**

Group the exact applicable guarantees under the following stable dimension headings and guiding questions, in the order shown. Keep the original dimension numbers when skipping inapplicable dimensions; do not print empty headings or invent requirements to complete the list. Use concise vertical subfield bullets, not a flat list or wide table. Separate source-backed current behavior, new proposal and unverified enforcement where material; link factual claims to evidence. Explain unfamiliar concepts at first useful occurrence. Avoid duplicating a rule across dimensions.

For each material clause, annotate its independent expectation type (STRUCTURAL / BEHAVIORAL / SEMANTIC) and variability (FIXED / FLEXIBLE, or unresolved D-xx decision). State what is required and what may vary within meaningful limits, not an exact natural-language answer. Keep the six technical dimensions; don't create additional cards or headings for the classifications.

**1. Interface — What do we exchange?**

- **Producer / consumer:** [Who provides and receives the information; omit artificial counterpart for standalone scope.]
- **Trigger / entry:** [Who chooses or initiates the handoff; optional or required; relevant standalone route.]
- **Required input:** [Minimum necessary starting or handoff information, distinguishing the two when relevant.]
- **Optional context:** [Additional information that MAY be supplied; preserve genuine optionality.]
- **Output:** [Expected result or artifact and format; reserve behavioral guarantees about it for dimension 2.]

**2. Behavioral Guarantees — What must be true before, after and throughout?**

- **Preconditions (before):** [Conditions that must hold before the selected operation; do not mistake optional upstream context for a prerequisite.]
- **Postconditions (after successful completion):** [What the result guarantees, not merely its name or format.]
- **Invariants (what must remain true):** [Properties preserved at relevant boundaries, e.g. standalone capability where supported, source identity, unresolved status and human approval state.]
- **Permissible variability (when material):** [What may differ across valid runs and the fixed structural, behavioral or semantic criteria that must still hold; e.g. different justified recommendations without changing approved intent. Avoid requiring exact wording or counts without a source-supported reason.]

**3. Ownership, Security & Authority — Who controls what?**

- **Responsibilities:** [Each skill's domain ownership and verification responsibility, rather than duplicating the Interface producer/consumer labels.]
- **Authority / approval:** [Who may propose, approve, reject or authorize material changes.]
- **Permissions / trust:** [Allowed and prohibited effects; source content treated as data; host/tool enforcement needs versus documented instructions.]

**4. Reliability & Feedback — What happens when something goes wrong or needs revision?**

- **Failure behavior:** [Material missing, conflicting, stale or invalid information; safe continuation/provisional results versus BLOCKED or NEEDS HUMAN; fault isolation when relevant.]
- **Feedback / recovery:** [Specific trigger, responsible recipient, approval boundary, resume/stop condition and what may be revisited; no invented loop or automatic dispatch.]

**5. Observability & Traceability — How can we understand and trace what happened?**

- **Evidence / traceability:** [Minimum source/requirement IDs, links, inspected revisions, decision status, evidence limitations or error reasons needed to understand a result. Only describe actual trace availability; do not promise unverified telemetry or runtime testing.]

**6. Compatibility & Evolution — How do we preserve compatibility as things change?**

- **Compatibility / evolution:** [Supported prose, excerpts, formats or revisions; meaningful consumer/host expectations; changes that could break a contract and any needed migration/revision boundary. Do not invent schemas, mandatory version infrastructure or host capabilities.]

**Requirement wording:** Use lightweight requirement language inspired by RFC 2119/8174: **MUST** = mandatory guarantee; **MUST NOT** = prohibited behavior; **SHOULD** = recommended behavior with justified exceptions; **MAY** = genuinely optional behavior. Use these uppercase terms sparingly for actual obligations or permissions, not descriptive facts or evidence labels. Name the responsible actor, applicable condition and observable outcome where material. Do not turn a recommendation into a mandatory rule or an optional input into a prerequisite. A proposed MUST is a design term, not evidence of human approval, implementation, enforcement or test success.

Explain why a term or guarantee matters only if the reader cannot already understand it from A/B. For example, an invariant is a property that must remain true at the relevant boundaries; preserving an independently usable path is an invariant when supported by the intended design. Keep the actual contract proportional to the connection. Do not repeat the conceptual rationale, walkthrough or evidence narrative in every dimension.

**D. Evidence and decisions**

- **Current documented behavior:** [Actual inspected sources and revisions supporting relevant existing behavior; direct links; identify evidence limits rather than guessing.]
- **Stage 2 findings:** [Real supplied F-xx (Cx) references and direct audited source, with a brief explanation of the finding that motivated this contract. If no Stage 2 report was provided, say so; do not invent a finding.]
- **Proposed change / what stays unchanged:** [In one concise statement, connect the evidence to the new agreement and identify existing behavior to preserve. Flag material UNVERIFIED ENFORCEMENT or other evidence limits; no new implementation claims. Refer to the exact guarantees in C rather than repeating them.]
- **Applicable standards/patterns (when material):** [Name the specification or practice, reason it applies, simpler alternative and whether it is required, optional guidance or unverified. Link actual Stage 2 findings if supplied; full industry coverage remains opt-in.]
- **Enforcement mechanism and verification method (when material):** [Identify control owner and point, guidance, inspected/proposed schema or deterministic validation, permission/approval controls, semantic rubric and/or human review. State violation response, limitations and proposed/inspected/observed status. Link material guarantees to observable checks or justified Section 7 V-xx candidates. In dimension 6 record compatibility/version/change rules where consumers depend on the agreement. Do not claim runtime enforcement or evaluation from a design.]
- **Dependencies:** [Describe actual prerequisites or unresolved design decisions in plain English: what is required or needs deciding and why it matters. Distinguish required prerequisites from optional context and identify unresolved blockers. For each decision, show `D-xx — descriptive title/question (Section 6)` and a brief **Why it matters** explanation. Use separate nested bullets for multiple dependencies. Each decision must appear with the same title/question in Section 6 and link back to this SC-xx/IC-xx. Never output a bare key. If none are identified, write `None identified`, qualifying material evidence limits.]
- **Status:** [PROPOSED / CONDITIONAL — NEEDS HUMAN / APPROVED — DESIGN ONLY, supported by explicit human approval and unresolved required decisions. Separate status from dependencies; never claim implemented or tested.]

**Illustrative reading-order example (not target evidence, an imposed handoff, or a fixed decision ID):**

#### IC-01 — Optional Forward Handoff

**Connection:** Upstream planning skill → downstream refinement skill

**A. Understanding the proposed contract**

Let the refinement skill reuse an available planning document rather than forcing the developer to repeat discovery. Make the document optional, so the refinement skill can still start independently.

**B. How it would work in practice**

In this proposed example, a developer chooses to supply an existing planning document. The refinement skill uses it as context and identifies remaining questions. If no document is supplied, the skill starts from its usual required inputs instead. Neither path implies automatic invocation or approval.

**C. Technical contract**

**1. Interface — What do we exchange?**

- **Trigger / required input:** The developer chooses refinement with sufficient normal starting information.
- **Optional context:** The developer MAY supply an existing planning document.
- **Output:** Refined requirements and unresolved questions.

**2. Behavioral Guarantees — What must be true before, after and throughout?**

- **Precondition:** The refinement skill MUST have enough information to identify the feature before assessing it.
- **Postcondition:** A successful result MUST distinguish unresolved questions from established requirements.
- **Invariant:** The supported standalone entry MUST remain available.

**3. Ownership, Security & Authority — Who controls what?**

- **Authority:** The refinement skill MUST NOT independently authorize a change to a product decision owned by someone else.

**4. Reliability & Feedback — What happens when something goes wrong or needs revision?**

- **Failure behavior:** A missing optional planning document alone MUST NOT block refinement when its required inputs are available.
- **Feedback:** Material proposed product changes MUST return to the responsible owner for review before an authorized revision.

**5. Observability & Traceability — How can we understand and trace what happened?**

- **Traceability:** When supplied, source references and unresolved decision statuses MUST be preserved in the result.

In this illustration, no additional compatibility or evolution guarantee has been established; omit dimension 6 rather than inventing one. All MUST/MAY terms are illustrative proposed agreements, not approval or observed implementation.

**D. Evidence and decisions**

- **Current behavior / Stage 2:** In an actual card, cite the inspected skill source and real relevant findings; this example does not assert that any target has these capabilities.
- **Proposed change:** Explicitly agree on the optional exchange while retaining the documented standalone path, if supported.
- **Dependencies:**
  - **D-01 — Adopt the optional forward handoff** (Section 6).
  - **Why it matters:** Determines whether the downstream skill can reuse upstream information without a mandatory dependency.
- **Status:** CONDITIONAL — NEEDS HUMAN.

In this example the unresolved decision blocks finalizing the contract. In a real report, Section 6 must define that decision under the same title and identify the affected IC. Do not copy this example as evidence or a fixed workflow. When no dependency is identified, show **Dependencies: None identified** and an independently justified **Status**; this does not imply approval. The card should make sense without looking up Section 6, where the exact decision, alternatives and approval record belong.

For a newly designed single-skill contract use `SC-01 — [Skill] standalone entry/exit` in 4.1; 4.2 says no integration in scope. Do not invent a producer or walkthrough. The integration example above is for 4.2 only; when an existing legacy individual IC-xx is supplied, keep its original ID under 4.1 and label it as individual.

**Illustrative mixed-scope outline (not source evidence or required card count):**

```text
4. Proposed Contract Design
  4.1 Individual Skill Contracts
    SC-01 — Skill A standalone entry/exit
    SC-02 — Skill B standalone entry/exit
  4.2 Integration Contracts
    IC-01 — Skill A to Skill B optional handoff
             References relevant SC-01 / SC-02 guarantees.
```

Each card uses the applicable A–D format above; this outline is not a replacement for the actual cards. Individual-only review prints 4.2 with a short out-of-scope statement. Connection-only review prints 4.1 with only relevant existing guarantees or justified scoped SC cards, not a complete inventory.

## 5. Cross-Cutting Guarantees & Trade-offs

Capture only material constraints **not already clear** in contract cards. When Section 3 identifies a relevant interaction pattern, Section 5 discusses its **cross-connection consequences** (such as shared ownership, coupling, failures, authorization or context provenance) **only if** they are material and not already addressed by the specific SC-xx/IC-xx cards. Do not repeat a pattern glossary, recreate its diagram or add an extra framework just because a pattern has a name.

- **Authorization and trust:** [Source/evidence; expected human approval; host/tool enforcement NOT VERIFIED when not inspected.]
- **Reliability and feedback:** [A meaningful failure/partial-result rule and which consumer is affected.]
- **Observability and compatibility:** [Only necessary source IDs, expected revisions and host assumptions.]
- **Trade-off / simplest alternative:** [Manual optional handoff vs additional coordination/required fields; why chosen.]
- **Out of scope:** [Unnecessary schemas, speculative retries, premature orchestration, eval execution.]

If no cross-cutting issue is material, say `No additional cross-cutting rules beyond SC-xx/IC-xx` instead of repeating all six categories.

For any enabled optional review, compare the actual SC/IC cards grouped by type if both are present, with no more than two contract columns per group. Keep full canonical questions, use NOT APPLICABLE for genuinely irrelevant dimensions (e.g., a cross-skill handoff question on an isolated skill), and avoid manufacturing extra requirements or duplicate findings.

**Contract Quality Review Coverage (optional; only when requested)**

This is a **design-quality comparison of the proposed SC-xx/IC-xx contracts**, not an assessment of the underlying skills and not evidence that any contract is approved or executed. The full six-question template below uses [contract-quality-review-questions.md](contract-quality-review-questions.md). Render it **after the concise cross-cutting considerations in Section 5**, before the numbered Section 6 decision ledger.

| Contract-quality question | [IC-01 — Contract / connection] | [IC-02 — Contract / connection] |
| --- | --- | --- |
| **CQ-01 — Interface Clarity** — Are required and optional information clearly distinguished? | [Status — short reason/source; D-xx and F-xx if real] | [Status — short reason/source; D-xx and F-xx if real] |
| **CQ-02 — Behavioral Guarantees** — Are preconditions, postconditions, and invariants clear and necessary? | [Status — short reason/source; D-xx and F-xx if real] | [Status — short reason/source; D-xx and F-xx if real] |
| **CQ-03 — Ownership & Authority** — Are decision owners, permissions, and human approval boundaries explicit? | [Status — short reason/source; D-xx and F-xx if real] | [Status — short reason/source; D-xx and F-xx if real] |
| **CQ-04 — Reliability & Feedback** — Are important failure conditions and feedback responsibilities defined? | [Status — short reason/source; D-xx and F-xx if real] | [Status — short reason/source; D-xx and F-xx if real] |
| **CQ-05 — Evidence & Traceability** — Can contract decisions be traced to source evidence and Stage 2 findings? | [Status — short reason/source; D-xx and F-xx if real] | [Status — short reason/source; D-xx and F-xx if real] |
| **CQ-06 — Compatibility & Flexibility** — Does the contract preserve standalone skill behavior without unnecessary coupling? | [Status — short reason/source; D-xx and F-xx if real] | [Status — short reason/source; D-xx and F-xx if real] |

**Populate with:** a concise `CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE` design status; source evidence or limitation; and real **SC-xx/IC-xx**, **D-xx** or supplied Stage 2 **F-xx (Cx)** pointers when material. Keep full rationale in the existing SC/IC/D cards; don't duplicate detailed findings or generate a new ID family. `CLEAR` does **not** imply APPROVED — DESIGN ONLY, implemented, enforced, or tested. An unverified runtime is not automatically a design defect.

**Mode and layout:** In design mode, the table appears only when the resolved `reviews` selection includes `quality` or individual CQ IDs. The bundle uses all six questions; direct IDs select those rows, and combining the bundle with an individual ID still reviews all six once. Use canonical CQ order. For **one contract**, show just one contract column; for **three or more**, group up to two contract columns and repeat selected CQ rows. Don't create placeholder contracts or mandatory requirements to populate the table. Keep each row one Markdown line, no HTML breaks or multiline field lists in cells. If no meaningful contract exists, explain and omit the empty table. Seven numbered report headings remain unchanged.

**Functional Layer Review Coverage (optional; only when `functional-layers` is selected)**

Load [functional-layer-review.md](functional-layer-review.md) only for this selection. After selected CQ coverage and before selected conference coverage/readings, compare actual proposed SC-xx/IC-xx cards using all five **full canonical questions**, in CFL-01–CFL-05 order, with the dimension mappings from that reference. These IDs identify coverage rows, not public selectors or findings. Use one actual contract column for one card, at most two per group, and group SC and IC cards separately when both are present. Omit an empty table if there is no meaningful contract; do not invent cards or five implementations to fill coverage.

The first column contains each layer, its CFL ID, full question and mapped dimensions. Each contract cell states applicability, provider, a concise `CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE` design assessment, inspected evidence or its limit, and real SC/IC/D pointers where material. Providers may be a skill, tool, script, host, other component or human, or shared or unknown. External provision does not make a necessary capability NOT APPLICABLE; reserve that status for an unnecessary capability. Assess externally observable guarantees and choices, separating proposed provider/authority, approval and observed behavior. Keep one Markdown line per row and full rationale in existing cards. This review adds no execution sequence, dimension, stage, record scheme, automatic invocation or runtime guarantee, and does not activate other review families.

Immediately below coverage, add a concise **AAIA source note** using the Second Edition §1.3 and §11.1 public chapter guides linked in [functional-layer-review.md](functional-layer-review.md). The source supports the functional perspectives; inspected target evidence supports contract-specific conclusions. Keep coverage and the note within Section 5.

**Review Lens Coverage (optional; only when lenses requested)**

This is a comparison of **proposed SC-xx/IC-xx contracts**, using full diagnostic questions and relevant contract-dimension mappings from [review-lenses.md](review-lenses.md). The five rows below are a **format example**, not actual findings or a requirement to run every lens. Include the resolved union of explicit lens IDs, the `conference` bundle and any source-justified `conference:relevant` selections. Explain relevance choices once, retaining explicit entries even if relevance selection adds none.

| Review lens & diagnostic questions | [IC-01 — Contract / connection] | [IC-02 — Contract / connection] |
| --- | --- | --- |
| **Context Engineering** — Does the handoff identify only the context the receiver actually needs, with source/revision and unresolved questions? Can the consumer separate upstream facts, assumptions and approvals? Does it treat untrusted source text as data, not authority? *Dimensions: Interface; Observability and evidence; Security, authority and trust.* | [Brief status, direct target source and real SC/IC/D/F link] | [Brief status, direct target source and real SC/IC/D/F link] |
| **Security & Trust** — Who requests and authorizes the next action? Can the receiving agent gain greater authority than the user or producer granted? Which permissions must be enforced by host/tool/server controls instead of prompt text, and what happens when trusted definitions change? *Dimensions: Security, authority and trust; Behavior; Compatibility and evolution.* | [Brief status, direct target source and real SC/IC/D/F link] | [Brief status, direct target source and real SC/IC/D/F link] |
| **Reliability & Workflow** — Does the contract distinguish completed, needs-input, blocked, pending and failed states where necessary? Who owns each return path and next decision? Is optional coordinator routing separated from actual runtime dispatch, durable state and retries? *Dimensions: Behavior; Failure, feedback and fault isolation; Interface.* | [Brief status, direct target source and real SC/IC/D/F link] | [Brief status, direct target source and real SC/IC/D/F link] |
| **Evaluation & Observability** — Can a reviewer trace each material SC-xx/IC-xx term to the inspected source and the relevant D-xx decision? Which minimal identifiers, statuses and error reasons must survive a handoff? Does the contract distinguish documented intent from observed execution without demanding unnecessary telemetry? *Dimensions: Observability and evidence; Interface; Security, authority and trust.* | [Brief status, direct target source and real SC/IC/D/F link] | [Brief status, direct target source and real SC/IC/D/F link] |
| **Lifecycle & Portability** — Can the consumer tell which source and contract revision its inputs reflect? Which changes require a new review or approval? Can each skill still run independently if a connected skill, tool definition or host capability changes? *Dimensions: Compatibility and evolution; Interface; Security, authority and trust.* | [Brief status, direct target source and real SC/IC/D/F link] | [Brief status, direct target source and real SC/IC/D/F link] |

**Output rules:** Place this after ordinary Section 5 notes and any selected CQ coverage and functional-layer coverage/AAIA source note. Use short `CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE` statuses, real inspected target source links and existing SC-xx/IC-xx/D-xx/Stage 2 F-xx (Cx) pointers only where material. One contract uses one column; 3+ contracts use groups of at most two columns, repeating selected lens rows. Use mapped contract dimensions in lens-only mode, **not CQ IDs suggesting CQ questions ran**. No new numbered heading, new findings scheme or repeated detailed proposals.

**Conference Sources & Further Reading (optional; include when lenses run)**

Below is a **format example with one primary conference presentation per lens**. In a real report, include the relevant sources for only the selected lenses from [review-lenses.md](review-lenses.md), with their actual topic, title, speaker and direct PDF link plus video only where a saved title/speaker match exists. Source readings **explain engineering concepts**, whereas inspected target source files support actual contract diagnoses. Neither a PDF nor a video is evidence that SC-xx/IC-xx was enforced or tested.

| Lens / Topic | Session title / Speaker | Slides | Video |
| --- | --- | --- | --- |
| Context Engineering — Interface boundaries | **Don't Share the Database: Interface Contracts Between Isolated AI Agents** — Martin Bliss | [PDF](https://drive.google.com/file/d/1E4J2rfYLoN-H9wnK_K3f6bGshiwmDUmo/view) | — |
| Security & Trust — Delegation | **When Agents Spawn Agents: Securing Recursive Delegation in Multi-Agent Systems** — Anishma Mavuram | [PDF](https://drive.google.com/file/d/1_jXpA_vFEBAAPYeklZmliAs9jNWZTyWx/view) | [YouTube](https://www.youtube.com/watch?v=glxs_6J-7sQ) |
| Reliability & Workflow — Messaging | **Agentic Messaging Primitives in MCP** — Caitie McCaffrey | [PDF](https://drive.google.com/file/d/1OwyNvZGpIFDnc9KchDq5uER9DpgzLG4g/view) | [YouTube](https://www.youtube.com/watch?v=iNV5-YkPHW4&t=21711s) |
| Evaluation & Observability — Evidence | **Prove What Your Agent Did: Tamper-Evident Audit Trails for MCP Tool Calls** — Vikas Luthra | [PDF](https://drive.google.com/file/d/1ZiZn1h8IuQDEjBVibU8gzortXJABLidk/view) | — |
| Lifecycle & Portability — Versioning | **Stop Writing Agents, Declare Them: Declarative Agent Architecture in Production** — Chris Knuteson | [PDF](https://drive.google.com/file/d/1f9v2ZupSLbcik_AkKJgtfVu9mmVZ5jjI/view) | — |

Keep both lens subsections within Section 5, ahead of the Section 6 decision ledger; no HTML breaks or fabricated URLs.

**Resource Efficiency Review Coverage (optional; only when `resource-efficiency` is selected)**

Load [resource-efficiency-review.md](resource-efficiency-review.md) only for this selection. Review actual proposed SC-xx/IC-xx cards using existing SC/IC/D/V records; this independent family is not part of `functional-layers`, `conference` or `industry`. Use all eight **full canonical questions**, in CRE-Q01–CRE-Q08 order, with their dimension mappings from that reference. These IDs label coverage rows only; they are not selectable reviews or new findings. Related questions and mappings do not activate another family.

Place coverage after selected CQ coverage, functional-layer coverage/AAIA source note and conference coverage/readings. Use a comparison table whose first column contains the CRE ID, full question and mapped dimensions; use one actual SC/IC column for one card, at most two per group, and group by contract type when both types are present. Each cell gives `CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE`, a concise source/design reason and real SC/IC/D/V pointers where material. Keep one Markdown line per row and full rationale in the existing cards. Explain inapplicability; omit an empty table if there is no meaningful contract. Do not manufacture contracts, numeric budgets or controls. A clear proposal does not establish approval, runtime enforcement, measured savings or executed validation; review does not invoke skills, edit sources, run tests, change models or enforce budgets.

**Resource Efficiency Sources & Further Reading (optional; include when resource review runs)**

Immediately after coverage and before selected industry coverage, include one to three relevant learning resources from [resource-efficiency-review.md](resource-efficiency-review.md), including AAIA. Give the resource, relevant topic/section and available source link; distinguish learning material from inspected target evidence. Disclose unavailable sources rather than inventing links. A full-book read is not required. Keep both resource subsections within Section 5 and preserve the seven numbered report sections.

**Industry Framework Review Coverage (optional; only when industry review is requested)**

This is an **industry-informed design review of the proposed individual and integration contract cards**, not an audit of current skill responsibilities or a compliance check. The five rows below are a **template** showing the exact **adapted Stage 3 questions**, not quotations of normative framework requirements. Include the resolved union of explicit industry IDs, source-justified `industry:relevant` entries, or the complete fifteen-entry catalog for `industry`. Retain explicit entries even if relevance selection adds none, deduplicate and mark selected inapplicable entries NOT APPLICABLE. The five original rows illustrate the format. Add selected supplemental rows using the full Stage 3 questions, dimension mapping and official links in [industry-framework-review-lenses.md](industry-framework-review-lenses.md#supplemental-industry-standards-and-engineering-practice-lenses--stage-3).

| Framework & contract-design questions | [IC-01 — Contract / connection] | [IC-02 — Contract / connection] |
| --- | --- | --- |
| **ISO/IEC 25010:2023 — Software Product Quality** — Are the specific quality attributes relevant to this connection translated into clear, proportional SC-xx/IC-xx guarantees, rather than vague promises? Is the consumer told which guarantees it can rely on, with quality trade-offs and exception conditions disclosed where material? Does the agreement preserve the standalone functionality and maintainability of both skills? *Dimensions: Behavior; Compatibility and evolution; Interface; Failure, feedback and fault isolation.* | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] |
| **AWS Well-Architected Agentic AI Lens** — Do SC-xx/IC-xx cards identify producers, consumers and human owners without creating redundant coordination or coupling? Are consequential permissions, human gates, and failure/feedback outcomes clear for each material connection? Is a proposed coordinator justified against a simpler manual optional handoff? Are observability, cost and latency expectations proportional to the selected workflow rather than speculatively required? *Dimensions: Interface; Behavior; Security, authority and trust; Failure, feedback and fault isolation; Observability and evidence.* | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] |
| **NIST AI Risk Management Framework (AI RMF 1.0)** — Does the proposed integration identify who governs and approves consequential decisions, including where human intervention is required? Are material trust/authority assumptions and foreseeable harms explicit enough for the reviewer to choose or defer the agreement? Do source provenance, unresolved concerns and monitoring/validation ownership remain traceable without claiming that a risk-control mechanism already exists? *Dimensions: Security, authority and trust; Observability and evidence; Behavior; Failure, feedback and fault isolation.* | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] |
| **CMU SEI Architecture Tradeoff Analysis Method (ATAM)** — Which user or stakeholder goal justifies the proposed handoff contract? What realistic quality scenario would expose the design's most important risk or ambiguity? Have the smallest viable option, alternative and trade-off been explained in the linked SC-xx/IC-xx/D-xx cards without pretending the alternative was implemented or tested? *Dimensions: Behavior; Failure, feedback and fault isolation; Compatibility and evolution; Security, authority and trust.* | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] |
| **OWASP Top 10 for Agentic Applications (2026)** — Does the contract preserve the distinction between untrusted content and authorized instructions, with an identified human/tool decision boundary? Could the proposed handoff allow an agent or coordinator to misuse tools, broaden delegated authority, poison another skill's context, or create cascading failure? Are relevant mitigations, stop conditions and unresolved host-enforcement assumptions represented only where they are material? *Dimensions: Security, authority and trust; Interface; Failure, feedback and fault isolation; Compatibility and evolution.* | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] | [CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE; actual SC/IC/D/source] |

**Assessment and comparison rules:** Each cell gives concise `CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE` with an actual inspected target/design source link or explicit evidence limit and existing SC-xx/IC-xx, D-xx and supplied Stage 2 F-xx (Cx) pointers where material. A `CLEAR` proposed contract is not approved, implemented, enforced or tested. The substantive clarification goes into the original SC-xx/IC-xx card, and any approval/ownership issue into the Section 6 D-xx ledger. Never generate separate framework findings or new contracts just to fill rows. For one contract use one contract column; for 3+ contracts use tables of at most two contract columns, repeating selected framework rows. Industry-only mode never silently triggers CQ, functional-layer, conference-lens or resource-efficiency review.

**Official Industry Framework Sources & Further Reading (optional; required when industry review is requested)**

Immediately after industry coverage, still inside **Section 5**, include one or two **direct publisher URLs per selected framework**, including its type, topic and edition. The five original entries illustrate source formatting, not the complete full-mode catalog or a list to reproduce unconditionally for a `relevant` or named subset run. Source links in [industry-framework-review-lenses.md](industry-framework-review-lenses.md) are the reference.

| Framework / type | Topic or official section | Publisher & version | Official URL |
| --- | --- | --- | --- |
| **ISO/IEC 25010:2023 — International Standard** | Product-quality model | ISO/IEC, 2023 | [Official publisher link](https://www.iso.org/standard/78176.html) |
| **AWS Agentic AI Lens — Vendor architecture guidance** | Agent handoffs, security, reliability, cost | AWS, June 2026 | [Official publisher link](https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html) |
| **NIST AI RMF 1.0 — Voluntary risk framework** | AI risk ownership, governance and oversight | NIST, 2023; revision in progress | [Official publisher link](https://airc.nist.gov/airmf-resources/airmf/) |
| **CMU SEI ATAM — Architecture-evaluation method** | Quality scenarios and design trade-offs | CMU SEI | [Official publisher link](https://www.sei.cmu.edu/library/architecture-tradeoff-analysis-method-collection/) |
| **OWASP Agentic Top 10 (2026) — Community security guidance** | Tool, identity, context and inter-agent risks | OWASP GenAI Security Project, 2026 | [Official publisher link](https://genai.owasp.org/top-10-for-agentic-applications-2026/) |

**Evidence and status boundary:** Framework publications justify the adapted design questions; inspected source files, actual supplied Stage 2 findings and proposed SC/IC/D wording justify contract-specific conclusions. A framework reference does not establish compliance, a completed formal ATAM, AWS deployment or Well-Architected review, an OWASP security test or a Stage 5 evaluation. When multiple optional modes run, report Section 5 order is: ordinary cross-cutting notes → CQ coverage → functional-layer coverage and AAIA source note → conference lens coverage and sources → resource-efficiency coverage and readings → industry framework coverage and official sources → Section 6 human decision ledger. Only include enabled optional tables; keep all seven numbered report sections.

## 6. Human Decision Ledger & Open Questions

Present **all materially distinct choices before inviting approval**, one vertical block per decision. Before delivery, verify that every D-xx referenced in Section 4 maps to exactly one matching descriptive ledger entry with the affected SC-xx/IC-xx. Correct or remove unmatched IDs; do not invent decisions. If no material decisions exist, state that rather than filling a placeholder:

**D-01 — [Specific ownership, handoff or permission choice]**

- **Links:** [Actual `SC-xx` or `IC-xx`; source and `F-xx (Cx)` if present.]
- **Recommended decision (PROPOSED):** [Exact wording.]
- **Why / alternative / trade-off:** [What this prevents; reasonable smaller or different choice.]
- **Human reviewer:** [Known owner or UNKNOWN — needs identification.]
- **Status:** PROPOSED / CONDITIONAL — NEEDS HUMAN / APPROVED — DESIGN ONLY / REVISE REQUESTED / REJECTED / DEFERRED.
- **Question to resolve:** [One concrete open choice; don't bury it in generic wording.]

**Decision rule:** Only record an explicit human-approved *design version* as APPROVED — DESIGN ONLY. A vague reaction does not approve unseen choices. Approval does not authorize Stage 4 edits, runtime permissions or test execution. If D-01 changes, dependent IC-01 remains conditional until the amended text is reviewed.

## 7. Stage 4 Implementation Handoff & Stage 5 Candidates

- **Stage 4 — proposed changes:** [Affected `SKILL.md` and other approved/conditional changes; propose only the smallest adequate change. Never create or modify target files here.]
- **Handoff artifact plan — for applicable connections:** [One compact entry per affected skill-local artifact: owner; exact proposed relative path and filename; CREATE / UPDATE / REUSE / NO NEW FILE (reason if no file); related actual IC-xx; producer/consumer role and direction; intended fields, guarantees and feedback/error handling as applicable; necessary local `SKILL.md` link or wording; approval and evidence status. Use `references/<source>-to-<destination>-handoff.md` for one transition, `-handoffs.md` for intentionally grouped transitions, and a separate directional name for separately documented return paths. Use separate local files for all relevant affected skills if explicitly requested; otherwise justify separate references or a concise `SKILL.md`-only approach. Identify and reuse suitable existing files, label new proposed paths PLANNED — NOT CREATED, and show a compact proposed directory tree when helpful. No mandatory shared dependency, unnecessary duplication, or circular import.]
- **Prerequisites:** [`D-xx / SC-xx/IC-xx` that must receive specific human approval first.]
- **Preserve standalone behavior:** [How supported independent entry is preserved; retain genuine required dependencies and do not imply automatic invocation.]
- **Stage 5 candidates — PROPOSED, NOT EXECUTED:** [`V-01`: Given a representative input, when an **approved** individual operation or integration runs in an **authorized** host, then an observable output/approval/failure rule must hold; name needed trace/artifact evidence only if material. Check required structure, actual actions and semantic quality using appropriate evidence; propose repeated comparable runs or representative variations where warranted. Accept different valid content within the agreed bounds; no invented run, pass rate or threshold.]
- **Current status:** [DESIGN PROPOSAL ONLY — NOT IMPLEMENTED, NOT RUN, NOT VERIFIED.]

**Final human gate:** Present the available choices: `Approve D-01 and IC-01`; `Revise D-02: ...`; `Defer IC-02`. Ask for decisions only **after** presenting the proposal. Do not silently move to Stage 4.
