---
name: sdd-ideation
description: Runs the Ideation step of a Spec Driven Design project (a folder with PROJECT.md), between Synthesis and Specification. It moves from user stories to How-Might-We questions, a by-hand and AI-assisted concept range, clusters, marks on three axes and a concept document with a reduced feature set. Use it whenever a student in such a project wants to brainstorm, write "how might we" questions, generate or compare concepts, pick a concept, prioritise features or reduce the scope.
---

# Ideation

## Purpose

Widen the range of possible solutions, then narrow it to one concept and a reduced feature set that Specification can turn into behaviour.

Central principle: AI should expand the range of possible solutions, while the designer decides which ideas are relevant, valuable and feasible for the chosen problem.

The phase alternates on purpose. Questions are extractive (they restate the stories). Ideation is generative, licensed by the trace. Clustering is extractive again. Prioritising is a proposal; the decision is the student's. Ideation is not one of the ten named phases of Spec Driven Design, but the course teaches it as its own step between Synthesis and Specification.

## Preconditions

- Synthesis is `approved` in `PROJECT.md`. If not, stop and send the student to `design-project`.
- `synthesis/synthesis.md` exists with user stories that passed the traceability check.
- Set the Ideation row to `in progress`.

## Steps

1. **HMW questions by hand — the student's part.** Ask the student to write their own How-Might-We questions from the strongest user stories, at the top of `ideation/concepts.md`. Wait for them.
2. **HMW questions with the agent.** Run step 1 of `references/ideation-steps.md`: one question per story, each marked `[narrow]`, `[calibrated]` or `[wide]`. Compare with the student's drafts, one line per difference. Do not copy their drafts.
3. **Choose the questions — the student's part.** The student picks two questions and calibrates their width. Record the choice.
4. **Divergent ideation without AI — the student's part.** Ask the student for a by-hand sprint: as many concepts as they can, for the two questions, before seeing any of yours. Their unaided range is the baseline. Wait for the list.
5. **Expand the range.** Run step 2: twelve concepts per question across at least three directions, each marked with the question it answers, `[risky]` where it leans on assumptions the stories do not support. No ranking, no recommendation.
6. **Merge and cluster.** Merge both lists with author marks `[me]`, `[agent]`, `[both]`. Ask the student to cluster by hand if they can, then run step 3 and compare. Report the families that hold only one author's concepts.
7. **Prioritise.** Run step 4: each concept marked on valuable, feasible and relevant, `[strong]` `[weak]` or `[out]`, each with a one-line reason. No averaging: one `[out]` breaks the concept. Show the list of concepts where the axes disagree.
8. **Decide — the student's part.** Ask the student to choose the direction, the concept and the reduced feature set, and to say why each cut was made. This decision is the whole point of the phase being theirs. Log it in `PROJECT.md`.
9. **The concept document.** Run step 5: draft `ideation/concept.md` from the student's decisions — the definition paragraph, the reduced feature set with touchpoints and stories, the full cut list. You draft; they decide. Ask the student to test the paragraph on someone who has never seen the project.
10. **Gate.** Run the done-checklist, set the row to `awaiting review` and ask the student to review and approve. Stop. On approval, set it to `approved` with the date.

## Outputs

- `ideation/concepts.md` — the student's HMW drafts, the chosen questions, the by-hand list, the merged list with author marks and `C-xx` IDs, the clusters, the marks on three axes.
- `ideation/concept.md` — the concept paragraph, the reduced feature set (`F-xx` with `TP-xx` and `US-xx`), the cut list with reasons, the places where the material was thin. Template: `references/concept-template.md`.

## Done-checklist

- [ ] The student wrote HMW questions and a by-hand concept list before seeing the agent's.
- [ ] Every concept names the question it answers; every question names its story.
- [ ] The merged list keeps the author marks, and one-author families are reported.
- [ ] Every concept has marks and reasons on the three axes; reasons trace to a "so that" or a quote.
- [ ] The chosen concept, the reduced set and the cuts are the student's decisions, logged in `PROJECT.md`.
- [ ] `concept.md` contains no UI, implementation or technology choices.
- [ ] The cut list is complete, with reasons.
- [ ] The student explicitly approved the phase.

## Next skill

`sdd-specification` — turn the concept and its stories into verifiable behaviour.
