---
title: "Example prompt — Generate the index (index.md)"
date: 2026-10-11
activity: example-prompt
source: "Course material — Lesson 03 · Research Lab"
author: "Alberto Andreetto — example material"
channel: course
method: prompt example
tags: [prompt, index, knowledge-base]
confidence: high
grade: tertiary
status: complete
related: [prompt-connections.md]
---

# Example prompt — Generate the index (index.md)

A ready-to-adapt prompt for having an AI agent build `index.md` — the map of your research base. Use it as a structural model: what to give the agent, what to demand, what to forbid.

## The prompt

```text
You are working in my research repository for a course project on
redesigning one moment of the daily rail commute in Milan.

The repository follows a fixed structure:

  research/
    plan.md          — the research plan
    notes/           — derived, structured notes (one file per source)
    transcripts/     — verbatim transcripts, never edited
    raw/             — unprocessed material

TASK — build index.md, the map of the base:

1. Read every .md file in the repository — plan, notes, transcripts.
2. For each file, extract from its frontmatter: activity, status,
   confidence, grade, date.
3. Write research/index.md listing every file, grouped by folder,
   one line per file, in this exact format:

   - 2026-10-08-interview-marta-bianchi.md — interview · complete · primary

   filename — activity · status · grade · confidence

RULES:
- One line per file. No summaries, no commentary, no interpretation.
- The line order inside each group follows the date, oldest first.
- Files still marked needs-review or draft keep that status in the
  line — mark it, do not hide it.
- If a file has no frontmatter, list it with status: unknown — and
  tell me, do not guess.
- Nothing gets invented: if a field is missing, write unknown.

FINALLY:
- Report any file you could not read, and any file whose declared
  activity does not match its filename (e.g. a file named
  "interview" whose frontmatter says desk-research).
- Do not list index.md itself.
```

## Why the prompt is shaped like this

- **The structure first.** The agent cannot group by folder or trust the metadata without knowing the repository shape. Context before task, always.
- **The format is exact.** One example line, verbatim. Agents imitate examples far more reliably than they follow descriptions. Give one, get consistency.
- **Forbidden moves are named.** "No summaries, no commentary" — without this, agents pad the map with prose. The map stays one line per file.
- **Honesty is forced.** `unknown` instead of silence, and a final report of mismatches. A missing field is a finding, not an obstacle — the agent must surface it, not paper over it.
- **A verification pass is built in.** The last block makes the agent check its own work: unreadable files, name/metadata mismatches. Self-check catches what the generation missed.

## The test

After running it: open `index.md` at random — every line should have exactly four fields. And the rule from the lesson holds: **a file not in the index does not exist** as far as the knowledge base is concerned. If any file is missing, the prompt failed, not the file.

---

*Example material for Lesson 03 — Research Lab. Personas and filenames are fictional; adapt the folder tree and format line to your own base.*
