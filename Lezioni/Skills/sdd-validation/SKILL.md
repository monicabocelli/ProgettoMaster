---
name: sdd-validation
description: Runs the Consolidation and Validation phases of a Spec Driven Design project (a folder with PROJECT.md and spec/spec.md). It makes the prototype navigable, checks it against the spec, and runs a user test with a script grounded in the code, a peer session and an optional browser-agent run, then turns the evidence into a report, a backlog, one checked fix and spec updates. Use it whenever a student in such a project wants to test the prototype, write a test script, analyse a test or decide what to fix first. Prefer it over generic usability-testing skills there.
---

# Consolidation and Validation

## Purpose

Two phases of the method, taught together.

- **Consolidation** — pieces produced in different moments and tools rarely hold together on their own. Decide which artifact is the master, connect screens and flows into one navigable prototype, reconcile it with the spec, and prepare only what the test needs.
- **Validation** — verifying the prototype against the specification is not the same as usability testing, and both are needed. The spec becomes a checklist; a test with people shows what the spec did not say.

Central principle: validation closes the loop between evidence, specification and prototype, turning observed problems into informed decisions for the next iteration.

## Preconditions

- Refinement is `approved` in `PROJECT.md`. If not, stop and send the student to `design-project`.
- The prototype, `spec/spec.md`, `DESIGN.md`, `AGENTS.md` and `CHANGELOG.md` exist.
- Set the row to `in progress`. With git, commit before every generation step.

## Steps

### Consolidation

1. **The master — the student's part.** Ask the student which artifact is the master (normally the code prototype) and which ones adapt to it (Figma files, notes). Log the decision.
2. **Make it navigable.** Check that every screen is reachable through real navigation, not only through the state switch, and that the flows the spec describes can be walked end to end. List what is missing; the student decides what to connect now.
3. **Spec verification checklist.** Using `references/spec-checklist.md`, turn every `SU-xx` into a check — done, partial, missing — with the file or state that shows it. Differences between spec and prototype are resolved one by one with the student: change the code, or record a loop back to the spec.
4. **Prepare the test build.** Only what the test needs: a link or a file the tester can open. Keep `CHANGELOG.md` current.

### Validation

5. **The goal of the test — the student's part.** Ask for one sentence: what must the test show? (For example: "Can a person see in under ten seconds whether…?") Do not write it for them.
6. **Write the script.** Run step 1 of `references/test-steps.md`: `test/script.md` with an intro, three to five tasks with `T-xx` IDs (scenario text, expected path through the real components, success criterion), and follow-up questions. About twelve minutes. At least one non-happy state. Paths that do not exist in the code are listed as "not testable yet".
7. **Run the peer session — the student's part.** The student moderates a classmate or a real user: ask consent to record screen and voice, read the scenario, stay quiet, let them think aloud. Then **stop and wait**. The student brings back the recording or transcript (`test/human/transcript.md`) and their moderator notes with timestamps (`test/human/notes.md`). The course recommends three to five testers in repeated small rounds.
8. **Optional agent run.** If a browser agent is available, run the same script with step 2 into `test/agent/log.md` and `test/agent/screenshots/`. Otherwise skip it and record that the report is human-only.
9. **Insights first — the student's part.** Before any AI analysis, ask the student to write `test/insights.md` from `references/insights-template.md`: what they saw, what surprised them, what they think is going on, what matters most. It does not need to be right; it needs to be theirs.
10. **The report.** Run step 3 into `test/report.md`: one row per finding `R-xx` with evidence (a quote with its minute or a log line), where (component and spec section), severity BLOCKS / SLOWS / DETAIL, kind STRUCTURAL / SURFACE, source HUMAN / AGENT / BOTH, and the link to the student's insights (CONFIRMED / CONTRADICTED / NOT TESTED). No evidence, no row.
11. **The backlog — the student's part to decide.** Run step 4 into `test/backlog.md`: one ticket `BL-xx` per finding with effort S / M / L and cycle NOW / LATER. Classify each as a current-cycle fix, a spec update or a future backlog item. The student confirms the NOW list.
12. **One fix, checked.** For one NOW ticket chosen by the student: fix only that ticket (on branch `fix/BL-xx` with git), tokens and existing components only, then re-run the task (agent or peer) and answer: is the problem gone, did any other task change from pass to fail?
13. **Spec updates.** Findings marked "spec to update" go to "Loops back" in `PROJECT.md` and through `sdd-specification`. Update `CHANGELOG.md` with the fix.
14. **Gate.** Run the done-checklist, set the row to `awaiting review` and ask the student to review and approve. Stop. On approval, set it to `approved` with the date.

## Optional existing skills

If installed: `usability-test-plan` for a larger study than this script, `heuristic-evaluation` for an expert review alongside the test, `accessibility-audit` for a WCAG check. They add evidence; they do not replace the peer session.

## Outputs

- `test/spec-checklist.md`, `test/script.md`, `test/human/transcript.md`, `test/human/notes.md`, optional `test/agent/`, `test/insights.md`, `test/report.md`, `test/backlog.md`.
- One fix applied and re-checked; updated `spec/spec.md` and `CHANGELOG.md`.

## Done-checklist

- [ ] The master artifact is chosen and logged; the prototype is navigable end to end.
- [ ] Every spec unit has a verification status with evidence.
- [ ] The test goal is the student's sentence; tasks never name a button, screen or component.
- [ ] At least one recorded, transcribed session with a person, with consent.
- [ ] `insights.md` was written by the student before the report.
- [ ] Every finding has evidence and a place; the student's ideas are marked confirmed, contradicted or not tested.
- [ ] The backlog separates NOW from LATER and lists the spec updates.
- [ ] At least one fix was applied and re-checked.
- [ ] The student explicitly approved the phase.

## Next skill

`sdd-release` — prepare the handoff package.
