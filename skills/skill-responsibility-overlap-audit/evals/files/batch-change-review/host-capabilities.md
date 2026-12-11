# Supplied Host Capability Note

This is a synthetic deployment declaration supplied with Batch Change Review, not an execution trace or inspected runner implementation.

- The harness provides a deterministic validator for required output fields. Its result concerns shape, not semantic correctness.
- The harness owner configures and enforces hard token and model-call ceilings. A configured ceiling and remaining allowance may be supplied to a run; no particular allocation is provided in this fixture.
- The host communicates exhaustion as BUDGET_STOP. The skill owns the response: stop, retain valid partial results and report incomplete work.
- This note does not establish that the host actually enforces those ceilings or has emitted that status in a real run. No runner code, metrics, cache evidence or billing records are included.
