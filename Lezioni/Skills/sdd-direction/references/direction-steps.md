# Direction steps

## Step 1 — Annotate the moodboard

Input: the images, each with its file name and, where the student has them, the source and one line on why they saved it. A short description of the product and who uses it, from `brief.md`.

For each image, write one note in `direction/references/`, named after the image file:

1. **Source** — link, product or place, date, as the student gave it. If none, write `SOURCE MISSING`.
2. **Description** — what is visibly there: layout, colour (approximate hex values), typography (family class, weight, case, size relationships), density, use of space, any motion or state the image implies. Describe; do not judge.
3. **Answers** — which design question the image speaks to (density, hierarchy, register) and its answer, one line each.
4. **What stands out / What carries over / What to leave** — three headings left empty, each with the placeholder "— to be written by the designer —".

Rules: describe only what is in the image (no guesses about brand, intent or audience unless written in it); one note per image, same headings, same order; plain markdown, no tables; if two images look like the same reference, say so and do not merge them.

Report: the notes created; the images that were hard to describe, so the student checks them first.

The test: open three notes at random and cover the image. Can you picture it from the description alone?

## Step 2 — Pressure-test the direction

Input: `direction/references/` (the student's three headings are the designer's intent; the descriptions are the evidence), the brief's three attributes, and `spec/spec.md`. Name the hardest states for the visual direction from the spec (errors, empty states, cancellations, missing data).

1. **Clusters** — group the references by the answers they give to density, hierarchy and register. Name each cluster in a few words. One cluster per reference.
2. **Tensions** — pairs of references that contradict each other on the same question, and what the contradiction is.
3. **Alternatives** — three distinct directions the board could support: one conservative, one bold, one unexpected. For each: the references it keeps, the ones it drops, and what the product would lose by going that way.
4. **Stress test** — for each direction, how it handles the hardest states. Where would a calm direction hide a serious problem? Where would a bold one turn a small issue into an alarm?

Rules: do not recommend or rank; ground every claim in a reference note or a spec unit (cite the file or `SU-xx`); where intent and description disagree, say so; no new references, no generated images.

End with one sentence per direction stating what it is, and the three questions you would ask the student before they choose.

## Step 3 — Draft DESIGN.md

Input: `direction/selection.md` (the direction), the notes listed in it (ignore the others), `styles/tokens.css`, and the design system if there is one.

Write `DESIGN.md` at the root with the sections in `design-md-template.md`, in that order. For every rule:

- write a decision, not an adjective: "One accent colour, reserved for disruptions", not "clean and modern";
- name the reference note or brief attribute it comes from;
- give a value when the references support one; otherwise write `VALUE TO DECIDE`.

End each section with one Do and one Don't.

Rules: every rule traces to `selection.md`, a reference note or the design system, never to your own taste; where the design system and the direction disagree, the direction wins and the conflict is listed at the end; map each value to the token it will replace, without editing `tokens.css`; plain markdown, no images.

Report: rules with no source (there should be none); every `VALUE TO DECIDE`; the conflicts with the design system.

## Why the steps are shaped like this

- **Describe, do not judge.** A model describes what it sees, not why a detail caught the designer's eye. Keeping the two layers apart keeps its taste out of the board.
- **No recommendation.** Left alone, a model returns the average of everything it has seen. Forbidding the choice keeps it useful: breadth, not taste.
- **The hardest states as the test.** A direction that only works on the happy path is a mood, not a direction.
