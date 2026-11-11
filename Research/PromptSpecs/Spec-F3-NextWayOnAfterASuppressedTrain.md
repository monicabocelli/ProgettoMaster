# Spec · F3 · Next way on after a suppressed train

## 1 · Header

| | |
|---|---|
| Spec | Spec-F3-NextWayOnAfterASuppressedTrain.md |
| Story | [Story-F3-NextWayOnAfterASuppressedTrain.md](../UserStories/Story-F3-NextWayOnAfterASuppressedTrain.md) |
| Feature | F3 · Next way on after a suppressed means of transport or a missed connection · [strong] |
| Commuter | The Garbagnate passante commuter home for the son's dinner |
| Moment | The minutes before Bovisa on the passante, right after the conductor announces that the train stops there |
| Status | Confirmed |

## 2 · User story

As **the Garbagnate passante commuter home for the son's dinner**, in **the minutes before Bovisa on the passante, right after the conductor announces that the train stops there**, I want **to know the next train towards Garbagnate and its platform**, so that **I do not have to run between platforms without knowing whether I will make it**.

## 3 · Purpose

When their train stops short of the destination, the commuter knows which train to take next, from which platform, and whether they can make it, before they get off.

## 4 · Commuter and situation

The commuter is on the passante towards Garbagnate, already 10 minutes late. A few minutes before Bovisa the conductor announces that the train is suppressed there. Which train to take from Bovisa, and whether it could be caught, is left to the passengers. The commuter knows the next train is due just after their arrival, adds up in their head the stop, the doors, the people on board, the way up from the lower level and down to the other platform, and runs anyway. The board under the platform still shows the train as arriving when it has already left. They learn they have missed it only on the empty platform.

> "Affrettarsi nel cambiare treno da un binario all'altro senza avere certezza di riuscire a prenderlo"

## 5 · What the service needs to know

- **The commuter's destination** — the station they are going to (Garbagnate).
- **That the train stops short** — the train the commuter is on will end at a station before the destination (Bovisa), and from when this is decided.
- **Where the commuter is along the trip** — on that train, before the station where it stops.
- **The expected arrival at the station where it stops** — when the commuter will get off.
- **The trains towards the destination from that station** — the next ones, each with its expected departure, its platform and whether it is late or cancelled.
- **The change time in that station** — from getting off to the other platform, including the way up and down **[to define]**.
- **Whether a train has left** — a train that has already gone is no longer offered.

## 6 · When it acts

**It acts when:**
- the train the commuter is on is going to stop before the commuter's destination, as soon as this is decided, and before the commuter gets off.

**It stays silent when:**
- the train runs to the commuter's destination;
- the commuter has already boarded a train towards the destination.

## 7 · Logic

1. If the train will stop short, then the service finds the first train towards the destination that the commuter can reach with the change time.
2. If the next train can be reached, then the service tells the commuter that train, its platform and its departure.
3. If the next train cannot be reached, then the service tells the commuter so, and gives the one after, its platform and its departure.
4. If whether the next train can be reached is too close to call, then the service says it is tight, and gives the platforms of both the next train and the one after.
5. If, after the commuter has been told, the train given changes platform, becomes late or is cancelled, then the service tells the commuter the new train or platform.
6. If the train given has left, then the service tells the commuter it has left and gives the one after.
7. The behaviour ends when the commuter boards a train towards the destination, or leaves the station.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| The next train can be reached | The train stops at Bovisa · the next train for Garbagnate, platform and time · you can make it | "Il treno termina a Bovisa. Per Garbagnate prendi il treno delle 18:02 dal binario 3: riesci a prenderlo." |
| The next train cannot be reached | The train stops at Bovisa · the next one cannot be made · take the one after, platform and time | "Il treno termina a Bovisa. Il treno delle 18:02 non riesci a prenderlo: prendi quello delle 18:17 dal binario 4. Non serve correre." |
| A train given has left | It has left · the one after, platform and time | "Il treno delle 18:02 è partito. Il prossimo per Garbagnate parte alle 18:17 dal binario 4." |
| The service is not sure | It is tight · both platforms | "Il treno delle 18:02 dal binario 3 è al limite. Se lo perdi, il successivo parte alle 18:17 dal binario 4." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | If the platform or the departure of the next train is not known, it says so and gives what is known; it never gives a departed train as arriving. |
| Sources disagree | Says which part is uncertain (platform or time), and that the main board listing all trains in the station is the most reliable source there. |
| The commuter does not follow the suggestion | If the commuter runs for a train given as not reachable, the service does not insist; if that train leaves, rule 6 applies. |
| The moment to act has passed | Once the commuter has boarded a train towards the destination, nothing more. |
| The disruption ends | If the train is no longer stopping short, the service tells the commuter once that they can stay on. |

