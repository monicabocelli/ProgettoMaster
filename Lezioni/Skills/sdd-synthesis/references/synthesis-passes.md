# Synthesis passes

Four passes the agent runs, in order. Passes 1 to 3 are **extractive**: the goal is not to produce something new, it is to extract and structure what is already in the material. Every pass ends with a short report: counts, dropped items, contradictions.

## Pass 1 — Extract the touchpoints

Read `research/index.md`, then every interview, observation and desk note it points to. The notes carry the quotes with timestamps, so the transcripts are not needed.

Extract every moment of contact between a person and the service. A touchpoint is a specific moment, not a category and not a solution.

Output, one row per touchpoint:

| ID | touchpoint | when exactly it happens | note + quote |

Rules:

- Only what the notes say. No invented moments, no industry standards, no "users typically…".
- Every row cites its note and the quote that shows the moment. A row without a citation is deleted, not defended.
- Merge duplicates: the same moment in two interviews is one touchpoint with two citations.
- No features smuggled in. "An app that explains delays" is not a touchpoint; "reading the board during a delay" is.
- Ambiguous moments stay in, with the quote that makes them ambiguous. Marking beats guessing.

Report: contradictions (notes describing the same moment in conflicting ways — keep both rows, mark the conflict); how many notes read, touchpoints found, rows dropped for missing citations.

## Pass 2 — Anchor the features

Input: the touchpoint table, then the notes behind the rows you rely on.

For each touchpoint, propose the minimum set of features the service could offer at that moment: the smallest capability that answers the moment shown in the data.

| ID | feature | touchpoint(s) | evidence (note + quote) | what it does, one line |

Rules:

- Every feature references at least one touchpoint. If you cannot name one, the feature is dropped.
- No invented needs: the feature answers a moment the quotes show people living.
- Propose, do not decide. Mark each feature `[strong]` or `[weak]` by the confidence of the evidence behind its touchpoint. The build decision stays with the student.
- One line of what it does, not how. No implementation, no UI.

Report: the features considered and dropped, with the touchpoint that failed to hold them. Count the `[weak]` rows: that is the honest size of what the evidence supports.

## Pass 3 — Write the user stories

Input: the kept features, then the notes behind them.

One story per feature:

> As a [who — a person from the research], in [circumstance — the moment, from the quotes], I want [capability — the feature], so that [value — the outcome the notes show they seek].

Each story is followed by its source line: `F-xx · TP-xx · note · quote`.

Rules:

- Who, circumstance and value come from the notes. No generic "user": a person with a pattern, from the research.
- The circumstance is a moment, not a setting: not "during the commute" but "standing on the platform reading the board during a delay".
- The "so that" must trace to a quote or an observation. If the notes show no sought outcome, say so; do not invent one.
- One story per feature. If a feature needs two stories, propose splitting the feature and say so; the student confirms.
- No new capabilities smuggled in: the story carries the feature, it does not upgrade it.

Report: features whose value could not be traced. They go back on the list, marked.

## Pass 4 (optional) — The research interface

One self-contained `synthesis/research.html`: no server, no build, no framework, no external requests; it opens with a double-click and works offline.

- **Browsable:** the three tables, then every note in full in the order of `index.md`. From any row, a link to the note it cites; from any note, links back to the rows that cite it.
- **Searchable:** one search field, a live filter over every visible text, inline vanilla JavaScript.
- Everything on the page comes from the files: arrange and link, do not write, improve or summarise. Marks stay visible.
- Plain layout: black on white, one system font, underlined links, ruled tables. It reads like a document, because it is one.

## Why the passes are shaped like this

- **Extractive by rule.** A model asked for "insights" writes plausible ones. A model asked to extract, with a citation per row, can be checked.
- **The citation is the fence.** "Deleted, not defended" removes the temptation to argue for a nice row with no evidence.
- **Dropped items are information.** What the evidence cannot support is often the most honest part of the document.
