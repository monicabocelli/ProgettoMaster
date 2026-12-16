---
title: "Example prompt — Connect the notes (cross-links)"
date: 2026-10-11
activity: example-prompt
source: "Course material — Lesson 03 · Research Lab"
author: "Alberto Andreetto — example material"
channel: course
method: prompt example
tags: [prompt, cross-links, knowledge-base]
confidence: high
grade: tertiary
status: complete
related: [prompt-index.md]
---

# Example prompt — Connect the notes (cross-links)

A ready-to-adapt prompt for having an AI agent wire the network: cross-links between notes, one shared tag vocabulary, contradictions surfaced instead of buried. The point of the pass: a pile of files becomes a base.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan.

The repository follows a fixed structure:

  research/
    plan.md          — the research plan: the questions, the tag
                       vocabulary, the brief
    notes/           — derived, structured notes (one file per source)
    transcripts/     — verbatim transcripts, never edited
    index.md         — the map of every file

TASK — turn the files into a network:

1. Read plan.md first. Its tag list is the vocabulary — collect it.
2. Read every note in notes/ and index.md.
3. For every note, in its frontmatter `related` field, add links to
   every other note that shares material evidence with it — same
   pain point, same moment of the commute, same source landscape.
   Link by filename, e.g. related: [plan.md, 2026-10-08-interview-
   marta-bianchi.md].
4. Where two notes share a pain point, also add one sentence inside
   the note body, in its Signals unit, naming the other note — the
   link must be readable by a human, not only by a machine.
5. Unify tags: every tag must come from the plan's vocabulary. If a
   note uses a near-synonym (crowding vs crowded), replace it with
   the plan's term. Report every replacement you make.
6. Contradictions: where two notes disagree on a fact (not an
   interpretation), mark both with the tag contradiction and add a
   line in each note's Signals unit naming the conflict. Keep both
   versions — never delete either side.

RULES:
- Evidence only, not similarity of writing. Two notes on the same
  interview subject link; two notes that merely both mention "time"
  do not.
- Never edit transcripts — they are artifacts. They get links in
  the notes that derive from them, never the reverse.
- No new tags. If a real connection has no vocabulary term, report
  it to me and I will decide — the vocabulary is mine, not yours.
- Every link you add must work: filename exactly as it appears in
  index.md.

FINALLY — the two-click test:
- Starting from any note chosen at random, show me the shortest
  path to plan.md. If any path is longer than two clicks, report
  which note failed the test instead of silently adding a shortcut
  link that has no evidence behind it.
- List every contradiction found, every tag replaced, every
  vocabulary gap you hit — this report is the real output.
```

## Why the prompt is shaped like this

- **The plan is read first.** The vocabulary comes from the research plan — the container everything answers to. An agent that skips it invents synonyms, and the network fragments exactly as the lesson warns.
- **Links must be justified.** "Same pain point, same moment, same source landscape" — a reason for every link. Without a criterion, agents link everything to everything, and the network becomes noise.
- **The contradiction rule is explicit.** Disagreement is a finding, not a failure. The prompt forces both sides kept, both marked, both readable — contradictions surface at retrieval time instead of hiding.
- **The agent does not own the vocabulary.** New tags are proposed to you, not created. One term, one tag — and the human decides what the terms are.
- **The acceptance test is named.** Two clicks from any note to the plan. A testable criterion beats "make it well connected" every time — and the agent reports failures instead of faking passes with evidence-free shortcut links.
- **The report is the payload.** Replaced tags, found contradictions, vocabulary gaps — that list is the lab's real output: a sharper map of what the base knows and where it disagrees.

## The test

After running it: open any note at random and try to reach `plan.md` in two clicks. Then pick any two notes that contradict — both should still exist, both marked. If contradictions were silently resolved, the prompt failed: the network must preserve disagreement, not flatten it.

---

*Example material for Lesson 03 — Research Lab. Personas and filenames are fictional; adapt the folder tree, the vocabulary source and the link format to your own base.*
