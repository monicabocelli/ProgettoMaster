# Spec · F1 · Warning before leaving

## 1 · Header

| | |
|---|---|
| Spec | Spec-F1-WarningBeforeLeaving.md |
| Story | [Story-F1-WarningBeforeLeaving.md](../UserStories/Story-F1-WarningBeforeLeaving.md) |
| Feature | F1 · Warning about my usual means of transport before I leave · [strong] |
| Commuter | The Somma Lombardo commuter who must leave work by 18:15 |
| Moment | The minutes before leaving the office for the evening train, before reaching Rho Fiera |
| Status | Confirmed |

## 2 · User story

As **the Somma Lombardo commuter who must leave work by 18:15**, in **the minutes before leaving the office for the evening train, before reaching Rho Fiera**, I want **to be told that my usual train is late or cancelled without having to look**, so that **I can decide differently before I reach the station**.

## 3 · Purpose

The commuter learns that their usual train is late or cancelled while still at the place where the trip starts, early enough to decide differently before reaching the station.

## 4 · Commuter and situation

The commuter works near Bonola and goes home three days a week: metro M1 to Rho Fiera, then the regional train towards Somma Lombardo. The evening train is the constraint: the commuter leaves the office at 18:15 without exceptions. Today nothing tells them about a problem. They find out by listening to the loudspeaker or reading the board once they are at Rho Fiera, and only then start looking. On the worst evening, a blockage after Rho Fiera, they arrived at the station, found no notice, waited two hours and got home at 23:00.

> "aver saputo prima qual era la motivazione mi avrebbe portato a prendere decisioni diverse"

## 5 · What the service needs to know

- **The commuter's usual trip** — the legs, the station where the train is taken (Rho Fiera), the usual train, and the days the commuter travels.
- **The usual leaving time** — when the commuter leaves the place where the trip starts (18:15 for this commuter).
- **The state of the usual train** — on time, late with its expected departure from the commuter's station, or cancelled.
- **The next train towards home** — the one after the usual train, with its expected departure, for when the usual one is cancelled.
- **How sure the state is** — whether the sources of the state agree.

## 6 · When it acts

**It acts when:**
- it is a travel day, and the time is inside the warning window before the usual leaving time (for this commuter: from 18:00, for a 18:15 exit), and
- the usual train is cancelled, or late by at least the warning threshold **[to define]**.

**It stays silent when:**
- the usual train is on time, or late by less than the warning threshold;
- it is not a travel day, or the time is outside the warning window;
- it has already told the commuter and nothing has changed for their trip.

## 7 · Logic

1. If the window opens and the usual train is cancelled, then the service tells the commuter it is cancelled and gives the next train towards home.
2. If the window opens and the usual train is late by at least the threshold, then the service tells the commuter the expected departure from their station.
3. If the usual train becomes late or cancelled later, while the commuter has not reached the station, then the service tells the commuter at that moment.
4. If, after a warning, the delay changes enough to change the commuter's choice (it grows by the threshold, the train is cancelled, or it is back on time), then the service tells the commuter once more.
5. If the delay changes by less than that, then the service says nothing more.
6. If the commuter has reached the station, then the behaviour ends.

