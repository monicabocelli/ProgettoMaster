# Test steps

## Step 1 — Write the test script

Context: `AGENTS.md`, `spec/spec.md`, `DESIGN.md` and the code. The goal of the test is the student's sentence: do not change it.

Write `test/script.md`:

1. **Intro** — what the moderator says before the test, four sentences: we test the product, not the person; please think aloud.
2. **Tasks** — three to five, each with an ID `T-01`… A short scenario a real user would have ("You are … and want to know…"). For each:
   - the scenario text, as the moderator reads it;
   - the expected path: the screens and components a successful user goes through, with their real names from the code;
   - the success criterion: what counts as done.
3. **Follow-up** — three questions for the end.

Rules:

- About twelve minutes in total, the tester speaking aloud.
- Never name a button, a screen or a component in the scenario text. The task must not give the answer.
- Cover at least one non-happy state from the spec (error, empty, edge condition).
- Only paths that exist in the code. Anything the spec promises but the code does not have goes in a separate list, "not testable yet".
- Change no file except `test/script.md`.

## Step 2 — Run the script with a browser agent (optional)

Only if the student has a browser agent and a link to the prototype.

> You are a test user. You only know what is on screen. Open [link]. Follow `test/script.md`, one task at a time. For each task: read only the scenario text (not the expected path or the success criterion until the task is finished); do the task using only what you can see and click, without reading the source code; after every step write one line — what you did, what you saw; if stuck, try twice more in a different way, then write BLOCKED with the reason; at every problem take a screenshot; at the end write PASS or FAIL against the success criterion.
>
> Bounds: open only that link; do not sign in anywhere or enter real personal data; change no file in the project.
>
> Output: `test/agent/log.md` (step-by-step, task ID on every line; at the top: date, link, script version) and `test/agent/screenshots/` (one file per problem, named `task-step-short-description.png`).

## Step 3 — From transcript to report

Context: `spec/spec.md`, `DESIGN.md`, the code, `test/script.md`, `test/human/transcript.md`, `test/human/notes.md`, `test/agent/log.md` (if any) and `test/insights.md`.

`test/insights.md` is the designer's own note. It leads the analysis: read it first, let it decide what to look at and what comes first. It is not evidence by itself.

Write `test/report.md`, changing no other file. One row per finding:

| ID | what happened | evidence | where | severity | kind | source | designer's note |

- **what happened:** one sentence, plain words.
- **evidence:** a direct quote from the transcript with its minute ("Where is it?" — 03:12), or a line of the agent log. Without evidence there is no finding.
- **where:** the component or file, and the spec section (`SU-xx`).
- **severity:** BLOCKS the task / SLOWS it / DETAIL — judged by what happened in the task, not by taste.
- **kind:** STRUCTURAL (the idea or the flow is wrong) or SURFACE (wording, style, small fix).
- **source:** HUMAN only / AGENT only / BOTH.
- **designer's note:** which idea in `insights.md` this confirms, contradicts or adds to; "—" if none.

Then four short lists:

0. The designer's ideas: each idea from `insights.md`, quoted in their words, marked CONFIRMED / CONTRADICTED / NOT TESTED, with the finding IDs.
1. Tasks passed and failed, per task, for the human and for the agent.
2. Where the human and the agent disagree.
3. "Spec missing or unclear": what the test showed that the spec does not say.

Rules: only what the evidence shows (no "could be improved", no fixes yet); no quote or log line, no row; order by what the designer's note says matters, then by severity; if the evidence contradicts the note, say so plainly, and do not drop an idea because evidence is thin — mark it NOT TESTED; a strong finding with no match in the note is still listed, flagged "not in the designer's note".

## Step 4 — Backlog, fix and re-run

Context: `test/report.md`, the spec and the code.

Write `test/backlog.md`, changing no other file. One ticket per finding:

| ID | title | evidence (word for word from the report) | where (file, component, spec section) | severity | effort (S / M / L) | cycle (NOW / LATER) | class |

- NOW = blocks a task AND effort S or M. Everything else LATER.
- Order by severity, then effort.
- **class:** current-cycle fix / spec update / future backlog.
- A section "Spec to update" lists the findings that show a spec rule was missing or wrong.

**Fix one ticket.** Fix ticket `BL-xx` only, on a new branch `fix/BL-xx` if git is available. Files you may change: those named in the ticket. Only the problem in the ticket: no refactoring, no style changes, nothing "while you're there". Use existing tokens and components; no raw values. Report what changed, in which file and line, and why it solves the evidence in the ticket.

**Re-run.** Run the task again (agent or peer). For `BL-xx`: is the problem gone? Did any other task change from PASS to FAIL? Answer in three lines.
