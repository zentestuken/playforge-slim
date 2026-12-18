---
name: craft-test-cases
description: Turn the confirmed scope of a new test into a numbered table of concrete, implementable test cases that the user confirms before any code is written. Use when the confirmed scope of a new test needs a case table; not for modifying existing tests.
---

# Craft Test Cases

## Purpose
Turn a confirmed scope into concrete test cases the user has approved, so implementation has one unambiguous list of scenarios.

## Input
- The latest `Skill: clarify-test-scope - output below` artifact for the task, with `Status: completed`.

## Procedure
1. Check the input.
   - Stop with `Status: blocked` and name the cause when the artifact is missing, when its `Status` is `blocked`, or when the task changes the behavior of an existing test. Adding a new test to an existing spec is allowed.
2. Derive the cases from the scope's Starting state, Steps, Expected result, Test data, and Negative cases, and from nothing else: one case for the stated happy path, one per stated negative case, and one per limit or format the Expected result or Test data states. Add no case the scope does not support.
3. Give each case an ID (`TC-1`, `TC-2`, …), a one-line title, numbered steps whose first step states the starting state, the exact expected result, and the test data it uses.
4. Merge cases that differ only in data into one parameterized case and list the parameter values.
5. If a case cannot be written without guessing a detail, ask the user about every such detail in a single numbered list and wait. If points stay unresolved after one follow-up, emit `Status: blocked` with the open points.
6. Show the case table to the user as a draft, without the output label, ask the user to confirm or correct it, and wait. Do not implement.
   - Apply corrections that stay within the confirmed scope and show the draft again.
   - If a correction adds behavior outside the confirmed scope, do not apply it: emit `Status: blocked` and state that the scope needs re-confirmation.
   - A usable correction is a change that can be applied within the confirmed scope. If the user rejects the draft twice without one, or the draft has been redrawn three times without confirmation, emit `Status: blocked` with the open points.
7. Emit the output artifact only after the user confirms the table, or as `Status: blocked` per steps 1, 5, or 6. A draft is not a handoff artifact.

## Output contract
```
Skill: craft-test-cases - output below

Status: completed | blocked
Scope used: <the Behavior line from the clarify-test-scope artifact>
Confirmed by user: yes | no
Assumptions: none | <defaults the user confirmed>

| ID | Title | Steps | Expected result | Test data |
|----|-------|-------|-----------------|-----------|
| TC-1 | ... | 1. ... 2. ... | ... | ... |

Parameterization: none | <parameter values per merged case>
Open points: none | <list>
```

`Status: completed` only when `Confirmed by user` is `yes` and `Open points` is `none`. When `Status: blocked` and no draft exists, write `n/a` for `Scope used` and omit the table.
