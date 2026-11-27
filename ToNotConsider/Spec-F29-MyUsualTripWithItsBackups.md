# Spec · F29 · My usual trip, with its backups

## 1 · Header

| | |
|---|---|
| Spec | Spec-F29-MyUsualTripWithItsBackups.md |
| Story | [Story-F29-MyUsualTripWithItsBackups.md](../UserStories/Story-F29-MyUsualTripWithItsBackups.md) |
| Feature | F29 · My usual trip, set once, with its backups · [strong] |
| Commuter | The Garbagnate passante commuter home for the son's dinner |
| Moment | Every travel day, from the minutes before leaving home for the 6:48 train, and before leaving the office at 17:00, until the commuter reaches the last point where they can still change route |
| Status | Draft |

## 2 · User story

As **the Garbagnate passante commuter home for the son's dinner**, on **every travel day, before and during my usual trip from home to the office and back, at the hours I always travel**, I want **the service to know my usual trip, my hours and the other ways I already know, and to tell me only what touches that trip, with my backup ready when the usual way breaks (a train late or cancelled, a connection lost)**, so that **I can switch to my backup while it can still be taken, instead of finding out on the platform when it is too late**.

## 3 · Purpose

The commuter sets their usual trip once, and on each travel day learns in time, without looking, when that trip breaks, together with the backup they already chose and until when it can still be taken.

## 4 · Commuter and situation

The commuter lives in Garbagnate and works near Sesto Marelli three days a week. In the morning they take the 6:48 passante to Porta Venezia, then metro M1 to Sesto Marelli. They leave the office at 17:00, take M1 back to Porta Venezia and the 17:39 passante home. They chose these hours on purpose: the evening trains from 18:00 on are later, and the return is the fragile half. They already know their backup: if the 17:39 is late, they stay on the metro to Cadorna and take the 18:00 train, which is usually more punctual. Their own rule is: 10 minutes late, Cadorna. What fails is the timing. The check depends on remembering to look at the right moment. One evening they read "RIT 10" on the board at the Porta Venezia platform, when going back to the metro would have taken longer than waiting. Then the train was suppressed at Bovisa, and they got home half an hour late, just before their son's dinner.

> "era tardi per fare il tragitto per prendere la metro e andare a Cadorna"

## 5 · What the service needs to know

- **The commuter's usual trip, in each direction**: the legs in order (passante Garbagnate–Porta Venezia, metro M1 Porta Venezia–Sesto Marelli), the stations of each change and the usual train of each direction (6:48 in the morning, 17:39 in the evening).
- **The travel days and hours**: the days the commuter travels (three a week) and the time they leave each place (home before the 6:48, office at 17:00).
- **The backups the commuter knows, for each direction**: the other way they would take, where it starts, and the last point where it can still be chosen (for the evening: stay on M1 to Cadorna for the 18:00, and the choice closes when getting off the metro at Porta Venezia).
- **The commuter's own rule for switching**: the delay on the usual train beyond which they prefer the backup (for this commuter: 10 minutes).
- **The state of each leg of the usual trip and of each backup**: on time, late with its expected time, cancelled, or stopped short of the commuter's destination.
- **Where the commuter is along the trip**: still at home or at the office, on the metro, at the change, or on the train.
- **The next way on when both the usual way and the backup fail**: the next train towards home from where the commuter is, with its expected time.
- **How sure the state is**: whether the sources of the state agree.

## 6 · When it acts

**It acts when:**
- it is a travel day, the time is inside the warning window before the commuter leaves home or the office **[to define]**, or the commuter is on the way and has not yet passed the last point where the backup can be chosen, and
- the usual train is cancelled, or late by at least the commuter's own rule, or a connection of the usual trip can no longer be made, or the line on the usual trip is blocked.

**It stays silent when:**
- the usual trip runs as planned, or the delay is below the commuter's own rule;
- it is not a travel day, or the time is outside the commuter's hours;
- a problem touches a line or a train that is not on the commuter's usual trip or backup;
- it has already told the commuter and nothing has changed for their trip.

## 7 · Logic

