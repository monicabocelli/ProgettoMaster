| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app; marked *(to verify)* in the source |
| Tags | competitive-analysis, citymapper, aggregator, B3, RQ2, consequence, go-mode, arrival-time, missed-connection |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md](CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md), [CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md](CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md), [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md](CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md) |
| Subject | Citymapper — urban multimodal planner (aggregator) |
| Assumption | B3 — Delay notifications describe the single service, not the consequence for the user's trip |
| Research question | RQ2 — How do they understand what the delay means for the rest of the trip and the next connection? (tool side) |
| Reading | Supports in part — the arrival time changes, which is a consequence; a message about the lost connection is not known |

# Citymapper — B3, consequence for the trip

## Answer from the source: partial

> "In 'Go' mode the arrival time changes; not known if it says that the connection is lost *(to verify)*"

Source: comparison table, row Citymapper, column B3.

## The updated arrival time is the nearest thing to a consequence

> "Citymapper's updated arrival time is the nearest thing to a consequence."

Among the six tools it is the only one that turns a delay into something about the user's own trip.

Source: "What this means for the project", point 3.

## Only inside "Go" mode

The updated arrival time exists while "Go" mode is running, and the mode has to be started for every trip.

Source: "Tool by tool", Citymapper.

## To verify

What does the screen show when a leg is late and the connection is at risk, before it is missed?

Source: "To verify in the hands-on review".
