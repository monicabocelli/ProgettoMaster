| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Medium — it follows from the app being the operator's app; not observed on the scenario trip |
| Tags | competitive-analysis, trenord, operator-app, B2, RQ3, real-time, train-delay, cancellations, platform, own-network-only, tickets, contradiction |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Trenord-DelayWithoutTheNextLeg-Low.md](CompetitiveAnalysis-Trenord-DelayWithoutTheNextLeg-Low.md), [CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md](CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md), [CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md](CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md), [Interview-C1-AppAndStationBoardDisagree-High.md](../Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md), [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [Interview-C3-ThreeAppsNeededOutsideMilan-High.md](../Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md), [Interview-C4-StationBoardBeatsTheApp-High.md](../Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md), [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md), [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md) |
| Subject | Trenord — official operator app (regional and suburban trains in Lombardy) |
| Assumption | B2 — Real-time information is split between operators and apps |
| Research question | RQ3 — Do they have to combine information from several operators and apps? (tool side) |
| Reading | Supports — official real-time data, for trains only |

# Trenord — B2, real time in one place

## Answer from the source: only Trenord

> "Real-time train status and delay, notifications on chosen trains or lines"

Source: comparison table, row Trenord, column B2.

## The official source for the train leg

Trenord is the "official source for train delays, cancellations and platform". It owns the data that the aggregators may show late or not at all.

Source: "Tool by tool", Trenord, strengths; comparison table, row Google Maps.

## Nothing about the city leg

The app covers "regional and suburban trains in Lombardy only". Metro, tram and bus are not there.

Source: "The six tools".

## Tickets keep it on the phone

Tickets and passes are in the app. The commuter has it even when the information is looked for elsewhere.

Source: "Tool by tool", Trenord, strengths.

## A structural dependency for the project

The solution "depends on real-time data from ATM and Trenord. If the delay data arrive late or are wrong, the warning arrives late or is wrong too."

Source: "Risks to keep in mind".

## Signals

Same pain point, train delay data in the apps can be late or wrong, and a warning built on them would be too: see [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [Interview-C1-AppAndStationBoardDisagree-High.md](../Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md), [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [Interview-C3-ThreeAppsNeededOutsideMilan-High.md](../Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md), [Interview-C4-StationBoardBeatsTheApp-High.md](../Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md), [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md), [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md).

Contradiction on a fact, whether the Trenord app shows delay information: [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md) reports that it showed nothing about a late train, and [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md) quotes reviews of trains shown as on time while late, while [Interview-C4-StationBoardBeatsTheApp-High.md](../Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md) and this note report real-time delays on specific trains. Both versions are kept.
