# Design specification rules

The rules every design specification in this project follows. A specification turns one user story of [UserStories.md](../Research/UserStories.md) into the logic of the product: what it knows, when it acts, what it decides and what it tells the rider. Specifications are the input of integration prompts.
Rules are numbered so they can be cited (e.g. "R4.2"). **Must** means always; **should** means unless the specification says why not.

## R1 · Scope

- **R1.1** One specification for each user story in the main list of [UserStories.md](../Research/UserStories.md) ("Stories" section): F1, F2, F3, F4, F5, F9, F13, F14, F26, F27; and, at your request, for F28 in "Set aside" and for the new feature F29. One story, one file.
- **R1.2** No specification for the features "Back on the list — value not traced" (F6, F15, F23): they have no complete story.
- **R1.3** A specification describes what its story asks, and nothing more: no behaviour the story does not need, no merging with another story.
- **R1.4** Where [ConceptDocument.md](../Research/ConceptDocument.md) has chosen concepts for the story's feature (today F2 and F4, family N · Next move), the specification must be consistent with them. For the other stories, concepts in [ConceptsMerged.md](../Research/ConceptsMerged.md) may inform the logic, but the story decides.
- **R1.5** If UserStories.md changes (a story added, removed or rewritten), the specifications follow it: a specification without a story is removed.

## R2 · Files and names

- **R2.1** Specifications live in `Research/PromptSpecs/`, one Markdown file each.
- **R2.2** Name format: `Spec-Feature-Behaviour.md` — the feature code of the story, then the behaviour in a few words in PascalCase. Example: `Spec-F2-ConnectionCheck.md`.
- **R2.3** Every specification is listed in [Index.md](../Research/Index.md), in the Synthesis files table.
- **R2.4** Every specification has its story file in [Research/UserStories/](../Research/UserStories/), with the same name and `Story-` in place of `Spec-` (e.g. `Story-F2-ConnectionCheck.md`). The Header links to it (R5.1).

## R3 · Sources

- **R3.1** The only sources are the files in `Research/` and [../Project.md](../Project.md). Nothing from outside the research.
- **R3.2** Where to look, in this order:

| File | What it gives a specification |
|---|---|
| [UserStories.md](../Research/UserStories.md) | **The base.** The story, its rider (table "Who the stories are about"), its source note and quote, its strength, the notes on the stories |
| [UserStories/](../Research/UserStories/) | The same story in its own file, the one the Header links to (R2.4) |
| [Insights/](../Research/Insights/) | The note cited by the story: the episode, the conditions, the quotes |
| [Features.md](../Research/Features.md) | The definition of the feature and its touchpoints |
| [Touchpoint.md](../Research/Touchpoint.md) | The touchpoints of the feature, with the other notes behind them |
| [HowMightWe.md](../Research/HowMightWe.md) | The question written for the story |
| [ConceptDocument.md](../Research/ConceptDocument.md), [ConceptsMerged.md](../Research/ConceptsMerged.md) | The chosen concepts (R1.4) and the ideas generated for the story's question |
| [../Project.md](../Project.md) | The design challenge |

- **R3.3** Competitive-analysis notes are Low confidence and to verify hands-on: they may describe the gap a behaviour fills, never state as fact how another tool works.

## R4 · No technology

A specification says what the product knows, decides and says, never what it is built with or how a message reaches the rider.

- **R4.1** Must not name devices or channels: app, phone, smartphone, screen, notification, push, SMS, widget, button, tap, map view.
- **R4.2** Must not name systems: GPS, sensor, API, feed, server, database, cloud, algorithm, AI, model.
- **R4.3** Must not name products: Trenord app, ATM app, Google Maps, Moovit, Citymapper, Treninoo. Where a story names one (F5: "a Citymapper reviewer", "the app to keep track"), the specification rewrites it without: "a rider who takes the train", "the service keeps track".
- **R4.4** Use these words instead:

| Instead of | Write |
|---|---|
| the app, the system | the service |
| user, passenger, reviewer | the commuter |
| notification, alert, push | warns, tells, offers |
| real-time position, GPS | where the commuter is along the trip |
| real-time data, live feed | the expected time of the train, metro or bus |

