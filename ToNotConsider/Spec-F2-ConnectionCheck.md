# Spec · F2 · Connection check

## 1 · Header

| | |
|---|---|
| Spec | Spec-F2-ConnectionCheck.md |
| Story | [Story-F2-ConnectionCheck.md](../UserStories/Story-F2-ConnectionCheck.md) |
| Feature | F2 · Connection check · [strong] |
| Commuter | The Garbagnate passante commuter home for the son's dinner |
| Moment | The minutes on the metro home, before Porta Venezia, while the 17:39 passante may be late |
| Status | Confirmed |

## 2 · User story

As **the Garbagnate passante commuter home for the son's dinner**, in **the minutes on the metro home, before Porta Venezia, while the 17:39 passante may be late**, I want **to know whether the delay still lets me catch the passante**, so that **I can stay on the metro to Cadorna in time, instead of finding out on the platform when it is too late to go back**.

## 3 · Purpose

While the commuter can still choose between two stations, they learn whether their connection holds, so they can stay on to the other station in time.

## 4 · Commuter and situation

The commuter goes home three days a week: metro M1 from Sesto Marelli to Porta Venezia, then the passante towards Garbagnate, usually the 17:39. A delay pushes their arrival home up against their son's dinner time. They know a second way home: staying on the metro to Cadorna and taking the 18:00 train, which runs every half hour and is usually more punctual. That choice is open only while they are on the metro. One evening they read "RIT 10" on the board at the passante platform in Porta Venezia, when going back to the metro and on to Cadorna would have taken longer than waiting.

> "era tardi per fare il tragitto per prendere la metro e andare a Cadorna"

## 5 · What the service needs to know

- **The commuter's usual connection** — the station where they change (Porta Venezia) and the train they take there (the 17:39 passante).
- **The other way from the same metro** — staying on to another station (Cadorna) and the train taken there (the 18:00).
- **Where the commuter is along the trip** — which metro they are on and how far they are from the station where they change.
- **The expected time of the metro at the change** — when the commuter will get off.
- **The expected departure of the connection** — when the passante will actually leave the station where they change.
- **The expected departure of the other train** — whether the train from the other station runs as planned.
- **The walk at the change** — the time from the metro to the passante platform, for this commuter **[to define]**.
- **The commuter's own delay rule** — the delay of the connection beyond which they prefer the other way (for this commuter: 10 minutes).
- **The last point to choose** — the last moment the commuter can still stay on the metro: before getting off at the station where they change.

## 6 · When it acts

**It acts when:**
- the commuter is on the metro on their way home, before the last point to choose, and
- the connection does not hold: the commuter will reach the passante platform after the passante leaves, or the passante is late by at least the commuter's own delay rule, or something known on the way to the platform makes the walk longer than usual.

**It stays silent when:**
- the connection holds;
- the commuter has passed the last point to choose;
- it has already told the commuter and nothing has changed for their trip.

## 7 · Logic

1. If the commuter will reach the passante platform before the passante leaves, and the passante is late by less than the commuter's rule, then the connection holds and the service says nothing.
2. If the commuter will reach the platform after the passante leaves, then the service tells them the passante can no longer be caught.
3. If the passante is late by at least the commuter's rule, then the service tells them the passante is too late for their usual way home.
4. If the walk to the platform is known to be slower than usual (crowding, a station problem), and that makes the passante unreachable, then the service tells them the passante is at risk.
5. If the connection does not hold and the other train runs as planned, then the service suggests staying on the metro to the other station, and says until which stop the choice is open.
6. If the connection does not hold and the other train does not run as planned either, then the service says both and suggests nothing.
7. If, after a warning, the connection holds again and the commuter has not passed the last point to choose, then the service tells them once that they can get off as usual.
8. If, after a warning, the other train becomes late or cancelled, then the service tells them once.
9. The behaviour ends when the commuter gets off the metro, or stays on past the station where they change.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| The passante can no longer be caught | The connection is lost · stay on to Cadorna for the 18:00 · until Porta Venezia | "Non riesci a prendere il passante delle 17:39 a Porta Venezia. Resta sulla metro fino a Cadorna per il treno delle 18:00: puoi deciderlo fino a Porta Venezia." |
| The passante is too late | The passante is late by X · stay on to Cadorna · until Porta Venezia | "Il passante delle 17:39 ha 10 minuti di ritardo. Il treno delle 18:00 da Cadorna è in orario: resta sulla metro fino a Cadorna." |
| The connection holds again | The passante can be caught again · get off as usual | "Il passante è di nuovo in tempo: puoi scendere a Porta Venezia come sempre." |
| The service is not sure | What is uncertain · the safer choice · until when | "Non è sicuro che tu riesca a prendere il passante: le informazioni sul ritardo non concordano. Il treno da Cadorna risulta in orario. Puoi decidere fino a Porta Venezia." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | If the expected departure of the passante is not known, it says it cannot tell whether the connection holds, and that the train from Cadorna is the choice whose state is known, if it is. |
| Sources disagree | Says the connection is uncertain, and names the train from Cadorna as the safer choice when that one runs as planned. |
| The commuter does not follow the suggestion | If the commuter gets off at Porta Venezia anyway, the service makes no further suggestion about Cadorna. |
| The moment to act has passed | After the last point to choose, the service does not suggest the other station. |
| The disruption ends | If the passante is back in time before the last point to choose, rule 7 applies; after it, nothing. |

