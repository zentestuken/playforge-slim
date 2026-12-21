# Update-Project-Docs Pipeline
 
## Responsibility
Propagate one saved test-case file into the project's documentation layers — business domain, feature doc, test index — so the landscape reflects the feature. This file orders the steps; each step's procedure lives in its own skill. It writes documentation only and never creates or edits test code.
 
## Input
The path of one saved test-case file (`test-cases/<feature-slug>.md`), plus the requirement text it was produced from and the feature's domain area when the caller has them. A trigger-fired run usually supplies only the changed file; the steps below recover the missing inputs from the documentation layers rather than inventing them.
 
## Sequence
1. Update domain knowledge — follow `instructions/skills/update-domain-knowledge.md`; do not continue until the domain file path and its added terms are reported.
2. Write feature doc — follow `instructions/skills/write-feature-doc.md`; do not continue until `docs/features/<feature-slug>.md` exists and its unimplemented case IDs are reported.
3. Update test index — follow `instructions/skills/update-test-index.md`; the run ends when the feature's row is written and the repository totals are reported.
 
Never skip a step, reorder steps, or start a step before the previous step's output exists.
 
## Completion checks
Verified by `task-complete` before closure. When this pipeline runs nested inside another, it does not close on its own; the outermost pipeline applies these checks.
- The domain file path and every term, actor, rule, and open question added were reported.
- `docs/features/<feature-slug>.md` exists, its case IDs are byte-identical to the crafted file's, and its `Implementation Status` row count equals the crafted file's case count.
- `docs/test-index.md` holds exactly one row for the feature, and every other row is unchanged.
- The index row's `Cases` and `Implemented` values match the feature doc, and the repository totals were reported.
- Only files under `docs/` changed; no test code or crafted test-case file was edited.