1. If the commuter has not set a usual trip, then the service does nothing in this behaviour.
2. If, on a travel day, the usual train is late by at least the commuter's own rule and the backup runs, then the service tells the commuter that their usual way is at risk, offers the backup, and says until where it can be chosen.
3. If the usual train is cancelled or stopped short of the commuter's destination, and the backup runs, then the service tells the commuter that the usual way will not get them home and offers the backup, with until where it can be chosen.
4. If a connection of the usual trip can no longer be made, then the service tells the commuter that the connection is lost and offers the backup if it can still be taken, otherwise the next way on from where they are.
5. If the backup is also late, cancelled or past its last point, then the service tells the commuter that the backup is not available and gives the next way on towards home.
6. If the usual train is late by less than the commuter's own rule, then the service says nothing.
7. If, after a warning, the situation changes enough to change the commuter's choice (the delay crosses the commuter's rule in either direction, a train is cancelled, the backup stops running), then the service tells the commuter once more.
8. If the situation changes by less than that, then the service says nothing more.
9. If the commuter passes the last point where the backup can be chosen, then the service no longer offers it and speaks only if the way they are on breaks again.
10. The behaviour ends for that direction when the commuter reaches the destination of the trip (the office in the morning, home in the evening).

Thresholds: the commuter's own rule is 10 minutes for this commuter. The warning window before leaving is **[to define]**. The last point of each backup is set by the commuter (Porta Venezia for the evening backup).

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| The usual train is late beyond the commuter's rule | The usual way home is at risk · the backup and its time · until where it can still be chosen | "Il passante delle 17:39 da Porta Venezia è in ritardo di 12 minuti. Resta sulla M1 fino a Cadorna e prendi il treno delle 18:00: puoi deciderlo fino a Porta Venezia." |
| The usual train is cancelled or stopped short | The usual way will not get them home · the backup and its time · until when | "Il passante delle 17:39 è soppresso. Per tornare a Garbagnate resta sulla M1 fino a Cadorna, treno delle 18:00. Decidi prima di scendere a Porta Venezia." |
| A connection is lost | The connection can no longer be made · the backup, or the next way on · its time | "Non fai più in tempo per il passante delle 17:39. Il prossimo per Garbagnate parte da Porta Venezia alle 17:54." |
| The backup is not available | The backup does not run or is past its last point · the next way on and its time | "Anche il treno delle 18:00 da Cadorna è in ritardo. Il passante successivo per Garbagnate parte alle 17:54 da Porta Venezia." |
| A later change | What changed for the trip · what this means for the choice | "Aggiornamento: il passante delle 17:39 ora è in orario. Puoi scendere a Porta Venezia come sempre." |
| The service is not sure | What is uncertain · what the commuter can rely on | "Le informazioni sul passante delle 17:39 non concordano: potrebbe essere in ritardo. Il treno delle 18:00 da Cadorna risulta in orario." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | Says that the state of the usual train is not known yet, and tells as soon as it is. It does not say the trip runs as usual when it does not know. |
| Sources disagree | Tells the commuter that the state is uncertain, gives what each version means for the trip, and the state of the backup, so the commuter can choose the safer way. |
| The commuter does not follow the suggestion | The commuter decides. If they stay on the usual way, the service keeps following it and speaks only on the changes in rule 7. |
| The moment to act has passed | Once the commuter passes the last point of the backup, the service no longer offers it (rule 9). If the usual way then breaks, it gives the next way on from where the commuter is. |
| The disruption ends | If the usual way runs again before the commuter passes the last point of the backup, the service tells them once that they can take their usual way. |
| A day that is not like the others | On a day the commuter does not travel or travels at other hours, the service stays silent unless the commuter says otherwise for that day **[untraced]**. |

## 10 · Out of this specification

