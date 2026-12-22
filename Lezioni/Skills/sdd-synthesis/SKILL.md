---
name: sdd-synthesis
description: Runs the Synthesis phase of a Spec Driven Design project (a folder with PROJECT.md). It turns the research notes into three traceable tables, touchpoints, features and user stories, with every row citing a note and a quote, and the by-hand list compared with the agent list. Use it whenever a student in such a project says "synthesise my research", "find the patterns", "find the touchpoints", "what features do I need?" or "write user stories", even if they only ask what the research means.
---

# Synthesis

## Purpose

Turn a large amount of research into a small number of statements that can be verified. Synthesis is translation, not impressionistic interpretation: every step makes the material more structured while keeping it connected to the step before. The question at every point is: can I trace this back to what the data actually said?

Central principle: AI can accelerate the movement from evidence to patterns, but the designer remains responsible for deciding which patterns become meaningful insights.

Three outputs, each with a precise role:

- **Touchpoints** — every moment in which a person comes into contact with the product or service. Not yet a function, not yet an interface.
- **Features** — the capabilities the product must offer at those touchpoints, each with a traceable origin.
- **User stories** — each feature translated into who has the need, in what circumstance, and why it matters to them.

## Preconditions

- Ingestion is `approved` in `PROJECT.md`. If not, stop and send the student to `design-project`.
- `research/index.md` and the notes it lists exist.
- Set the Synthesis row to `in progress`.

## Steps

1. **Touchpoints by hand — the student's part.** Ask the student to read their notes and list the touchpoints themselves, each with the note and quote that shows it. Wait for their list. Explain why: the comparison with the agent's list, in the next step, is the lesson.
2. **Touchpoints with the agent.** Run pass 1 of `references/synthesis-passes.md`. It is extractive: everything must already be in the notes. Then compare with the student's list: the moments only they found, the moments only you found, the different merge decisions. Every row you found must open its note and find its quote before it is trusted.
3. **Decide the touchpoints — the student's part.** The student keeps, merges or drops rows. Contradictions stay as two rows, marked.
4. **Features.** Run pass 2: the minimum feature set per touchpoint, each marked `[strong]` or `[weak]` by the confidence of its evidence. Propose; do not decide. Then ask the student which features to keep. A feature with no touchpoint is deleted, not defended.
5. **User stories.** Run pass 3: one story per kept feature, in the form "As a [who], in [circumstance], I want [capability], so that [value]". Features whose value cannot be traced to a quote go back on the list, marked; they do not become stories.
6. **The read-aloud test — the student's part.** Ask the student to read each story aloud and cross out every part a quote does not support. A story that loses its "so that" goes back, marked.
7. **Write the document.** Save the three tables in `synthesis/synthesis.md` using `references/synthesis-template.md`, with the dropped items and the contradictions kept in their own sections.
8. **Optional: the research interface.** If the student wants it, build `synthesis/research.html` with pass 4 — a single static page that makes the chain walkable: from any row to its note, from any note back to its rows.
9. **Gate.** Run the done-checklist, set the row to `awaiting review`, show the counts (notes read, touchpoints, features, stories, dropped items) and ask the student to review and approve. Stop. On approval, set it to `approved` with the date and log their choices in `PROJECT.md`.

## Optional classic techniques

Affinity mapping, clustering and insight statements are still valid; AI changes only the scale and the speed. If the student prefers to cluster before extracting touchpoints, let them, and keep the same rule: every cluster cites its notes. How-Might-We questions come in the next phase, `sdd-ideation`.

## Outputs

- `synthesis/synthesis.md` — touchpoints `TP-xx`, features `F-xx`, user stories `US-xx`, dropped items, contradictions.
- Optional: `synthesis/research.html`.

## Done-checklist

- [ ] The student made their own touchpoint list before the agent's, and the differences are noted.
- [ ] Every touchpoint cites a note and a quote that can be found in that note.
- [ ] Every feature names the touchpoint(s) it answers and carries `[strong]` or `[weak]`.
- [ ] Every user story names a specific person (not "the user"), a specific moment, and a "so that" traced to a quote.
- [ ] Dropped features and untraceable stories are listed with their reasons.
- [ ] Contradictions are kept and marked, not resolved.
- [ ] The student explicitly approved the phase.

## Next skill

`sdd-ideation` — from user stories to How-Might-We questions, concepts and a reduced feature set.