- **R4.5** Operators, lines and stations (Trenord, ATM, passante, M1, Porta Venezia, Cadorna, Bovisa, Rho Fiera, Garibaldi, Sesto San Giovanni, Monza) are part of the world, not technology, and stay.
- **R4.6** R4 applies to sections 1–12. Section 13 (Prototype proposals from the Trenord app) is the only exception: it may name the Trenord app, screens, notifications and taps, because it describes the prototype, not the logic (R12).

## R5 · Structure

- **R5.1** Every specification has these sections, in this order, with these headings:

| # | Section | Content |
|---|---|---|
| 1 | Header | Table: Spec, Story (link to the story file, R2.4), Feature (code, name, strength), Commuter, Moment, Status |
| 2 | User story | The story as in UserStories.md, rewritten without technology (R4) |
| 3 | Purpose | One sentence: the story's "so that", as the outcome the product must reach |
| 4 | Commuter and situation | Who, where, what they are trying to do, what goes wrong today; the story's Italian quote |
| 5 | What the service needs to know | The facts the logic uses, each defined by what it is, not where it comes from |
| 6 | When it acts | The conditions that start the behaviour, and those in which it stays silent |
| 7 | Logic | Numbered rules, *if … then …*: normal case, change of state, end |
| 8 | What the rider is told | Content and order of each message, with one example sentence in Italian |
| 9 | Exceptions | Missing or late information, disagreeing sources, rider ignores the suggestion, moment passed, disruption ends |
| 10 | Out of this specification | Nearby stories or features left out, with their code |
| 11 | Acceptance scenarios | Two or three *Given … When … Then …* scenarios |
| 12 | Traceability | Source of every rule in sections 6–9; Open questions |
| 13 | Prototype proposals from the Trenord app | Table of proposals for the prototype, each with its starting point in the Trenord app, the spec rules it serves, its evidence and a Keep column; caveats from the research (R12) |

- **R5.2** Sections 1–11 must be understandable without opening any other file: they are what an integration prompt receives. Links appear only in sections 12 and 13, with one exception: the Story row of the Header, which points to the story and is not needed to understand the behaviour.
- **R5.3** Status is `Draft` until the author commits it.
- **R5.4** Each part of the story lands in a section:

| Part of the story | Section |
|---|---|
| As **…** (the rider) | 1 Header, 4 Rider and situation |
| in **…** (the moment) | 1 Header, 6 When it acts |
| I want **…** | 7 Logic, 8 What the rider is told |
| so that **…** | 3 Purpose, 11 Acceptance scenarios (the *Then*) |

## R6 · Logic

