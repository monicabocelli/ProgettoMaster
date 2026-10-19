| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app, not observed on the scenario trip |
| Tags | competitive-analysis, trenord, operator-app, B3, RQ2, consequence, train-delay, next-leg-unknown, notifications |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md](CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md), [CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md](CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md), [CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md](CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md), [Interview-C3-GenericRedBannerNoTimes-Medium.md](../Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md), [Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md](../Reviews-Trenord/Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md) |
| Subject | Trenord — official operator app (regional and suburban trains in Lombardy) |
| Assumption | B3 — Delay notifications describe the single service, not the consequence for the user's trip |
| Research question | RQ2 — How do they understand what the delay means for the rest of the trip and the next connection? (tool side) |
| Reading | Supports — it says how late the train is and does not know the next leg |

# Trenord — B3, consequence for the trip

## Answer from the source: no

> "It says how late the train is; it does not know the next leg of the user"

Source: comparison table, row Trenord, column B3.

## Nothing links the delay to the next connection

Among the weaknesses: "nothing links the delay to the next connection". The step from "train 10 minutes late" to "I will miss the metro" is made by the user.

Source: "Tool by tool", Trenord, weaknesses; "What this means for the project", point 3.

## To verify

What does the delay notification say, word by word? Does it mention the arrival time?

Source: "To verify in the hands-on review".

## Signals

Same pain point, the Trenord app reports the train and not what follows for the trip: see [Interview-C3-GenericRedBannerNoTimes-Medium.md](../Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md), [Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md](../Reviews-Trenord/Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md).
