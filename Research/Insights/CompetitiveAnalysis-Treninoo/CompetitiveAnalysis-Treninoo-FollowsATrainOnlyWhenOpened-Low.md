| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-09 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code) from the App Store listing and the public repository README, not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on the store listing and the README; the point on notifications is marked *(to verify)* in the source |
| Tags | competitive-analysis, treninoo, train-tracker, B1, RQ1, follows-the-trip, follows-a-train, favourite-trains, no-notifications |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Treninoo-NewSearchByTrainOnly-Low.md](CompetitiveAnalysis-Treninoo-NewSearchByTrainOnly-Low.md), [CompetitiveAnalysis-Treninoo-OneMorePlaceForTrainsOnly-Low.md](CompetitiveAnalysis-Treninoo-OneMorePlaceForTrainsOnly-Low.md), [CompetitiveAnalysis-Treninoo-ShowsDelayNotWhatFollows-Low.md](CompetitiveAnalysis-Treninoo-ShowsDelayNotWhatFollows-Low.md), [CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md), [Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md](../Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md), [Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md](../Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md), [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md) |
| Subject | Treninoo — independent train tracker, free and open source |
| Assumption | B1 — Planners calculate the route once, at departure, and do not follow the user during the trip |
| Research question | RQ1 — How do commuters find out that a leg is delayed, and which tool or signal tells them? (tool side) |
| Reading | Supports — it follows a train, and probably only when the user opens it |

# Treninoo — B1, follows the trip

## Answer from the source: no

> "It follows a train, saved as a favourite or searched by its number, not a trip"

Source: comparison table, row Treninoo, column B1.

## The usual train is one tap away

Favourite trains make the status of the usual train quick to reach. The app was made "to be fast and simple, as an answer to train apps that the developer found slow".

Source: "Tool by tool", Treninoo, strengths.

## Probably no delay notifications

> "the store listing does not mention notifications about delays, so the user probably has to open the app to see one *(to verify)*"

Source: "Tool by tool", Treninoo, weaknesses.

## In the moment of the delay

> "a quick way to check how late the usual train is and from which platform it leaves, if the user thinks of opening it"

Source: "Tool by tool", Treninoo.

## To verify

Does it send a notification when a favourite train is late, or does the user have to open the app?

Source: "To verify in the hands-on review".

## Signals

Same pain point, notifications about a delay are missing or arrive late: see [Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md](../Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md), [CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md), [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md](../Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md), [Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md](../Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md).

Same pain point, Treninoo shows a delay only when the commuter opens it, seen from the tool and from its users: see [Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md](../Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md), [Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md](../Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md).