- **R6.1** Every rule is one condition and one outcome, on one line.
- **R6.2** The logic must cover the normal case, what happens when the situation changes after the rider has been told (better or worse), and when the behaviour ends.
- **R6.3** The specification must say when the service does **not** speak. A behaviour that warns on every delay is not a specification.
- **R6.4** Every threshold (minutes, margins, distances) either comes from the research, with its source in section 12, or is marked **[to define]**. Numbers are never invented.
- **R6.5** The specification must say up to when the rider can still act, and what the service does once they cannot.
- **R6.6** When two stories share a fact or a rule (F2 and F3 both depend on a train's expected time), each specification writes it in full (R5.2). No specification refers to another for its logic.
- **R6.7** The logic works on the rider's moment as the story states it. Where the story is tied to one place or time (Porta Venezia, the 17:39), the specification states the general rule and keeps the story's case as its example.

## R7 · What the rider is told

- **R7.1** A message names the consequence for the rider's own trip ("the passante can no longer be caught"), not the state of a single train or line ("train 10 minutes late").
- **R7.2** A message gives, in this order: what happens to the trip, what the rider can do, until when.
- **R7.3** When the service is not sure, it says so to the rider, with what it is not sure about.
- **R7.4** Example sentences are in Italian, as the riders speak. Quotes from the research stay in the original Italian.

## R8 · Evidence every specification respects

Constraints from several notes, valid for every story. Section 12 cites them where they shape a rule.

| # | Constraint | Sources |
|---|---|---|
| R8.1 | The service speaks first: the rider looks only when something already seems wrong | [C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Research/Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md), [Treninoo · CommutersAskForDelayNotifications](../Research/Insights/Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md) |
| R8.2 | In time, or it is useless: finding out on the platform is too late | [C4 · FoundOutOnThePlatformTooLate](../Research/Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) |
| R8.3 | The consequence, not the delay | [C2 · AnnouncementGivesTrainNumberNotConsequence](../Research/Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md), [C3 · GenericRedBannerNoTimes](../Research/Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) |
| R8.4 | Sources disagree and riders trust the station board: the service must handle uncertainty openly | [C1 · AppAndStationBoardDisagree](../Research/Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md), [C4 · StationBoardBeatsTheApp](../Research/Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md), [C2 · SixSourcesThatDoNotAgree](../Research/Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [AllTools · RealTimeDataDoubtedInEveryApp](../Research/Insights/Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md) |
| R8.5 | The rider's trip, not one train or one line | [Trenord · FollowsATrainNotTheTrip](../Research/Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md), [Moovit · AlertsAboutLinesNotThisTrip](../Research/Insights/CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-AlertsAboutLinesNotThisTrip-Low.md) |
| R8.6 | The rider often knows the alternative; what is missing is knowing it early enough | [C4 · KnowsTheAlternativesNeedsThemEarlier](../Research/Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md) |

## R9 · Traceability

- **R9.1** Every rule in sections 6–9 has a source in section 12: the story, its note, a touchpoint (`#25`) or another note in Insights/.
- **R9.2** A rule with no source is kept only if the story needs it, and is marked **[untraced]**.
- **R9.3** What UserStories.md says about a story carries over to its Open questions: a **[weak]** strength (F13); a value that rests on a note no longer in the feature's evidence (F5); no touchpoint behind the story (F26, F27).
- **R9.4** Open questions also list every [to define], and, for F2 and F4, the thin points of ConceptDocument.md.

## R10 · Acceptance scenarios

- **R10.1** At least one scenario replays the episode of the story's source note, with the places and times it names; its *Then* reaches the story's "so that".
- **R10.2** At least one scenario where the service stays silent, or where the information is uncertain.
- **R10.3** The *Then* says what the rider is told or not told, never how it is shown.

## R11 · Language

- **R11.1** English, as the other files in Research/, except quotes and example messages (R7.4).
- **R11.2** Short sentences, plain words, no terms coined for the specification.

## R12 · Prototype proposals from the Trenord app

Section 13 turns the specification into proposals for a prototype that starts from the Trenord app. The proposals are hypotheses: the author decides which ones to keep.

- **R12.1** Section 13 comes after section 12 and opens with a short note: the proposals are to choose, the section is outside R4 (R4.6), and nothing comes from outside `Research/`.
- **R12.2** The proposals are a table with these columns, in this order: **#**, **Proposal for the prototype**, **Starting point in the Trenord app (from the research)**, **Spec rules**, **Evidence**, **Keep**.
- **R12.3** Numbering: `P<feature number>.<n>` (P1.1, P1.2, … P28.3).
- **R12.4** The starting point says what the research reports the Trenord app already does, what it lacks, or "None in the research". It never states how the app works beyond what a note says; competitive-analysis notes stay Low confidence (R3.3).
- **R12.5** Every proposal serves at least one rule or section of the specification (for example `7.1–7.3`, `9`, `Scenario 3`). A proposal the specification leaves out (section 10) or the story does not ask for may be listed only if a concept or a note proposes it, and must say so in the Spec rules column and in the caveats.
- **R12.6** Every proposal has evidence in `Research/`: a note in Insights/, a touchpoint (`#25`), or a concept in ConceptsMerged.md. Quotes are verbatim, in the original language. Where the only source is the specification itself, write "Spec rule <n>".
- **R12.7** The Keep column is left empty by the agent; the author writes ✅ or ❌.
- **R12.8** Under the table, **Caveats from the research** list: what the Trenord app does not cover and the prototype must simulate with mock data (the metro, the buses, crowding, escalators); a [weak] strength or a missing touchpoint; proposals close to a feature in the set-aside table of Features.md; proposals listed outside the specification (R12.5).
- **R12.9** Section 13 does not change sections 1–12. When a proposal is kept, the logic it needs must already be in sections 5–9; if it is not, the specification is updated first, following R1–R11.

## Check before a specification is done

| Rule | Check |
|---|---|
| R1.1–R1.3 | One story from the main list, nothing beyond what it asks |
| R1.4 | For F2 and F4, consistent with the chosen concepts |
| R2.2 | Name follows the format |
| R4 | No forbidden word in sections 1–12: search them for app, notification, screen, GPS, data, reviewer |
| R5.1 | Sections 1–13 present, in order |
| R2.4, R5.1 | The Header's Story row links to the story file, and the link works |
| R5.2 | Sections 1–11 readable alone, no links except the Story row |
| R5.4 | Every part of the story lands in its section |
| R6.3, R6.5 | Says when it is silent and until when the rider can act |
| R6.4 | Every number has a source or [to define] |
| R7.3 | Says what happens when the service is not sure |
| R9.1–R9.3 | Every rule has a source or [untraced]; the story's caveats are in Open questions |
| R10.1–R10.2 | The story's episode replayed; one scenario silent or uncertain |
| R12.2–R12.3 | Section 13 has the six columns and P-numbering |
| R12.4–R12.6 | Every proposal has a starting point, a spec rule and evidence; quotes verbatim; links work |
| R12.7–R12.8 | Keep column empty; caveats listed |
| R2.3 | Listed in Index.md |

## Template

Every specification starts from this template. Text in `<angle brackets>` is replaced; the rule in brackets after a heading says what governs that section. Headings and their order do not change (R5.1).

````markdown
# Spec · <feature code> · <behaviour, in a few words>

## 1 · Header

| | |
|---|---|
| Spec | Spec-<feature code>-<Behaviour>.md |
| Story | [Story-<feature code>-<Behaviour>.md](../UserStories/Story-<feature code>-<Behaviour>.md) |
| Feature | <code> · <name from Features.md> · <[strong] / [weak]> |
| Rider | <the persona of the story, without product names> |
| Moment | <the "in …" of the story> |
| Status | Draft |

## 2 · User story

As **<rider>**, in **<moment>**, I want **<what the rider wants, without technology>**, so that **<outcome>**.

## 3 · Purpose

<One sentence: the "so that" as the outcome the service must reach.>

## 4 · Rider and situation

<Who the rider is, where they are, what they are trying to do, what goes wrong today. One short paragraph.>

> "<the Italian quote of the story>"

## 5 · What the service needs to know

- **<fact>** — <what it is, not where it comes from>.
- **<fact>** — <…>.

## 6 · When it acts

**It acts when:**
- <condition>.

**It stays silent when:**
- <condition>.

## 7 · Logic

1. If <condition>, then <outcome>.
2. If <condition>, then <outcome>.
3. If the situation changes after the rider has been told (<better / worse>), then <outcome>.
4. The behaviour ends when <condition>.

<Every number has a source in section 12 or is marked [to define] (R6.4).>

## 8 · What the rider is told

| When | What the message says, in order | Example |
|---|---|---|
| <moment> | <what happens to the trip> · <what the rider can do> · <until when> | "<example sentence in Italian>" |
| The service is not sure | <what it is not sure about> · <what the rider can do> | "<…>" |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | <…> |
| Sources disagree | <…> |
| The rider does not follow the suggestion | <…> |
| The moment to act has passed | <…> |
| The disruption ends | <…> |

## 10 · Out of this specification

- **<feature code> · <name>** — <why it is nearby, and why it is not here>.

## 11 · Acceptance scenarios

**Scenario 1 — <the episode of the story>**
Given <the situation of the source note, with its places and times>
When <what happens>
Then <what the rider is told, reaching the "so that">

**Scenario 2 — <the service stays silent / the information is uncertain>**
Given <…>
When <…>
Then <what the rider is told or not told>

## 12 · Traceability

| Rule | Source |
|---|---|
| 6 · <condition> | <story / #touchpoint / note in Insights/, with link> |
| 7.1 | <…> |
| 7.<n> | [untraced] |

**Open questions**
- <caveat of the story from UserStories.md (R9.3)>.
- <every [to define], with what is needed to define it>.
- <for F2 and F4: the thin points of ConceptDocument.md>.

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P<n>.1 | **<short name>**: <what the prototype shows or does> | <what the app does or lacks, per the research / None in the research> | <7.1–7.3, 9, Scenario n> | <note, #touchpoint or concept, with link; verbatim quote> | |

**Caveats from the research**
- <what the prototype must simulate with mock data; [weak] or missing touchpoint; proposals outside the specification (R12.5–R12.8)>.
````
