---
name: design-project
description: Starts, resumes and steers an end-to-end digital product design project with the Spec Driven Design method. It creates the project folder, brief.md and PROJECT.md, tracks the current phase, routes to the right sdd- phase skill and enforces an approval gate after every phase. Use it whenever a student wants to design a product or feature from scratch, even if they only name a theme ("I want to design an app that helps people reduce food waste") or never mention the method, and whenever they ask "where am I in my project?", "what is next?" or "continue my project".
---

# Design project

## Purpose

Guide a student through a complete design project, from the first research note to the handoff, using Spec Driven Design. The method has one founding rule: every artifact must be traceable, without interruption, back to the research data that generated it.

This skill does not design anything itself. It sets up the project, keeps `PROJECT.md` current, decides which phase comes next and hands over to the phase skill. The student learns by doing the thinking; the agent helps with the execution. Never generate the whole project on the student's behalf.

## Preconditions

- **New project:** nothing is required except the student's idea.
- **Existing project:** `PROJECT.md` at the project root. If it is missing but phase files exist (for example `research/` or `spec/`), offer to rebuild `PROJECT.md` from what is there, and ask the student to confirm the status of each phase before writing it.

## The phase order

| # | Phase | Skill | Key output |
|---|---|---|---|
| 0 | Setup | `design-project` | `brief.md`, `PROJECT.md`, folder skeleton |
| 1 | Ingestion | `sdd-ingestion` | `research/` — plan, notes, transcripts, index |
| 2 | Synthesis | `sdd-synthesis` | `synthesis/synthesis.md` — touchpoints, features, user stories |
| 3 | Ideation | `sdd-ideation` | `ideation/concept.md` — chosen concept, reduced feature set, cut list |
| 4 | Specification | `sdd-specification` | `spec/spec.md` — one unit per behaviour |
| 5 | Scaffolding | `sdd-scaffolding` | `AGENTS.md` and a greybox prototype |
| 6 | Direction | `sdd-direction` | `DESIGN.md` |
| 7 | Implementation | `sdd-implementation` | styled prototype, `CHANGELOG.md` |
| 8 | Refinement | `sdd-refinement` | refined prototype, `reviews/refinement.md` |
| 9 | Consolidation and Validation | `sdd-validation` | `test/` — script, report, backlog, one fix |
| 10 | Release | `sdd-release` | `handoff/HANDOFF.md` |

Ideation is not one of the ten named phases of the method, but the course teaches it as its own step between Synthesis and Specification, so it has its own gate here.

## Steps

### Starting a new project

1. **Ask for the brief — the student's part.** Ask one question at a time and wait for each answer. Do not propose answers.
   - What product or service, for whom, and which specific moment or problem? If the student gives only a theme ("food waste"), ask them to narrow it to one kind of person and one moment. Show `references/briefs.md` as examples of the right scope.
   - Then ask them to write `brief.md` in exactly three sentences: who the user is, what the core problem is, and why this problem interests them. Save their words unchanged.
2. **Ask for the constraints.** Platform (web or mobile), time available, solo or team, whether a developer will receive the work, whether an existing design system or UI kit must be used.
3. **Ask about the tools.** Claude Code or an editor with git, or the Claude app only? This decides which optional paths the later phases can offer (git commits, Figma, a browser agent). If the student wants it, run `references/environment-check.md`.
4. **Create the skeleton.** Create the folders listed in `references/conventions.md` and `PROJECT.md` from `references/project-md-template.md`, filled with the student's own words. Create no phase files yet.
5. **Gate 0.** Show `brief.md` and `PROJECT.md`. Ask the student to review them and to reply "approved" or say what to change. Stop here.
6. **On approval,** set the Setup row to `approved` with today's date, log the decision, and introduce `sdd-ingestion`.

### Resuming a project

1. Read `PROJECT.md`. Tell the student, in a few lines: the current phase, its status, the open questions and any pending loop back.
2. If a phase is `awaiting review`, ask for the review and the approval before doing anything else.
3. Otherwise name the next skill and what it will need from the student.

### Gate rules — always enforced

- Never start phase N+1 until phase N is `approved` in `PROJECT.md`. Never run two phases in one turn.
- An approval is the student's explicit reply. Silence, "ok, go on" about something else, or your own judgement is not an approval.
- If the student asks to skip a phase, explain what that phase protects in the traceability chain, ask them to confirm, then mark it `skipped` and log the reason in their words.
- **Loops back.** When a later phase finds a problem in the specification (a structural refinement issue, a validation finding marked "spec to update"), add a row under "Loops back", route to `sdd-specification` for that change only, then return to the phase that found it.
- **The student's part stays the student's.** Every phase skill marks some steps as the student's part. If the student asks you to do one of them, explain why it is theirs and offer a smaller kind of help: questions, a checklist, an example from a different domain. ASSUMPTION: if they still insist, do it, mark the output "drafted by AI at the student's request", and log it in the decision log.

## Outputs

- `brief.md` — three sentences, in the student's words.
- `PROJECT.md` — brief, constraints, phase status, decision log, loops back, open questions.
- The empty folder skeleton from `references/conventions.md`.

## Done-checklist

- [ ] `brief.md` has exactly three sentences, written by the student.
- [ ] The brief names one kind of person and one moment, not a whole domain.
- [ ] `PROJECT.md` follows the template, and the Setup row is `approved` with a date.
- [ ] The constraints and tool choices are recorded.
- [ ] The student explicitly approved Gate 0.

## Next skill

`sdd-ingestion` — plan the research and collect the first evidence.
