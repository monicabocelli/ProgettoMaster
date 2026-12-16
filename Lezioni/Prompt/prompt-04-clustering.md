---
title: "Example prompt — Cluster the concepts"
date: 2026-10-20
activity: example-prompt
source: "Course material — Lesson 05 · Ideation Lab"
author: "Alberto Andreeto — example material"
channel: course
method: prompt example
tags: [prompt, clustering, concepts]
confidence: high
grade: tertiary
status: complete
related: [prompt-03-ideation.md, prompt-05-prioritisation.md, prompt-06-concept.md]
---

# Example prompt — Cluster the concepts

The hands-on 04 prompt: the merged list — yours and the agent's — clustered into directions. Extractive again: the model invents nothing here, it names the answer-space. Cluster by hand first if you can; then run this and compare.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan.

Input: my concepts file — the merged list. One row per concept,
each marked with its author: [me], [agent], or [both]. Read the
whole list before touching it.

TASK — cluster the concepts:

1. Group the concepts by direction — families of answers, not
   topics, not features. Two concepts belong together if they
   answer the question in the same way.
2. Name each family with one line: what answer-space it covers.
3. Output a markdown table:

   | family | its direction, one line | concepts (by number) | authors |

RULES:
- Extractive: only the concepts already in the file. You invent
  nothing tonight — clustering, not creating.
- Group by direction, not by wording. "Smart alarm" and a
  "night-before planning service" may be one family; two features
  sharing the word "notification" may be two.
- Do not rank the families, do not recommend one. You name the
  space; I decide where to go.
- Keep the author marks intact. The pattern — what only I found,
  what only you found — is a finding, not noise.
- A concept that fits no family goes to "unclassified", with the
  reason. Forcing it in is lying.

FINALLY:
- Report the families that hold only one hand's concepts — mine
  alone, or yours alone. Both say something about the question.
- Count: concepts in, families out, unclassified.
```

## Why the prompt is shaped like this

- **Back to extractive, on purpose.** Ideation generated; clustering organizes what exists. "You invent nothing tonight" — the same fence as lesson 04's synthesis prompts, re-erected one phase later.
- **Direction, not wording.** The rule with the smart-alarm example does the real work: surface similarity is where lazy clustering dies. Families are answer-spaces.
- **The author marks travel with the rows.** The comparison is the lesson — so the data that makes comparison possible is protected by rule, not by hope.
- **"Unclassified" is an honest cell.** A model left to its own devices will force every odd item into a family and hand you tidy nonsense. A named escape hatch keeps the output honest — the same move as lesson 04's "dropped, with the reason".
- **No ranking, again.** Naming the space is analysis; choosing from it is judgment. The prompt keeps the model on its side of that line.

## The test

Compare with your hand-clustering: same families? Then look at what differs — the family you missed and the model found (or the reverse): check its concepts against the question they answer, first, and trust them second. And read the one-hand families: a direction only the machine saw is a direction worth interrogating — the anchor first, always.

---

*Example material for Lesson 05 — Ideation Lab. Adapt the author marks and the family naming to your own concepts file.*
