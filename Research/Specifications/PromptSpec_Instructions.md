# Specification instructions

The rules every specification in this project follows. A specification turns the concepts/stories into functional requirements: the logic of the product. Each requirement states the **actor** (who performs the action), the **action** (what the actor does, or what event occurs), the **response** (what the product does in return), the **conditions** (under which circumstances the behaviour applies, and what happens in the edge cases) and the **state changes** (what is different in the system after the interaction).
Rules are numbered so they can be cited (e.g. "R4.2"). **Must** means always; **should** means unless the specification says why not.

## R1 · Scope

- **R1.1** A specification **must** cover one feature of the reduced feature set in [ConceptDocument.md](../ConceptDocument.md): today F2 · Connection check and F4 · Alternative with other modes during a disruption.
- **R1.2** A specification **must** cover every concept of its feature kept in the family (F2: 1, 2, 5, 6; F4: 37, 44), and no concept from the cut list.
- **R1.3** A specification **must not** add, improve or merge concepts. A behaviour the concepts need but do not state is written as a requirement marked **[untraced]** (R8.3).
- **R1.4** A specification describes behaviour: the five parts (actor, action, response, conditions, state changes), nothing else. It **must not** fix layout, visual design or wording of screens. It **may** say which channel the response uses (e.g. app notification) when the concept names it.
- **R1.5** A specification **must not** refer to technology or technical constraints (platforms, APIs, data formats, architecture, performance limits). Where the behaviour depends on data, it names the data and its source (R4.3), not how it is obtained.
- **R1.6** Every specification **must** be testable: each requirement, edge case and error case can be checked by a tester against the product (R5.2, R6).

## R2 · Sources

