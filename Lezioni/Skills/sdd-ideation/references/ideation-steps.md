# Ideation steps

Each step is run by the agent after the student's own by-hand work. The comparison between the two is the lesson.

## Step 1 — Generate the questions

Input: the user stories that survived the traceability check, with their features, touchpoints and quotes; the student's HMW drafts at the top of `ideation/concepts.md` (read them, do not copy them).

1. For each user story, propose one question: *how might we [capability] for [who] in [circumstance]?*
2. For the three stories with the strongest evidence, propose one more question each, at a different width.
3. Output one row per question:

| question | the story behind it (US-xx) | the quote | its width, one line |

Rules:

- Every question carries its story: who, circumstance, value.
- Translation, not invention: new phrasings of the real need, not new needs.
- No solutions smuggled in. "HMW show a countdown on the board" is an answer wearing a question's clothes.
- Do not filter: one question for every story, the awkward ones included. Choosing is the student's job.
- Mark each question `[narrow]` (fewer than three concepts could answer it), `[calibrated]`, or `[wide]` (nothing left to trace).

Report: the stories you could not turn into a question because the "so that" was too thin; where you and the student asked differently, one line each.

## Step 2 — Expand the concepts

Input: `ideation/concepts.md` with the two chosen questions and the student's by-hand list; the stories behind the questions. Read all of it first.

1. For each question, propose twelve concepts spanning at least three directions. A direction is a family of answers, not a variation of one answer.
2. Output one row per concept:

| C-xx | concept | question it answers | what it does, one line | direction |

Rules:

- Every concept names the question it answers. A concept with no question is deleted, not defended.
- Variety is the job. If the concepts cluster in one direction, generate again.
- No converging: no ranking, no "the best option is". You widen the range; the student decides.
- One line of what it does, not how. No UI, no feature lists: a concept is a direction, not a design.
- The answers may be new, but the anchor is the question, not general knowledge. No "apps typically…", no competitor scanning.
- Mark `[risky]` the concepts that lean on assumptions the stories do not support.

Report: the directions found, named, one line each; the concepts dropped for not answering the question.

## Step 3 — Cluster the concepts

Input: the merged list, each row marked `[me]`, `[agent]` or `[both]`.

1. Group the concepts by direction: two concepts belong together if they answer the question in the same way, whatever their wording.
2. Name each family in one line.
3. Output:

| family | its direction, one line | concepts (C-xx) | authors |

Rules: extractive, invent nothing; do not rank or recommend; keep the author marks; a concept that fits no family goes to "unclassified" with the reason.

Report: families holding only one author's concepts; counts of concepts in, families out, unclassified.

## Step 4 — Mark the concepts

Input: the clustered list and the user stories with their "so that" clauses and quotes.

Mark every concept on three axes, `[strong]`, `[weak]` or `[out]`, each with a one-line reason:

- **valuable** — to the person in the story: does it serve the "so that" the notes show?
- **feasible** — for the prototype: one flow, this project, the student's hands and their agent. Not a platform team.
- **relevant** — to the brief: the chosen moment, not the whole domain.

| C-xx | concept | valuable | feasible | relevant | reasons |

Rules:

- Propose, do not decide. The build decision stays with the student.
- Reasons trace: a "valuable" reason points at a "so that" or a quote.
- No averaging: `[strong][strong][out]` is out.
- Do not propose a winner.
- Feasible is honest: `[weak]` for anything that needs hardware, a live data feed or an organisation to change.

Report: the concepts where the axes disagree (this is the real decision list); counts of strong, weak and out per axis.

## Step 5 — Draft the concept document

Input: the student's decisions (direction, concept, reduced feature set, cuts), the marked concepts file and the synthesis document. The choices are made: draft them, do not revisit them.

1. One paragraph defining the concept: what it does, for whom, in which moments. A stranger could read it and repeat it back.
2. The reduced feature set: each feature with the touchpoint it answers and the user story behind it.
3. The cut list: every concept dropped, with its reason.

Rules: every line is a draft until the student commits it; the paragraph carries the chain (who and circumstance from the stories, moments from the touchpoints, quotes attached); mark any sentence you cannot trace; do not add, improve or merge features; no UI, no implementation, no technology — that is Specification's job.

Report: the places where the material was thin; counts of features in the set, concepts cut, reasons given.
