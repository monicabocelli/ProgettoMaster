| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app; Trenord coverage is marked *(to verify)* in the source |
| Tags | competitive-analysis, moovit, aggregator, B2, RQ3, real-time, service-alerts, user-reports, coverage, advertising, contradiction |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md](../CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md), [CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md](../CompetitiveAnalysis-GoogleMaps/CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md), [CompetitiveAnalysis-Moovit-AlertsAboutLinesNotThisTrip-Low.md](CompetitiveAnalysis-Moovit-AlertsAboutLinesNotThisTrip-Low.md), [CompetitiveAnalysis-Moovit-LiveDirectionsOnlyIfStarted-Low.md](CompetitiveAnalysis-Moovit-LiveDirectionsOnlyIfStarted-Low.md), [CompetitiveAnalysis-Moovit-ReplanningStartedByUser-Low.md](CompetitiveAnalysis-Moovit-ReplanningStartedByUser-Low.md), [Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md](../Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md), [Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md](../Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md), [Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md](../Reviews-GoogleMaps/Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md), [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md) |
| Subject | Moovit — public transport planner (aggregator) |
| Assumption | B2 — Real-time information is split between operators and apps |
| Research question | RQ3 — Do they have to combine information from several operators and apps? (tool side) |
| Reading | Contradicts in part — several operators in one place, with user reports; Trenord data not checked |

# Moovit — B2, real time in one place

## Answer from the source: partial to good

> "Real-time arrivals and service alerts for several operators, plus reports from users *(to verify for Trenord)*"

Source: comparison table, row Moovit, column B2.

## Built only for public transport, with wide local coverage

Moovit covers "all public transport operators in the Milan area". Its strengths include real-time arrivals, service alerts and user reports.

Source: "The six tools"; "Tool by tool", Moovit, strengths.

## Reports from users are a source the operators do not have

User reports are listed with the official data. They are a second channel for a problem that the operator has not published yet.

Source: "Tool by tool", Moovit, strengths.

## Advertising in the free version

Listed as a weakness. It matters in a moment when the user has little time and attention.

Source: "Tool by tool", Moovit, weaknesses.

## To verify

Are Trenord delays shown in real time on the scenario trip, and how long after the Trenord app?

Source: "To verify in the hands-on review".

## Signals

Same pain point, bus and metro real-time data are not trusted, especially outside big cities: see [Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md](../Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md), [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md), [Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md](../Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md), [Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md](../Reviews-GoogleMaps/Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md), [CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md](../CompetitiveAnalysis-GoogleMaps/CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md), [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md), [CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md](../CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md).

Contradiction on a fact, whether Moovit shows real-time bus positions: this note lists real-time arrivals for several operators, while [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md) quotes reviews saying live positions are behind payment and missing for most buses. Both versions are kept.
