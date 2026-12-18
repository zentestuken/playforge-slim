---
name: validate-test-change
description: Validate a code change by running the typecheck and the affected Playwright specs, then report pass/fail/skipped/blocked per gate. Use after any spec, page object, component, framework, assertion, config, or `.json` test-data file was created or modified.
---

# Validate Test Change

## Purpose
Prove that changed test code compiles and that every spec it can affect passes, and report the result per gate.

## Input
- The list of files created or modified in this task. Only include `.ts` files, `.json` files under `tests/`, `pages/`, `framework/`, or `assertions/`, `package.json`, `package-lock.json`, `playwright.config.ts`, and `tsconfig.json`; ignore other changed files (for example `.md`).

## Procedure
1. Determine the affected specs:
   - If any input file is not a `*.spec.ts` under `tests/`, a page object directly in `pages/`, or a component in `pages/components/` (for example a helper under `tests/`, anything in `framework/` or `assertions/`, `tests/global-setup.ts`, or a config file), every spec is affected: use `npx playwright test` with no path.
   - Otherwise, collect:
     - every changed `*.spec.ts` file;
     - every spec under `tests/` whose import chain reaches a changed page object or component, directly or through other files in `pages/` and `pages/components/`. Resolve it by repeatedly searching `pages/` and `tests/` for import statements of each changed or already-found module, until no new importer is found.
2. Gate 1 — typecheck: run `npm run typecheck`. Pass when it exits with code 0.
3. Gate 2 — affected specs: run `npx playwright test <affected spec paths>` (or with no path, per step 1).
   - Pass when at least 1 test executed, 0 failed, and 0 were flaky.
   - Mark `Skipped` only when step 1 found no affected spec (for example, a new page object that no spec imports yet), and state why.
   - Do not run `npm test`, `npm run test:ui`, or `npm run test:unit`: they reference `tests/unit`, which does not exist.
4. Reruns: at most one rerun per gate, and only when the first failure shows a network or infrastructure error (for example, a navigation timeout to `BASE_URL` or a DNS failure). Report both runs; never report only the passing one.

## Result values
- `Pass`: the command ran and met the pass condition.
- `Fail`: the command ran and did not meet it. Quote the first error or the failing/flaky test names as evidence.
- `Skipped`: the gate did not apply; the reason is stated.
- `Blocked`: the command could not run (for example, missing `node_modules`, Playwright browsers not installed, or `BASE_URL` unreachable on both runs). Name the cause.

## Output contract
```
Skill: validate-test-change - output below

Status: completed | blocked
Validation result: validated | not validated
Changed files: <paths>
Affected specs: <paths, "all", or "none">
Assumptions: <how affected specs were derived; anything inferred>

| Gate | Command | Result | Evidence |
|------|---------|--------|----------|
| typecheck | npm run typecheck | Pass/Fail/Blocked | <exit code or first error> |
| affected specs | npx playwright test <paths> | Pass/Fail/Skipped/Blocked | <executed/passed/failed/flaky/skipped counts, failing test names> |

Blockers: <none, or what prevented a gate from running>
```

- `Status: blocked` when any gate is `Blocked`; otherwise `completed`.
- `Validation result: validated` only when every gate is `Pass` or `Skipped`; any `Fail` or `Blocked` gate means `not validated`.
