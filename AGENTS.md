# Playwright Project Root Contract

## Purpose
This fixture contains TypeScript and Playwright test code. Protect readable tests and preserve the separation between page objects, reusable components, and specs.

## Authority
- `package.json` defines available commands.
- `playwright.config.ts` defines test-runner behavior.
- `docs/conventions/page-objects.md` defines page-object rules.
- `docs/conventions/components.md` defines component rules.
- `docs/conventions/skill-vs-agent.md` defines how to classify execution capabilities.
- Existing files under `pages/`, `pages/components/`, and `tests/` show the current implementation style.

## Boundaries
- Do not expose secrets or commit generated credentials.
- Do not place page objects, components, or specs outside their documented folders without human approval.
- Do not report a test as passing without running it and observing the result.
- Changes to test conventions require human review.

## Classification and Routing
- When a file under `test-cases/` is created or changed and the change was not made by the craft-test-cases pipeline in this session, follow the update-project-docs pipeline at `instructions/pipelines/update-project-docs.md` before reporting the task done.
- When a spec file under `tests/` is created or changed, follow the update-project-docs pipeline at `instructions/pipelines/update-project-docs.md` for the feature whose test-case file the changed spec implements, before reporting the task done. Skip this when the changed spec implements no crafted test-case file.
- Before answering any question about what is tested, covered, or already specified, read `docs/test-index.md` first, then the feature doc that the index names.
- Never report a task as done, complete, or finished until `instructions/skills/task-complete.md` has returned the line `Status: closed` in this run. A run that ends without that line is unfinished, whatever its other steps reported.
- When task-complete returns `Status: refused`, hand the run back to the step it names, apply only the correction it states, and run the gate again. Do not report the refusal to the user as progress toward completion.

## Capability Registry
- **create-test pipeline** (`instructions/pipelines/create-test.md`): sequences the creation of a new test from request to verified closure.
- **clarify-test-scope skill** (`instructions/skills/clarify-test-scope.md`): turns an underspecified test request into a confirmed scope.
- **craft-test-cases pipeline** (`instructions/pipelines/craft-test-cases.md`): turns one requirement into technique-derived test cases saved under `test-cases/`, then propagates them into the documentation layers.
- **update-project-docs pipeline** (`instructions/pipelines/update-project-docs.md`): propagates one saved test-case file into the domain, feature, and test-index documentation.
- **parse-requirement skill** (`instructions/skills/parse-requirement.md`): normalizes a requirement into actors, input variables, and rules.
- **apply-test-techniques skill** (`instructions/skills/apply-test-techniques.md`): derives test scenarios by explicit test-design techniques and assigns pyramid levels.
- **produce-test-cases skill** (`instructions/skills/produce-test-cases.md`): assembles test cases and a coverage checklist into the saved deliverable.
- **update-domain-knowledge skill** (`instructions/skills/update-domain-knowledge.md`): adds a feature's new terms, actors, and rules to `docs/domain/`.
- **write-feature-doc skill** (`instructions/skills/write-feature-doc.md`): writes `docs/features/<feature-slug>.md` with requirement, cases, coverage, and implementation status.
- **update-test-index skill** (`instructions/skills/update-test-index.md`): upserts the feature's row in `docs/test-index.md`.
- **implement-test skill** (`instructions/skills/implement-test.md`): implements test cases as Playwright specs.
- **task-complete skill** (`instructions/skills/task-complete.md`): closure reporting for non-trivial routed work; checks the manager plan and the outermost pipeline's `Completion checks`.
- **test-reviewer agent** (`instructions/agents/test-reviewer.md`): independent isolated-context review of changed test files.
- **instruction-evaluator agent** (`instructions/agents/instruction-evaluator.md`): reviews instruction artifacts for quality and compliance.
- **artifact-acceptance-tester agent** (`instructions/agents/artifact-acceptance-tester.md`): scenario-tests new or changed instruction artifacts.