- **R2.1** A specification **must** draw only on the project's research: [ConceptDocument.md](../ConceptDocument.md), [ConceptsMerged.md](../ConceptsMerged.md), [UserStories.md](../UserStories.md) and the story file in [UserStories/](../UserStories/), [Touchpoint.md](../Touchpoint.md), [Features.md](../Features.md) and the notes in [Insights/](../Insights/).
- **R2.2** A specification **must** list its sources at the top, with links.
- **R2.3** Every requirement **must** cite at least one source: a concept number, a touchpoint (#25), a story, or an insight note.
- **R2.4** A specification **must** cite every story it serves, each with its touchpoints, its quote and every other reference to research output that supports it (insight notes, concepts, features), all linked.

## R3 · Actor

- **R3.1** Every requirement **must** name exactly one actor, from this list:
  - **Rider**: a specific user type from the stories (e.g. the Garbagnate passante rider home for the son's dinner, C4; the Lissone rider with flexible hours, C3);
  - **System**: the product itself, acting on its own (a timer, a position update, a computed result);
  - **Third party**: an outside source that triggers the product (e.g. Trenord or ATM data: an updated arrival time, a suppressed train, a line fault).
- **R3.2** "The user" alone is not an actor: the rider type **must** be the one of the story, or the specification **must** say why the requirement holds for every rider.
- **R3.3** The actor **must** be the one who starts the interaction, not the one who benefits from it.

## R4 · Action

- **R4.1** The action **must** be one observable act or event, in the present tense (e.g. "the train's updated arrival time at Porta Venezia arrives").
- **R4.2** The action **must** say where the rider is in the trip when it happens (e.g. on the metro before Porta Venezia; on a train out of Garibaldi), using the moments of the concept document.
- **R4.3** An action triggered by data **must** name the data and its source (position, timetable, real-time arrival, disruption notice).

## R5 · Response

- **R5.1** The response **must** state what the product does in return, and what it tells or gives the rider: the warning, the move (stay on, get off, another way home), the route.
- **R5.2** The response **must** be checkable: a tester can tell from the requirement alone whether it happened.
- **R5.3** A response that gives a move **must** say what the move is based on (e.g. the rider's position, the train's updated arrival time, crowding, service problems on the way to the platform).
- **R5.4** A response **must** say when it reaches the rider: it **must** arrive while there is still time to act (the point of the concept). If no time is left, R6.3 applies.
- **R5.5** "Nothing" is a valid response and **must** be written when it is the right one (e.g. the connection holds: no warning).

## R6 · Conditions and edge cases

- **R6.1** Every requirement **must** state the conditions under which it applies, as measurable thresholds where possible (minutes of delay, walking time between platforms, distance to a stop).
- **R6.2** A threshold the research does not give **must** be marked **[untraced]** and listed as an open question (R8.4), never invented silently.
- **R6.3** A specification **must** cover at least these edge cases, or say why one does not apply:
  - the data is missing, late or contradictory;
  - the rider's position is unknown;
  - the decision point has already passed (too late to stay on, too late to get off);
  - no alternative exists ("non esistono alternative", #35);
  - the situation changes after the response (the delay grows, shrinks, or the train is suppressed);
  - the rider ignores the response or does something else.
- **R6.4** Each edge case **must** have its own response; "the system handles the error" is not a response.
- **R6.5** A specification **must** list its error cases: the ways the product can break the specification (e.g. the warning arrives after Porta Venezia; the move sends the rider to a train that has already left; a bus is suggested that does not run at that hour).
- **R6.6** Every edge case and error case **must** carry one mark:
  - **[fatal]** the unit breaks: the rider is left worse off than with no product (wrong move, warning too late, missed train);
  - **[fixable]** it needs a line: one requirement or condition added to the specification closes it;
  - **[note]** worth knowing: no change needed, but the tester and designer should be aware of it.

## R7 · State changes

- **R7.1** Every requirement **must** state what is different in the system after the interaction: what the product now knows, has sent, has stopped or still watches (e.g. "the warning for the 17:39 is marked as sent; the trip stays followed until Cadorna").
- **R7.2** A state change **must** say whether it lasts for the trip, for the day, or until the rider changes it.
- **R7.3** A specification **should** close with the list of states the trip can be in and the requirements that move it from one to the next.
- **R7.4** "No change" is a valid state change and **must** be written when it is the right one.

## R8 · Format

- **R8.1** Every specification **must** be a separate Markdown file in [Specifications/](./), named `Spec-F<number>-<FeatureName>.md` (e.g. `Spec-F2-ConnectionCheck.md`). One file, one specification.
- **R8.2** A specification **must** have these sections, in this order:
  1. **Header**: feature, concepts covered, stories served with their touchpoints, quotes and references (R2.4), sources (R2.2);
  2. **Requirements**: one numbered block per requirement (`F2-R1`, `F2-R2`…), each with the five fields **Actor**, **Action**, **Response**, **Conditions**, **State change**, and its **Source**;
  3. **Edge cases**: those of R6.3, each with response, state change and mark (R6.6);
  4. **Error cases**: those of R6.5, each with the requirement it breaks and its mark (R6.6);
  5. **States**: the list of R7.3;
  6. **Open questions**: what the research does not answer.
- **R8.3** A requirement or field no source supports **must** be marked **[untraced]**.
- **R8.4** Every **[untraced]** mark and every missing threshold **must** appear in Open questions.
- **R8.5** Requirements **must** be written in plain English, one behaviour per requirement; "and" joining two behaviours means two requirements.
- **R8.6** Quotes from interviews **must** stay in Italian, in quotation marks, with the link to their note.

## The prompt

Use this prompt to write one specification. Replace `<F…>` with the feature.

```text
Write the specification for feature <F2 · Connection check> of the Next move family.

Follow every rule in Research/Specifications/PromptSpec_Instructions.md and cite them by number where a choice depends on one.

Read first:
- Research/ConceptDocument.md: the feature, its concepts and the cut list;
- the story file of the feature in Research/UserStories/ and its line in Research/UserStories.md;
- the touchpoints the feature answers in Research/Touchpoint.md;
- the insight notes the story and touchpoints link to in Research/Insights/;
- the concepts in Research/ConceptsMerged.md and the feature in Research/Features.md.
Do not read or use anything in Research/PromptSpecs/.

Write:
- only behaviour, in the five parts: actor, action, response, conditions, state change (R1.4);
- no technology and no technical constraints (R1.5);
- every story the feature serves, with its touchpoints, quote and references (R2.4);
- one requirement per behaviour, each with its source (R2.3, R8.5);
- the edge cases of R6.3 and the error cases of R6.5, each marked [fatal], [fixable] or [note] (R6.6);
- [untraced] on anything no source supports, and every such mark in Open questions (R8.3, R8.4).

Save it as a separate file: Research/Specifications/Spec-<F2>-<ConnectionCheck>.md (R8.1).
Do not add, improve or merge concepts (R1.3). If the research does not answer something, ask it in Open questions; do not invent it.
```
