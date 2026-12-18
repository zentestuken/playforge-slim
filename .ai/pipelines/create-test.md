# Create-Test Pipeline

## Responsibility
Order the steps that create a new test, from request to a reviewed, validated spec. Each step's procedure lives in its own skill or agent. The fix loop and the `task-complete` closure belong to the root contract (`AGENTS.md`), not to this file.

## Sequence
| Step | Capability | Input | Output artifact required before the next step |
|------|------------|-------|-----------------------------------------------|
| 1 | `clarify-test-scope` skill (`.claude/skills/clarify-test-scope/SKILL.md`) | the user's request | `Skill: clarify-test-scope - output below` with `Status: completed` |
| 2 | `craft-test-cases` skill (`.claude/skills/craft-test-cases/SKILL.md`) | the step 1 artifact | `Skill: craft-test-cases - output below` with `Status: completed` |
| 3 | `implement-test` skill (`.claude/skills/implement-test/SKILL.md`) | the step 1 and step 2 artifacts | `Skill: implement-test - output below` with `Status: completed` |
| 4 | `validate-test-change` skill (`.claude/skills/validate-test-change/SKILL.md`) | `Changed files` from the step 3 artifact | `Skill: validate-test-change - output below` with `Validation result: validated` |
| 5 | `test-reviewer` agent (`.claude/agents/test-reviewer.md`), once per spec in `Added tests` | the inputs defined in `.claude/agents/test-reviewer.md`; the spec path and test titles come from `Added tests` in the step 3 artifact, and the scope artifact is the step 1 artifact | `Agent: test-reviewer - output below` with `Verdict: approve` for each spec |

## Rules
- Start a step only when the previous step's output artifact is present in the conversation with the required value.
- Do not skip or reorder steps.
- If an artifact is missing, or shows any value other than the one required in the table above, stop and return control to the root contract.
- If `Added tests` in the step 3 artifact is empty, stop and return control to the root contract.
