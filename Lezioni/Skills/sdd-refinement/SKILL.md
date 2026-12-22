---
name: sdd-refinement
description: Runs the Refinement phase of a Spec Driven Design project (a folder with PROJECT.md and DESIGN.md). It guides the student's own visual review with a perceptual checklist, helps choose a refinement path (agent, Figma round trip or direct code edits), records every change and open issue, and spots when a fix is really a redesign that goes back to the spec. Use it whenever a student in such a project wants to polish or refine, says it looks almost right, or asks for a Figma round trip. Prefer it over the critique skills there, which it can call.
---

# Refinement

## Purpose

Implementation brings the prototype close to the direction; Refinement gets it all the way there. The gap between "almost right" and "right" is where the most characteristically human design work happens: a spacing slightly too tight, two elements competing, a colour right in isolation and wrong in context. These judgements are not articulable in advance; they emerge from looking at the thing. The designer's eye is the primary instrument here, and the work is slow and precise by design.

Central principle: polish is systematic — small, deliberate corrections across hierarchy, spacing, states and consistency turn a functional prototype into a coherent experience.

## Preconditions

- Implementation is `approved` in `PROJECT.md`. If not, stop and send the student to `design-project`.
- The styled prototype, `DESIGN.md` and `CHANGELOG.md` exist.
- Set the Refinement row to `in progress`. With git, commit before every change session.

## Steps

1. **Look first — the student's part.** Ask the student to walk every screen and every state with the perceptual checklist in `references/refinement-checklist.md`, judging by eye, not by comparing values in a file. Ask them to write what they see, in their words, into `reviews/refinement.md`.
2. **Put it into words.** Help the student turn each observation into a precise statement: which element, which state, what is off, what it should feel like instead. Ask questions; do not supply the judgement.
3. **Optional second opinion.** Only after the student's review: if `critique-typography`, `critique-color`, `critique-composition` or `critique-visual-hierarchy` are installed, offer to run the relevant one on a screenshot. Mark its findings as the agent's, separate from the student's.
4. **Prioritise — the student's part.** The student orders the issues: typography, spacing and visual hierarchy; component and cross-screen consistency; interaction states and responsive behaviour.
5. **Choose the path for each fix — the student's part.** Present the three paths in `references/refinement-paths.md` and let the student choose per fix: the agent for a pattern across many files, code for a single value, Figma for the detail they need to see and move. Record the path and the reason.
6. **Apply.**
   - Agent path: describe precisely what is wrong and what should replace it. For a larger visual change, ask the student for a reference image and follow it exactly; for small adjustments, describe the result in words.
   - Code path: point the student to the exact file, selector and token; let them make the edit.
   - Figma path: only if the student has Figma and its MCP connection. It consumes many tokens, so use it at the end, for the last visual details.
7. **Refinement or redesign?** Watch for a correction that keeps getting undone: fixing one thing breaks another, and fixing that breaks the first again. When it happens, stop and ask the student whether the issue is cosmetic or structural. If structural, record it under "Loops back" in `PROJECT.md` and send it to `sdd-specification`: it is a validation failure.
8. **Record.** Add every change to `CHANGELOG.md` (path, AI or by hand, why). In `reviews/refinement.md`, keep the chosen paths with rationale, the review against `DESIGN.md`, the unresolved issues and the note on whether anything must return to the spec.
9. **Final review.** Ask the student to compare the result with `DESIGN.md` one last time and to state what changed between Implementation and Refinement, and why.
10. **Gate.** Run the done-checklist, set the row to `awaiting review` and ask the student to review and approve. Stop. On approval, set it to `approved` with the date.

## Outputs

- The refined prototype.
- `reviews/refinement.md` — the student's review, the priorities, the path per fix with rationale, the unresolved issues, the spec-return note.
- `CHANGELOG.md` — updated with every change.

## Done-checklist

- [ ] The student reviewed every screen and state by eye before any agent critique.
- [ ] Every fix has a recorded path and a reason.
- [ ] Every change is in `CHANGELOG.md`, marked AI or by hand.
- [ ] The result was compared with `DESIGN.md`; missing rules were proposed to the student, not written into it.
- [ ] Unresolved issues are listed, ready for the test.
- [ ] Any structural problem has been sent back to the spec as a loop back.
- [ ] The student explicitly approved the phase.

## Next skill

`sdd-validation` — consolidate the prototype and test it with people and against the spec.
