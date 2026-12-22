---
name: sdd-direction
description: Runs the Direction phase of a Spec Driven Design project (a folder with PROJECT.md). It helps the student annotate a moodboard so a model can read it, pressure-test alternative directions against the hardest states in the spec, and write DESIGN.md as the single source of truth for style. Use it whenever a student in such a project talks about a moodboard, visual or art direction, a style guide, DESIGN.md or "what should it look like?". Prefer it over generic UI style skills there.
---

# Direction

## Purpose

Decide the product's face before applying it. The prototype works; Direction answers "what will this product look and feel like?" through decisions, not pixels: which references matter, what they say about the product, and how they become principles that guide everything downstream.

Central principle: design direction turns subjective judgement into shared, structured guidance that both people and AI can understand and apply.

This is the phase most resistant to automation, deliberately. Choosing what a product should feel like is a curatorial decision: taste, cultural context, an understanding of the audience. The agent describes, groups and pressure-tests. The student chooses.

## Preconditions

- Scaffolding is `approved` in `PROJECT.md`. If not, stop and send the student to `design-project`.
- `spec/spec.md`, `styles/tokens.css` and `AGENTS.md` exist.
- Set the Direction row to `in progress`.

## Steps

1. **Attributes — the student's part.** Ask the student for three words the product should feel like (for example: calm, reliable, clear), and why, in one sentence each.
2. **Collect the board — the student's part.** Ask the student to collect 15 to 20 references (patterns, solutions, styles) with any tool: a folder of screenshots is enough. The rigour of the selection matters more than the tool. Each image goes into `direction/references/` with its source and one line on why they saved it.
3. **Annotate.** Run step 1 of `references/direction-steps.md`, in batches of five or six images: one note per image with source, a description of what is visibly there, and the design question it answers. Leave the three headings "What stands out", "What carries over", "What to leave" empty for the student. If you cannot see images, ask the student to describe each one instead.
4. **Write the three headings — the student's part.** Ask the student to fill the three headings in every note. A note with those headings empty is a reference saved without a reason.
5. **Pressure-test.** Run step 2: clusters by density, hierarchy and register; tensions between references; three alternative directions (conservative, bold, unexpected), each stress-tested against the hardest states in the spec. No recommendation, no ranking. End with three questions for the student.
6. **Choose — the student's part.** Ask the student to narrow the board to 6 to 8 references and to write the one sentence that names what they share. Save it in `direction/selection.md`. Log the choice and the reasons in `PROJECT.md`.
7. **Existing design system (optional).** If the constraints in `PROJECT.md` name a design system or UI kit, bring it in as tokens, CSS or markdown. Where it disagrees with the direction, the direction wins and the conflict is listed.
8. **Draft DESIGN.md.** Run step 3 with `references/design-md-template.md`. Every rule is a decision, not an adjective, and names its source; values the references do not support are written `VALUE TO DECIDE`. Do not edit `tokens.css`.
9. **Decide the values — the student's part.** Go through every `VALUE TO DECIDE` with the student. Optional: if `critique-color` is installed, use it only to check contrast of the chosen colour pairs.
10. **The stranger test.** Ask the student to give `DESIGN.md` to someone who has not seen the board: could they describe the decisions it encodes? Add one line to `AGENTS.md`: read `DESIGN.md` before any style change.
11. **Gate.** Run the done-checklist, set the row to `awaiting review` and ask the student to review and approve. Stop. On approval, set it to `approved` with the date.

## Outputs

- `direction/references/` — one annotated note per image, named after the image.
- `direction/selection.md` — the 6 to 8 references kept and the sentence that names them.
- `DESIGN.md` — sections 0 to 6, every rule traced, a Do and a Don't per section.
- One new line in `AGENTS.md`.

## Done-checklist

- [ ] 15 to 20 references collected by the student, each with a source or `SOURCE MISSING`.
- [ ] Every reference note has the three student headings filled in.
- [ ] The pressure test covered the hardest states of the spec, and recommended nothing.
- [ ] The selection and its sentence are the student's.
- [ ] Every rule in `DESIGN.md` traces to `selection.md`, a reference note, a brief attribute or the design system. No rule from the model's taste.
- [ ] No `VALUE TO DECIDE` is left, or each remaining one is listed as an open question.
- [ ] Every value is mapped to the token it will replace in `tokens.css`.
- [ ] The student explicitly approved the phase.

## Next skill

`sdd-implementation` — apply `DESIGN.md` to the prototype, tokens first.