- **F1 · Warning about my usual means of transport before I leave**: the warning on the usual train alone, before leaving. Here the warning comes with the commuter's own backup and continues during the trip.
- **F2 · Connection check**: whether a delay still lets the commuter catch a connection, worked out in minutes. Here the service applies the commuter's own rule and offers the backup the commuter chose.
- **F3 · Next way on after a suppressed means of transport or a missed connection**: the next train and its platform from the station where the commuter is stopped. Here the next way on is given only when both the usual way and the backup fail.
- **F4 · Alternative with other modes during a disruption**: finding ways home the commuter does not know, buses included. Here the service offers only the backups the commuter has set.
- **F27 · Planning help for leaving earlier or keeping a buffer**: choosing hours and trains in advance. Here the hours are given by the commuter.

## 11 · Acceptance scenarios

**Scenario 1: The 17:39 at Porta Venezia**
Given the commuter's usual evening trip is M1 from Sesto Marelli to Porta Venezia and the 17:39 passante, with the backup "stay on M1 to Cadorna for the 18:00" and their own rule of 10 minutes
And the commuter is on the metro before Porta Venezia
When the 17:39 becomes 10 minutes late
Then the commuter is told, before getting off at Porta Venezia, that their usual way is at risk and that they can stay on to Cadorna for the 18:00, so they can switch while the backup can still be taken

**Scenario 2: A small delay**
Given the 17:39 is 5 minutes late, below the commuter's own rule
When the commuter is on the metro before Porta Venezia
Then the commuter is told nothing

**Scenario 3: The backup is gone too**
Given the commuter has passed Porta Venezia and is on the 17:39
When the conductor's decision makes the train stop at Bovisa
Then the commuter is told that this train will not get them home and which train towards Garbagnate comes next, since the backup can no longer be taken

