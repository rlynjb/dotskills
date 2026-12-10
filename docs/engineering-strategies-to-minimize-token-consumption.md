# Engineering Strategies to Minimize Token Consumption

## Table of Contents

1. [Token-efficient representation](#1-token-efficient-representation)
2. [Context isolation and selective context propagation](#2-context-isolation-and-selective-context-propagation)
3. [Progressive disclosure and lazy loading](#3-progressive-disclosure-and-lazy-loading)
4. [Prompt caching](#4-prompt-caching)
5. [Deterministic execution over probabilistic execution](#5-deterministic-execution-over-probabilistic-execution)
6. [Adaptive reasoning and model routing](#6-adaptive-reasoning-and-model-routing)
7. [Memory compression and context pruning](#7-memory-compression-and-context-pruning)
8. [Bounded execution and stagnation detection](#8-bounded-execution-and-stagnation-detection)

## 1. Token-efficient representation

You actually identified this principle in your earlier study notes when comparing JSON and natural language.

**Structured representation**

```json
{
  "task": "review",
  "scope": "frontend",
  "includeTests": true,
  "includeSecurity": true
}
```

**Compact representation**

```text
Review frontend changes,
including tests and
security.
```

Both convey similar instructions, but the second may require fewer tokens. Measure using the tokenizer of the target model rather than assuming.

**Engineering principle:** Use structured data where machine readability and validation matter. Otherwise, optimize for information density.

---

## 2. Context isolation and selective context propagation

The relevant concepts include context dilution, selection accuracy and the *lost-in-the-middle* problem. Providing more information does not necessarily improve an agent's ability to identify what matters.

**Approach A — Shared context**

```mermaid
flowchart TD
    A["Entire context<br/>PRD + history + code + tools"]
    A --> B["Agent A<br/>Full context<br/>10k tokens"]
    A --> C["Agent B<br/>Full context<br/>10k tokens"]
    A --> D["Agent C<br/>Full context<br/>10k tokens"]
    B --> T["Total: 30,000 input tokens"]
    C --> T
    D --> T
    classDef agent fill:#fff3df,stroke:#d97706,color:#78350f
    class B,C,D agent
```

**Approach B — Selective context**

```mermaid
flowchart TD
    A["Shared information store"] --> S["Context selection"]
    S --> B["Agent A<br/>Relevant context<br/>2k tokens"]
    S --> C["Agent B<br/>Relevant context<br/>2k tokens"]
    S --> D["Agent C<br/>Relevant context<br/>2k tokens"]
    B --> T["Total: 6,000 input tokens"]
    C --> T
    D --> T
    classDef agent fill:#e7f6eb,stroke:#16a34a,color:#14532d
    class B,C,D agent
```

| Illustrative token reduction | Input tokens saved |
| --- | --- |
| **80%** | **24,000** |

*Hypothetical example, excluding context preparation, outputs, caching and additional calls.*

For your PRD-to-Sprint workflow, each skill should receive the information necessary to fulfill its own responsibility, rather than automatically receiving the entire workflow history.

**Engineering principle:** Minimize context propagation across system boundaries.

---

## 3. Progressive disclosure and lazy loading

Instead of loading every skill, reference document and MCP tool definition upfront, load additional capabilities as they become necessary.

```mermaid
flowchart TD
    A["Level 1 — Skill metadata<br/>Name, description and activation criteria<br/>Discovery"]
    B["Level 2 — SKILL.md<br/>Core instructions and behavioral contract<br/>On activation"]
    C["Level 3 — References<br/>Templates, rubrics, examples and scripts<br/>On demand"]
    A --> B --> C
```

Your DotSkills architecture already follows this approach in several places. Optional review lenses and external references do not need to be loaded for every invocation.

This also connects directly to your AgentCon/MCPCon EvalBench conference material, which identified upfront tool schema loading and plugin size as significant contributors to token cost.

**Engineering principle:** Deferred resource loading.

---

## 4. Prompt caching

Organize stable instructions before dynamic information to increase the likelihood of eligible cache reuse.

**Recommended prompt organization**

```mermaid
flowchart TD
    A["Static prefix<br/>System instructions<br/>Skill responsibilities<br/>Behavioral contracts<br/>Output schema<br/>Potentially reusable across requests"]
    B["Dynamic suffix<br/>Current user request<br/>Ticket requirements<br/>Code changes<br/>Retrieved evidence<br/>Changes between requests"]
    A --> B
    classDef prefix fill:#e9edf3,stroke:#64748b,color:#1e293b
    classDef suffix fill:#e1f5f2,stroke:#0d9488,color:#134e4a
    class A prefix
    class B suffix
```

This is another advantage of having reusable skills instead of constantly rewriting prompts.

However, caching primarily reduces processing overhead and potentially billed cost. It does not necessarily reduce the raw number of context tokens. Actual savings depend on the provider, model and harness.

**Engineering principle:** Computational reuse.

---

## 5. Deterministic execution over probabilistic execution

Not every operation requires intelligence or reasoning.

| Operation | Preferred execution |
| --- | --- |
| Count Jira tickets | Code |
| Validate JSON structure | Schema validator |
| Check required fields | Code |
| Calculate token usage | Tokenizer |
| Format a predictable report | Template or code |
| Identify ambiguous requirements | LLM |
| Evaluate architectural trade-offs | LLM |
| Determine whether an implementation satisfies business intent | LLM and/or human |

This is closely related to your distinction between fixed contractual expectations and flexible nondeterministic behavior.

**Engineering principle:** Use deterministic computation wherever reasoning is unnecessary.

---

## 6. Adaptive reasoning and model routing

Not every task requires a powerful reasoning model or an elaborate agentic workflow.

| Task | Execution strategy |
| --- | --- |
| Extract information | Low-cost qualified model |
| Classify requirements | Low-cost qualified model |
| Generate documentation | General-purpose model |
| Investigate unfamiliar architecture | Reasoning-capable model |
| Resolve complex dependencies | Advanced reasoning when justified |
| Validate fixed rules | Deterministic code |

Your strategy at work of using cheaper models with well-defined skills is reasonable, provided those models can consistently meet your structural, behavioral and semantic expectations.

The cheapest model per call isn't necessarily the cheapest model per completed task if it introduces more retries and rework.

**Engineering principle:** Proportional computational effort.

---

## 7. Memory compression and context pruning

Rather than continuously accumulating conversation history, preserve the meaningful state and retrieve the original evidence when necessary.

```mermaid
flowchart TD
    A["Before compression<br/>Discussion 1: Architecture alternatives<br/>Discussion 2: Reviewing architecture<br/>Discussion 3: Revised boundaries<br/>Discussion 4: Contract decisions<br/>Discussion 5: Final approval"]
    B["After compression<br/>Approved architecture: Sequential workflow<br/>Decision: Independent skill boundaries<br/>Contract: Preserve required fields<br/>Status: Ready for implementation<br/>Sources: D-01, D-02, SC-01"]
    A --> B
```

This is particularly useful when moving between your Five Stages of Engineering. You can preserve approved decisions in an artifact rather than carrying an increasingly large conversation into every stage.

Compression must preserve constraints, unresolved decisions and evidence references.

**Engineering principle:** Externalized state and information compression.

---

## 8. Bounded execution and stagnation detection

Agents should have explicit conditions for determining when additional work is no longer valuable.

```mermaid
flowchart TD
    A["Execute task"] --> B{"Quality criteria<br/>satisfied?"}
    B -->|Yes| C["Complete"]
    B -->|No| D{"Budget remains?<br/>Meaningful<br/>progress possible?"}
    D -->|Yes| A
    D -->|No| E["Stop and report status"]
    classDef success fill:#e7f6eb,stroke:#16a34a,color:#14532d
    classDef stop fill:#fff3df,stroke:#d97706,color:#78350f
    class C success
    class E stop
```

Examples include maximum iterations, token ceilings, retry limits, detecting repeated searches and stopping once the required quality criteria have been satisfied.

**Engineering principle:** Resource-bounded computation.
