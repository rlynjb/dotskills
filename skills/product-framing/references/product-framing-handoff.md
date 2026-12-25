# Product framing handoff (v0.1)

Use this fixed section order for both a product brief and PRD. Scale detail to scope: one concise line or "None identified from supplied evidence" is enough for an inapplicable section. Use vertical labeled entries, not wide tables. A fuller PRD can expand any of these sections without changing their order.

## Required output

1. **Snapshot** — Title; brief/PRD; version or source revision (UNKNOWN if unavailable); product/feature boundary; audience/decision roles; evidence sources and access limits; approval state (DRAFT or documented approval and source).
2. **Problem & users** — problem, affected users/stakeholders, current experience or NOT VERIFIED, evidence, why now if supported.
3. **Objectives & success measures** — stable G-xx for each objective: expected outcome, measure/observable signal, baseline, target, measurement window and source/status. Unknown fields remain UNKNOWN; no default numerical targets.
4. **Scope & priorities** — minimum viable outcomes, in scope, out of scope, priorities and rationale/authority, constraints and relevant dependencies. Preserve supplied ordering, identify conflicts.
5. **Product requirements** — separate Functional Requirements (FRs) and Non-Functional Requirements (NFRs). Each entry: ID; expected behavior or quality; linked G/FR; priority if known; source; status; open Q-ID if applicable. Maintain stable upstream IDs. High-level acceptance signals may be included, not the detailed design or ticket ACs.
6. **Assumptions, risks & dependencies** — concise distinct entries with evidence, impact and mitigation/validation or owner role. Do not treat assumptions as requirements.
7. **Readiness & handoff** — status for requirements refinement: READY (bounded enough to investigate, no unresolved product decision blocks that investigation); CONDITIONAL (proceed with explicit limits, named questions); BLOCKED (objective, scope or necessary authority prevents meaningful safe investigation). Include affected IDs, source revisions, unresolved decisions and recommended next action. If conflicts block implementation but not investigation, distinguish them. Product approval/evidence is separate; no implied implementation authorization.
8. **Open decisions / stakeholder questions** — Q-xx, concise question, accountable role if known, linked G/FR/NFR, required before refinement? YES/NO, and recommended action. If none, state none.

## Evidence and authority

- DOCUMENTED: explicit source statement; preserve any known approval state separately.
- CONFIRMED: authoritative evidence explicitly resolves the claim.
- PROPOSED: candidate requirement, measure, or recommendation.
- ASSUMED: material working assumption; communicate and validate.
- UNKNOWN / NOT VERIFIED: evidence missing or inaccessible; do not replace with a guess.
- If evidence conflicts, cite both; keep the decision unresolved. Preserve source links/IDs and actual revision or UNKNOWN.
- The full artifact serves as the handoff; provide a compact summary in section 7, not another duplicate document. No required consumer, automated routing or typed API implied.

## Industry practice notes

- Atlassian's [product requirements template](https://www.atlassian.com/software/confluence/templates/product-requirements/) grounds the focus on objectives, measures, assumptions, prioritized needs and scope. Adapt the concepts; this is not a mandatory Jira/Confluence template.
- Atlassian's [product requirements guidance](https://www.atlassian.com/agile/product-management/requirements/) favors sufficient shared context and iterative feedback, rather than premature detail.
- The [Scrum Guide (2020)](https://scrumguides.org/scrum-guide.html) distinguishes the product objective from backlog refinement and sprint selection. This skill frames direction; it does not replace a Product Owner or other product authority.
