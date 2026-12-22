---
name: sdd-specification
description: Runs the Specification phase of a Spec Driven Design project (a folder with PROJECT.md). It turns the concept and its user stories into a functional spec of one unit per behaviour (actor, action, response, conditions, state changes and source), stress-tests every unit, and applies later changes sent back by other phases. Use it whenever a student in such a project wants to write, check or update the spec or the requirements. For specs of software outside a design project, do not use it.
---

# Specification

## Purpose

Formalise the concept into written requirements that are verifiable, shareable and promptable. This is the core of the method: if the spec is vague, everything downstream is vague.

A specification describes logic only: what the product does, in what sequence, in response to which conditions. It never names a language, a backend, a database or a screen layout. It is the successor to the wireframe: it communicates what the product does before dealing with how it looks, with far more functional detail than boxes and arrows can carry.

It serves three readers at once: the designer who writes it, the developer who will build it, and the AI that will generate the first prototype from it.

Central principle: a good specification translates design intent into behaviour that can be understood, implemented and evaluated by people and AI. It is a living document, not a prompt written once and discarded.

## Preconditions

- Ideation is `approved` in `PROJECT.md`, or this is a **loop back** recorded under "Loops back". If neither, stop and send the student to `design-project`.
- `ideation/concept.md` and `synthesis/synthesis.md` exist.
- Set the Specification row to `in progress` (or, for a loop back, the loop-back row).

## Steps

1. **Explain the anatomy.** Show the five parts of a unit from `references/spec-template.md`: actor, action, response, conditions (with edge cases), state changes, plus the source line. Explain that a unit describes one behaviour, not one story: the relation is many-to-many.
2. **One unit by hand — the student's part.** Ask the student to pick one user story from the reduced set and write its unit themselves. Review it with them against the anatomy, asking questions rather than rewriting: "What happens if…?", "Can someone check this?".
3. **Draft the rest.** Run step 1 of `references/spec-steps.md`. You hold the format; the student holds the logic. Every choice between behaviours is marked `[open]`; every gap in the evidence is written `unspecified`, never invented.
4. **Decide the open points — the student's part.** Go through every `[open]` with the student, one at a time. Record each decision in the unit and in the decision log.
5. **Verifiability pass.** Run step 2: attack every unit (how it fails, what is missing, what is uncheckable), with severity `[fatal]`, `[fixable]` or `[note]`. Do not repair anything. Save it as `spec/verification.md`.
6. **Repair by hand — the student's part.** Ask the student to repair the worst `[fatal]` unit themselves, not by prompt. Then re-run the pass on that unit only: did the failure die, or just move?
7. **Coverage.** Check that every story in the reduced set feeds at least one unit and every unit cites at least one story. Write the coverage map at the end of `spec/spec.md`.
8. **Optional: visual constraints.** If the brief needs them, add appearance constraints (not a design): maximum line length, required contrast, mandatory persistent elements.
9. **Gate.** Run the done-checklist, set the row to `awaiting review`, show the counts (stories in, units out, merged units, open points decided, fatal units left) and ask the student to review and approve. Stop. On approval, set it to `approved` with the date.

## Loop back: updating the spec later

When Scaffolding, Refinement or Validation sends a change back, change only the affected units. Add a line to the "Versions" section of `spec/spec.md` (date, units changed, why, which finding asked for it), close the row in "Loops back" in `PROJECT.md`, and return to the phase that sent the change. A spec abandoned after Scaffolding has already started lying.

## Optional existing skill

If `user-flow-diagram` is installed and the student wants to see the sequence, use it to draw the flow between units. The diagram illustrates the spec; it never replaces it.

## Outputs

- `spec/spec.md` — units `SU-xx` grouped by feature, each with a source line, the coverage map and the versions section.
- `spec/verification.md` — the verifiability pass and its re-runs.

## Done-checklist

- [ ] The student wrote at least one unit by hand and repaired the worst `[fatal]` unit by hand.
- [ ] Every unit has actor, action, response, conditions with edge cases, state changes and a source line.
- [ ] Every unit cites every story it serves (`US-xx`, with touchpoint and quote); every story in the reduced set feeds at least one unit.
- [ ] No unit names a technology, a UI layout or an implementation.
- [ ] Every `[open]` has been decided by the student; every gap says `unspecified`.
- [ ] No `[fatal]` finding remains unrepaired, or the student has decided to accept it and logged why.
- [ ] The student explicitly approved the phase.

## Next skill

`sdd-scaffolding` — map the project and generate a greybox prototype from the units.
