| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app; marked *(to verify)* in the source |
| Tags | competitive-analysis, google-maps, aggregator, B3, RQ2, consequence, delay-on-departure, arrival-time, missed-connection |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md](CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md), [CompetitiveAnalysis-GoogleMaps-FollowsTripOnlyIfGuidanceStarted-Low.md](CompetitiveAnalysis-GoogleMaps-FollowsTripOnlyIfGuidanceStarted-Low.md), [CompetitiveAnalysis-GoogleMaps-UserMustSearchAgain-Low.md](CompetitiveAnalysis-GoogleMaps-UserMustSearchAgain-Low.md) |
| Subject | Google Maps — general map app with a transit planner (aggregator) |
| Assumption | B3 — Delay notifications describe the single service, not the consequence for the user's trip |
| Research question | RQ2 — How do they understand what the delay means for the rest of the trip and the next connection? (tool side) |
| Reading | Supports — the delay is shown on the departure, with no message about the connection |

# Google Maps — B3, consequence for the trip

## Answer from the source: weak

> "Delay shown on the single departure; the arrival time may update, but no message about the missed connection *(to verify)*"

Source: comparison table, row Google Maps, column B3.

## A delay is shown as a fact, not as a risk

> "a delay is shown on the departure, not as a risk for the connection"

The step from the late departure to the missed connection is left to the user.

Source: "Tool by tool", Google Maps, weaknesses; "What this means for the project", point 3.

## It does not say that a new route is needed

> "good for searching a new route quickly, but it does not tell them that they need one"

Source: "Tool by tool", Google Maps.

## To verify

What does the screen show when a leg is late and the connection is at risk, before it is missed? Does any message mention the connection or the arrival time?

Source: "To verify in the hands-on review".
