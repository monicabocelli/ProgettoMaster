---
title: "Example prompt — From transcript to report"
date: 2026-12-14
activity: example-prompt
source: "Course material — Lesson 12 · User test"
author: "Alberto — example material"
channel: course
method: prompt example
tags: [prompt, user-test, report, evidence]
confidence: high
grade: tertiary
status: complete
related: [prompt-01-script.md, prompt-02-agent-run.md, prompt-04-backlog-fix.md, insights-template.md]
---

# Example prompt — From transcript to report

Hands-on 04 (20:50–20:58). The model can hold the transcript, the agent log, the spec and the code in view at the same time. It finds the evidence and where it points to. **Your own note, `test/insights.md`, drives the analysis**: it says what you think matters, and the model uses the evidence to confirm, sharpen or challenge it. You check that nothing is invented.

Write the note first, in your own words, before you look at any report — start from `insights-template.md`.

## Prompt

```text
Context: the spec, DESIGN.md, the repo, test/script.md,
test/human/transcript.md, test/human/notes.md,
test/agent/log.md and test/insights.md.

test/insights.md is the designer's own note. It leads the
analysis: read it first. Its ideas decide what to look at and
what to put first. It is not evidence by itself.

TASK — write a test report, saved as test/report.md. Do not
change any other file.

For every finding, one row:
# | what happened | evidence | where | severity | kind | source

- what happened: one sentence, plain words.
- evidence: a direct quote from the transcript with its
  minute (e.g. "Where is it?" — 03:12), or the line of the agent
  log. Without evidence there is no finding.
- where: the component or file, and the spec section.
- severity: BLOCKS the task / SLOWS it / DETAIL. Judge by what
  happened in the task, not by taste.
- kind: STRUCTURAL (the idea or the flow is wrong) or SURFACE
  (wording, style, small fix).
- source: HUMAN only / AGENT only / BOTH.
- designer's note: which idea of test/insights.md this finding
  confirms, contradicts or adds to. "—" if none.

Then four short lists:
0. The designer's ideas: for each idea in test/insights.md,
   CONFIRMED / CONTRADICTED / NOT TESTED, with the finding #s
   that show it. Quote the idea in the designer's own words.
1. Tasks passed and failed, per task, for human and for agent.
2. Where the human and the agent disagree.
3. "Spec missing or unclear": things the test showed that the
   spec doesn't say.

RULES:
- Only what the evidence shows. No "could be improved", no
  suggestions from your own taste, no fixes yet.
- If you cannot find a quote or a log line, do not write the row.
- Order the findings by what the designer's note says matters,
  then by severity.
- If the evidence contradicts the note, say so plainly. Don't
  bend the evidence to fit the idea, and don't drop the idea
  because the evidence is thin: mark it NOT TESTED.
- A strong finding with no match in the note is still a finding.
  List it, flagged "not in the designer's note".
```

## After you get the output

- Open the transcript and look up three quotes. Are they really there, at that minute?
- Open the file or spec section each row points to. Is the location real?
- Delete every row you can't back up.
- Go through the "designer's ideas" list. Did the model represent each idea fairly? Does a CONTRADICTED idea really contradict, or did it just not find it?
