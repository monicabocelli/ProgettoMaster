# Spec · F5 · Following the train I'm on

## 1 · Header

| | |
|---|---|
| Spec | Spec-F5-FollowingTheTrainImOn.md |
| Story | [Story-F5-FollowingTheTrainImOn.md](../UserStories/Story-F5-FollowingTheTrainImOn.md) |
| Feature | F5 · Following the means of transport I am already on · [strong] |
| Commuter | A commuter who takes the train and has a connection to make |
| Moment | On a train already moving, when it has built up too much delay for the connection |
| Status | Confirmed |

## 2 · User story

As **a commuter who takes the train**, in **the moment on a train already moving when I find out it has built up too much delay for the connection**, I want **the service to keep track of the train I am on without me starting anything**, so that **I can look for an alternative, maybe getting off at an intermediate station**.

## 3 · Purpose

The commuter learns, while intermediate stations are still ahead, that the train they are on has too much delay for their connection, so they can look for an alternative in time.

## 4 · Commuter and situation

The commuter takes a train that leads to a connection. Once the trip has started, nothing follows the train they are on unless they started it before leaving. Often, after a while on board, they discover that the train has built up too much delay for the connection, and would like to look for another way, maybe getting off at an intermediate station. By then the service does not know they are on that train. Other commuters, on a late train, keep checking its delay from their seat by hand.

> "di voler quindi cercare un'alternativa, eventualmente scendendo a stazioni intermedie"

## 5 · What the service needs to know

- **The commuter's trip** — the train they take and the connection that follows (the station where they change, the train or metro they take there).
- **That the commuter is on that train** — the service knows which train the commuter is on without the commuter starting anything.
- **The expected arrival of the train at the change** — updated as the train goes.
- **The departure of the connection** — when it leaves the station where the commuter changes.
- **The change time** — from the train to the connection **[to define]**.
- **The stations still ahead** — the intermediate stations the train will stop at before the change.

## 6 · When it acts

**It acts when:**
- the commuter is on the train, and
- the expected arrival plus the change time is later than the departure of the connection.

**It stays silent when:**
- the connection still holds;
- the commuter is not on a train with a connection;
- it has already told the commuter and nothing has changed for their trip.

## 7 · Logic

1. If the commuter is on the train of their trip, then the service follows that train until the change, without the commuter starting anything.
2. If the connection still holds, then the service says nothing.
3. If the connection no longer holds, then the service tells the commuter, and gives the intermediate stations still ahead.
4. If, after the commuter has been told, the train recovers and the connection holds again, then the service tells them once.
5. If the train stands still and its expected arrival is not updated, then the service tells the commuter it cannot say when the train will arrive.
6. If no intermediate station is left before the change, then the service tells the commuter the connection is lost, with no stations ahead.
7. The behaviour ends when the commuter gets off the train.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| The connection is lost | The train is too late for the connection · the stations still ahead · until the next stop | "Il tuo treno è troppo in ritardo per la coincidenza delle 18:20 a Milano Centrale. Prima del cambio fermi ancora a Monza e Sesto San Giovanni." |
| The connection holds again | It can be caught again | "Il treno ha recuperato: la coincidenza delle 18:20 è di nuovo possibile." |
| The service is not sure | The train is standing still · the arrival time is not known | "Il treno è fermo e non è chiaro quando ripartirà: non si può dire se prenderai la coincidenza." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | Rule 5: it says the arrival time is not known, instead of keeping an old one. |
| Sources disagree | Says the expected arrival is uncertain, and gives both times. |
| The commuter does not follow the suggestion | There is no suggestion: the commuter looks for the alternative. The service keeps following the train. |
| The moment to act has passed | Rule 6. |
| The disruption ends | Rule 4. |

## 10 · Out of this specification

- **F4 · Alternative with other modes during a disruption** — proposing the alternative itself is F4; here the commuter looks for it.
- **F6 · Updated arrival time at the destination** — the arrival time as a subject of its own has no story.
- **F2 · Connection check** — the check on the metro, before boarding, is F2.

## 11 · Acceptance scenarios

