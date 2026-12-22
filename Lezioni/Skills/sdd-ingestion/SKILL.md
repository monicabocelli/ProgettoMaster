---
name: sdd-ingestion
description: Runs the Ingestion phase of a Spec Driven Design project (a folder with PROJECT.md). It helps the student write the research plan, turn interviews, observations and desk research into markdown notes with the same metadata, keep transcripts verbatim and build an indexed research base. Use it whenever a student in such a project plans research, brings back an interview or transcript, asks for desk research or wants to organise research notes. Outside a design project, answer research questions normally.
---

# Ingestion

## Purpose

Acquire the raw material — interviews, observations, desk research, benchmarks — and record all of it in one common format. The name comes from data pipelines: here you do not judge or filter, you acquire.

Central principle: research quality depends on how evidence is collected, structured and made retrievable, not on how much material AI can process.

There are two modes of research, and both must end in the same format:

- **Human-led** (interviews, observation, workshops): the student leads. AI supports with transcription and a first pass at organising, and never conducts the interaction.
- **AI-led** (desk research, competitive analysis, trend mapping): the agent leads, the student steers and verifies every result.

## Preconditions

- `PROJECT.md` and `brief.md` exist, and Setup is `approved`. If not, stop and send the student to `design-project`.
- Set the Ingestion row in `PROJECT.md` to `in progress`.

## Steps

1. **Research questions — the student's part.** Ask the student for three to five research questions about the moment in their brief. Help them sharpen each one: it should ask about behaviour and moments ("when exactly does it happen?"), not about solutions. Do not write the questions for them.
2. **Activities — the student's part.** Ask the student to choose at least one human-led activity and one AI-led activity. Help with who, where and when.
3. **The plan.** Write `research/plan.md` from `references/research-plan-template.md`. Propose a tag vocabulary from the questions and ask the student to confirm or change it; the vocabulary is theirs.
4. **The base.** Copy `references/note-format.md` to `research/structure.md`, create `research/notes/`, `research/transcripts/`, `research/raw/` and an empty `research/index.md`.
5. **Human-led activity.** Help the student prepare: a short discussion guide built from the research questions, the consent line, what to record. Then **stop and wait**: the student does the fieldwork. AI cannot read a hesitation, notice what was not said or build trust in the room.
6. **Turn the fieldwork into evidence.** When the student brings a recording or a transcript:
   - Store the verbatim transcript in `research/transcripts/`. Never edit, clean or paraphrase it.
   - Draft the derived note in `research/notes/` following `structure.md`: frontmatter, one unit per `##` heading, quotes with timestamps, a final `## Signals` unit clearly marked as reading.
   - Ask the student to review the note against their memory of the session and to correct it.
7. **AI-led activity.** Run the desk research with `references/desk-research.md`. Every figure cites a source with `[S1]`, `[S2]`…; any source you could not open is marked pending verification, and the note's `status` is `needs-review`. If you have no web access, ask the student for the sources and work from those.
8. **Review — the student's part.** Ask the student to read the AI-led note line by line and to mark anything they doubt. Hallucinated references look exactly like real ones until they are checked.
9. **Index and links.** Build `research/index.md` and connect the notes with `references/index-and-links.md`: shared tag vocabulary, `related` links, contradictions marked on both sides.
10. **Gaps.** List the research questions the notes do not yet answer. Ask the student whether to collect more now or to move on with the gaps recorded as open questions.
11. **Gate.** Run the done-checklist, show the file list, set the row to `awaiting review` and ask the student to review and approve. Stop. On approval, set it to `approved` with the date and log their decisions in `PROJECT.md`.

## Outputs

- `research/plan.md` — questions, activities, tag vocabulary, success criteria.
- `research/structure.md` — the note format, binding for any agent.
- `research/transcripts/` — verbatim, never edited.
- `research/notes/` — one derived note per source, all with the same frontmatter.
- `research/index.md` — every file with type and status.

## Done-checklist

- [ ] The research questions are the student's, and the plan lists at least one human-led and one AI-led activity.
- [ ] At least one human-led note exists, with its verbatim transcript next to it.
- [ ] At least one AI-led note exists, and every figure in it cites a source.
- [ ] Every note has the full frontmatter from `structure.md`, and file names follow `YYYY-MM-DD-type-source.md`.
- [ ] No transcript has been edited.
- [ ] Every note is listed in `index.md` with type and status; notes that need review say so.
- [ ] Tags come from the plan's vocabulary; contradictions are marked in both notes, not resolved.
- [ ] Unanswered research questions are listed in `PROJECT.md` under Open questions.
- [ ] The student explicitly approved the phase.

## Next skill

`sdd-synthesis` — turn the notes into touchpoints, features and user stories.
