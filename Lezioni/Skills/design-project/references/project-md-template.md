# PROJECT.md template

ASSUMPTION: this format is designed for these skills; the course does not define a project status file.

Copy the block below to `PROJECT.md` at the project root. Fill the brief and the constraints with the student's own words.

```markdown
# <Project name>

## Brief

<The three sentences from brief.md, unchanged.>

## Constraints

- Platform: <web | mobile web simulating iOS or Android>
- Time available: <…>
- Team: <solo | names and roles>
- Receiving developer: <none | who>
- Existing design system or UI kit: <none | which, where>
- Tools: <Claude Code / editor with git | Claude app only> · Figma: <yes | no> · Browser agent: <yes | no>

## Phase status

| # | Phase | Status | Approved on | Key outputs |
|---|---|---|---|---|
| 0 | Setup | not started | | brief.md, PROJECT.md |
| 1 | Ingestion | not started | | research/ |
| 2 | Synthesis | not started | | synthesis/synthesis.md |
| 3 | Ideation | not started | | ideation/concept.md |
| 4 | Specification | not started | | spec/spec.md |
| 5 | Scaffolding | not started | | AGENTS.md, prototype |
| 6 | Direction | not started | | DESIGN.md |
| 7 | Implementation | not started | | styled prototype, CHANGELOG.md |
| 8 | Refinement | not started | | reviews/refinement.md |
| 9 | Consolidation and Validation | not started | | test/ |
| 10 | Release | not started | | handoff/HANDOFF.md |

Status values: not started · in progress · awaiting review · approved · skipped.

## Decision log

| Date | Phase | Decision | Decided by | Why |
|---|---|---|---|---|

## Loops back

Changes a later phase sends back to an earlier one, usually to the specification.

| Date | Found in | Goes back to | What | Status |
|---|---|---|---|---|

## Open questions

- <question> — <phase> — <who answers>
```

## Rules for keeping it current

- A phase skill sets its row to `in progress` when it starts and to `awaiting review` when its outputs are ready.
- Only the student's explicit approval turns a row into `approved`; write the date.
- Every choice the student makes at a gate goes into the decision log, in their words.
- Never delete rows from the decision log or from Loops back; close them by changing the status.