## 10 · Out of this specification

- **F3 · Next way on after a suppressed means of transport or a missed connection** — once the commuter is on the passante, or has missed it, the next train and its platform are F3.
- **F5 · Following the means of transport I am already on** — following the train the commuter is on is F5.
- **F13 · Crowding on the means of transport I'm going to take** — crowding as a subject of its own is F13; here it counts only when it makes the walk to the platform slower.
- **Comparing the time home by each way** — waiting for the late passante against the time home via Cadorna (concept 53, family M) was not chosen.

## 11 · Acceptance scenarios

**Scenario 1 — "RIT 10" on the 17:39**
Given the commuter is on the metro towards Porta Venezia for the 17:39 passante
And the passante is 10 minutes late, while the 18:00 from Cadorna runs as planned
When the commuter is still before Porta Venezia
Then the commuter is told that the passante is too late and that staying on to Cadorna for the 18:00 is open until Porta Venezia, so they can stay on in time instead of finding out on the platform

**Scenario 2 — The connection holds**
Given the passante is 3 minutes late and the commuter will reach the platform before it leaves
When the commuter is on the metro before Porta Venezia
Then the commuter is told nothing

**Scenario 3 — Sources disagree**
Given one source shows the passante on time and another shows it 10 minutes late
When the commuter is on the metro before Porta Venezia
Then the commuter is told that the connection is uncertain and that the train from Cadorna runs as planned

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F2; [Features.md](../Features.md), F2; [#25](../Touchpoint.md#q25), [#24](../Touchpoint.md#q24) |
| 4 · Two ways home, 18:00 from Cadorna, every half hour | [C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md) |
| 5 · Commuter's delay rule, 10 minutes | [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) ("If the 17:39 train shows 10 minutes of delay … stays on the metro to Cadorna") |
| 5 · Last point to choose | [C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md) ("the choice … closes when C4 gets off the metro at Porta Venezia") |
| 5 · Walk time varies by person | [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](../Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) ("The walking parts change the picture") |
| 6, 7.2 · From where the commuter is | Concept 1, [ConceptDocument.md](../ConceptDocument.md) |
| 6, 7.3 · From the train's expected time | Concept 2, [ConceptDocument.md](../ConceptDocument.md) |
| 7.4 · Slower walk | Concept 6, [ConceptDocument.md](../ConceptDocument.md); [C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md) (people on board, the way up and down) |
| 7.5 · Suggest staying on | Concepts 5 and 6, [ConceptDocument.md](../ConceptDocument.md) — **[untraced]** (the move itself) |
| 7.6 · Both fail | [untraced] |
| 7.7–7.8 · Changes after the warning | R6.2; [C1 · AppAndStationBoardDisagree](../Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md) (estimates that keep changing) |
| 9 · Cadorna as the safer choice | [C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md) ("almeno sono sicuro che quello è in orario") |
| 9 · Sources disagree | R8.4; [C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md) |
| 11 · Scenario 1 | [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) |

**Open questions**
- **The move itself is [untraced]** (ConceptDocument.md): the story asks to know whether the connection holds; suggesting to stay on rests on the brief, "what to do instead".
- **Concept 6 borrows its trigger** (ConceptDocument.md): crowding and station problems come from Bovisa and Rho Fiera, not from the Porta Venezia episode.
- **F2 rests on one participant** (ConceptDocument.md): the story, #25 and the quote are C4 alone.
- **Walk time at the change [to define]**, per commuter.
- **Start of the window [to define]**: how early on the metro the service starts checking.
- **Concept 5** ("a calmer journey") leans on no quote; it is kept in rule 5 only as part of the suggestion to stay on.

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P2.1 | **Connection warning on the metro** before Porta Venezia, based on the passante's updated departure (concept 2) and on where the commuter is (concept 1) | C4 opens the Trenord app on the metro to choose between Porta Venezia and Cadorna; the app shows the delay of the train, not the connection | 6, 7.1–7.4 | [ConceptsMerged.md](../ConceptsMerged.md), concepts 1 and 2 (chosen in ConceptDocument.md); [#25](../Touchpoint.md#q25); [Trenord · DelayWithoutTheNextLeg](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-DelayWithoutTheNextLeg-Low.md) | ✅ |
| P2.2 | **The two ways side by side**: the 17:39 passante from Porta Venezia and the 18:00 from Cadorna, each with its state, and "you can decide until Porta Venezia" | None: the app does not know the next leg of the user | 7.5–7.6, 8 | [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md); [Trenord · DelayWithoutTheNextLeg](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-DelayWithoutTheNextLeg-Low.md) | ✅ |
| P2.3 | **My connection and my delay rule**, saved with the trip: the change station, the usual train, the other way, and the minutes of delay beyond which the commuter prefers it (10 for C4) | None in the research | 5 | [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) | ✅ |
| P2.4 | **"The passante is in time again"** message, once, before Porta Venezia | Notifications on chosen trains | 7.7–7.8 | Spec rules 7.7–7.8 | ✅ |
| P2.5 | **"Connection uncertain"** state when sources disagree, naming the train from Cadorna as the known choice | The app can lag behind the station board | 9, Scenario 3 | [C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md) | ❌ |

**Caveats from the research**
- The Trenord app covers trains only: the metro leg (ATM) is not in it. The prototype must simulate where the commuter is on the metro with mock data ([Trenord · RealTimeForTrainsOnly](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md)).
