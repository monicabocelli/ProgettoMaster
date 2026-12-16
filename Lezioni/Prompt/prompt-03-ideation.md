---
title: "Example prompt — Expand the concepts"
date: 2026-10-20
activity: example-prompt
source: "Course material — Lesson 05 · Ideation Lab"
author: "Alberto Andreeto — example material"
channel: course
method: prompt example
tags: [prompt, ideation, concepts, hmw]
confidence: high
grade: tertiary
status: complete
related: [prompt-01-hmw.md, prompt-04-clustering.md, prompt-05-prioritisation.md, prompt-06-concept.md, ../lesson-04/prompt-features.md]
---

# Example prompt — Expand the concepts

The hands-on 03 prompt: AI-assisted ideation on the anchored questions. Generative at last — but licensed by the trace. Run it only after the by-hand sprint: your unaided range is the baseline, and the comparison is the lesson.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan.

Input: my concepts file — two How-Might-We questions at the top,
my raw by-hand list below them. Then the synthesis document: the
user stories behind the questions, with their quotes. Read all of
it before proposing anything.

TASK — expand the range:

1. For each of the two questions, propose twelve concepts, spanning
   at least three different directions. A direction is a family of
   answers — not a variation of one answer.
2. Output a markdown table, one row per concept:

   | concept | question it answers | what it does, one line | direction |

RULES:
- Every concept names the HMW it answers. A concept with no
  question is deleted, not defended.
- Variety is the job. If the concepts cluster in one direction,
  generate again — different directions, same anchor.
- No converging: no recommendations, no ranking, no "the best
  option is". You widen the range; I decide what is relevant,
  valuable and feasible.
- One line of what it does, not how. No implementation, no UI,
  no feature lists — a concept is a direction, not a design.
- The question comes from evidence; the answers may be new —
  that is your job tonight. But no "apps typically", no
  competitor scanning: the anchor is the question, not your
  training.
- Mark concepts [risky] where they lean on assumptions the
  stories do not support. Marking beats hiding.

FINALLY:
- Report the directions you found — named, one line each.
- List the concepts you dropped for not answering the question,
  with the reason.
```

## Why the prompt is shaped like this

- **Generative by design — and licensed by the trace.** Lesson 04's extractive fence opens on purpose here; what licenses the generation is the anchored story behind the question. The prompt says so twice: input first, anchor always.
- **Variety is demanded numerically.** "Give me ideas" yields one family of answers and eleven variations. "Twelve concepts, at least three directions" makes divergence a countable requirement — and the regenerate rule catches the model's favorite move: one direction, twelve costumes.
- **Converging is forbidden by name.** A model's ranking is taste with formatting. The three axes — relevant, valuable, feasible — are the designer's judgment, and the prompt keeps them there.
- **One line each keeps concepts conceptual.** The moment a concept arrives as an interface, ideation has quietly become design — and there is nothing left for Specification to do.
- **The [risky] mark is the trace rule, translated.** In synthesis, everything had to be in the material. In ideation, new is allowed — but assumptions the stories don't support get surfaced, not smuggled.

## The test

Pick a concept at random: does it answer one of the two questions? Then read the [risky] marks — that is where the model's imagination outran the evidence, and it is your first filter. Then the real test: which concepts did it find that you never would have — and which of those still hold their question?

---

*Example material for Lesson 05 — Ideation Lab. Adapt the question count, the table columns and the direction minimum to your own concepts file.*
