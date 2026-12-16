---
title: "Example prompt — Extract the touchpoints"
date: 2026-10-18
activity: example-prompt
source: "Course material — Lesson 04 · Synthesis"
author: "Alberto Andreetto — example material"
channel: course
method: prompt example
tags: [prompt, touchpoints, synthesis]
confidence: high
grade: tertiary
status: complete
related: [prompt-features.md, prompt-user-stories.md]
---

# Example prompt — Extract the touchpoints

The first of the three synthesis prompts: touchpoints out of the research base. Extractive only — everything it produces must already be in the material. After extracting by hand in the hands-on, run this on the same base and compare: that comparison is the lesson.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan. The base
follows the usual structure: plan.md, index.md, notes/, transcripts/.

TASK — extract the touchpoints:

1. Read index.md, then every interview, observation and desk note
   it points to. Do not read the transcripts — the notes carry the
   quotes with timestamps.
2. Extract every moment of contact between person and service:
   app, board, train, ticket machine, gate, staff. A touchpoint is
   a specific moment — not a category, not a solution.
3. Output a markdown table, one row per touchpoint:

   | touchpoint | when exactly it happens | note + quote |

RULES:
- Only what the notes say. No invented moments, no industry
  standards, no "users typically…".
- Every row cites its note and the quote that shows the moment.
  A row without a citation is deleted, not defended.
- Merge duplicates: the same moment surfacing in two interviews
  is one touchpoint with two citations.
- No features smuggled in. "An app that explains delays" is not a
  touchpoint; "reading the board during a delay" is.
- Ambiguous moments stay in, as-is, with the quote that makes them
  ambiguous. Marking beats guessing.

FINALLY:
- Report contradictions: notes that describe the same moment in
  conflicting ways. Keep both rows, mark the conflict — it is a
  finding, not a failure.
- Count: how many notes read, how many touchpoints, how many
  dropped for missing citations.
```

## Why the prompt is shaped like this

- **Extractive by construction.** "Only what the notes say" plus citation-per-row: the model physically cannot ship an item without a source line. This is the traceability chain from the theory, enforced in the output format.
- **The definition is in the prompt.** "A specific moment — not a category, not a solution" with a negative example: the anti-smuggling rule is what keeps feature ideas out of the touchpoint list.
- **The output is a table.** One row, one touchpoint, three cells — the format that is easy to validate line by line, exactly as the theory slide demands.
- **Duplicates merge, ambiguity stays.** Two structures that students usually get wrong: same moment twice is one row with two citations; an unclear moment is kept and marked, not resolved by the model.
- **The report is the payload.** Read counts, dropped rows, contradictions — the model ends by surfacing what it could not hold, and the designer decides.

## The test

Run it, then compare with your hand extraction from the hands-on: same moments found? Same merge decisions? The rows the model found and you missed — check the citation first, trust it second. Every row must open its note and find its quote. One row that cannot, and the prompt output is a draft, not a result.

---

*Example material for Lesson 04 — Synthesis. Adapt the folder tree, the service landscape and the table columns to your own brief.*
