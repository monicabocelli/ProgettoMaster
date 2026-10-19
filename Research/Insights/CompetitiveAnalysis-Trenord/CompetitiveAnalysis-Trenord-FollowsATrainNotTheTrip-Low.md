| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app, not observed on the scenario trip |
| Tags | competitive-analysis, trenord, operator-app, B1, RQ1, follows-the-trip, follows-a-train, notifications, first-to-know, contradiction |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md](../CompetitiveAnalysis-Treninoo/CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md), [CompetitiveAnalysis-Trenord-DelayWithoutTheNextLeg-Low.md](CompetitiveAnalysis-Trenord-DelayWithoutTheNextLeg-Low.md), [CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md](CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md), [CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md](CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md), [Interview-C1-AppAndStationBoardDisagree-High.md](../Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md), [Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md](../Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md), [Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md](../Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md), [Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md](../Interview-C3/Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md), [Interview-C4-FoundOutOnThePlatformTooLate-High.md](../Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md), [Interview-C4-StationBoardBeatsTheApp-High.md](../Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md), [Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md](../Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md), [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md), [Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md](../Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md) |
| Subject | Trenord — official operator app (regional and suburban trains in Lombardy) |
| Assumption | B1 — Planners calculate the route once, at departure, and do not follow the user during the trip |
| Research question | RQ1 — How do commuters find out that a leg is delayed, and which tool or signal tells them? (tool side) |
| Reading | Supports — it follows a train, not a trip |

# Trenord — B1, follows the trip

## Answer from the source: no

> "It follows a train, not a trip"

Source: comparison table, row Trenord, column B1.

## Probably the first place where the user learns about the delay

> "probably the first place where the user learns about the delay, and the earliest"

The app can send "notifications on chosen trains or lines". It is the tool that can speak first about the train, without knowing what the user does after it.

Source: "Tool by tool", Trenord.

## Where the problem starts and is left

> "the place where the problem in the success scenario starts, and where it is left unsolved"

Source: "Tool by tool", Trenord.

## To verify

What does a Trenord delay notification say, word by word, and when does it arrive?

Source: "To verify in the hands-on review".

## Signals

Same pain point, notifications about a delay are missing or arrive late: see [Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md](../Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md), [CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md](../CompetitiveAnalysis-Treninoo/CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md), [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md), [Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md](../Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md).

Same pain point, the Trenord app follows a train and is opened by the commuter, seen from the tool and from its users: see [Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md](../Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md), [Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md](../Interview-C3/Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md), [Interview-C4-FoundOutOnThePlatformTooLate-High.md](../Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md), [Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md](../Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md).

Contradiction on a fact, which source has the delay first: this note says the Trenord app is probably the first and earliest place, while [Interview-C1-AppAndStationBoardDisagree-High.md](../Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md) and [Interview-C4-StationBoardBeatsTheApp-High.md](../Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md) report that the station board is more up to date than the app, and [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md) quotes reviews of delay notifications arriving minutes late. Both versions are kept.
