---
name: clarify-test-scope
description: Turn a task that will create or modify a spec into a confirmed, implementable scope before any code is read or written. Use for every such task, including spec edits caused by refactoring page objects, components, or framework code.
---

# Clarify Test Scope

## Purpose
Turn a task that will create or modify a spec into a confirmed, implementable scope before any code is read or written.

## When to run
Run in the main conversation, before any code is read or written, for every task that will create or modify a spec. This includes spec edits that follow from another change (for example, renaming a page-object method that specs call). If the need to edit a spec becomes known only after code has been read, run this skill at that point, before any spec is edited.

## Procedure
1. Restate the requested behavior in one sentence and list the steps the spec's tests must perform. For a spec edit that follows from another change, state that the tests' behavior is meant to stay the same.
2. Check the request against this checklist and note every point the user did not specify:
   - Starting state: the page or URL the test begins on, and whether the user is already authenticated
   - Test data: which credentials or fixtures the test uses, and where they come from
   - Expected result: the exact text, element, or state the test must assert, and how to locate it
   - Negative cases: whether any failure or edge scenarios are in scope
   - Placement: which spec file the test belongs in, and which existing page objects or components it should reuse
3. If any point is unspecified, ask the user about every unspecified point in a single message, as one numbered list of concise questions, then stop and wait. Do not guess missing details. If every point is already specified in the request, skip this step. A user may answer "unchanged" for a point that the task does not alter; record it as such.
4. If the user's reply leaves points unanswered, ask about those points once more in a single numbered list. Ask at most one such follow-up round.
5. Emit the output artifact below as the confirmed scope:
   - `Status: completed` when every point has a confirmed decision;
   - `Status: blocked`, with the open points listed, when the user declines a point, answers contradict each other, or points remain unanswered after the follow-up round.

## Output contract
```
Skill: clarify-test-scope - output below

Status: completed | blocked
Behavior: <one sentence>
Steps: <numbered steps the tests perform>

| Point | Confirmed decision | Source |
|-------|--------------------|--------|
| Starting state | ... | request / user answer |
| Test data | ... | request / user answer |
| Expected result | ... | request / user answer |
| Negative cases | ... | request / user answer |
| Placement | ... | request / user answer |

Open points: none | <list>
```

`Status: completed` only when every point has a confirmed decision (which may be "unchanged") and `Open points` is `none`.
