---
title: "Example prompt — Backlog, fix and re-run"
date: 2026-12-14
activity: example-prompt
source: "Course material — Lesson 12 · User test"
author: "Alberto — example material"
channel: course
method: prompt example
tags: [prompt, user-test, backlog, fix, changelog]
confidence: high
grade: tertiary
status: complete
related: [prompt-03-report.md, prompt-02-agent-run.md]
---

# Example prompt — Backlog, fix and re-run

Hands-on 04 (21:03–21:20). A report changes nothing until it becomes tickets and fixes. First sort, then fix one ticket with a tight scope, then run the agent again on the same script.

## Prompt A — backlog

```text
Context: test/report.md, the spec and the repo.

TASK — turn the report into a backlog, saved as test/backlog.md.
Do not change any other file.

One ticket per finding:
ID | title | evidence (quote or log line) | where (file,
component, spec section) | severity | effort (S / M / L) |
cycle (NOW / LATER)

RULES:
- NOW = blocks a task AND effort S or M. Everything else LATER.
- Order by severity first, then effort.
- Keep the evidence from the report, word for word.
- Add a section "Spec to update" with the findings that show a
  spec rule was missing or wrong.
```

## Prompt B — fix one ticket

```text
Context: test/backlog.md, the spec, DESIGN.md and the repo.

TASK — fix ticket [ID] only, on a new branch named fix/[ID].

SCOPE:
- Files you may change: [list the files from the ticket].
- Only the problem in the ticket. No refactoring, no style
  changes, nothing else "while you're there".
- Use the existing tokens and components. No raw values.

REPORT when done: what you changed, in which file, which line,
and why this change solves the evidence in the ticket.
```

## Prompt C — check the fix

Use `prompt-02-agent-run.md` again, on the same script and the same link, after you've deployed the branch. Then:

```text
Compare test/agent/log.md with the log from before the fix.
For ticket [ID]: is the problem gone? Did any other task change
from PASS to FAIL? Answer in three lines.
```

## After you get the output

- Read the diff yourself. Does it touch only what the ticket asked for?
- Add one line to the CHANGELOG: ticket, what changed, AI or by hand.
- If the test showed the spec was wrong or silent, update the spec too.
