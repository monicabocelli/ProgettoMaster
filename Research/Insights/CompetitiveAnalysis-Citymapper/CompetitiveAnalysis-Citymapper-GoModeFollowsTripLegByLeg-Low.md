| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app; marked *(to verify)* in the source |
| Tags | competitive-analysis, citymapper, aggregator, B1, RQ1, follows-the-trip, go-mode, leg-by-leg, arrival-time, navigation-mode |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Citymapper-ArrivalTimeUpdatesNoLostConnectionMessage-Low.md](CompetitiveAnalysis-Citymapper-ArrivalTimeUpdatesNoLostConnectionMessage-Low.md), [CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md](CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md), [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md](CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md), [Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md](../Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md) |
| Subject | Citymapper — urban multimodal planner (aggregator) |
| Assumption | B1 — Planners calculate the route once, at departure, and do not follow the user during the trip |
| Research question | RQ1 — How do commuters find out that a leg is delayed, and which tool or signal tells them? (tool side) |
| Reading | Contradicts in part — "Go" mode follows the trip leg by leg, but it has to be started for every trip |

# Citymapper — B1, follows the trip

## Answer from the source: best of the six

> "'Go' mode follows the trip leg by leg and updates the arrival time *(to verify)*"

Source: comparison table, row Citymapper, column B1.

## "Go" mode has to be started for every trip

Listed among the weaknesses. Following is not automatic for a trip that the user repeats every day.

Source: "Tool by tool", Citymapper, weaknesses.

## It reacts to the user being off plan, maybe not to the train being late

> "it is described as reacting when the user is off plan or late, and it is not known if it reacts when the train is late and the user is still on plan"

This is the case of the success scenario: the user is on the planned train, and the train is late.

Source: "Tool by tool", Citymapper, weaknesses.

## Built for the city

Citymapper is "designed for moving inside the city", so coverage and real-time data for trains from the hinterland need checking.

Source: "Tool by tool", Citymapper, weaknesses.

## The main reference to study

> "the closest existing tool to the design challenge, and the main reference to study"

Source: "Tool by tool", Citymapper.

## To verify

Does "Go" mode react to a delayed train when the user is still on plan?

Source: "To verify in the hands-on review".

## Signals

Same pain point, Citymapper cannot be told that the user is already on a late train: see [CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md](CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md), [Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md](../Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md).
