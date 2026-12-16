---
title: "Example prompt — Anchor the features"
date: 2026-10-18
activity: example-prompt
source: "Course material — Lesson 04 · Synthesis"
author: "Alberto Andreetto — example material"
channel: course
method: prompt example
tags: [prompt, features, synthesis]
confidence: high
grade: tertiary
status: complete
related: [prompt-touchpoints.md, prompt-user-stories.md]
---

# Example prompt — Anchor the features

The second synthesis prompt: features out of touchpoints. The anchoring is the whole point — a feature with no touchpoint is deleted, not defended.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan.

Input: the touchpoints section of my synthesis document — one table
row per touchpoint, each citing its note and quote. Read it first,
then read the notes behind the rows you lean on.

TASK — propose the features:

1. For each touchpoint, propose the minimum set of features the
   service could offer at that moment. Minimum: the smallest
   capability that answers the moment shown in the data.
2. Output a markdown table, one row per feature:

   | feature | touchpoint it answers | evidence (note + quote) | what it does, one line |

RULES:
- Every feature references at least one touchpoint. If you cannot
  anchor a feature, do not ship it — list it under "dropped"
  with the reason.
- No competitor scanning, no "apps typically offer…". The need
  comes from the data, or it does not come at all.
- No invented needs: the feature answers a moment the quotes show
  people living, not a moment you imagine convenient.
- Propose, do not decide. Mark each feature [strong] or [weak]
  by the confidence of the evidence behind its touchpoint — the
  build decision stays with me.
- One line of what it does, not how. No implementation, no UI.

FINALLY:
- List the features you considered and dropped, with the touchpoint
  that failed to hold them. Dropped is information.
```

## Why the prompt is shaped like this

- **The anchor is mechanical.** "Every feature references a touchpoint" in the table itself — an unanchored row is structurally impossible, and the escape hatch ("dropped, with the reason") keeps the model honest instead of forcing bad anchors.
- **Generative is fenced out.** "No competitor scanning, no 'apps typically offer'" — the two doors through which invented features usually enter, closed by name.
- **Propose, don't decide.** The [strong]/[weak] mark keeps the judgment split from the theory: the model proposes candidates, the designer decides what to build. That is the central principle of the lesson, in one table column.
- **What, not how.** "One line of what it does" keeps implementation and UI out of synthesis — they belong to later phases, and features that arrive as interfaces anchor nothing.
- **The dropped list is the payload.** Features considered and rejected for weak anchoring are information for the designer — often more useful than the ones that survived.

## The test

Pick any row at random: does the touchpoint it answers exist in the touchpoints table? Does the evidence quote actually appear in the note it cites? Then count the [weak] rows — that count is the real output: the honest size of what the evidence supports, versus what you wish it did.

---

*Example material for Lesson 04 — Synthesis. Adapt the input section, the table columns and the marking scheme to your own synthesis document.*
