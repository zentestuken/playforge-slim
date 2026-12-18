# Project Specification — playforge-slim

## Project Purpose
TypeScript + Playwright practice fixture for AI-native test automation. It contains a
Component-DSL test framework (xPage / xComponent / xLocator, custom assertions) with UI and
API specs targeting the public demo shop https://automationexercise.com.

## User Role
AQA Engineer.

## Recurring Duties
- Test writing and automation (specs, page objects, components)
- Code review (of test code and related page objects/components)

## AI Tool Mode
- Mode: single-tool
- Tools: Claude Code only
- Native entrypoint: `CLAUDE.md` (imports `AGENTS.md`, which holds the root contract)
- Supporting artifacts use Claude Code's native layout: `.claude/skills/<name>/SKILL.md` and `.claude/agents/<name>.md`
- Out of scope for now: existing MCP integrations (Playwright MCP, TestRail, etc.) are ignored for this project

## Known Capability Triggers
- Any request that may change files → state the classification out loud: `trivial` or `non-trivial`
- A task will create or modify a spec → `clarify-test-scope` skill (`.claude/skills/clarify-test-scope/SKILL.md`) before any code is read or written
- Non-trivial code, config, or test-data change → `validate-test-change` skill (`.claude/skills/validate-test-change/SKILL.md`)
- Spec created or modified and validated → `test-reviewer` agent (`.claude/agents/test-reviewer.md`), once per changed spec
- Any non-trivial task → closes with the `task-complete` skill (`.claude/skills/task-complete/SKILL.md`)
- Instruction artifact created or modified → `instruction-evaluator` agent (`.claude/agents/instruction-evaluator.md`)
- Instruction change that alters a skill, agent, gate, or output contract → also `artifact-acceptance-tester` agent (`.claude/agents/artifact-acceptance-tester.md`)
- Code review is a recurring duty → review capability required (not yet built; see gaps)

## Domain Vocabulary
- **Page object**: top-level page class in `pages/`, extends `xPage`, defines `path` and `isOpened()`
- **Component**: reusable UI fragment in `pages/components/`, extends `xComponent`, scoped to a `root` locator
- **Spec**: executable test file in `tests/` (`tests/ui/`, `tests/api/`)
- **xLocator**: named locator wrapper produced via `$()`; names auto-bound from field names
- **Assertions**: `assertions/` helpers (`assertVisible`, `assertTextEquals`, `assertUrl`, `softGroup`, …)
- **Tags**: `@ui` (and `@unit`, referenced by scripts) used with `--grep`
- **mountHtml / fixtureServer**: fixture for mounting static HTML in tests

## Authoritative Local Sources
- `AGENTS.md` — root contract: authority, classification, routing, boundaries, capability registry
- `docs/conventions/page-objects.md`, `docs/conventions/components.md` — page-object and component rules
- Delegated by AGENTS.md: `package.json` (commands), `playwright.config.ts` (runner behavior),
  existing `pages/`, `pages/components/`, `tests/` (implementation style)
- Reference only (informs, does not bind): `docs/conventions/skill-vs-agent.md`
- `.manifesto/` — installed framework authority used by `instruction-evaluator`
- Informational only: `README.md`, `.env.example` + `framework/config/schema.ts`

## Quality Expectations
- A code, config, or test-data change is validated only when `validate-test-change` reports
  `Validation result: validated` (typecheck plus every affected spec).
- Lint is deliberately omitted for this project; do not add or require it as a gate.
- A test is reported as passing only after it was run and the result observed.
- Changed specs need a `test-reviewer` verdict of `approve` before the work is declared done.
- A non-trivial task is done only when `task-complete` shows `Closure status: complete`.
- No secrets or generated credentials committed (`.env` is gitignored).

## Preferred Workflows
1. Test change: classify → `clarify-test-scope` → read relevant spec, page object, component →
   implement → `validate-test-change` → `test-reviewer` per changed spec → `task-complete`.
2. Instruction change: classify → edit → `instruction-evaluator` → `artifact-acceptance-tester`
   when behavior changes → `task-complete`. At most 2 unsuccessful revision cycles, then report.
3. Code review: review against `docs/conventions/` and the test-reviewer checks.
4. Changes to test conventions require human review.

## Accepted Assumptions
- All tests target the live https://automationexercise.com (no local app under test), for now.
- Single AI tool (Claude Code), for now.
- `test-reviewer` reviews only the listed tests. Under an "unchanged" scope it catches only removed
  or disabled assertions and tests; renamed references are trusted to the spec run in validation.

## Accepted External Best Practices
None. External research was declined by the user.

## Rejected / Irrelevant Assumptions
- Linting as a quality gate (deliberately omitted).
- Unit tests as a test layer (user: not meaningful for an E2E UI TAF).
- MCP tool integrations as part of the workflow (ignored for now).

## Open Questions / Profile Gaps
- `package.json` scripts `test:unit` and `test:ui` reference `tests/unit`, which does not exist;
  `npm test` therefore depends on a missing folder. Fix or remove is undecided.
- No CI configuration exists; `retries` in `playwright.config.ts` assumes `CI` may be set.
- `tests/ui/login.spec.ts` (uncommitted) failed in the last recorded run.
- `.manifesto/`, `.claude/`, `.ai/`, and the updated `AGENTS.md` are not yet committed.
- Deferred: a test-change pipeline with an implement-test skill.
- No code-review capability yet, although code review is a recurring duty.
