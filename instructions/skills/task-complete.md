---
name: task-complete
description: Close a pipeline run only when the result verifiably meets the original request.
---

# Task Complete

## Purpose
Close a pipeline run only when the result verifiably meets the original request.

## When to run
Run as the final step of a pipeline, after every earlier step has produced its output.

## Procedure
1. Identify which pipeline this is the final step of, from its artifact chain:
   - **create-test** (`instructions/pipelines/create-test.md`): `Skill: clarify-test-scope`, `Skill: craft-test-cases`, `Skill: implement-test`, `Agent: test-judge`.
   - **diagnose-failure** (`instructions/pipelines/diagnose-failure.md`): `reports/diagnosis-<slug>.md`, the proposed fix, the person's approval, the `file:line` change report, the verification re-run output.

   If neither chain is visible in the conversation, refuse closure and require manager routing.
2. Restate the original request in one sentence.
3. Run the checks for the identified pipeline.
   - **create-test:** every planned output artifact from the pipeline is present in the conversation; every crafted case ID appears implemented in the reported spec file; the spec was executed and passed; the reviewer's verdict is `approve`; no checklist item from the confirmed scope is unaddressed.
   - **diagnose-failure:** every artifact in the chain is present; the failure was reproduced before the diagnosis; the diagnosis report holds the locator table and names one cause; a person approved the plan before any file the plan names was edited; only the files the plan named were changed; the exact command from the Investigate step was re-run and passed; the observation the plan named is confirmed.
4. If any check fails, refuse closure, name the failing check, and hand back to the step that owns it.
5. If all checks pass, produce the closure table and declare the task complete.

## Output Contract
Emit the closure table as a visible artifact:

`Skill: task-complete - output below`

Use exactly this three-column table:

| Step | Skill / Agent | Comment |
|------|---------------|---------|

Every executed step must appear as a row. Skipped steps must appear with an explanation. The Comment column must reference each step's output artifact label, or, for a diagnose-failure step, its artifact (report path, plan, change report, or re-run output). Do not add extra columns.