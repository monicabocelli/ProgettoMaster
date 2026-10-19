| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app; marked *(to verify)* in the source |
| Tags | competitive-analysis, moovit, aggregator, B3, RQ2, consequence, line-alerts, notifications, this-trip |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Moovit-LiveDirectionsOnlyIfStarted-Low.md](CompetitiveAnalysis-Moovit-LiveDirectionsOnlyIfStarted-Low.md), [CompetitiveAnalysis-Moovit-ReplanningStartedByUser-Low.md](CompetitiveAnalysis-Moovit-ReplanningStartedByUser-Low.md), [CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md](CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md) |
| Subject | Moovit — public transport planner (aggregator) |
| Assumption | B3 — Delay notifications describe the single service, not the consequence for the user's trip |
| Research question | RQ2 — How do they understand what the delay means for the rest of the trip and the next connection? (tool side) |
| Reading | Supports — alerts are about lines, not about this trip and this connection |

# Moovit — B3, consequence for the trip

## Answer from the source: weak

> "Alerts are about lines, not about this trip and this connection *(to verify)*"

Source: comparison table, row Moovit, column B3.

## The alert is general, the interpretation is the user's

> "the user has to work out if it touches their connection"

Source: "Tool by tool", Moovit, in the moment of the delay.

## It says that something is wrong, and stops there

> "it tells them something is wrong, but they still have to understand the consequence and find the alternative"

Source: "Tool by tool", Moovit.

## To verify

What does the notification say, word by word? Does it mention the connection or the arrival time?

Source: "To verify in the hands-on review".
