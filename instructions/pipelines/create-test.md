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
4. **Review** — run `instructions/agents/test-reviewer.md` on the changed spec. Before advancing, verify the output artifact `Agent: test-reviewer - output below` is present and the verdict is `approve`.
5. **Close** — follow `instructions/skills/task-complete.md`. Before advancing, verify the output artifact `Skill: task-complete - output below` is present.

Never skip a step, reorder steps, or start a step before the previous step's output artifact exists.

## Completion checks
Verified by `task-complete` before closure.
- Every case ID in the loaded crafted file appears in the reported spec, except cases the crafted file marks blocked or pending; name each excluded case.
- The spec was executed and the observed result is pass.
- The `Agent: test-reviewer` verdict is `approve`.
- No checklist item from the confirmed scope of `Skill: clarify-test-scope` is unaddressed.
- If the craft-test-cases pipeline ran as step 2, its completion checks pass as well.
