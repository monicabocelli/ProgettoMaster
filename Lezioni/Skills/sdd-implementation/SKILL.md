---
name: sdd-implementation
description: Runs the Implementation phase of a Spec Driven Design project (a folder with PROJECT.md and DESIGN.md). It applies DESIGN.md to the greybox prototype in a fixed order, tokens then base components then one screen, evaluates the result against DESIGN.md, runs a corrective iteration and records every change, by AI or by hand, in CHANGELOG.md. Use it whenever a student in such a project wants to apply the style, fill the tokens, style components or says the style is not right.
---

# Implementation

## Purpose

Bring the functional skeleton and the direction document together. The structure, the component organisation and the interaction logic stay as they are; only the visual layer changes: colour, typography, spacing, density, motion.

Central principle: the direction document becomes valuable only when it is translated into consistent tokens, components and repeatable implementation decisions.

A style file in natural language leaves a margin of error, so the first iteration usually lands close without hitting the target. The cycle is: prompt → evaluate against `DESIGN.md` → identify what is off → prompt again with a more specific correction, or fix it by hand. Moving to an agent should not mean accepting an approximate result.

## Preconditions

- Direction is `approved` in `PROJECT.md`. If not, stop and send the student to `design-project`.
- `DESIGN.md`, `AGENTS.md`, `styles/tokens.css` and the components exist.
- Set the Implementation row to `in progress`. With git, commit before every generation step.

## Steps

1. **Tokens first.** Run step 1 of `references/implementation-steps.md`: rewrite `styles/tokens.css` only. Raw values named by what they are (`--red-600`), role tokens named by what they are for (`--color-delay`), the existing greybox names kept. Mark new roles `/* NEW */` and gaps `/* TO DECIDE — §n */`. No component changes yet.
2. **Decide the gaps — the student's part.** Show the token table and every `TO DECIDE`. The student decides each value or sends it back to `DESIGN.md`.
3. **Base components, a few at a time.** Run step 2, prompt A, for one component at a time, naming the `DESIGN.md` sections that apply and every state it has. Tokens only, no raw values.
4. **Check each component — the student's part.** After each component, ask the student to look at it in every state and say what is off, before you move to the next one.
5. **One complete screen.** Run step 2, prompt B: only the screen's own layout CSS changes (order, spacing, alignment, white space). If a component looks wrong in context, report it instead of restyling it there. Check the screen in every mock-data state.
6. **Evaluate.** Run step 3 and save `reviews/implementation-eval.md`: three levels (the rule, the system, the states), every gap in four parts (where, what it is now, what `DESIGN.md` says, which section). Do not change files while evaluating. Missing or unclear rules go in a separate list.
7. **By prompt or by hand — the student's part.** For each gap the student chooses: fix by prompt, or fix by hand (often faster and more precise for a single value, and it costs no tokens). Ask them to list the manual edits they make.
8. **Second iteration.** Fix only the rows chosen "by prompt", tokens only, only the files named; re-check those rows.
9. **Record.** Create or update `CHANGELOG.md` from `references/changelog-template.md`: one entry per change, marked "AI" or "by hand". Propose wording for missing `DESIGN.md` rules, but let the student edit `DESIGN.md`.
10. **Optional review.** If `web-design-guidelines` is installed, the student may run it as an extra check. Its findings are suggestions; `DESIGN.md` remains the reference.
11. **Gate.** Run the done-checklist, set the row to `awaiting review` and ask the student to review and approve. Stop. On approval, set it to `approved` with the date.

## Outputs

- `styles/tokens.css` — raw and role tokens, each role commented with its `DESIGN.md` section.
- Styled base components and at least one complete screen.
- `reviews/implementation-eval.md` — the evaluation and the "rule missing or unclear" list.
- `CHANGELOG.md` — every change with who made it and why.

## Done-checklist

- [ ] Tokens were filled before any component was styled.
- [ ] Components use role tokens only; no raw hex or px values outside `tokens.css`.
- [ ] Every value traces to a `DESIGN.md` section; nothing comes from the model's taste.
- [ ] At least one screen is complete and checked in every mock-data state.
- [ ] The evaluation covers the rule, the system and the states, and was done before the fixes.
- [ ] A second, corrective iteration was run.
- [ ] `CHANGELOG.md` marks every change as AI or by hand, and lists what is still open.
- [ ] The student explicitly approved the phase.

## Next skill

`sdd-refinement` — close the gap between almost right and right.
