---
name: task-complete
description: Close a pipeline run only when the result verifiably meets the original request.
---

# Task Complete

## Purpose
Close a pipeline run only when the result verifiably meets the original request.

## When to run
Run as the final step of the outermost pipeline of a routed run, after every earlier step has produced its output. A pipeline that ran nested inside another does not close on its own; the outermost pipeline closes once for the whole run.

## Procedure
1. Locate `Manager: manager - output below` in the conversation. If it is absent, refuse closure and require manager routing. From it take the outermost pipeline and the planned output artifacts, including those of every nested pipeline the run invoked.
2. Restate the original request in one sentence.
3. Generic check: every planned output artifact is present in the conversation, non-empty, and was produced in the planned order. Raw tool output does not count as an artifact.
4. Pipeline check: run every item under `## Completion checks` in the outermost pipeline's file, then in the file of each nested pipeline that ran. List a check that does not apply to this run as skipped, with the reason. Never mark a check passed that was not observed.
5. If any check fails, refuse closure, name the failing check, and hand back to the step that owns it.
6. If all checks pass, produce the closure table and declare the task complete.

## Output Contract
Emit the closure table as a visible artifact:

`Skill: task-complete - output below`

Use exactly this three-column table:

| Step | Skill / Agent | Comment |
|------|---------------|---------|

Every executed step, including steps of nested pipelines, must appear as a row. Skipped steps must appear with an explanation. The Comment column must reference each step's output artifact label. Do not add extra columns.