**Scenario 1 — Too late for the connection, on board**
Given the commuter is on a moving train with a connection to make
And the train has built up enough delay that the connection can no longer be caught
When the delay passes that point
Then the commuter is told, without starting anything, that the connection is lost and which intermediate stations are still ahead, so they can look for an alternative

**Scenario 2 — The connection holds**
Given the train is a few minutes late but the connection can still be caught
When the commuter is on board
Then the commuter is told nothing

**Scenario 3 — The train stands still**
Given the train has stopped at a station for a long time and its expected arrival is not updated
When the commuter is on board
Then the commuter is told that the arrival time is not known

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F5; [Features.md](../Features.md), F5; [#15](../Touchpoint.md#q15) |
| 4 · The situation | [Citymapper · CannotReplanOnceOnBoard](../Insights/Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md); [C1 · ChecksTrainAtBreakfastNoPlanner](../Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md) (opens the tracking again from the seat) |
| 7.1 · Without the commuter starting anything | The story; [Treninoo · CommutersAskForDelayNotifications](../Insights/Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md) (refreshing by hand) |
| 7.2 · Silent while it holds | R6.3 |
| 7.3 · Stations ahead | The story ("scendendo a stazioni intermedie") |
| 7.4 · Recovers | R6.2; [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) (a late train can save the connection) |
| 7.5 · Standing still, not updated | [C1 · AppAndStationBoardDisagree](../Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md); [C1 · WorksOutConnectionInTheHead](../Insights/Interview-C1/Interview-C1-WorksOutConnectionInTheHead-Medium.md) ("ma magari sto fermo per altri 10") |
| 7.6 · No station ahead | [untraced] |
| 9 · Sources disagree | R8.4 |
| 11 · Scenario 1 | [Citymapper · CannotReplanOnceOnBoard](../Insights/Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md) |

**Open questions**
- **F5's value comes from a note no longer in F5's evidence** (UserStories.md): the review belongs to #17, not rated High; F5 cites #15, whose notes show people following the train but not what they would do next.
- **The commuter is known through one review** (Low confidence): no interview participant tells this moment.
- **F5 rests on a conflict** (Features.md): #15 (the delay is shown) against #19 (nothing shown, or the train shown as on time).
- **How the service knows the commuter is on the train** is left to the integration; the rule is only that the commuter starts nothing.
- **Change time [to define].**
- **Stations and times in the examples** are illustrative.

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P5.1 | **The usual train followed by itself** on travel days, from departure to the change, without the commuter starting anything | The Trenord app follows a train, not a trip, and only a chosen one; C1 opens the tracking again from the seat | 7.1–7.2 | [Trenord · FollowsATrainNotTheTrip](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md); [C1 · ChecksTrainAtBreakfastNoPlanner](../Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md); [#15](../Touchpoint.md#q15) | ✅ |
| P5.2 | **On-board view of the train**: its delay, its progress and whether the connection still holds | The app shows where the train is on the line (C3 uses it) | 5, 7.2 | [C3 · ChecksTrainPositionBeforeLeaving](../Insights/Interview-C3/Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md) | ✅ |
| P5.3 | **"Connection lost" warning** with the intermediate stations still ahead where the commuter can get off | None: the app does not link the delay to the next connection | 7.3, 7.6, 8 | [Trenord · DelayWithoutTheNextLeg](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-DelayWithoutTheNextLeg-Low.md) | ❌|
| P5.4 | **"The train is standing still"**: the train stays visible with "arrival not known", instead of disappearing | After the scheduled time the information disappears from the app | 7.5, 9 | [Trenord reviews · DelaysShownLateOrNotAtAll](../Insights/Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md): "le info spariscono così non sai se il treno accumula ritardo o è stato cancellato" | ✅ |
| P5.5 | **"The train has recovered"** message, once | Notifications on chosen trains | 7.4 | Spec rule 7.4 | ✅ |

**Caveats from the research**
- How the service knows the commuter is on that train is not in the research. In the prototype it can be simulated with the usual train of the saved trip.
- P5.4 is close to F17 · Late train kept visible after its scheduled time, which is in the set-aside table of Features.md.
