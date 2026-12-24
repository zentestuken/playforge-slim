---
name: create-test
description: Sequence the creation of a new test from request to verified closure.
---

# Create-Test Pipeline

## Responsibility
Sequence the creation of a new test from request to verified closure. This file orders the steps; each step's procedure lives in its own skill or agent.

## Sequence
1. **Clarify test scope** — follow `instructions/skills/clarify-test-scope.md`. Before advancing, verify the output artifact `Skill: clarify-test-scope - output below` is present.
2. **Load crafted test cases** — read the `test-cases/<feature-slug>.md` file named in the request; do not continue until its case table is loaded. If the request names no crafted file, run the craft-test-cases pipeline first — create-test does not derive scenarios itself.
3. **Implement** — follow `instructions/skills/implement-test.md`. Before advancing, verify the output artifact `Skill: implement-test - output below` is present.
4. Lint — run the project's `lint` script. Report the command and its result. Any error stops the run.
5. Type check — run the project's `typecheck` script. Report the command and its result. Any error stops the run.
6. Review — run the agent at `instructions/agents/test-judge.md` on the produced spec; it scores against `instructions/rubrics/test-quality.md` and returns a verdict table plus one overall verdict line. Save that table and verdict line, unedited, to `reviews/<feature-slug>-verdict.md` and report the path. An overall verdict of `fail` stops the run before the closing step.
7. **Close** — follow `instructions/skills/task-complete.md`. Before advancing, verify the output artifact `Skill: task-complete - output below` is present.

Never skip a step, reorder steps, or start a step before the previous step's output artifact exists.
