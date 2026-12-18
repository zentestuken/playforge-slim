# Playwright Project Root Contract

## Purpose
This fixture contains TypeScript and Playwright test code. Keep tests readable and preserve the separation between page objects, reusable components, and specs.

## Authority
- `package.json` defines available commands.
- `playwright.config.ts` defines test-runner behavior.
- `docs/conventions/page-objects.md` defines page-object rules.
- `docs/conventions/components.md` defines component rules.
- `docs/conventions/specs.md` defines spec-writing rules.
- Existing files under `pages/`, `pages/components/`, and `tests/` show the current implementation style.
- `docs/conventions/skill-vs-agent.md` is reference material for the skill-versus-agent decision; it informs that decision but does not override this contract.

## Task Classification
- At the start of any request that may change files, and before any routed capability runs, state the task classification out loud: `trivial` or `non-trivial`. A silent check does not satisfy this gate.
- `trivial`: a change limited to non-code documentation outside the instruction artifacts (for example, a typo in `README.md`). Proceed directly.
- `non-trivial`: any other change, including any `.ts` file (`tests/`, `pages/`, `framework/`, `assertions/`), `package.json`, `package-lock.json`, `playwright.config.ts`, `tsconfig.json`, any instruction artifact (including `AGENTS.md`, `CLAUDE.md`, `.claude/skills/`, `.claude/agents/`, `docs/conventions/`), and anything under `.ai/` or `.manifesto/`. Follow Capability Routing and the Completion Gate.
- If unsure, classify as `non-trivial`.
- When a discussion turns into a request to act ("go ahead", "do it", "fix it", or equivalent), classify again before changing any file.

## Routing
- Before creating or updating a page object, read `docs/conventions/page-objects.md` and `docs/conventions/specs.md`.
- Before creating or updating a component, read `docs/conventions/components.md` and `docs/conventions/specs.md`.
- Before creating or updating a spec, read `docs/conventions/specs.md`.
- When modifying an existing test, once the `clarify-test-scope` artifact shows `Status: completed`, implementation starts by reading the relevant existing spec, page object, and component. For a new test, `implement-test` owns this reading step.
- Changes to test conventions require human review.

## Boundaries
- Do not expose secrets or commit generated credentials.
- Do not place page objects, components, or specs outside their documented folders without human approval.
- Do not report a test as passing without running it and observing the result.
- Lint is deliberately omitted: do not add or require lint as a quality gate.

## Capability Routing
- When the user asks to create a new test, follow the create-test pipeline at `.ai/pipelines/create-test.md`, starting from step 1.
- When the user asks to modify an existing test, including spec edits that follow from another change, follow the `clarify-test-scope` skill at `.claude/skills/clarify-test-scope/SKILL.md` before reading or writing any code. Do not implement until its artifact shows `Status: completed`. If the need to modify a spec becomes known only after code has been read, stop before editing any spec and run `clarify-test-scope` then.
- After any `non-trivial` code, config, or test-data change (spec, page object, component, `framework/`, `assertions/`, config file, or `.json` under `tests/`, `pages/`, `framework/`, or `assertions/`), run the `validate-test-change` skill.
- After a spec has been created or modified, and only when the latest `validate-test-change` artifact shows `Validation result: validated`, run the `test-reviewer` agent once per changed spec, passing it the inputs defined in `.claude/agents/test-reviewer.md`, and report its verdict.
- A test change is done only when validation shows `validated` and every `test-reviewer` verdict is `approve`. Otherwise fix the cause and re-run the failed step; after 2 unsuccessful fix cycles, stop and report the blocker to the user.
- Before adding a new skill or agent, state out loud whether it is a skill or an agent and why, informed by the reference material in `docs/conventions/skill-vs-agent.md`.
- After an instruction artifact has been created or modified, run the `instruction-evaluator` agent on it and report its verdict.
- When that change creates or alters a skill, agent, routing gate, validation gate, or output contract (anything beyond wording), also run the `artifact-acceptance-tester` agent with the diff or a change description, and report its verdict.
- Accept an instruction change only when `instruction-evaluator` returns `Accept` or `Accept with minor edits` and, when it was required, `artifact-acceptance-tester` returns `Accept`. Otherwise revise and re-run the agents; after 2 unsuccessful revision cycles, stop and report the blocker. Applying only the Minor edits listed by `instruction-evaluator` does not require another evaluation.

## Completion Gate
- A routed step counts as done only when its visible output artifact (`Skill: <name> - output below` or `Agent: <name> - output below`) is in the conversation. Raw command output does not count. If an artifact is missing, return to that step or report it as a blocker.
- Every `non-trivial` task ends with the `task-complete` skill. Do not declare the work done until its closure table is in the conversation with `Closure status: complete`.

## Capability Registry
| Capability | Type | Path | Use when |
| --- | --- | --- | --- |
| clarify-test-scope | skill | `.claude/skills/clarify-test-scope/SKILL.md` | a task will create or modify a spec |
| create-test | pipeline | `.ai/pipelines/create-test.md` | the user asks to create a new test |
| craft-test-cases | skill | `.claude/skills/craft-test-cases/SKILL.md` | the scope of a new test is confirmed and its cases are not yet crafted |
| implement-test | skill | `.claude/skills/implement-test/SKILL.md` | the cases of a new test are crafted and confirmed |
| validate-test-change | skill | `.claude/skills/validate-test-change/SKILL.md` | a `non-trivial` code, config, or test-data change was made |
| test-reviewer | agent | `.claude/agents/test-reviewer.md` | a spec was changed and validated |
| task-complete | skill | `.claude/skills/task-complete/SKILL.md` | closing any `non-trivial` task |
| instruction-evaluator | agent | `.claude/agents/instruction-evaluator.md` | an instruction artifact was created or modified |
| artifact-acceptance-tester | agent | `.claude/agents/artifact-acceptance-tester.md` | a skill, agent, gate, or output contract changed in behavior |
