| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app; marked *(to verify)* in the source |
| Tags | competitive-analysis, citymapper, aggregator, B4, RQ4, alternatives, go-mode, re-planning, shared-mobility, before-or-after |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Citymapper-ArrivalTimeUpdatesNoLostConnectionMessage-Low.md](CompetitiveAnalysis-Citymapper-ArrivalTimeUpdatesNoLostConnectionMessage-Low.md), [CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md](CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md), [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md](CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md), [Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md](../Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md) |
| Subject | Citymapper — urban multimodal planner (aggregator) |
| Assumption | B4 — The alternatives are not offered: the user has to start a new search |
| Research question | RQ4 — How do they decide what to do, and with which tools? (tool side) |
| Reading | Contradicts in part — the only tool of the six that may suggest a new route by itself |

# Citymapper — B4, offers an alternative

## Answer from the source: partial

> "'Go' mode can suggest a new route when the user is off plan or late *(to verify how it reacts to a delayed train, and if before or after the missed connection)*"

Source: comparison table, row Citymapper, column B4.

## The only tool where the app may take the first step

> "the only tool where the app, not the user, may take the first step *(to verify)*"

In the other five tools the user has to search again.

Source: "Tool by tool", Citymapper; Summary.

## Before or after the missed connection is the open point

The source does not know if the new route arrives while the connection can still be saved or after it is lost. The success scenario in Project.md needs the first.

Source: comparison table; "What this means for the project", point 4.

## Bikes, scooters and taxis as plan B

The mixed routes include shared bikes, scooters and taxis, which the public transport apps do not propose.

Source: "Tool by tool", Citymapper, strengths.

## To verify

Does "Go" mode react to a delayed train when the user is still on plan, and when does the new route appear?

Source: "To verify in the hands-on review".

## Signals

Same pain point, Citymapper cannot be told that the user is already on a late train: see [CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md](CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md), [Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md](../Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md).
