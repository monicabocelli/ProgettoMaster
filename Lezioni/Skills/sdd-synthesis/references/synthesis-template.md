# synthesis/synthesis.md template

ASSUMPTION: the IDs (`TP-`, `F-`, `US-`) are added by these skills so that later phases can cite rows; the course tables have the same columns without IDs.

```markdown
---
title: "Synthesis — <project>"
status: draft
related: [../research/index.md]
---

# Synthesis — <project>

Notes read: <n> · Touchpoints: <n> · Features: <n> (<n> weak) · User stories: <n>

## Touchpoints

| ID | Touchpoint | When exactly it happens | Note + quote |
|---|---|---|---|
| TP-01 | | | `notes/<file>.md` — "…" [00:00:00] |

## Features

| ID | Feature | Touchpoint(s) | Evidence | What it does | Evidence strength |
|---|---|---|---|---|---|
| F-01 | | TP-01 | | | [strong] |

## User stories

**US-01** — As a <who>, in <circumstance>, I want <capability>, so that <value>.
Source: F-01 · TP-01 · `notes/<file>.md` — "…"

## Contradictions

- TP-xx vs TP-yy — <what the notes disagree on> — kept both.

## Dropped

| Item | Reason |
|---|---|
| <feature or story> | <no touchpoint / value not traceable / …> |

## Student's comparison

<What the student found by hand that the agent did not, and the reverse. In the student's words.>
```