**Scenario 4: Uncertain state**
Given the boards show the 17:39 on time while the expected time of the train says it is late
When the commuter is on the metro before Porta Venezia
Then the commuter is told that the state of the 17:39 is uncertain, and that the 18:00 from Cadorna is on time

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | This story (new feature, at your request); [C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md): "a tool that knows the usual time of the trip and speaks first" |
| 5 · Usual trip, hours, days | [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](../Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) ("C4 takes the 6:48 in the morning … to leave at 17:00"); [C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) (the service should know that C2 leaves at 18:15); [#1](../Touchpoint.md#q1) |
| 5 · Backups the commuter knows, and their last point | [C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md) ("the choice between the two routes closes when C4 gets off the metro at Porta Venezia"); R8.6; [#25](../Touchpoint.md#q25); [#30](../Touchpoint.md#q30) |
| 5 · The commuter's own rule, 10 minutes | [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) ("If the 17:39 train shows 10 minutes of delay … C4 stays on the metro to Cadorna and takes the 18:00 train"); concept 11 in [ConceptsMerged.md](../ConceptsMerged.md) |
| 6 · Speaks without being asked | R8.1; [#22](../Touchpoint.md#q22); [Treninoo · CommutersAskForDelayNotifications](../Insights/Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md) |
| 6 · Silent about lines not on the trip | R8.5; [Moovit · AlertsAboutLinesNotThisTrip](../Insights/CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-AlertsAboutLinesNotThisTrip-Low.md); [Trenord · FollowsATrainNotTheTrip](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md) |
| 6, 7.6 · Silent below the rule | R6.3; [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](../Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) (ordinary delays of "10 at most" are "non così impattante"); [C1 · FortyMinutesLateAndWeeklyDelays](../Insights/Interview-C1/Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium.md) |
| 7.2–7.3 · Offer the backup, with until where | R8.2, R8.3, R8.6; [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md); [Trenord · StopsAtTheInformation](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md) (the gap) |
| 7.4 · Connection lost | [#24](../Touchpoint.md#q24); [Trenord reviews · AsksForConnectionsAndAlternatives](../Insights/Reviews-Trenord/Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md) (connections and alternatives "in caso di problemi e soppressione") |
| 7.5 · Next way on when the backup fails | [C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md) (at Bovisa "c'era solamente da aspettare"); [C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md) |
| 7.7–7.8 · Tell again only on a real change | [C1 · AppAndStationBoardDisagree](../Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md) (estimates "che continuano a cambiare") |
| 7.9 · No backup past its last point | [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) ("By then the other route was gone") |
| 7.10 · Ends at the destination | The story's moment |
| 9 · Sources disagree | R8.4; [C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md); [AllTools · RealTimeDataDoubtedInEveryApp](../Insights/Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md) |
| 9 · Disruption ends | [untraced] |
| 9 · A day that is not like the others | [untraced] |
| 11 · Scenarios 1 and 3 | [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) ("RIT 10" at Porta Venezia; suppressed at Bovisa) |

**Open questions**
- **A new feature, outside Features.md's first selection.** F29 was added at your request. It gathers the need for a trip the service knows (C2) and backups known in advance (C4); its moments are touchpoints #1, #22, #25 and #30, all High.
- **Overlap with F1, F2, F3 and F4.** F29 shares facts and rules with each of them (R6.6). Whether F29 replaces them in the prototype, or is the setting they all read from, is a choice for the author.
- **Warning window before leaving [to define].** C2 asks for 15 minutes before leaving (18:00 for 18:15); C4 gives no window. A window per commuter may be needed.
- **Morning backup [to define].** The research gives C4's evening backup only. In the morning the trains are more on time ("Al ritorno è più facile trovare treni in ritardo").
- **Who sets the backup.** The research shows commuters who already know their backup (C4, C1 with the car). A commuter without one (C2: "non esistono alternative") gets only the next way on; proposing backups belongs to F4.
- **Times in the examples.** The 17:54 next passante is illustrative: the research says the passante runs every quarter of an hour from Porta Venezia, not at which minutes.

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P29.1 | **"My trip" set once**: legs in both directions (Garbagnate–Porta Venezia–Sesto Marelli), travel days, the usual trains (6:48, 17:39) and the leaving times | Favourite stations exist; the app "follows a train, not a trip" | 5, 7.1 | [Trenord · FollowsATrainNotTheTrip](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md): "It follows a train, not a trip"; [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md) | |
| P29.2 | **Backup saved with the trip**: "if the 17:39 is late, stay on M1 to Cadorna for the 18:00", with its last point (Porta Venezia) and the commuter's rule (10 minutes) | None in the research: the app "stops at the information and gives no alternative" | 5, 7.2–7.3, 7.9 | [C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md): "almeno sono sicuro che quello è in orario, sempre controllando con l'app"; concept 11 in [ConceptsMerged.md](../ConceptsMerged.md) | |
| P29.3 | **Notification that names the backup**: "17:39 in ritardo: resta sulla M1 fino a Cadorna, decidi entro Porta Venezia" | Notifications on chosen trains or lines exist, but reviews say they arrive minutes late | 6, 7.2–7.4, 8 | [Trenord reviews · DelaysShownLateOrNotAtAll](../Insights/Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md); [C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md): "era tardi per fare il tragitto per prendere la metro e andare a Cadorna" | |
| P29.4 | **Today's state of my trip on the home screen**: usual way, backup, and which one to take now | The favourite station board took three taps and a loading wheel after the update | 7.2–7.5, 8 | [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md): "mi servono tre clic … e sempre una rotellina di attesa" | |
| P29.5 | **Only my trip**: no notification for lines or trains outside the usual trip and its backup; quiet on days off | Notifications are on chosen trains or lines, not on the trip | 6 "stays silent", 7.6, 7.8 | [Moovit · AlertsAboutLinesNotThisTrip](../Insights/CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-AlertsAboutLinesNotThisTrip-Low.md): "the user has to work out if it touches their connection" | |
| P29.6 | **Next way on when the backup is gone**: after Porta Venezia, if the 17:39 stops at Bovisa, the next train towards Garbagnate | None in the research | 7.5, Scenario 3 | [C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md); concept 29 in [ConceptsMerged.md](../ConceptsMerged.md) | |

**Caveats from the research**
- The metro leg (M1) and the commuter's position on it are not covered by the Trenord app: the prototype must simulate them with mock data.
- The proposals rely on Trenord delay information, which reviews and interviews describe as late or wrong at times (R8.4). Scenario 4 is the specification's answer.
- Competitive-analysis notes are Low confidence and to verify hands-on (R3.3).
- P29.4 is close to F20 · My stop, one step away, in the set-aside table of Features.md. P29.6 overlaps F3.
