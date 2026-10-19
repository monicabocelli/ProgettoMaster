| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app; marked *(to verify)* in the source |
| Tags | competitive-analysis, moovit, aggregator, B1, RQ1, follows-the-trip, live-directions, get-off-alerts, favourite-lines, notifications |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Moovit-AlertsAboutLinesNotThisTrip-Low.md](CompetitiveAnalysis-Moovit-AlertsAboutLinesNotThisTrip-Low.md), [CompetitiveAnalysis-Moovit-ReplanningStartedByUser-Low.md](CompetitiveAnalysis-Moovit-ReplanningStartedByUser-Low.md), [CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md](CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md) |
| Subject | Moovit — public transport planner (aggregator) |
| Assumption | B1 — Planners calculate the route once, at departure, and do not follow the user during the trip |
| Research question | RQ1 — How do commuters find out that a leg is delayed, and which tool or signal tells them? (tool side) |
| Reading | Supports in part — Live Directions follows the trip if the user starts it; alerts on favourite lines can arrive without it |

# Moovit — B1, follows the trip

## Answer from the source: partial

> "'Live Directions' follows the trip with get-off alerts, if the user starts it *(to verify)*"

Source: comparison table, row Moovit, column B1.

## Following depends on a gesture of the user

As for the other aggregators, the mode has to be started, and it seems to follow the position of the user more than the delay of the next service.

Source: Summary; "What this means for the project", point 1.

## A second way to find out: favourite lines

Moovit has "favourite lines with notifications". An alert can reach the user without a navigation being started.

> "an alert on a favourite line can arrive in time, but it is general"

Source: "Tool by tool", Moovit.

## To verify

Does Live Directions need to be started every time, and does it react to the delay of the next service?

Source: "To verify in the hands-on review".