Warning window and threshold: for this commuter the window starts 15 minutes before leaving (the commuter's own wish). The threshold is **[to define]**.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| The usual train is cancelled | The usual train will not run · the next train towards home and its time · decide before leaving for the station | "Il treno delle 18:49 da Rho Fiera è soppresso. Il prossimo per Somma Lombardo parte alle 19:49. Hai ancora tempo per decidere prima di uscire." |
| The usual train is late | The usual train leaves later · its expected time · until when this holds | "Il tuo treno da Rho Fiera è in ritardo: partenza prevista 19:30 invece delle 18:49. Ti avviso se cambia prima che tu arrivi in stazione." |
| A later change | What changed for the trip · the new time | "Aggiornamento: il treno da Rho Fiera ora è soppresso." |
| The service is not sure | What is uncertain · what the commuter can rely on | "Le informazioni sul tuo treno non concordano: potrebbe essere in ritardo o soppresso. Il tabellone a Rho Fiera sarà la fonte più affidabile." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | Says that the state of the usual train is not known yet, and tells as soon as it is. It does not say the train is on time when it does not know. |
| Sources disagree | Tells the commuter that the state is uncertain, gives both versions, and says the station board will be the most reliable source once there. |
| The commuter does not follow the suggestion | There is no suggestion to follow: the commuter decides. The service keeps telling only the changes in rule 4. |
| The moment to act has passed | Once the commuter has reached the station, this behaviour ends. |
| The disruption ends | If the train is back on time before the commuter reaches the station, the service tells them once that it runs as usual. |

## 10 · Out of this specification

- **F9 · Reason and expected length of a delay or disruption** — the commuter also wants to know why; the reason and its length belong to F9.
- **F4 · Alternative with other modes during a disruption** — proposing another way home is F4; here the service only tells the state of the usual train.
- **F26 · Help arranging a lift by car** — the lift is one of the decisions the commuter may take, not part of this warning.
- **F27 · Planning help for leaving earlier or keeping a buffer** — choosing the train in advance, on an ordinary day, is F27.

## 11 · Acceptance scenarios

**Scenario 1 — The blockage after Rho Fiera**
Given the commuter leaves the office at 18:15 and their usual train leaves Rho Fiera at 18:49
And at 18:00 the line after Rho Fiera is blocked and their train is cancelled
When the warning window opens
Then the commuter is told, before leaving the office, that the 18:49 is cancelled and which train comes next, so they can decide differently before reaching the station

**Scenario 2 — A small delay**
Given the usual train is late by less than the warning threshold
When the warning window opens
Then the commuter is told nothing

**Scenario 3 — The train "in limbo"**
Given the boards show the usual train on time while other trains on the line turn cancelled or 40 minutes late
When the warning window is open
Then the commuter is told that the state of their train is uncertain, and what is uncertain

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F1; [Features.md](../Features.md), F1 |
| 5 · Usual trip, days, leaving time | [C2 · HomeAtElevenAndStrictExitTime](../Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md) ("devo uscire tassativamente entro le 18:15"); [C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) (a tool that knows the usual time of the trip) |
| 6 · Window from 18:00 for a 18:15 exit | [C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) ("start warning at 18:00") |
| 6 · Speaks without being asked | R8.1; [#22](../Touchpoint.md#q22); [Treninoo · CommutersAskForDelayNotifications](../Insights/Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md) |
| 6 · Silent below the threshold | R6.3; [C1 · FortyMinutesLateAndWeeklyDelays](../Insights/Interview-C1/Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium.md) (five minutes are not counted as a delay) |
| 7.1 · Next train when cancelled | R7.1 (the consequence for the trip); [untraced] for the choice of the next train as the consequence |
| 7.3 · Late changes before the station | [C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) (found out by arriving) |
| 7.4–7.5 · Tell again only on a real change | [C1 · AppAndStationBoardDisagree](../Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md) (estimates "che continuano a cambiare") |
| 7.6 · Ends at the station | The story's moment ("before I reach the station") |
| 9 · Sources disagree, board more reliable | R8.4; [C1 · AppAndStationBoardDisagree](../Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md); [C2 · SixSourcesThatDoNotAgree](../Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md) |
| 9 · Back on time | [untraced] |
| 11 · Scenarios 1 and 3 | [C2 · SixSourcesThatDoNotAgree](../Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md) (Vanzago, "è rimasto in un limbo"); [C2 · HomeAtElevenAndStrictExitTime](../Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md) (train due at 18:49) |

**Open questions**
- **F1 rests on a conflict** (Features.md): #22 says no tool sends a warning; #21 says warnings arrive, minutes late. Both point to the same gap.
- **Warning threshold [to define].** The research gives hints, not a number: C1 counts a delay from 10–15 minutes; C3 does not worry until about 10 minutes; C2's ordinary evening train is 5–10 minutes late.
- **Times in the examples.** The 19:49 next train is illustrative: the note's transcript is unclear about the frequency ("one train an hour" seems to be said).
- **Morning trips.** The feature also covers leaving home (C1 checks at breakfast); the story covers only the office. The window for the morning is [to define].

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P1.1 | **My usual trip, saved once:** the station (Rho Fiera), the usual train (18:49), the travel days and the leaving time (18:15) | Favourite stations exist; before the August–September 2026 update the favourite station board was one tap from the home screen | 5 | [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md): "con un clic sulla stazione salvata nei preferiti … avevo già tutte le informazioni" |✅ |
| P1.2 | **Warning in the window before leaving** (from 18:00 for a 18:15 exit): the usual train is cancelled, with the next one, or late, with its expected departure | Notifications on chosen trains or lines exist, but reviews say they arrive minutes late, and C2 says no app warns | 6, 7.1–7.3 | [Trenord · FollowsATrainNotTheTrip](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md); [Trenord reviews · DelaysShownLateOrNotAtAll](../Insights/Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md): "Notifiche … che arrivano minuti dopo la pubblicazione"; [C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) | ✅ |
| P1.3 | **The state of my usual train on the home screen**, with no taps: on time, late or cancelled, written as the consequence for the trip | The check commuters do is "open the app, tap the saved station"; after the update it takes three taps and a loading wheel | 7.1–7.2, 8 | [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md): "mi servono tre clic … e sempre una rotellina di attesa"; [C1 · ChecksTrainAtBreakfastNoPlanner](../Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md) | ✅ |
| P1.4 | **One more warning only when the choice changes** (the delay grows by the threshold, the train is cancelled, or it is back on time); silent otherwise | Same notifications on chosen trains | 7.4–7.5, 9 "The disruption ends" | [C1 · AppAndStationBoardDisagree](../Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md): estimates "che continuano a cambiare" | ✅ |
| P1.5 | **"Uncertain" state**: when sources disagree, say so, give both versions and point to the board at Rho Fiera | The app showed nothing, or the train on time, while it was late; commuters trust the board more | 9 "Sources disagree", Scenario 3 | [C2 · SixSourcesThatDoNotAgree](../Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md); [C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md) | ❌|
| P1.6 | **Morning version** of the same warning, before leaving home | C1 opens the Trenord app at breakfast to check the train | Open question "Morning trips" | [C1 · ChecksTrainAtBreakfastNoPlanner](../Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md) | ❌ |

**Caveats from the research**
- The proposals rely on Trenord delay information, which reviews and interviews describe as late or wrong at times (R8.4). P1.5 is the specification's answer to this.
- P1.3 is close to F20 · My stop, one step away, which is in the set-aside table of Features.md.
