# Spec · F14 · Obstacles on the change path

## 1 · Header

| | |
|---|---|
| Spec | Spec-F14-ObstaclesOnTheChangePath.md |
| Story | [Story-F14-ObstaclesOnTheChangePath.md](../UserStories/Story-F14-ObstaclesOnTheChangePath.md) |
| Feature | F14 · Obstacles on the change path · [strong] |
| Commuter | The Somma Lombardo commuter who must leave work by 18:15 |
| Moment | The change at Rho Fiera, while the commuter runs from the metro to platform 3 for the evening train |
| Status | Confirmed |

## 2 · User story

As **the Somma Lombardo commuter who must leave work by 18:15**, in **the change at Rho Fiera, while I run from the metro to platform 3 for the evening train**, I want **to know when the escalators or lifts on my change are out of order**, so that **I do not miss the train because the change took longer than I counted**.

## 3 · Purpose

The commuter knows, before the change, that an escalator or lift on their way is out of order, so the time they count for the change is right and they do not miss the train.

## 4 · Commuter and situation

Every evening the commuter gets off the metro at Rho Fiera and runs to platform 3 for the regional train home. They know the change by heart: 8 minutes if running, and the stairs, because escalators and lifts are often out of order. They count on that time. When something on the way takes longer than counted, they can miss the train, even if no service is late. Nothing tells them in advance.

> "devo uscire tassativamente entro le 18:15 da lavoro"

## 5 · What the service needs to know

- **The commuter's change** — the station (Rho Fiera), where they arrive (the metro) and where they go (platform 3).
- **The escalators and lifts on that change** — which ones lie on the commuter's way.
- **Their state** — working or out of order.
- **The time the commuter counts for the change** — for this commuter, 8 minutes running.
- **The extra time an obstacle adds** — how much longer the change takes without that escalator or lift **[to define]**.
- **Where the commuter is along the trip** — before the change, or in it.

## 6 · When it acts

**It acts when:**
- an escalator or lift on the commuter's change is out of order, and
- the commuter is on the way to that change and has not yet started it.

**It stays silent when:**
- everything on the commuter's change works;
- an obstacle is in the station but not on the commuter's way;
- the commuter has already passed the change.

## 7 · Logic

1. If an escalator or lift on the commuter's way is out of order, then the service tells the commuter which one, before they reach the change.
2. If the extra time it adds is known, then the service also gives the change time to count.
3. If, after the commuter has been told, the escalator or lift works again, then the service tells them once.
4. If a second obstacle appears on the same way, then the service tells the commuter.
5. The behaviour ends when the commuter reaches the platform.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| An obstacle on the change | What is out of order · the time to count · before the change | "A Rho Fiera la scala mobile verso il binario 3 è ferma: conta qualche minuto in più per il cambio." |
| It works again | Working again | "La scala mobile verso il binario 3 è di nuovo in funzione." |
| The service is not sure | The state is not known | "Non si sa se la scala mobile verso il binario 3 funzioni oggi." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | Says the state is not known; it does not say the change is clear. |
| Sources disagree | Says the state is uncertain. |
| The commuter does not follow the suggestion | There is no suggestion: the commuter counts their own time. |
| The moment to act has passed | Once the commuter is at the platform, nothing more. |
| The disruption ends | Rule 3. |

## 10 · Out of this specification

- **F2 · Connection check** — whether the train can still be caught is F2; here only the obstacle.
- **The crowd on fair days, queues at the ticket machines, and a pass that does not open the gate** — they also slow the change at Rho Fiera, but the story asks only about escalators and lifts.
- **A marked path between platforms** (concept 35, family J) is not here.

## 11 · Acceptance scenarios

**Scenario 1 — Escalators out at platform 3**
Given the commuter is on the metro to Rho Fiera for the evening train
And the escalators towards platform 3 are out of order
When the commuter has not yet reached Rho Fiera
Then the commuter is told which escalator is out of order and to count more time for the change, so they do not miss the train because the change took longer

**Scenario 2 — Everything works**
Given all escalators and lifts on the commuter's way work
When the commuter is on the way
Then the commuter is told nothing

**Scenario 3 — State not known**
Given the state of the lift towards platform 3 is not known
When the commuter is on the way
Then the commuter is told that its state is not known

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F14; [Features.md](../Features.md), F14; [#23](../Touchpoint.md#q23) |
| 4 · 8 minutes running, the stairs | [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) |
| 4 · Not a delay, still a miss | [C2 · HomeAtElevenAndStrictExitTime](../Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md) ("None of these is a delay of a service") |
| 6, 7.1 · Before the change | R8.2 — the story's moment is "while I run"; telling before the change is [untraced] |
| 7.2 · Time to count | [untraced] |
| 7.3–7.4 · Changes | R6.2 — [untraced] |
| 9 · Not known | R7.3 |
| 10 · Other slowdowns | [C2 · HomeAtElevenAndStrictExitTime](../Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md) |
| 11 · Scenario 1 | [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) |

**Open questions**
- **F14 has no High touchpoint**: it answers #23, rated Medium (Features.md).
- **The story's moment is "while I run"**; this specification tells the commuter before the change, because during the run it would come too late (R8.2). To confirm.
- **Extra time per obstacle [to define].**

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P14.1 | **"Escalator out of order" warning** before the change at Rho Fiera: which one, on the way to platform 3, and the time to count (concept 22, the app part) | None in the research | 6, 7.1–7.2, 8 | [ConceptsMerged.md](../ConceptsMerged.md), concept 22; [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md): "8 minutes from metro to platform 3 if running" | |
| P14.2 | **The change in my saved trip**: the change at Rho Fiera with the state of its escalators and lifts | Favourite stations exist | 5 | [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md) | |
| P14.3 | **"Working again"** and **"second obstacle"** messages | None in the research | 7.3–7.4 | Spec rules 7.3–7.4 | |

**Caveats from the research**
- Concept 22 also names the conductor; the prototype covers only the app part.
- Who knows the state of the escalators at Rho Fiera is not in the research. In the prototype it is mock data.
