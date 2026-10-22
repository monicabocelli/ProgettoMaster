# Features

The minimum features the service could offer at the touchpoints in [Touchpoint.md](Touchpoint.md) that are marked **High** in the importance column: #1, #5, #9, #10, #11, #15, #16, #22, #24, #25, #30, #31, #32, #33, #34, #35, #36, #37, #38, #40 and #41. Each feature answers a moment the quotes show people living; none comes from what other apps offer.
Touchpoint numbers (#) match Touchpoint.md and open its quotes. Evidence links open the note.

**Strength** follows the evidence behind the part of the High touchpoint that the feature answers, not the value of the feature:
- **[strong]** — that part rests on at least one High-confidence note, or on three or more notes, and is not marked ambiguous.
- **[weak]** — only Medium or Low notes and fewer than three, or the part is marked ambiguous.

The build decision stays with you.

| # | feature | touchpoint it answers | evidence (note + quote) | what it does, one line |
|---|---|---|---|---|
| F1 | **[strong]** Warning about my usual train before I leave | [#1](Touchpoint.md#q1), the train part; [#22](Touchpoint.md#q22) | [C1](Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md): "spesso io la mattina mentre faccio colazione guardo il tragitto del treno, vedo se c'è qualche ritardo"<br>[C2](Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md): "Asked if any app sends alerts, C2 answers no, none of them" | Tells the commuter that their usual train is late or cancelled before they leave home or the office, without them having to look. |
| F2 | **[strong]** Connection check | [#24](Touchpoint.md#q24), [#25](Touchpoint.md#q25) | [C4](Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md): "ci avrei messo troppo tempo"<br>[C4](Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md): "If the 17:39 train shows 10 minutes of delay while C4 is still on the metro, C4 stays on the metro to Cadorna and takes the 18:00 train" | Says whether the current delay still lets the commuter catch their next connection. |
| F3 | **[strong]** Next way on after a suppressed train or a missed connection | [#16](Touchpoint.md#q16); [#9](Touchpoint.md#q9), the after-a-missed-connection part | [C4](Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md): "Which train to take from there, and whether it could be caught, was left to the passengers"<br>[C4](Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md): "C4 went back to the upper level, read which train came next and from which platform, and waited" | Shows the next train towards the destination, and its platform, from the station where the commuter is stopped. |
| F4 | **[strong]** Alternative with other modes during a disruption | [#30](Touchpoint.md#q30), [#32](Touchpoint.md#q32), [#34](Touchpoint.md#q34), [#35](Touchpoint.md#q35), [#40](Touchpoint.md#q40), [#41](Touchpoint.md#q41) | [C3](Insights/Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md): "C3 took 'un pullman a caso' in front of Monza station and then opened Google Maps to see where that bus was going"<br>[C2](Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md): "provo come estrema cosa quello, ma ormai ho abbandonato perché non esistono alternative" | When trains stop, shows another way home from where the commuter is, including the buses nearby. |
| F5 | **[strong]** Following the train I am already on | [#15](Touchpoint.md#q15) | [C1](Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md): "When the train is already late, C1 opens the tracking again from the seat to follow how the delay moves"<br>[Treninoo reviews](Insights/Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md): "utilizzo il refresh della schermata relativa a qualsiasi treno di mio interesse" | Keeps track of the train the commuter is on, without them starting anything. |
| F6 | **[strong]** Updated arrival time at the destination | [#15](Touchpoint.md#q15) | [C1](Insights/Interview-C1/Interview-C1-WorksOutConnectionInTheHead-Medium.md): "sai quando parti … ma non sai quando arrivi" | Gives the expected arrival time at the destination while the train is late. |
| F7 | **[strong]** The same delay in the app as on the station board | [#10](Touchpoint.md#q10), [#15](Touchpoint.md#q15) | [C1](Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md): "non sempre il ritardo comunicato al tabellone in stazione è lo stesso comunicato … sul tracking dell'app"<br>[C4](Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md): "quello di solito è ancora più affidabile rispetto all'app di Trenord, è aggiornato in tempo reale rispetto all'app che magari ha qualche leggero ritardo di aggiornamento" | Shows a delay that matches what the station board and announcements say at that moment. |
| F9 | **[strong]** Cause and expected length of a disruption | [#33](Touchpoint.md#q33), [#36](Touchpoint.md#q36), [#37](Touchpoint.md#q37) | [C2](Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md): "arrivassi in stazione, non c'erano avvisi da nessuna parte"<br>[C3](Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md): "Io ricordo che fosse molto generico" | Says what has happened and how long it is expected to last. |
| F10 | **[strong]** One status for my train across sources | [#37](Touchpoint.md#q37), [#38](Touchpoint.md#q38) | [C2](Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md): "Treninoo, checked 'ossessivamente' → Trenord → Trenitalia → web search, with boards and loudspeaker all the time" | Gives one answer on the commuter's own train, so they do not have to compare apps, boards and loudspeaker. |
| F13 | **[weak]** Crowding on the next train | [#11](Touchpoint.md#q11) | [C1](Insights/Interview-C1/Interview-C1-WorksOutConnectionInTheHead-Medium.md): "The metro was late and also too full to board"<br>[C3](Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md): "non sarei comunque riuscita a salire" | Says when the next train or metro is likely too full to board. |
| F16 | **[weak]** Live or scheduled, said plainly | [#5](Touchpoint.md#q5), the live-position part; [#1](Touchpoint.md#q1), the ATM metro part | [Moovit reviews](Insights/Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md): "Avete rimosso la posizione live dei mezzi e l'avete messa dietro un paywall"<br>[ATMMilano reviews](Insights/Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md): "Permette di vedere i minuti di attesa di attesa dei mezzi di superficie ma non delle metro, delle quali permette di visionare solo gli orari “programmati”" | Says whether an arrival time comes from the live position of the vehicle or from the timetable. |
| F20 | **[weak]** My stop, one step away | [#1](Touchpoint.md#q1), the ATM saved-stop part | [ATMMilano reviews](Insights/Reviews-ATMMilano/Reviews-ATMMilano-UpdateHidFavouriteStopsAndWaitingTimes-Medium.md): "prima erano disponibili nella schermata di apertura, permettendo di capire al volo quale mezzo prendere, ora non più" | Shows the next departures from the commuter's saved stop as the first thing they see. |
| F22 | **[weak]** No interruption while checking a bus | [#5](Touchpoint.md#q5), the ad part | [Moovit reviews](Insights/Reviews-Moovit/Reviews-Moovit-AdsCostTheBusAtTheCriticalMoment-Medium.md): "Ti mette le pubblicità mentre controlli i bus cosi li perdi" | Lets the commuter see when their bus comes without anything in the way. |

## Notes on the evidence

- **Every High touchpoint has a feature except #31** (reading the tram or shuttle waiting time and deciding whether to walk). The quotes show C3 already doing this without friction, so it stays in the dropped table below.
- **#1 holds three parts.** F1 answers the train part (C1, C3), F16 the ATM metro part, F20 the ATM saved-stop part. Only the ATM metro part is marked ambiguous (the review does not say when), so F16 is [weak] and F1 is not affected.
- **#5 holds two parts.** F22 answers the full-screen ad, F16 the live position behind payment. Each rests on one Moovit review.
- **#9 holds two parts.** F3 answers the after-a-missed-connection part; the waiting-for-the-first-train part is in the dropped table.
- **F1 rests on a conflict.** #22 (C2: no app sends any alert) is High; its other side, #21 (a Trenord review: notifications arrive, minutes late), is not rated. Both point to the same gap: no warning arrives in time.
- **F5 and F7 rest on a conflict.** #15 (the app shows the delay) is High; its other side, #19 (the app shows nothing, or the train as on time), is not rated. F7 answers both: the delay in the app should match the board.
- **F4 cites #41, which is ambiguous**: the interview notes and the transcript disagree on who suggested the bus. Its strength comes from #34 (C3, a High-confidence note).
- **F6 has no traceable value** in [UserStories.md](UserStories.md): the notes show C1 not knowing when they will arrive, but not what C1 would do with the arrival time.
- **F13 is [weak].** It was [strong] because of #2 (C2, a High-confidence note), but #2 is rated Medium in importance. #11 alone rests on two Medium notes.
- **F16 lost its strongest touchpoint.** It was [strong] because of #4 (four notes), which is rated Medium in importance.

## Set aside: touchpoints not marked High

These features answer only touchpoints rated Medium or Low, or not rated. They are not deleted: they come back if their touchpoints are rated High. The importance of each touchpoint is in brackets.

| # | feature | touchpoints (importance) |
|---|---|---|
| F8 | Platform board that clears a departed train | [#27](Touchpoint.md#q27) (not rated) |
| F11 | Announcement that names my trip | [#12](Touchpoint.md#q12) (Medium) |
| F12 | Platform change for my train | [#13](Touchpoint.md#q13) (not rated) |
| F14 | Obstacles on the change path | [#23](Touchpoint.md#q23) (not rated) |
| F15 | Season pass ready at once | [#7](Touchpoint.md#q7) (Medium) |
| F17 | Late train kept visible after its scheduled time | [#20](Touchpoint.md#q20) (not rated) |
| F18 | Where to board for the change | [#18](Touchpoint.md#q18) (not rated) |
| F19 | Pass that opens the gate | [#8](Touchpoint.md#q8) (Low) |
| F21 | Times without logging in | [#6](Touchpoint.md#q6) (Low) |
| F23 | Strikes and diversions in the route | [#43](Touchpoint.md#q43) (not rated), [#46](Touchpoint.md#q46) (not rated) |
| F24 | Only services that will run | [#42](Touchpoint.md#q42) (not rated), [#47](Touchpoint.md#q47) (not rated) |
| F25 | Directions to the right boarding point | [#3](Touchpoint.md#q3) (Low) |

## Dropped

Features I considered and did not keep, with the touchpoint that failed to hold them.

| considered | touchpoint | why dropped |
|---|---|---|
| Tram or shuttle waiting time at the station exit | [#31](Touchpoint.md#q31) | The moment is already served: C3 reads the wait and decides to wait or walk. The quotes show no friction to answer. |
| Train position on the line | [#1](Touchpoint.md#q1), the train-position part | Already offered by the Trenord app and used by C3 ("se vedo che il mio treno è ancora a Como … aspetto un attimo"). No gap shown. |
| Status of my train while waiting on the platform | [#9](Touchpoint.md#q9), the waiting-for-the-first-train part (the after-a-missed-connection part is used by F3) | The need in the quotes is covered by F1 and F7. This part of the touchpoint adds no separate need. |
| What the metro board said when fewer metros ran | [#14](Touchpoint.md#q14) | Ambiguous: C1 does not remember what the board said, so no need can be read from it. |
| Signal that service has resumed | [#39](Touchpoint.md#q39) | The moment is the end of a blockage, and the quote shows no friction in it. The length of a disruption is in F9. |
| Train search that returns results | [#45](Touchpoint.md#q45) | A temporary fault of one app, not a missing capability. |
| Widget for favourite trains | none | A wish in a Treninoo review; no touchpoint shows the moment it would answer. |
| Season pass usable offline in the metro, Apple Wallet, Apple Pay | none | These come from RatingReviews-analysis.md, but ticketing was left out of the insight notes, so no touchpoint holds them. |
| Full bus information for the area around Milan | [#34](Touchpoint.md#q34) | The touchpoint shows one moment: finding a bus during a disruption, answered by F4. A whole regional bus guide goes beyond what the quote shows. |
| Help arranging a lift by car | none | Lifts by car (C2, C3) are contacts between people, not with the service, so they are not touchpoints. |
| Planning help for leaving earlier or keeping a buffer | none | These are habits (C3, C4) with no moment of contact in the notes. |
| Reason for each delay, as C2 asks | [#12](Touchpoint.md#q12), [#36](Touchpoint.md#q36) | Kept only where the touchpoints show it: the cause of a disruption (F9). A reason for every small delay is a wish in C2's note, with no touchpoint behind it. |