## 10 · Out of this specification

- **F2 · Connection check** — the choice before boarding the passante, on the metro, is F2.
- **F13 · Crowding on the means of transport I'm going to take** — how full the next train is (concepts 23, 27, family F) is not here.
- **F28 · Guidance to the right boarding point** — where to stand on the train for the change is set aside.
- **The path between platforms** — guiding the walk itself (concepts 21, 22, 35, family J) is not here.

## 11 · Acceptance scenarios

**Scenario 1 — Suppressed at Bovisa**
Given the commuter is on the passante towards Garbagnate, 10 minutes late
And the train is going to stop at Bovisa, and the next train for Garbagnate leaves just after the commuter's arrival
When the stop at Bovisa is decided
Then the commuter is told, before Bovisa, whether they can make the next train, and its platform, or the one after and its platform, so they do not run without knowing

**Scenario 2 — The train runs to the destination**
Given the passante is 10 minutes late but goes on to Garbagnate
When the commuter is on board
Then the commuter is told nothing

**Scenario 3 — The board shows a departed train**
Given the train given to the commuter has just left, and a board still shows it as arriving
When the commuter reaches the station
Then the commuter is told that the train has left, and the one after with its platform

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F3; [Features.md](../Features.md), F3; [#16](../Touchpoint.md#q16), [#9](../Touchpoint.md#q9) |
| 4 · The episode | [C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md); [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) |
| 5 · Change time, up and down | [C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md) ("The calculation at Bovisa") |
| 6 · As soon as decided | Concept 29, [ConceptsMerged.md](../ConceptsMerged.md) (informs, not chosen) |
| 7.1–7.3 · Reachable or the one after | [C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md) ("whether it could be caught, was left to the passengers"); concepts 25 and 26 (inform) |
| 7.4 · Tight | [untraced] |
| 7.5 · Changes after | R6.2; [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) (platform changed at the last minute) |
| 7.6, 9 · A departed train | [C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md) (the board under the platform still showed it) |
| 9 · Main board most reliable | [C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md); [C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md) |
| 9 · No longer stopping short | [untraced] |
| 11 · Scenario 1 | [C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md) |

**Open questions**
- **Change time at the station [to define]**: it depends on the station's levels, the number of people on board and the commuter's pace.
- **"Too close to call" [to define]**: the margin under which the service says "tight".
- **Times and platforms in the examples** are illustrative; the notes do not give them.
- **The missed-connection part of F3** (#9): the story covers only a suppressed train. A missed connection without suppression would follow the same rules from rule 1; this is [untraced].

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P3.1 | **"Your train ends at Bovisa" warning**, with the next train towards Garbagnate, its platform, its departure and whether it can be reached (concept 20) | The Trenord app is the official source for cancellations and platforms; reviewers find the platform in the app useful | 6, 7.1–7.3, 8 | [ConceptsMerged.md](../ConceptsMerged.md), concept 20; [C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md); [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md) (platform useful) | ✅ |
| P3.2 | **"Tight" state**: both platforms, the next train and the one after | None in the research | 7.4, 8 "not sure" | Spec rule 7.4 | ✅ |
| P3.3 | **A departed train is never shown as arriving**: it is removed and replaced by the one after | After the scheduled time the information disappears from the app; at Bovisa a board still showed a departed train | 7.6, 9, Scenario 3 | [Trenord reviews · DelaysShownLateOrNotAtAll](../Insights/Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md): "dopo l'orario schedulato le info spariscono"; [#27](../Touchpoint.md#q27) | ❌ |
| P3.4 | **Update when the given train changes platform, becomes late or is cancelled** | The platform is shown in the app | 7.5 | Spec rule 7.5 | ✅ |

**Caveats from the research**
- In the source episode the commuter learned of the stop from the conductor, not from an app ([#16](../Touchpoint.md#q16)). The warning in the prototype must come before Bovisa to add anything.
