# Craft-Test-Cases Pipeline
 
## Responsibility
Turn one feature requirement into structured, technique-derived test cases and a coverage checklist before any test code is written, then propagate them into the project's documentation layers. This file orders the steps; each step's procedure lives in the skill or pipeline that step names. Its saved output is the input to the create-test pipeline.
 
## Sequence
1. Parse requirement — follow `instructions/skills/parse-requirement.md`; do not continue until the parsed lists and open questions exist.
2. Apply techniques — follow `instructions/skills/apply-test-techniques.md`; do not continue until the derived-scenarios table (with technique, pyramid level, and parameters) exists.
3. Produce output — follow `instructions/skills/produce-test-cases.md`; the run ends when the deliverable is saved to `test-cases/<feature-slug>.md` and its path is reported.
4. Update documentation — follow `instructions/pipelines/update-project-docs.md`, passing the saved test-case file path and the requirement text; the run ends when the test index reports the feature's row.
 
Never skip a step, reorder steps, or start a step before the previous step's output exists. This pipeline writes no test code.

## Completion checks
Verified by `task-complete` before closure.
- `test-cases/<feature-slug>.md` exists and its path was reported.
- Every rule from `parse-requirement` appears in the coverage checklist, either mapped to a covering case or listed as a gap.
- Every open question from `parse-requirement` appears in the saved file.
- No file was written outside `test-cases/` and `docs/`, and no test code was written.
- The update-project-docs completion checks pass.
