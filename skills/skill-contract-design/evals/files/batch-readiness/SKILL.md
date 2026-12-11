---
name: batch-readiness
description: "Synthetic batch assessment of ticket readiness with dependency-aware partial results."
---
# Batch Readiness

Accept ticket identifiers and revisions, acceptance criteria, source links, dependency relationships and the caller's access scope. Return a readiness recommendation per ticket with evidence, uncertainties and an incomplete/blocked reason where needed. These recommendations do not approve product scope or authorize publication.

The caller may pass a result and its requirement links to Ticket Construction as optional supporting context. Confirmed requirements and the recipient's human publication approval remain separate prerequisites. This skill does not automatically invoke Ticket Construction.

## Work and available capabilities

A caller-supplied host validator can check required fields. Semantic sufficiency and relevance need review against the actual requirements; a field-valid result is not sufficient evidence of correctness. Technical uncertainty may justify specialist help, but no default number of agents or model tier is specified.

Tickets may share dependencies. Retain valid independent results when another unit is blocked. A changed dependency can invalidate otherwise unchanged tickets, so a blanket retry of only failed ticket IDs is insufficient.

Prior results can be supplied with ticket revisions, dependency snapshots, source freshness and the original access scope. Reuse is permitted only while those conditions remain valid; the skill cannot assume that another caller has permission to read a prior result. No cache or runner implementation is supplied.

## Persistence and boundaries

When separately authorized, the host may persist a provisional result in a draft store. A timed-out write may have succeeded before the failure was reported. The host interface and its idempotency/status behavior have not been supplied, so safe recovery after that outcome is unresolved.

A result may be incomplete, but required evidence, uncertainties and approval boundaries must not be removed to fit a resource limit. Human owners decide whether to approve product scope, publish or change a budget. See the supplied batch policy for the requested resource allocation and ownership.
