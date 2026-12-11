# Industry Framework Review Lenses — Stage 2

Optional **industry-framework-aligned investigation** for `skill-responsibility-overlap-audit`, selected through the same `reviews` list as quality questions, functional layers and focused lenses. It supplements the **same Stage 2 C1–C6 responsibility investigation**; it is not a separate skill or a new engineering stage.

**Important naming:** These entries are not all formal standards. The original five frameworks are retained, supplemented by open specifications, protocols, design methods, versioning conventions and vendor guidance. One is a published international standard; the others are vendor architecture guidance, a voluntary public-sector AI risk framework, an academic architecture-evaluation method, and a community security-risk reference. Do not call the whole group 'standards certification' or infer full compliance.

## Optional invocation and output rules

- **Default: off.** Load only when the resolved `reviews` selection includes `industry`, `industry:relevant` or an individual industry entry below. Use the [review catalog](review-catalog.md) for selection rules and [compatibility with existing prompts](review-catalog.md#compatibility-with-existing-prompts).
- `reviews: [industry:relevant]` — inspect the targets first, select only frameworks/practices pertinent to material source-backed issues, and state why each was selected. If this selects none and no explicit industry entries were requested, explain in one sentence and omit empty coverage/source tables.
- `reviews: [industry]` — consider all fifteen catalog entries (the original five frameworks and ten supplemental lenses) **briefly**, marking clearly inapplicable ones NOT APPLICABLE. This is a broader review, not an obligation to create a finding for each framework.
- `reviews: [aws-agentic-ai-lens, cmu-sei-atam]` — consider those named entries. Expand groups, combine explicit entries with any relevance-selected entries, deduplicate, and review in the canonical order below. Explicit entries remain selected even when relevance selection adds none; a full `industry` bundle plus a named entry still includes the entire catalog once. Do not silently broaden or narrow the resolved scope.
- **Stage 2 only:** Compare documented *current* inputs, responsibilities, outputs, handoffs, boundaries and feedback. Do not design interface schemas, implementation controls, approval mechanisms, invariants, orchestration or evaluation plans under this mode.
- **Output in Section 2:** After core C1–C6 tables, detailed F-xx notes and **Behavioral Expectations & Variability**, and after any selected Q coverage, functional-layer coverage, conference coverage/readings and resource-efficiency coverage/readings, insert **Industry Framework Review Coverage (optional)**. Use a Markdown comparison table with first column **Framework & investigation questions** (entry name, actual full adapted question text and C/Q mapping), then one skill column for one target or two for two targets. For 3+ skills repeat selected rows in groups of at most two skill columns. Keep one physical Markdown line per row; no HTML breaks or lists within cells.
- **Coverage cells:** use one concise `PRESENT / PARTIAL / MISSING / NOT VERIFIED / NOT APPLICABLE` documentation/inspection status with a direct inspected target source link or explicit evidence limit and **existing F-xx (Cx)** only when an actual material finding exists. The row is a diagnostic index; all detailed findings remain once in their original Cx vertical blocks. Lack of runtime traces alone does not automatically create F-xx VERIFY.
- **Immediately after coverage:** Show **Official Industry Framework Sources & Further Reading (optional)** with **Framework / type | Topic or official section | Publisher & version | Official URL**. List one or two actual official links for each selected framework, consolidate duplicates, and don't invent unavailable normative details. A formal standard may have only a public abstract because its full text is licensed.
- **Evidence vs guidance:** Framework publications explain the **industry review perspective**. The audited target files and real supplied traces support specific findings. Do not claim full adherence, AWS Well-Architected assessment completion, NIST certification, completed ATAM, OWASP vulnerability discovery or tested behavior from this desk review.
- **No duplicated findings:** If multiple selected reviews identify one root issue, use **one existing F-xx (Cx)** rather than new 'industry' finding IDs. The review modes are independent opt-ins; activating this one does not silently activate the others.
- **Preserve the layout:** Six original C considerations, four investigation steps, seven numbered report sections, no HTML line breaks, no extra default table, no large cells, and human approval remains necessary for proposed changes.

## Industry framework lenses — adapted questions for Stage 2

### Framework: iso-25010 — ISO/IEC 25010:2023 — Software Product Quality

- **Type:** International Standard (product quality model).
- **Version/edition:** ISO/IEC 25010:2023 (second edition).
- **Applicable to:** When a skill's scope, outputs or handoffs make meaningful claims about software quality requirements or non-functional characteristics.
- **Review questions (Stage 2 adaptation, *not a verbatim official checklist*):** Which relevant product-quality concerns (for example, functional suitability, reliability, security, maintainability, compatibility or performance efficiency) are within this skill's responsibility? Are those expectations, outputs and exclusions documented rather than merely implied? Does a shared quality concern cause an actual ownership gap or only legitimate collaboration?
- **Inspect in the actual target:** Skill purpose and exclusions; input requirements; output claims and acceptance criteria; ownership of relevant quality expectations; supplied evidence.
- **Map to existing audit considerations:** C1 Inputs; C2 Responsibilities; C3 Outputs; C5 Boundaries. Related optional Q-01, Q-03, Q-05.
- **Boundary / source caution:** ISO defines a nine-characteristic quality model for ICT and software products, not a certification for individual Markdown agent skills. Only inspect relevant characteristics; do not claim full coverage, ISO conformance or an official ISO assessment without a separately authorized conformity method and access to the licensed normative text.
- **Official source links:**
  - **Official ISO/IEC 25010:2023 publication/abstract:** https://www.iso.org/standard/78176.html
  - **ISO committee listing of the published edition:** https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/07/81/78176.html

### Framework: aws-agentic-ai-lens — AWS Well-Architected Agentic AI Lens

- **Type:** Vendor-published architecture review guidance (not an international standard).
- **Version/edition:** Agentic AI Lens, published June 10, 2026 (verify revisions before future use).
- **Applicable to:** Skills involving agent roles, handoffs, orchestration, tool access, approval, cost/latency claims or real agent-system operational assumptions.
- **Review questions (Stage 2 adaptation, *not a verbatim official checklist*):** Are current agent/skill roles, success boundaries and intended handoffs clear, including who owns each part? Are tool/security boundaries, human gates, failure expectations and monitoring claims appropriately documented? Is a coordinator's responsibility supported by real workflow needs rather than assumed to be mandatory?
- **Inspect in the actual target:** SKILL.md purpose/activation, responsibilities and exclusions; documented handoffs and coordinator; tool permission declarations; output/failure handling and actual supplied traces if any.
- **Map to existing audit considerations:** C2 Responsibilities; C3 Outputs; C4 Handoffs; C5 Boundaries; C6 Feedback. Related optional Q-04, Q-05, Q-07, Q-08, Q-09.
- **Boundary / source caution:** AWS guidance is tailored to agentic AI workloads and AWS environments. Apply the questions by analogy when reviewing portable skills; do not imply an AWS deployment, official Well-Architected review, tested capability or production readiness. Stage 2 identifies gaps and risks; it does not implement AWS patterns.
- **Official source links:**
  - **AWS Agentic AI Lens overview, including six pillars and adoption paths:** https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html
  - **AWS AGENTOPS01 operational practices, role and handoff guidance:** https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentops01.html

### Framework: nist-ai-rmf — NIST AI Risk Management Framework (AI RMF 1.0)

- **Type:** Voluntary public-sector AI risk-management framework.
- **Version/edition:** NIST AI RMF 1.0, January 2023; official site reports revision in progress as of November 2026.
- **Applicable to:** Agent skills that make consequential AI decisions, accept untrusted inputs, delegate permissions or involve users, approvals, sensitive data, oversight or meaningful governance questions.
- **Review questions (Stage 2 adaptation, *not a verbatim official checklist*):** Who currently owns risk decisions, human oversight, change authorization and escalation for the selected skill? Are the intended uses, assumptions, boundaries and material AI risks documented? Are governance, risk assessment and claimed measurement/monitoring responsibilities distinguished from evidence that those practices actually occur?
- **Inspect in the actual target:** SKILL.md purpose, authorization limits and provenance rules; owner/approver notes; feedback/escalation; actual evaluation or incident evidence only if supplied.
- **Map to existing audit considerations:** C1 Inputs; C2 Responsibilities; C5 Boundaries; C6 Feedback. Related optional Q-01, Q-06, Q-07, Q-09.
- **Boundary / source caution:** NIST describes Govern, Map, Measure and Manage as continuous risk-management functions, not four mandatory Stage 2 steps. This light review is not a complete NIST AI RMF assessment, certification, regulatory audit or proof of risk mitigation. The NIST Playbook explicitly is not a required checklist.
- **Official source links:**
  - **NIST AI RMF 1.0 official framework overview:** https://airc.nist.gov/airmf-resources/airmf/
  - **NIST AI RMF Playbook — voluntary suggested actions:** https://airc.nist.gov/airmf-resources/playbook/

### Framework: cmu-sei-atam — CMU SEI Architecture Tradeoff Analysis Method (ATAM)

- **Type:** Research-based software architecture evaluation method (not a product standard).
- **Version/edition:** Established CMU SEI architecture evaluation method; not a new AAIF standard.
- **Applicable to:** Workflows with competing quality goals, meaningful multi-skill responsibility choices, integration-versus-independence trade-offs or unresolved architecture risk.
- **Review questions (Stage 2 adaptation, *not a verbatim official checklist*):** What stakeholder goal or quality scenario makes this responsibility/handoff question important? Which quality attributes or responsibilities could compete, such as reliability versus simplicity or security versus flexibility? Does current source evidence reveal a material risk, ambiguity or trade-off worth discussing with a human owner?
- **Inspect in the actual target:** Existing architecture context if supplied; target-skill boundaries, expected outcomes and user-visible responsibilities; known constraints, alternatives and sourced unknowns.
- **Map to existing audit considerations:** C2 Responsibilities; C3 Outputs; C4 Handoffs; C5 Boundaries; C6 Feedback. Related optional Q-01, Q-04, Q-05, Q-08.
- **Boundary / source caution:** Use *ATAM-inspired investigation questions*, not the full multi-day, stakeholder-led ATAM evaluation. Do not claim an ATAM was conducted, generate elaborate quality trees, approve architecture choices or finalize the Stage 3 contract.
- **Official source links:**
  - **CMU SEI ATAM collection — quality scenarios, risks and trade-offs:** https://www.sei.cmu.edu/library/architecture-tradeoff-analysis-method-collection/
  - **CMU SEI original ATAM report:** https://www.sei.cmu.edu/library/the-architecture-tradeoff-analysis-method/

### Framework: owasp-agentic-top10-2026 — OWASP Top 10 for Agentic Applications (2026)

- **Type:** Community security-risk guidance (not certification or a regulatory standard).
- **Version/edition:** OWASP Top 10 for Agentic Applications 2026.
- **Applicable to:** Skills with autonomous tool calls, untrusted context, external resources, cross-agent delegation, memory, side effects or meaningful security/trust boundaries.
- **Review questions (Stage 2 adaptation, *not a verbatim official checklist*):** Does the inspected skill expose or delegate tool use, accept source instructions, retain memory or exchange context across agents, and if so who owns the risk? Are relevant threats such as tool misuse, identity/privilege abuse, memory/context poisoning, insecure inter-agent communication or cascading failures addressed or explicitly deferred? Are claimed security restrictions actually enforced by an inspected tool/host or merely written in prompt text?
- **Inspect in the actual target:** Tool inventory and effect permissions; external/context sources; handoff/delegation descriptions; approval and stop behavior; available code/host enforcement evidence only when accessible.
- **Map to existing audit considerations:** C1 Inputs; C2 Responsibilities; C4 Handoffs; C5 Boundaries; C6 Feedback. Related optional Q-06, Q-07, Q-08.
- **Boundary / source caution:** OWASP's ASI entries describe risk categories, not evidence that any audited skill is vulnerable. Do not list all ten issues for every skill, label a missing trace an exploit, claim OWASP compliance or prescribe a security control without target evidence.
- **Official source links:**
  - **OWASP GenAI Security Project — Top 10 for Agentic Applications 2026:** https://genai.owasp.org/top-10-for-agentic-applications-2026/

## Worked example — source evidence is still required

Given an inspected `SKILL.md` stating that its coordinator 'automatically invokes' a second skill but no actual host implementation is accessible:

- The **AWS** lens may raise a question about the current coordinator's documented role and handoff. The **ATAM** lens may raise a trade-off between an unnecessary coordination layer and clarity. The **OWASP** lens applies only if the actual handoff crosses a meaningful trust/privilege boundary.
- Place an F-xx (C4 or C5) only if the actual documented claim is materially unsupported, unsafe or conflicts with inspected evidence; otherwise record the evidence limitation. Distinguish **DOCUMENTED** text from **OBSERVED** execution.
- The proposed fix remains a **Stage 2 recommendation for human review**; exact contracts and how routing is implemented remain in Stages 3–4.
- The industry source links are **further reading**, never proof that either skill was executed or that a formal conformity assessment took place.

## Maintenance guidance

Reconfirm publisher pages and edition/revision dates before future additions. Label adapted questions as *our questions informed by* the named framework, not exact quotations or normative requirements. Preserve the core audit and independently selected review families.


## Supplemental industry standards and engineering-practice lenses — Stage 2

These entries extend the existing optional review, not the core dimensions or report sections. Questions are local adaptations, not verbatim external requirements. They participate in the same `industry` bundle, `industry:relevant` selection and direct-ID selection described above. Use the existing coverage and official-source tables for resolved rows, with the full adapted questions and mapping. Distinguish applicable specification requirements from optional guidance. Reuse existing C1–C6/F-xx findings; investigate and hand off unresolved questions, without designing controls or running tests.

### Lens: agent-skills-spec — Agent Skills specification

- **Type:** Open skill packaging specification.
- **Publisher / version:** Agent Skills project; living specification.
- **Applicable to:** Skills intended for compatible Agent Skills hosts.
- **Review questions (Stage 2 adaptation):** Do package metadata, files and resource references follow the applicable specification? Are material host dependencies documented rather than assuming portability?
- **Map to audit considerations:** C1 Inputs; C2 Responsibilities; C5 Boundaries.
- **Boundary / source caution:** Packaging conformance does not prove runtime support, reliability or portability.
- **Official source:** https://agentskills.io/specification

### Lens: mcp — Model Context Protocol (MCP)

- **Type:** Open tool/resource integration protocol.
- **Publisher / version:** MCP specification; 2025-11-25 reference edition.
- **Applicable to:** External tool or resource dependencies and real interoperability needs.
- **Review questions (Stage 2 adaptation):** Which tool dependencies, schemas, errors, trust and authority boundaries are visible? Is standardized tool access actually needed?
- **Map to audit considerations:** C1 Inputs; C3 Outputs; C4 Handoffs; C5 Boundaries.
- **Boundary / source caution:** MCP does not define domain correctness or skill-to-skill contracts. Do not require a server for local handoffs.
- **Official source:** https://modelcontextprotocol.io/specification/2025-11-25/server/tools

### Lens: a2a — Agent2Agent (A2A)

- **Type:** Open inter-agent communication protocol.
- **Publisher / version:** A2A project; v1.0.0 reference edition.
- **Applicable to:** Genuinely independent agent systems that need interoperation.
- **Review questions (Stage 2 adaptation):** Are participants independent systems or just instruction packages within one host? What task, artifact, identity and failure boundaries are documented?
- **Map to audit considerations:** C2 Responsibilities; C4 Handoffs; C5 Boundaries; C6 Feedback.
- **Boundary / source caution:** Do not require A2A for skills exchanging local Markdown or context.
- **Official source:** https://a2a-protocol.org/v1.0.0/specification/

### Lens: json-schema — JSON Schema and structured interfaces

- **Type:** Open schema specification.
- **Publisher / version:** JSON Schema project; Draft 2020-12.
- **Applicable to:** Machine-consumed inputs or outputs needing dependable shape.
- **Review questions (Stage 2 adaptation):** Are required/optional fields, types, statuses and consumer assumptions clear? Are structured-output claims supported by actual validators?
- **Map to audit considerations:** C1 Inputs; C3 Outputs; C4 Handoffs.
- **Boundary / source caution:** Schema validity does not establish correctness; avoid forcing JSON onto human-readable handoffs.
- **Official source:** https://json-schema.org/draft/2020-12/

### Lens: design-by-contract — Design by Contract

- **Type:** Software design method.
- **Publisher / version:** Eiffel; Design by Contract and Assertions.
- **Applicable to:** Material individual or producer-consumer obligations.
- **Review questions (Stage 2 adaptation):** Are caller prerequisites, promised results, preserved invariants, ownership and failure conditions identifiable? Which are missing, ambiguous or instruction-only?
- **Map to audit considerations:** C1 Inputs; C2 Responsibilities; C3 Outputs; C4 Handoffs; C5 Boundaries.
- **Boundary / source caution:** Adapt the method to nondeterministic skills; Markdown is not executable assertion checking.
- **Official source:** https://www.eiffel.org/doc/eiffel/Design_by_Contract_and_Assertions

### Lens: workflow-patterns — Agentic workflow and orchestration patterns

- **Type:** Vendor engineering guidance.
- **Publisher / version:** Anthropic; Building effective agents (2024).
- **Applicable to:** Material coordination or multiple execution paths.
- **Review questions (Stage 2 adaptation):** What sequence, routing, parallel work, feedback or manual handoff is documented or observed? Are dependencies justified?
- **Map to audit considerations:** C2 Responsibilities; C4 Handoffs; C6 Feedback.
- **Boundary / source caution:** Multiple skill files do not imply independent agents, parallelism, automatic invocation or orchestration.
- **Official source:** https://www.anthropic.com/research/building-effective-agents

### Lens: degrees-of-freedom — Degrees of freedom / bounded autonomy

- **Type:** Vendor skill-authoring guidance.
- **Publisher / version:** Anthropic; Skill authoring best practices (living guidance).
- **Applicable to:** Skills mixing fixed obligations and context-sensitive judgment.
- **Review questions (Stage 2 adaptation):** Do constraints match risk and fragility? Which structural, behavioral and semantic expectations must hold or may vary? Is any guidance too restrictive or too vague?
- **Map to audit considerations:** C1 Inputs; C2 Responsibilities; C3 Outputs; C5 Boundaries.
- **Boundary / source caution:** The core two-axis expectation review still runs by default; this lens adds proportionality, not another inventory.
- **Official source:** https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices

### Lens: runtime-guardrails — Runtime guardrails, validation and approval

- **Type:** Vendor implementation guidance.
- **Publisher / version:** OpenAI Agents SDK; Guardrails (living documentation).
- **Applicable to:** Consequential contractual violations or unsafe actions.
- **Review questions (Stage 2 adaptation):** Which constraints are prompt-only, have inspected validators/permissions/approval controls, or are unverified? Is the expected violation response clear?
- **Map to audit considerations:** C1 Inputs; C3 Outputs; C4 Handoffs; C5 Boundaries; C6 Feedback.
- **Boundary / source caution:** A proposed guardrail is not proven enforcement; vendor examples do not require that SDK.
- **Official source:** https://openai.github.io/openai-agents-python/guardrails/

### Lens: evaluation-driven-development — Evaluation-driven development and regression checks

- **Type:** Vendor evaluation methodology.
- **Publisher / version:** Anthropic; Demystifying evals for AI agents (2026).
- **Applicable to:** Material quality, reliability or integration expectations.
- **Review questions (Stage 2 adaptation):** Are representative cases, existing baseline evidence, acceptable variability and regressions assessable? Which expectations lack observable criteria or evidence?
- **Map to audit considerations:** C2 Responsibilities; C3 Outputs; C4 Handoffs; C5 Boundaries; C6 Feedback.
- **Boundary / source caution:** Inspect supplied baselines or propose separately authorized early checks; Stage 2/3 do not execute evaluations.
- **Official source:** https://www.anthropic.com/research/demystifying-evals-for-ai-agents

### Lens: contract-versioning — Contract compatibility and versioning

- **Type:** Versioning convention and engineering practice.
- **Publisher / version:** Semantic Versioning 2.0.0 (when applicable).
- **Applicable to:** A consumer relies on an evolving interface or guarantee.
- **Review questions (Stage 2 adaptation):** Are consumer dependencies and accepted revisions documented? Could incompatible changes invalidate a handoff or previous approval?
- **Map to audit considerations:** C1 Inputs; C3 Outputs; C4 Handoffs; C6 Feedback.
- **Boundary / source caution:** SemVer applies to a defined public API when adopted; do not impose version infrastructure on simple skills.
- **Official source:** https://semver.org/
