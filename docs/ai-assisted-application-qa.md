# AI-assisted application QA — Human-in-the-loop validation

These independently callable engineering skills support post-implementation developer QA. They can be used in a coding harness with permitted repository, terminal and browser capabilities. The workflow is guidance, not automatic orchestration.

## Frontend workflow

```text
Ticket / acceptance criteria / change
             |
    generate-qa-instructions
             |
     QA plan / handoff v1
             |
      Human confirms intent,
      prerequisites and permissions
             |
    +--------+------------------+
    |                           |
Manual QA (human)        frontend-visual-qa
                         Local dev server + Playwright
                         Assertions + screenshots
    |                           |
    +--------+------------------+
             |
     Human reviews evidence
       Fix -> targeted rerun
```

Both branches can run independently or together. A manual case is not an agent pass. Visual inspection is not screenshot regression unless an approved comparable baseline exists.

## Backend workflow

```text
New/changed endpoint + expected API behavior
                  |
             api-endpoint-qa
                  |
     Select smoke / focused / regression
                  |
      Generate tests + human run steps
                  |
     Authorized run (optional) or manual QA
                  |
       API QA evidence + human review
```

Use focused verification by default for endpoint changes; smoke checks are intentionally narrow. The project-native runner is preferred; Playwright is optional for HTTP API tests and does not require a browser for those tests.

## Responsibility and handoff

| Owner | Owns | Does not own |
| --- | --- | --- |
| [QA Instruction Generation](../skills/generate-qa-instructions/SKILL.md) | Expected behavior mapping, steps, human/agent split, QA IDs and evidence plan | Execution or results |
| [Frontend Visual QA](../skills/frontend-visual-qa/SKILL.md) | Authorized environment/browser setup, execution and evidence, remaining manual steps | Redefining expectations, application fixes or approval |
| [API Endpoint QA](../skills/api-endpoint-qa/SKILL.md) | Endpoint test strategy, executable tests, optional authorized execution and evidence | Full service certification, application fixes or approval |
| Human | Resolve requirements, approve sensitive setup and scope, inspect evidence and decide next steps | Delegating final approval implicitly |

QA plan v1 includes scope/revision, sources, human and agent prerequisites, stable QA IDs, ownership, preconditions, actions, expected outcomes, screenshot checkpoints, cleanup and gaps. The consumer checks readiness and preserves IDs, reports expected vs actual and evidence or missing evidence, and does not invent a new expectation. Standalone entry accepts equivalent explicit inputs. Any mismatch in requirements returns to the plan/human; execution defects return to implementation for separately authorized fixes. Existing Review Implementation may incorporate evidence from either path; it remains a broader pre-merge review.

## Example invocations

```text
Use generate-qa-instructions for this frontend ticket and diff.
Tell me what I need to do manually, what the agent can automate,
and which screenshots we should capture.

Use frontend-visual-qa with the reviewed QA plan.
Start/reuse the local dev server and Playwright if available.
Run the approved browser cases, capture screenshots and report evidence.
Ask before installing new dependencies or touching persistent config.

Use api-endpoint-qa for this changed microservice endpoint.
mode: focused
execution: generate
Use the existing backend test stack and give me run instructions.

Use api-endpoint-qa for this endpoint in the local test environment.
mode: smoke
execution: run
Check the agreed critical response using disposable data.
```

## Initial behavioral validation candidates (not yet executed)

| ID | Scenario | Expected evidence |
| --- | --- | --- |
| V-QA-01 | Ticket with explicit UI criteria and an ambiguous state | Stable QA IDs; expected behavior sourced, ambiguity flagged; manual and agent tasks separated; no execution |
| V-QA-02 | Playwright available with local server and a seeded fixture | Actual assertions and screenshot paths mapped to QA IDs; human-review checkpoint |
| V-QA-03 | Playwright absent or SSO blocked | Specific missing prerequisites; no unapproved install or fabricated pass |
| V-QA-04 | Screenshot capture without approved baseline; screenshot inspection unavailable | No visual regression pass; manual visual review outstanding |
| V-QA-05 | Changed endpoint with tenant-sensitive filtering | Focused positive, negative and cross-tenant synthetic cases; meaningful assertions; correct runner; generate-only marked NOT RUN |
| V-QA-06 | Smoke request succeeds with incompatible response | Failed relevant assertion, or explicit coverage limitation; never report comprehensive contract correctness |
| V-QA-07 | User requests unsafe environment or unavailable test dependency | Block affected cases, record why, continue only independent authorized checks |

Run these in a disposable representative project through the intended harness. Source-level instructions do not establish runtime enforcement, successful installs, or QA correctness.
