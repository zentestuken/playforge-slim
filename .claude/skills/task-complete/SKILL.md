---
name: task-complete
description: Produce the closure table for non-trivial routed work before completion is declared. Use as the final step of every non-trivial task; not for trivial tasks.
---

# Task Complete

## Purpose
Record what actually happened in a non-trivial routed task, in one closure table, before the task is declared done.

## When it applies
- The task was classified `non-trivial`.
- Work ran through routed steps (skills or agents named by the root contract).

It does not apply to tasks classified `trivial`.

## Procedure
1. List every step that was planned for the task by the root contract routing, in the order it ran or was meant to run. Include the implementation work done directly in the main conversation as its own step.
2. For each planned routed step, find its visible output artifact in the conversation. The artifact starts with `Skill: <name> - output below` or `Agent: <name> - output below`.
   - A step that runs once per target (for example `test-reviewer`, once per spec) gets one row per target. Use the latest artifact for each capability and target pair; never let one target's artifact stand in for another's.
   - Staleness applies only to verification artifacts (`validate-test-change`, `test-reviewer`, `instruction-evaluator`, `artifact-acceptance-tester`): such an artifact is stale when the files it covers changed after it was emitted. Exception: an `instruction-evaluator` or `artifact-acceptance-tester` artifact is not stale when the only later changes are the Minor edits listed in that `instruction-evaluator` artifact; say so in `Comment`.
   - A `clarify-test-scope` artifact emitted after the first edit to a spec it covers is a deviation from routing: it still counts, but state the deviation in that row's `Comment`.
3. Build the closure table (format below), one row per step (and per target, where step 2 requires it), including steps that were skipped or blocked.
4. Set `Closure status: blocked`, and name the cause in that row's `Comment`, when any planned routed step:
   - has no output artifact in the conversation, or only a stale one;
   - has an artifact that reports a failing outcome: `Validation result: not validated` (validate-test-change), `Status: blocked` (clarify-test-scope), `Verdict: needs-work` or `Verdict: blocked` (test-reviewer), a verdict other than `Accept` or `Accept with minor edits` (instruction-evaluator), or a verdict other than `Accept` (artifact-acceptance-tester);
   - has any other artifact that shows `Status: blocked` or a verdict its own output contract defines as not passing.
   Otherwise set `Closure status: complete`.
5. Report only what happened. Do not add new steps, re-plan, or reopen routing.

## Comment rules
- Routed steps: reference the step's output artifact label (for example, `see "Agent: test-reviewer - output below", Verdict: approve`).
- Skipped steps: always state why.
- Deviations from the plan, failed validation gates, or anything incomplete: state it.
- Raw command output is not an artifact; do not cite it in place of a missing one.

## Output contract
Begin with the label, then the status line, then the table. The table must have exactly these three columns, with these names, and no others:

```
Skill: task-complete - output below

Closure status: complete | blocked

| Step | Skill / Agent | Comment |
|------|---------------|---------|
| 1 | clarify-test-scope | see "Skill: clarify-test-scope - output below"; scope confirmed by user |
| 2 | main conversation (implementation) | added tests/ui/example.spec.ts |
| 3 | validate-test-change | see "Skill: validate-test-change - output below"; validated |
| 4 | test-reviewer (tests/ui/example.spec.ts) | see "Agent: test-reviewer - output below" for this spec; Verdict: approve |
```

The rows above are illustrative; the column set is normative.
