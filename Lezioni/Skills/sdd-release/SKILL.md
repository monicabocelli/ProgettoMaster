---
name: sdd-release
description: Runs the Release phase of a Spec Driven Design project (a folder with PROJECT.md). It assembles the handoff package (validated prototype, tokens, design documentation, AI-drafted technical notes reviewed by the student, known limitations, test decisions, changelog, next steps and the traceability chain) and helps plan the final presentation. Use it whenever a student in such a project talks about handoff, preparing for developers, wrapping up, or pitching the project. Prefer it over generic handoff skills there.
---

# Release

## Purpose

Handoff is a conversation, not a file thrown over the wall. Before, a static file was delivered at the end; now designer and developer can work on the same repository, and the designer stays during implementation as a co-pilot.

Central principle: release is not a handover at the end of design; it is the beginning of an ongoing collaboration and learning cycle.

`styles/tokens.css` is already the bridge: the same names can live in Figma variables and in code, so a developer reads a role, not a hex value. What a developer needs is focused, not exhaustive.

## Preconditions

- Consolidation and Validation is `approved` in `PROJECT.md`. If not, stop and send the student to `design-project`.
- `spec/spec.md`, `DESIGN.md`, `styles/tokens.css`, `CHANGELOG.md` and `test/` exist.
- Set the Release row to `in progress`.

## Steps

1. **Who receives it — the student's part.** Ask who will receive the work (a developer, a team, a portfolio reviewer, the student's future self) and what they will do with it. Record it in `PROJECT.md`.
2. **Walk the checklist.** Go through `references/handoff-checklist.md` item by item and mark each as ready, missing or not applicable, with the file that covers it.
3. **Draft the technical notes.** From the code, draft the `README.md` (how to open the prototype, the states, the structure) and the component list (each component, its attributes, the `SU-xx` it implements, the tokens it uses). If `component-spec` or `handoff-spec` are installed, they can help with the format.
4. **Read every line — the student's part.** Ask the student to review every line you drafted. Your notes describe what the code does, not what the student meant; where those differ, the student corrects the notes or records a known limitation.
5. **Known limitations and next steps — the student's part.** Ask the student to list what does not work yet, what was faked with mock data, the LATER tickets that matter most, and what they would research next. Do not write these for them; help them sharpen the wording.
6. **The traceability chain.** Build the chain table in `HANDOFF.md`: for each component, its `SU-xx`, the `US-xx` they serve, the `F-xx`, the `TP-xx`, and the research note and quote. Report every broken link; the student decides whether to fix it or list it as a known limitation.
7. **Assemble.** Write `handoff/HANDOFF.md` from `references/handoff-template.md`, linking every file rather than copying it.
8. **The final presentation (optional) — the student's part.** If the student presents the project, help them plan a five-minute pitch with `references/pitch-outline.md`: the prototype shown live, not screenshots. The story and the choices are theirs.
9. **Close the loop.** Add one line to `PROJECT.md` under Open questions: what this release teaches the next Ingestion. After the release, the repository is the product's memory: keep the spec, `DESIGN.md` and `CHANGELOG.md` up to date as the prototype changes.
10. **Gate.** Run the done-checklist, set the row to `awaiting review` and ask the student to review and approve. Stop. On approval, set it to `approved` with the date: the project is complete.

## Outputs

- `handoff/HANDOFF.md` — the package index, the checklist status, known limitations, next steps, the traceability chain.
- `README.md` — how to open and read the project, reviewed by the student.
- Updated `PROJECT.md`, with every phase approved or consciously skipped.

## Done-checklist

- [ ] Every item in the handoff checklist is ready, or marked missing or not applicable with a reason.
- [ ] Every AI-drafted note has been read and corrected by the student.
- [ ] Known limitations and next steps are in the student's words.
- [ ] The traceability chain runs from every component back to a research note and quote, or its broken links are listed.
- [ ] Tokens are named by role, so the same names can be used in Figma variables and in code.
- [ ] The student explicitly approved the phase.

## Next skill

None: the project is complete. A new cycle starts with `sdd-ingestion`, fed by what the release taught.
