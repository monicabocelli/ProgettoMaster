| Field | Value |
|---|---|
| Source | [Transcript-C1.md](../../Interviews/Transcripts/Transcript-C1.md), [InterviewNotes-C1.md](../../Interviews/InterviewNotes/InterviewNotes-C1.md) |
| Date | 2026-10-08 |
| Channel | Interview — remote video call, about 22 minutes, recorded with consent |
| Method | Semi-structured interview on the last delay; machine-generated transcript and AI-generated notes with the researcher's annotations; insights extracted by Claude Code, quotes lightly cleaned of transcription errors |
| Confidence | High — repeated, explicit statements in the participant's own words; one participant |
| Tags | interview, C1, B2, RQ3, real-time, trenord, station-board, data-reliability, changing-estimates, sources-sequence, contradiction |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md), [CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md), [Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md](Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md), [Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium.md](Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium.md), [Interview-C1-WaitsOrSwitchesToTheCar-Medium.md](Interview-C1-WaitsOrSwitchesToTheCar-Medium.md), [Interview-C1-WorksOutConnectionInTheHead-Medium.md](Interview-C1-WorksOutConnectionInTheHead-Medium.md), [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [Interview-C3-ThreeAppsNeededOutsideMilan-High.md](../Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md), [Interview-C4-StationBoardBeatsTheApp-High.md](../Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md), [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md), [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md) |
| Subject | C1 — commuter, Meda → Milano Moscova, train (Trenord) + metro M2, 3 days a week |
| Assumption | B2 — Real-time information is split between operators and apps |
| Research question | RQ3 — Do they have to combine information from several operators and apps, and with how much effort? |
| Reading | Mixed — C1 does not combine apps of different operators; the split is between the app and the station board of the same operator |

# C1 — one app, and a station board that says something else

## One app, by choice

C1 uses only the Trenord app and does not use the ATM app. The metro is not checked because it is trusted: "la metropolitana è in genere un po' più affidabile".
For C1 the difficult leg is the train.

Source: transcript 00:06:16, 00:14:16.

## The app and the board give different delays

> "non sempre il ritardo comunicato al tabellone in stazione è lo stesso comunicato … sul tracking dell'app"

Asked if the app is reliable, C1 answers "sì e no, a volte sì, a volte no".

Source: transcript 00:07:46.

## The board is right, but you have to be in the station to read it

> "in realtà è più affidabile il tabellone in stazione, però per vederlo devi arrivare in stazione"

When the train stands still in a station for a long time, the app does not always update the delay. The reliable source is available only when it is too late to change plan from home.

Source: transcript 00:09:00.

## Delay estimates that keep changing

> "vengono aggiornati malissimo con degli span anche di minutaggio che continuano a cambiare"

The one thing C1 would change in the moment of the delay is the quality of the information: "un'informazione più affidabile sull'effettivo ritardo", "a volte non si capisce niente".

Source: transcript 00:19:51.

## Order of the sources during a delay

Outbound: Trenord app (at home, then on board) → station board.
Return: metro board → train station board at Cadorna. No app.

Source: notes, final section; transcript 00:12:44.

## What this says about B2

For C1 the information is not split between operators: one operator's app is enough because the other leg is trusted.
It is split between two channels of the same operator, and the one that can be read in advance is the less reliable.
A warning built on the app's data would inherit this problem. It matches a risk already listed in the competitive analysis: if the delay data arrive late or are wrong, the warning is late or wrong too.

Source: reading of the transcript as a whole; [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md), "Risks to keep in mind".

## Signals

Same pain point, the sources of delay information do not agree or do not cover the trip: see [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [Interview-C3-ThreeAppsNeededOutsideMilan-High.md](../Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md), [Interview-C4-StationBoardBeatsTheApp-High.md](../Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md).

Same pain point, train delay data in the apps can be late or wrong, and a warning built on them would be too: see [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md), [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [Interview-C3-ThreeAppsNeededOutsideMilan-High.md](../Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md), [Interview-C4-StationBoardBeatsTheApp-High.md](../Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md), [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md), [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md).

Contradiction on a fact, which source has the delay first: [CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md) says the Trenord app is probably the first and earliest place, while this note and [Interview-C4-StationBoardBeatsTheApp-High.md](../Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md) report that the station board is more up to date than the app, and [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md) quotes reviews of delay notifications arriving minutes late. Both versions are kept.
