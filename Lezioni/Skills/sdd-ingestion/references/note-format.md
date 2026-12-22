# Research note structure — instructions for AI agents

Copy this file to `research/structure.md`. It is the format specification for the research base. Any AI agent or person creating or editing a note follows it exactly: the same fields, in the same order, in every file, is what makes the base retrievable later.

## The metadata block

Every note opens with YAML frontmatter:

```yaml
---
title: "Descriptive, specific — one line"
date: YYYY-MM-DD            # when the evidence was collected
time: "HH:MM–HH:MM"         # optional — for interviews and observations
activity: interview         # interview | observation | shadowing | mystery-shopping | desk-research | plan
source: "Who or what produced the evidence — a person and their role, or a publication"
author: "Who collected or produced the note"
channel: in-person          # in-person | phone | video | web | publication
method: semi-structured interview
location: "<where>"         # omit for desk research
tags: [a, b]                # only from the plan's vocabulary
confidence: high            # high | medium | low — trust in this evidence
grade: primary              # primary | secondary | tertiary
status: complete            # draft | complete | needs-review
related: [plan.md]          # links to related files
---
```

Field rules:

- `confidence` is about this piece of evidence, not the topic. A low-confidence note is an honest note: mark it, don't hide it.
- `grade` follows the source ladder: `primary` (collected by you, or original data) > `secondary` (someone's reporting of data) > `tertiary` (opinion, blog, unverified).
- `tags` come from the plan's vocabulary. No near-synonyms: one term, one tag.
- `date` is the collection date, not the writing date.

## File naming

`YYYY-MM-DD-type-source.md` — lowercase, hyphen-separated. The name alone says when the material was collected, what kind it is and where it came from.

## Body structure

The body is plain prose organised into units: each `##` heading is one unit, and one unit is one complete meaning.

1. **One unit, one meaning.** If a unit covers two ideas, split it.
2. **Self-contained sentences.** A reader of this note alone must understand it without opening other files.
3. **Quotes carry timestamps.** `> "…" — [00:04:12]`
4. **Evidence and interpretation stay apart.** A final `## Signals` unit maps what was said to the brief, clearly marked as reading, not as what the person said.

## Materials map

| Material | Stored as |
|---|---|
| Interview | verbatim transcript in `transcripts/` + derived note in `notes/` |
| Observation | field note, one unit per episode |
| Shadowing | time-stamped episode log per session |
| Mystery shopping | experience log with the sequence of touchpoints |
| Spontaneous notes | same template, `confidence: low` |
| Documents and analytics | sourced summary note with `[S1]` citations |

## Non-negotiable rules

1. **One file per source.** Never merge, never rewrite. New evidence is a new note.
2. **Never edit a transcript.** It is the artifact; the note is the derived view.
3. **Every note lands in `index.md`** as soon as it exists, with type and status.
4. **Update `related` links** whenever a note connects to another.
5. **Same metadata at 10 notes and at 200.**
