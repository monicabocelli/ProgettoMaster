---
title: "Example prompt — Build the research interface"
date: 2026-10-19
activity: example-prompt
source: "Course material — Lesson 04 · Synthesis"
author: "Alberto Andreeto — example material"
channel: course
method: prompt example
tags: [prompt, interface, html, synthesis]
confidence: high
grade: tertiary
status: complete
related: [prompt-touchpoints.md, prompt-features.md, prompt-user-stories.md]
---

# Example prompt — Build the research interface

A fourth synthesis prompt, after the three tables exist: the whole research base, rendered as one static web interface — searchable, browsable, no server, no build. The interface does not add to the research; it makes the chain walkable at speed.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan. The base
follows the usual structure: plan.md, index.md, notes/, transcripts/,
and a synthesis document with three tables — touchpoints, features,
user stories — every row citing its note and quote.

TASK — build the research as a web interface:

1. Read index.md, every note it points to, and the synthesis
   document. The interface renders what is there — nothing else.
2. Produce ONE self-contained HTML file: research.html. No server,
   no build step, no frameworks, no external requests — it must
   open by double-click and work offline.
3. Structure the file in two directions:
   - Browsable: the three tables, then every note in full, in the
     order of index.md. From any row, a link to the note it
     cites; from any note, links back to the rows that cite it.
   - Searchable: one search field at the top, live filter over
     every visible text — touchpoint, feature, story, persona,
     quote. Inline vanilla JS only, no dependencies.
4. Keep the marks: contradictions stay marked, dropped features
   stay listed, weak evidence stays [weak].

RULES:
- Everything on the page comes from the files. You arrange and
  link; you do not write, improve, or summarize content.
- Every touchpoint, feature and user story row keeps its source
  line visible — note and quote. An unanchored row is a bug, not
  a simplification.
- Contradictions keep their marks. The interface shows them, it
  does not resolve them.
- Plain layout: black on white, one system font, links
  underlined, tables ruled. No cards, no colors, no decoration —
  it should read like a document, because it is one.
- Search finds, it does not interpret: no ranking, no relevance,
  no filters I did not ask for. A match is a match.

FINALLY:
- Report the counts: notes read, touchpoints, features, stories,
  contradictions carried over.
- List anything you could not include, with the reason. Omission
  is information.
```

## Why the prompt is shaped like this

- **The interface is a view, not a product.** "You arrange and link; you do not write, improve, or summarize" — the moment the interface starts improving the content, synthesis has quietly become ideation, which is the next lesson and the model's favorite hobby. The fence is the prompt.
- **Self-contained by constraint.** One file, no build, no network: the artifact outlives the course tooling and opens on any machine in class. "Open by double-click and work offline" is the whole deployment story — there is none, and that is the point.
- **Citations travel with the rows.** Browsing the interface is walking the chain: any row to its note, any note back to its rows. The traceability check from the theory becomes a click — the interface is an instrument for the method, not a deliverable beside it.
- **Search is the check, accelerated.** Type a phrase from a quote and see every row that leans on it: that is the homework's random-item check made instant. Search finds, it does not interpret — because a search that ranks is a search that decides, and deciding is the designer's job.
- **Plain on purpose.** No cards, no decoration, a system font. The layout must not look like a product — the moment it does, the designer in the student starts designing instead of structuring. The content is the design.

## The test

Open research.html with the network off. Search a phrase from a quote you remember — the row that cites it must appear; click the note, find the quote. Then the real test: search a word you know appears in two notes that disagree — the interface must surface the contradiction, both rows, both citations. If it hides, flattens, or tidies anything, it is a brochure, not an interface.

---

*Example material for Lesson 04 — Synthesis. Adapt the repository structure, the three tables and the search behaviour to your own base.*
