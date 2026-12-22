# Conventions shared by all phases

These conventions keep every artifact traceable to the one before it. Every phase skill follows them.

## Project folder

The project is its own folder or repository. The prototype code sits at the root, next to the specification, as in the course.

```
<project>/
  brief.md            the brief, three sentences, student's words
  PROJECT.md          status, decisions, open questions
  AGENTS.md           the project map for every session (written in Scaffolding)
  DESIGN.md           the direction document (written in Direction)
  CHANGELOG.md        every change after Implementation, with who made it
  README.md           written in Release
  research/
    plan.md           research plan: questions, methods, tag vocabulary
    structure.md      the note format, instructions for any agent
    index.md          the map: every note with type and status
    notes/            derived, structured notes, one file per source
    transcripts/      verbatim transcripts, never edited
    raw/              recordings, photos, spontaneous notes
  synthesis/
    synthesis.md      touchpoints, features, user stories
  ideation/
    concepts.md       HMW questions, concepts, clusters, marks
    concept.md        the chosen concept, reduced feature set, cut list
  spec/
    spec.md           the specification units, grouped by feature
    verification.md   the verifiability pass
  direction/
    references/       one annotated note per reference image
    selection.md      the 6–8 references kept and the sentence that names them
  reviews/
    scaffold-eval.md, implementation-eval.md, refinement.md
  test/
    script.md, insights.md, report.md, backlog.md
    human/            transcript.md, notes.md
    agent/            log.md, screenshots/
  handoff/
    HANDOFF.md
  index.html          composition only
  components/         one web component per file
  styles/tokens.css   design tokens
  data/               mock JSON, one file per data source
```

ASSUMPTION: the course fixes `research/`, `spec/`, `direction/`, `test/`, `components/`, `styles/tokens.css`, `data/`, `AGENTS.md`, `DESIGN.md`, `CHANGELOG.md` and `brief.md`. The folders `synthesis/`, `ideation/`, `reviews/` and `handoff/`, and the files `PROJECT.md`, `spec/spec.md`, `spec/verification.md` and `handoff/HANDOFF.md`, are names chosen for these skills.

## File naming

- Research notes and transcripts: `YYYY-MM-DD-type-source.md`, lowercase, hyphen-separated. Example: `2026-03-08-interview-daily-commuter.md`. The date is the collection date.
- Reference notes: named after the image file (`ref-07.png` → `ref-07.md`).
- Components: `components/<tag-name>.js`, where the tag name is kebab-case (`<delay-badge>`).

## IDs and the traceability chain

ASSUMPTION: the course refers to spec unit IDs and ticket IDs but does not fix a format. These skills use:

| ID | Item | Written in |
|---|---|---|
| `[S1]` | a source cited inside a note | research notes (course convention) |
| `TP-01` | touchpoint | synthesis |
| `F-01` | feature | synthesis |
| `US-01` | user story | synthesis |
| `C-01` | concept | ideation |
| `SU-01` | specification unit | specification |
| `T-01` | test task | validation |
| `R-01` | report finding | validation |
| `BL-01` | backlog ticket, fixed on branch `fix/BL-01` | validation |

The chain, from the end back to the start:

component header → `SU-xx` → the `US-xx` it serves → `F-xx` → `TP-xx` → research note + quote → transcript or source.

Any link in this chain that cannot be followed is a finding, not a detail.

## Marks used by the course

Keep these exactly as written; they are the course's vocabulary.

- Research notes: `confidence` high / medium / low; `grade` primary / secondary / tertiary; `status` draft / complete / needs-review.
- How-Might-We width: `[narrow]` `[calibrated]` `[wide]`.
- Concepts: `[risky]`; prioritisation per axis: `[strong]` `[weak]` `[out]`.
- Any choice left to the student: `[open]`.
- Spec verifiability pass: `[fatal]` `[fixable]` `[note]`.
- Scaffold evaluation: `[breaks]` `[gap]` `[note]`; types missing / incorrect / unreachable / untraced / structure.
- Test report: severity BLOCKS / SLOWS / DETAIL; kind STRUCTURAL / SURFACE; source HUMAN / AGENT / BOTH.
- Backlog: cycle NOW / LATER; effort S / M / L.
- Placeholders: `unspecified` (spec), `UNSPECIFIED` (visible in the prototype), `VALUE TO DECIDE` (DESIGN.md), `SOURCE MISSING` (reference notes), `/* NEW */` and `/* TO DECIDE — §n */` (tokens), `TODO SU-xx` (code).

## Working rules

- **Propose, don't decide.** The agent proposes; the student decides. Every proposal that needs a choice is marked `[open]`.
- **By hand first, then with the agent, then compare.** The difference is the lesson.
- **Deleted, not defended.** An item without a source is removed, not argued for.
- **Marked, not smoothed.** Thin or contradictory evidence stays visible, with its mark.
- **Plain web for the prototype:** HTML, CSS and JavaScript with web components; no framework, no build step, nothing to install. It keeps every change small and readable, for the student and for the model.
- **Git, if available:** commit before every generation step, so every AI change can be undone. In the Claude app, save a copy of the files instead.
