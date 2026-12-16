---
title: "Example prompt — Write the user stories"
date: 2026-10-18
activity: example-prompt
source: "Course material — Lesson 04 · Synthesis"
author: "Alberto Andreetto — example material"
channel: course
method: prompt example
tags: [prompt, user-stories, synthesis]
confidence: high
grade: tertiary
status: complete
related: [prompt-touchpoints.md, prompt-features.md]
---

# Example prompt — Write the user stories

The third synthesis prompt: user stories out of anchored features. The story is a translation, not an invention — who, circumstance and value all come from the notes.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan.

Input: the features section of my synthesis document — one row per
feature, each anchored to a touchpoint and its evidence. Read it
first, then the notes behind the rows you lean on.

TASK — write the user stories:

1. Translate each feature into exactly one user story, in this
   form:

   As a [who — a persona from the interviews], in [circumstance —
   when exactly, from the quotes], I want [capability — the
   feature], so that [value — the outcome the notes show they
   seek].

2. Output a list, one story per feature, each followed by its
   source line: feature · note · quote.

RULES:
- Who, circumstance and value come from the notes. No generic
  "user", no "commuter" — a person: the shift worker, the daily
  regional commuter, the long-distance consultant.
- The circumstance is a moment, not a setting: not "during the
  commute" but "standing at the platform reading the board during
  a delay".
- The "so that" must trace to a quote or an observation. If the
  notes show no sought outcome, say so — do not invent one.
- One story per feature. If a feature needs two stories, split
  the feature — then say you split it.
- No new capabilities smuggled in: the story carries the feature,
  it does not upgrade it.

FINALLY:
- Report features whose value could not be traced to evidence.
  They go back on the list, marked — they do not become stories.
```

## Why the prompt is shaped like this

- **The form is spelled out, cell by cell.** Who, circumstance, capability, value — each with its source constraint inside the brackets. A story format with empty slots invites generic filler; slots with provenance rules invite traceable stories.
- **The "so that" is the hard rule.** It is the part that catches drift later — so it is the part with the strictest provenance: trace to a quote, or the feature goes back marked.
- **No generic "user".** The rule names the alternative: a person, with a commute and a pattern. Personas from the plan, not archetypes from a textbook.
- **Splitting is the model's job to report, not to decide.** "Say you split it" — the model may propose the split, the designer confirms it. Same propose/don't-decide split as the features prompt.
- **The return list is the payload.** Features that could not become stories are findings about the evidence — usually the most honest rows in the document.

## The test

Read each story aloud and cross out every part that a quote does not support. A story that survives with all four parts intact is a synthesis output. A story that loses its "so that" is a feature description wearing a costume — it goes back, marked.

---

*Example material for Lesson 04 — Synthesis. Adapt the story form, the persona pool and the source-line format to your own synthesis document.*
