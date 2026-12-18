---
name: implement-test
description: Implement the confirmed test cases of a new test as a Playwright spec, adding or extending page objects and components only where needed. Use when the confirmed case table of a new test is ready to implement; not for validation or review of the result.
---

# Implement Test

## Purpose
Write the spec, and the page objects and components it needs, for the confirmed test cases, following the project conventions.

## Input
- The latest `Skill: clarify-test-scope - output below` artifact with `Status: completed`.
- The latest `Skill: craft-test-cases - output below` artifact with `Status: completed`.

## Procedure
1. Check the input.
   - Stop with `Status: blocked` and name the cause when either artifact is missing or is not `Status: completed`. Write no code.
2. Read before writing: the spec file named in the scope's `Placement` row (if it exists), at least one other existing spec from the same folder (if one exists), the page objects and components the cases need, and `docs/conventions/page-objects.md`, `docs/conventions/components.md`, and `docs/conventions/specs.md`.
   - If a file that exists cannot be read, stop with `Status: blocked` and name the file in `Blockers`.
3. Reuse existing page objects and components. Add or extend one only when a case needs an element or action that none provides. Decide between page object and component, and place each file, per the convention files and the scope's `Placement` row.
4. Implement every case from the table, in the placement the scope's `Placement` row confirmed. Implement a parameterized case as one parameterized test. Match the naming, tagging, and import style of the existing specs read in step 2. Follow `docs/conventions/specs.md` for locators, waits, and test independence. List under `Assumptions` every locator that is not `data-qa`.
5. Run the spec with `npx playwright test <spec-path>` while implementing, to find and fix failures. This is an iteration run, not validation.
   - Do not weaken, remove, or skip an assertion or test to make a run pass.
   - If a case still fails after two fix attempts, leave its test in place, leave it out of `Added tests`, list it under `Cases not implemented` with the failure as evidence, and finish with `Status: blocked`.
   - If the run cannot execute (for example, Playwright browsers are missing), stop with `Status: blocked` and name the cause in `Blockers`.
6. Emit the output artifact.

## Output contract
```
Skill: implement-test - output below

Status: completed | blocked
Changed files: <path (created | modified)>, ...
Added tests: <spec path>: <test titles>
Cases implemented: <case ID -> test title>, ...
Cases not implemented: none | <ID: reason and evidence>
Iteration run: <command and observed result> | not run
Assumptions: none | <list>
Blockers: none | <list>
```

`Status: completed` only when `Cases not implemented` is `none`, `Blockers` is `none`, and `Iteration run` shows every test in `Added tests` passing. `Iteration run: not run` is allowed only with `Status: blocked`. `Added tests` has one `<spec path>: <titles>` entry per spec; it is empty only when it names no spec path and no titles. `Changed files` and `Added tests` are the inputs for validation and review of this work.
