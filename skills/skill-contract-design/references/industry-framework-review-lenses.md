# Industry Framework Review Lenses — Stage 3

Optional **industry-framework-aligned contract-design review** for `skill-contract-design`, selected through the same `reviews` list as contract-quality questions, functional-layer review, focused lenses and resource-efficiency review. It evaluates **proposed individual SC-xx and integration IC-xx agreements** and preserves the normal four-step design procedure and seven report sections.

**Naming and scope:** The original five frameworks are retained and supplemented by open specifications, protocols, design methods, versioning conventions and vendor guidance; these are not universally mandatory standards or a new validation harness. One is an international standard; the other four are vendor architecture guidance, a voluntary public-sector AI risk framework, an architecture-evaluation method, and community security guidance. All questions below are **Stage 3 adaptations for learning and design review**, not quoted normative requirements, certifications, compliance gates, or evidence that an integrated agent ran.

## Optional invocation and output rules

- **Default off; design mode only:** Select the operating mode first. Load this reference only when the resolved `reviews` selection includes `industry`, `industry:relevant` or an industry entry below. Alignment mode ignores design-review selectors and does not load this reference or the catalog. In design mode, use the [review catalog](review-catalog.md) for selection rules and [compatibility with existing prompts](review-catalog.md#compatibility-with-existing-prompts).
- `reviews: [industry:relevant]` — after drafting actual SC-xx/IC-xx cards, select source-relevant frameworks/practices and explain briefly why they matter. If none is material and no explicit industry entries were requested, explain that and omit empty coverage/source tables.
- `reviews: [industry]` — consider all fifteen catalog entries (the original five frameworks and ten supplemental lenses) proportionally, marking an entire irrelevant entry NOT APPLICABLE. This is more comprehensive design review, **not** a reason to create separate contracts or warnings for every entry.
- `reviews: [aws-agentic-ai-lens, cmu-sei-atam]` — consider those named entries. Expand groups, combine explicit and relevance-selected entries, deduplicate, and review in the canonical order below. Explicit entries remain selected when relevance selection adds none; the full `industry` bundle plus one named entry still includes the entire catalog once. Do not silently widen or narrow the resolved scope.
- **Review target:** Every applicable actual **SC-xx/IC-xx card** (an IC for a material producer-to-consumer connection or an SC for a skill's justified entry/exit contract), **not** the underlying skills as a Stage 2 audit. Keep original current skill evidence, approved decisions, proposed terms, assumptions, and runtime-unknown status distinct.
- **Placement:** Within **Section 5 — Cross-Cutting Guarantees & Trade-offs**, after normal material notes, selected Contract Quality Review Coverage, selected functional-layer coverage/AAIA source note, selected conference coverage/readings, and selected resource-efficiency coverage/readings, insert **Industry Framework Review Coverage (optional)**. First column: selected framework title, full adapted Stage 3 questions and mapping to relevant contract dimensions. Remaining columns: one real SC-xx/IC-xx card for one contract, two for two contracts; with 3+ contracts, repeat selected rows in groups of at most two contract columns. Keep one physical Markdown line per row, no HTML breaks or lists within cells.
- **Coverage cells:** One concise `CLEAR / NEEDS CLARIFICATION / NEEDS HUMAN / NOT VERIFIED / NOT APPLICABLE` **design assessment** plus source/design reason and real SC-xx/IC-xx, D-xx and supplied Stage 2 F-xx (Cx) pointers where relevant. Treat `CLEAR` as a clear **proposal only**, not approved, implemented, tested or enforced. Missing host execution traces are ordinarily not a defect of an otherwise explicit design.
- **Further reading:** Immediately after coverage, append **Official Industry Framework Sources & Further Reading (optional)** within Section 5, using columns `Framework / type | Topic or official section | Publisher & version | Official URL`. Include one or two publisher URLs for **only** the selected frameworks. The ISO public abstract does not license reproducing the full standard.
- **Human decisions:** If a material framework question reveals ambiguity, refine the **existing SC-xx/IC-xx proposal** and link to an existing or newly justified **D-xx decision in Section 6**. Do not invent a second findings-ID scheme, automatically approve the design, or alter target skill files.
- **Independent modes:** Industry-only never activates CQ-01–CQ-06, functional-layer review, conference lenses or resource-efficiency review. If multiple modes are requested, preserve the Section 5 order **core trade-offs → CQ (if enabled) → functional-layer coverage/AAIA source note (if enabled) → conference lenses/sources (if enabled) → resource-efficiency coverage/readings (if enabled) → industry frameworks/official sources (if enabled)**. Related questions or dimension mappings do not activate another review family. Reuse the same SC/IC/D decisions and avoid double-counting the same issue.
- **Stage boundaries:** This read-only Stage 3 review may identify proposed guarantees and Stage 4 handoff changes or Stage 5 validation candidates, but does not implement agents, invoke a coordinator, run evaluations, grant runtime authority or certify industry compliance. Keep standalone skill entry paths and real mandatory safety requirements.

## Industry framework lenses — Stage 3 contract-design adaptations

### Framework: iso-25010 — ISO/IEC 25010:2023 — Software Product Quality

- **Type:** Published International Standard (software and ICT product-quality model).
- **Version/edition:** ISO/IEC 25010:2023, edition 2 (November 2023).
- **Applicable to:** A proposed handoff makes material software-quality promises, or introduces trade-offs involving reliability, compatibility, maintainability, security or performance efficiency.
- **Review questions (Stage 3 adaptation, not verbatim published requirements):** Are the specific quality attributes relevant to this connection translated into clear, proportional SC-xx/IC-xx guarantees, rather than vague promises? Is the consumer told which guarantees it can rely on, with quality trade-offs and exception conditions disclosed where material? Does the agreement preserve the standalone functionality and maintainability of both skills?
- **Inspect:** Existing proposed SC-xx/IC-xx input/output, behavior and compatibility guarantees; source-backed constraints; affected D-xx choices and alternatives.
- **Map to contract dimensions:** Behavior; Compatibility and evolution; Interface; Failure, feedback and fault isolation.
- **Related optional CQ questions (references only):** CQ-02, CQ-06. Do not claim these were separately run in an industry-only review.
- **Boundary / source caution:** The standard defines a product-quality model with nine characteristics, not a certification for Markdown agent skills or an implementation-level contract checklist. Inspect only applicable characteristics. Its normative text is licensed; the public URL gives the official abstract. Do not claim ISO conformance or require a metric for every characteristic.
- **Official publisher sources:**
  - **Official ISO/IEC 25010:2023 publication and abstract:** https://www.iso.org/standard/78176.html

### Framework: aws-agentic-ai-lens — AWS Well-Architected Agentic AI Lens

- **Type:** Vendor-published architecture-design and operations guidance.
- **Version/edition:** Published June 10, 2026; confirm future documentation revisions before reuse.
- **Applicable to:** An intended producer-consumer handoff involves agent roles, context exchange, a coordinator, approval boundaries, failure recovery, observation or material token/latency/cost trade-offs.
- **Review questions (Stage 3 adaptation, not verbatim published requirements):** Do SC-xx/IC-xx cards identify producers, consumers and human owners without creating redundant coordination or coupling? Are consequential permissions, human gates, and failure/feedback outcomes clear for each material connection? Is a proposed coordinator justified against a simpler manual optional handoff? Are observability, cost and latency expectations proportional to the selected workflow rather than speculatively required?
- **Inspect:** SC-xx/IC-xx interfaces, behavior, trust/failure/observability clauses; D-xx routing and approval choices; current source evidence and known host limitations.
- **Map to contract dimensions:** Interface; Behavior; Security, authority and trust; Failure, feedback and fault isolation; Observability and evidence.
- **Related optional CQ questions (references only):** CQ-01, CQ-02, CQ-03, CQ-04, CQ-05, CQ-06. Do not claim these were separately run in an industry-only review.
- **Boundary / source caution:** AWS designed this lens for agentic AI workloads; it is not an AWS requirement for portable skills. Use its architectural ideas selectively, not a complete AWS Well-Architected assessment. Do not infer AWS deployment, working orchestration, guaranteed traces or measured operational outcomes.
- **Official publisher sources:**
  - **AWS Agentic AI Lens overview and design/operations pillars:** https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html

### Framework: nist-ai-rmf — NIST AI Risk Management Framework (AI RMF 1.0)

- **Type:** Voluntary AI governance and risk-management framework.
- **Version/edition:** NIST AI RMF 1.0 (January 2023); official site notes revision in progress as of November 2026.
- **Applicable to:** A proposed integration crosses human approval, data-trust, delegated decision, consequential output, untrusted context or oversight boundaries.
- **Review questions (Stage 3 adaptation, not verbatim published requirements):** Does the proposed integration identify who governs and approves consequential decisions, including where human intervention is required? Are material trust/authority assumptions and foreseeable harms explicit enough for the reviewer to choose or defer the agreement? Do source provenance, unresolved concerns and monitoring/validation ownership remain traceable without claiming that a risk-control mechanism already exists?
- **Inspect:** SC-xx/IC-xx trust and source-provenance clauses; proposed approval ownership; linked D-xx human choices, material uncertainties and future validation candidates (proposed only).
- **Map to contract dimensions:** Security, authority and trust; Observability and evidence; Behavior; Failure, feedback and fault isolation.
- **Related optional CQ questions (references only):** CQ-03, CQ-05, CQ-04. Do not claim these were separately run in an industry-only review.
- **Boundary / source caution:** Govern, Map, Measure and Manage are NIST's risk functions, not four additional Stage 3 steps or a mandatory implementation checklist. The NIST Playbook says its suggestions are voluntary and should be tailored. No NIST certification, completed risk assessment or control enforcement follows from a proposed contract.
- **Official publisher sources:**
  - **NIST AI RMF 1.0 official framework:** https://airc.nist.gov/airmf-resources/airmf/
  - **NIST AI RMF Playbook — voluntary suggestions:** https://airc.nist.gov/airmf-resources/playbook/

### Framework: cmu-sei-atam — CMU SEI Architecture Tradeoff Analysis Method (ATAM)

- **Type:** Established architecture-evaluation method (not a software product standard).
- **Version/edition:** CMU Software Engineering Institute ATAM method (original publications and collection).
- **Applicable to:** Multiple plausible connection designs, coordinator versus manual routing, conflicting quality goals, or approval/failure guarantees introduce meaningful trade-offs.
- **Review questions (Stage 3 adaptation, not verbatim published requirements):** Which user or stakeholder goal justifies the proposed handoff contract? What realistic quality scenario would expose the design's most important risk or ambiguity? Have the smallest viable option, alternative and trade-off been explained in the linked SC-xx/IC-xx/D-xx cards without pretending the alternative was implemented or tested?
- **Inspect:** Selected producer-consumer map, proposed SC-xx/IC-xx guarantees and D-xx alternatives, scenario assumptions, actual baseline evidence and documented risk/mitigation.
- **Map to contract dimensions:** Behavior; Failure, feedback and fault isolation; Compatibility and evolution; Security, authority and trust.
- **Related optional CQ questions (references only):** CQ-02, CQ-04, CQ-06. Do not claim these were separately run in an industry-only review.
- **Boundary / source caution:** This is an ATAM-inspired design-review question set, not a formal ATAM evaluation or substitute for one. Full ATAM requires stakeholder participation and explicit quality scenarios. Do not invent a utility tree, declare a design approved, or force an additional coordinator or architecture artifact.
- **Official publisher sources:**
  - **CMU SEI ATAM collection — architecture risks and quality trade-offs:** https://www.sei.cmu.edu/library/architecture-tradeoff-analysis-method-collection/

### Framework: owasp-agentic-top10-2026 — OWASP Top 10 for Agentic Applications (2026)

- **Type:** Community-developed agent-specific security risk guidance.
- **Version/edition:** OWASP GenAI Security Project, 2026.
- **Applicable to:** The proposed contract passes untrusted documents or mutable tool instructions, invokes tools/agents, transfers privileges, coordinates multiple agents or allows consequential side effects.
- **Review questions (Stage 3 adaptation, not verbatim published requirements):** Does the contract preserve the distinction between untrusted content and authorized instructions, with an identified human/tool decision boundary? Could the proposed handoff allow an agent or coordinator to misuse tools, broaden delegated authority, poison another skill's context, or create cascading failure? Are relevant mitigations, stop conditions and unresolved host-enforcement assumptions represented only where they are material?
- **Inspect:** SC-xx/IC-xx source/provenance, optional context/behavior, delegated authority, stop/failure terms; D-xx explicit approvals; actual supplied code/host evidence for any enforcement claim.
- **Map to contract dimensions:** Security, authority and trust; Interface; Failure, feedback and fault isolation; Compatibility and evolution.
- **Related optional CQ questions (references only):** CQ-01, CQ-03, CQ-04, CQ-06. Do not claim these were separately run in an industry-only review.
- **Boundary / source caution:** The OWASP list is a threat taxonomy, not evidence that a particular skill is vulnerable or an OWASP certification. Select relevant threat categories only; don't require all ten, imply an attack was observed, or prescribe a detailed runtime security system from a Stage 3 design review.
- **Official publisher sources:**
  - **OWASP Agentic Top 10 (2026) official project page:** https://genai.owasp.org/top-10-for-agentic-applications-2026/

## Illustrative use — optional PRD handoff

Suppose a user wants to optionally provide PRD context to Refine Requirements. The producer's source is inspected, but no runtime integration exists.

- **AWS Agentic AI Lens (design perspective):** Is a manual, user-chosen handoff sufficient, or is a coordinator demonstrably needed? The smallest independent handoff may be preferable.
- **NIST AI RMF (oversight perspective):** Does IC-01 clearly preserve the human approval state for any changes? If the approval owner is unresolved, mark D-01 `PROPOSED / NEEDS HUMAN`, not approved.
- **ATAM (trade-off perspective):** Compare manual optional exchange against coupled dispatch for one realistic failure scenario (e.g., the PRD is missing or stale); explain the benefit and downside without designing retries.
- **OWASP (risk perspective, only if material):** Does untrusted PRD text remain source data rather than permission to act or rewrite?
- **Evidence:** Cite current target SKILL.md and real Stage 2 findings, if provided, for claims about the skills. Cite these publishers **only** for the review method or further reading. No live execution, certification or approved contract is implied.

## Maintenance

Recheck official editions and publisher URLs when this reference is revised. Preserve the framework distinctions, treat Stage 3 review questions as our adaptations, and avoid duplicating the five conference lenses or CQ checklist. Add a new framework only if it addresses a justified gap in selected SC/IC/D decisions, not to expand the checklist by default.

**Mixed contract coverage:** When both individual and integration cards are in scope, group columns by contract type (at most two contract columns per group), retain actual card IDs including legacy IDs, and mark genuinely inapplicable cross-skill questions NOT APPLICABLE rather than inventing a handoff. Keep the original selected questions and mapped evidence; do not duplicate findings or turn this review into a Stage 2 audit.


## Supplemental industry standards and engineering-practice lenses — Stage 3

These entries extend the existing optional review, not the core dimensions or report sections. Questions are local adaptations, not verbatim external requirements. They participate in the same `industry` bundle, `industry:relevant` selection and direct-ID selection described above. Use the existing coverage and official-source tables for resolved rows, with the full adapted questions and mapping. Distinguish applicable specification requirements from optional guidance. Review actual proposed SC/IC cards; reuse D-xx and V-xx records, and do not introduce technology solely to satisfy a lens. Stage 4 implements; separately authorized evaluation occurs outside design mode.

### Lens: agent-skills-spec — Agent Skills specification

- **Type:** Open skill packaging specification.
- **Publisher / version:** Agent Skills project; living specification.
- **Applicable to:** Skills intended for compatible Agent Skills hosts.
- **Review questions (Stage 3 adaptation):** Do proposed changes preserve valid discovery, standalone entry and resource resolution? Are host-specific constraints explicit?
- **Map to contract dimensions:** Interface; Compatibility & Evolution.
- **Boundary / source caution:** Packaging conformance does not prove runtime support, reliability or portability.
- **Official source:** https://agentskills.io/specification

### Lens: mcp — Model Context Protocol (MCP)

- **Type:** Open tool/resource integration protocol.
- **Publisher / version:** MCP specification; 2025-11-25 reference edition.
- **Applicable to:** External tool or resource dependencies and real interoperability needs.
- **Review questions (Stage 3 adaptation):** If MCP is used or justified, specify supported tools, input/output schemas, permissions, errors and protocol revision. Is an existing simpler interface sufficient?
- **Map to contract dimensions:** Interface; Security, Authority & Trust; Reliability; Compatibility & Evolution.
- **Boundary / source caution:** MCP does not define domain correctness or skill-to-skill contracts. Do not require a server for local handoffs.
- **Official source:** https://modelcontextprotocol.io/specification/2025-11-25/server/tools

### Lens: a2a — Agent2Agent (A2A)

- **Type:** Open inter-agent communication protocol.
- **Publisher / version:** A2A project; v1.0.0 reference edition.
- **Applicable to:** Genuinely independent agent systems that need interoperation.
- **Review questions (Stage 3 adaptation):** If A2A is justified, define task/message/artifact exchange, lifecycle, authorization, version and failure ownership. Could a manual or local handoff suffice?
- **Map to contract dimensions:** Interface; Security, Authority & Trust; Reliability; Compatibility & Evolution.
- **Boundary / source caution:** Do not require A2A for skills exchanging local Markdown or context.
- **Official source:** https://a2a-protocol.org/v1.0.0/specification/

### Lens: json-schema — JSON Schema and structured interfaces

- **Type:** Open schema specification.
- **Publisher / version:** JSON Schema project; Draft 2020-12.
- **Applicable to:** Machine-consumed inputs or outputs needing dependable shape.
- **Review questions (Stage 3 adaptation):** Where justified, define fields, types, allowed values, dialect and invalid-input/output response. Which conditions need checks beyond schema validation?
- **Map to contract dimensions:** Interface; Behavioral Guarantees; Reliability; Compatibility & Evolution.
- **Boundary / source caution:** Schema validity does not establish correctness; avoid forcing JSON onto human-readable handoffs.
- **Official source:** https://json-schema.org/draft/2020-12/

### Lens: design-by-contract — Design by Contract

- **Type:** Software design method.
- **Publisher / version:** Eiffel; Design by Contract and Assertions.
- **Applicable to:** Material individual or producer-consumer obligations.
- **Review questions (Stage 3 adaptation):** Do terms identify who owes what, preconditions, successful postconditions, invariants and violation response? Are enforcement and verification proportional?
- **Map to contract dimensions:** Interface; Behavioral Guarantees; Reliability; Security, Authority & Trust.
- **Boundary / source caution:** Adapt the method to nondeterministic skills; Markdown is not executable assertion checking.
- **Official source:** https://www.eiffel.org/doc/eiffel/Design_by_Contract_and_Assertions

### Lens: workflow-patterns — Agentic workflow and orchestration patterns

- **Type:** Vendor engineering guidance.
- **Publisher / version:** Anthropic; Building effective agents (2024).
- **Applicable to:** Material coordination or multiple execution paths.
- **Review questions (Stage 3 adaptation):** Choose the smallest sufficient pattern; specify trigger, control owner, context exchange, failure/return behavior and trade-offs. Preserve optional/manual routes where adequate.
- **Map to contract dimensions:** Interface; Behavioral Guarantees; Reliability; Compatibility & Evolution.
- **Boundary / source caution:** Multiple skill files do not imply independent agents, parallelism, automatic invocation or orchestration.
- **Official source:** https://www.anthropic.com/research/building-effective-agents

### Lens: degrees-of-freedom — Degrees of freedom / bounded autonomy

- **Type:** Vendor skill-authoring guidance.
- **Publisher / version:** Anthropic; Skill authoring best practices (living guidance).
- **Applicable to:** Skills mixing fixed obligations and context-sensitive judgment.
- **Review questions (Stage 3 adaptation):** Specify low, medium or high freedom where useful, conditional MUST/MUST NOT obligations and acceptable variation. Choose guidance, templates or deterministic controls proportionate to risk.
- **Map to contract dimensions:** Behavioral Guarantees; Interface; Security, Authority & Trust.
- **Boundary / source caution:** The core two-axis expectation review still runs by default; this lens adds proportionality, not another inventory.
- **Official source:** https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices

### Lens: runtime-guardrails — Runtime guardrails, validation and approval

- **Type:** Vendor implementation guidance.
- **Publisher / version:** OpenAI Agents SDK; Guardrails (living documentation).
- **Applicable to:** Consequential contractual violations or unsafe actions.
- **Review questions (Stage 3 adaptation):** Specify a proportional control, enforcement owner and location, violation response and limitations. Use permission or approval gates for prohibited side effects; record unsupported host assumptions.
- **Map to contract dimensions:** Behavioral Guarantees; Security, Authority & Trust; Reliability; Observability & Evidence.
- **Boundary / source caution:** A proposed guardrail is not proven enforcement; vendor examples do not require that SDK.
- **Official source:** https://openai.github.io/openai-agents-python/guardrails/

### Lens: evaluation-driven-development — Evaluation-driven development and regression checks

- **Type:** Vendor evaluation methodology.
- **Publisher / version:** Anthropic; Demystifying evals for AI agents (2026).
- **Applicable to:** Material quality, reliability or integration expectations.
- **Review questions (Stage 3 adaptation):** Link material obligations to V-xx assertions using deterministic checks, trusted action evidence, semantic rubrics or human review. Plan representative variations, repeated comparable trials and relevant regression cases.
- **Map to contract dimensions:** Behavioral Guarantees; Reliability; Observability & Evidence.
- **Boundary / source caution:** Inspect supplied baselines or propose separately authorized early checks; Stage 2/3 do not execute evaluations.
- **Official source:** https://www.anthropic.com/research/demystifying-evals-for-ai-agents

### Lens: contract-versioning — Contract compatibility and versioning

- **Type:** Versioning convention and engineering practice.
- **Publisher / version:** Semantic Versioning 2.0.0 (when applicable).
- **Applicable to:** A consumer relies on an evolving interface or guarantee.
- **Review questions (Stage 3 adaptation):** Define supported forms/revisions, compatible and breaking changes, rejection or migration, change approval and affected-consumer revalidation. Adopt SemVer only if warranted.
- **Map to contract dimensions:** Interface; Compatibility & Evolution; Reliability; Observability & Evidence.
- **Boundary / source caution:** SemVer applies to a defined public API when adopted; do not impose version infrastructure on simple skills.
- **Official source:** https://semver.org/
