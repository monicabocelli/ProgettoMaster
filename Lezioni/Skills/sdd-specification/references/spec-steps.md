# Specification steps

## Step 1 — Write the specification

Input: `ideation/concept.md` (the chosen direction, the reduced feature set, the cut list) and `synthesis/synthesis.md` (touchpoints, stories, quotes). Read both before writing a line.

1. Read the user stories in the reduced set and identify the behaviours they ask for. Stories that ask for the same behaviour converge into one unit; a story that asks for several behaviours feeds several units. Draft one unit per behaviour with the anatomy in `spec-template.md`.
2. Group the units by feature, in the order of the reduced set.
3. Write one table per feature.

Rules:

- One unit per behaviour, not per story. When stories merge into one unit, or one story feeds several units, say so in the source line.
- Every source line cites every story the unit serves, each with its touchpoint and quote. A unit without a source is deleted, not defended.
- Coverage: every story in the reduced set feeds at least one unit.
- Logic, never implementation: no language, no backend, no UI. A row that says how instead of what goes back.
- The edge cases come from the evidence: the contradictions and marks carried from the research are the first edge cases to write. Where the material is silent, write `unspecified`.
- Propose, do not decide: where you had to choose between behaviours, mark the choice `[open]`.
- Verifiable by construction: every response and condition stated so it can be checked.

Report: the stories that resisted becoming units; the coverage map; counts of stories in, units out, merged units, `[open]` choices, edge cases written.

## Step 2 — The verifiability pass

Input: `spec/spec.md`. Read all of it before attacking any of it.

For each unit, answer three questions:

- **How could it fail?** At least one way the product could break this unit in use.
- **What is missing?** A condition, edge case or state change the unit needs but does not have.
- **What is uncheckable?** A requirement stated so that no one could ever test it.

| unit | how it fails | what's missing | what's uncheckable | severity |

Rules:

- Attack the writing, not the idea: whether the feature is good was decided in Ideation.
- Evidence first: an edge case is a real objection only if the unit's own conditions can reach it. No horror scenarios the story cannot produce.
- Severity honest: `[fatal]` the unit breaks, `[fixable]` the unit needs a line, `[note]` worth knowing.
- Do not repair: find the failures, the student fixes the units.
- A unit with no traceable source is the first finding. So is a story in the reduced set that feeds no unit.

Report: the three worst units; counts of units checked, failures found, uncheckable requirements, units without a source, stories feeding no unit.

## Why the steps are shaped like this

- **The agent holds the format, the student holds the logic.** The anatomy and the source lines are mechanical; what happens at the edges is design.
- **"Unspecified" beats a guess.** A guessed edge case looks like a decision and is not one.
- **Do not repair.** A pass that rewrites what it criticises has quietly made the decisions too.
- **The test:** take the worst `[fatal]` unit, repair it by hand, re-run the pass on it alone. A unit that survives three passes with nothing above `[note]` is ready to be built.
