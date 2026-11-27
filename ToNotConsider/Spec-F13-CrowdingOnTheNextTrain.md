# Spec · F13 · Crowding on the next train

## 1 · Header

| | |
|---|---|
| Spec | Spec-F13-CrowdingOnTheNextTrain.md |
| Story | [Story-F13-CrowdingOnTheNextTrain.md](../UserStories/Story-F13-CrowdingOnTheNextTrain.md) |
| Feature | F13 · Crowding on the means of transport I'm going to take · [weak] |
| Commuter | The Lissone commuter with flexible hours |
| Moment | On the train to Monza, during a line fault, when the commuter does not know how crowded the platforms ahead are |
| Status | Confirmed |

## 2 · User story

As **the Lissone commuter with flexible hours**, in **the moment on the train to Monza, during a line fault, when I do not know how crowded the platforms ahead are**, I want **to know that the next train is likely too full to board**, so that **I can get off one stop earlier and take the bus from Sesto**.

## 3 · Purpose

The commuter learns, while there is still a stop before the change, that the next train they would take is likely too full to board, so they can get off earlier for another way home.

## 4 · Commuter and situation

During a line fault the commuter gets on a train to Monza, where they would take the next train to Lissone. They stay on because the train is faster than the bus, without knowing how bad it is at Monza. There the station and the platforms are full: even if a train came, they would not be able to board. They decide to look for another way only at that sight. Knowing it, they would have got off one stop earlier, at Sesto San Giovanni, and taken a bus near home.

> "non sarei comunque riuscita a salire"

## 5 · What the service needs to know

- **The commuter's next boarding** — the station where they will take the next train (Monza) and that train.
- **How full that train and platform are likely to be** — whether the commuter is likely to be able to board.
- **Where the commuter is along the trip** — the train they are on and its stops before the next boarding.
- **The stop before** — the last stop before the next boarding (Sesto San Giovanni).

## 6 · When it acts

**It acts when:**
- the commuter is on the way to a station where they will board again, before the stop before it, and
- the train they would take there is likely too full to board, according to the threshold **[to define]**.

**It stays silent when:**
- the next train is not likely too full;
- the commuter has passed the stop before the next boarding.

## 7 · Logic

1. If the train the commuter would take next is likely too full to board, then the service tells the commuter, before the stop before the boarding station.
2. If the train is not likely too full, then the service says nothing.
3. If, after the commuter has been told, the crowding eases, then the service tells them once.
4. If the commuter passes the stop before, then the service says nothing more about getting off earlier.
5. The behaviour ends when the commuter boards the next train or leaves the line.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| The next train is likely too full | The next train is likely too full to board · where · until which stop the commuter can still get off | "A Monza i binari sono molto affollati: probabilmente non riuscirai a salire sul treno per Lissone. Puoi ancora scendere a Sesto San Giovanni." |
| It eases | Crowding has eased | "A Monza la situazione è migliorata: il treno per Lissone dovrebbe essere accessibile." |
| The service is not sure | Crowding is not known | "Non si sa quanto sia affollata Monza in questo momento." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | Says that crowding is not known; it does not say the train is accessible. |
| Sources disagree | Says crowding is uncertain. |
| The commuter does not follow the suggestion | Nothing more: the commuter chose to stay on. |
| The moment to act has passed | Rule 4. |
| The disruption ends | If crowding eases, rule 3. |

## 10 · Out of this specification

- **F4 · Alternative with other modes during a disruption** — the bus from Sesto, and other ways home, are F4; here the service says only that the next train is likely too full.
- **Carriages and crowding at the change** (concepts 23, 24, 27, family F) are not here.

## 11 · Acceptance scenarios

**Scenario 1 — Monza full during the fault**
Given the commuter is on the train to Monza during a line fault
And the platforms at Monza are full, so the train to Lissone is likely too full to board
When the train is before Sesto San Giovanni
Then the commuter is told that the next train at Monza is likely too full to board, and that they can still get off at Sesto San Giovanni, so they can take the bus from Sesto

**Scenario 2 — Not crowded**
Given the train to Lissone at Monza is not likely too full
When the commuter is on the way
Then the commuter is told nothing

**Scenario 3 — Unknown crowding**
Given how full Monza is cannot be known
When the commuter is before Sesto San Giovanni
Then the commuter is told that crowding at Monza is not known

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F13; [Features.md](../Features.md), F13; [#11](../Touchpoint.md#q11) |
| 4 · The episode | [C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) |
| 7.1 · Before the stop before | The story ("get off one stop earlier"); R8.2 |
| 7.2 · Silent when not full | R6.3 |
| 7.3 · Eases | [untraced] |
| 5 · Crowding breaks a connection | [C1 · WorksOutConnectionInTheHead](../Insights/Interview-C1/Interview-C1-WorksOutConnectionInTheHead-Medium.md) ("too full to board"); [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) (deduces a full train) |
| 9 · Not known | R7.3 |
| 11 · Scenario 1 | [C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) |

**Open questions**
- **F13 is [weak]** (UserStories.md, Features.md): #11 rests on two Medium notes.
- **"Too full to board" [to define]**: the research gives no measure, only commuters who could not get on.
- **How likely is "likely" [to define].**

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P13.1 | **"Monza is very crowded" warning** before Sesto San Giovanni: the next train is likely too full to board, and the commuter can still get off at Sesto (concept 23) | None in the research | 6, 7.1, 7.4, 8 | [ConceptsMerged.md](../ConceptsMerged.md), concept 23; [C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md): "non sarei comunque riuscita a salire" | |
| P13.2 | **Crowding on the next train**: likely too full / boardable / not known | None in the research | 5, 8 | Spec section 8 | |
| P13.3 | **"Crowding has eased"** message, once | None in the research | 7.3 | Spec rule 7.3 | |
| P13.4 | **The least crowded carriages** (concept 24) | None in the research | Not asked by the story | [ConceptsMerged.md](../ConceptsMerged.md), concept 24 (out in ConceptMarks.md, a 1) | |

**Caveats from the research**
- F13 is [weak]: it rests on two Medium notes. How crowding would be known is not in the research; in the prototype it is mock data.
- P13.4 is listed only so you can decide: the story does not ask for it.
