| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app; the point on Trenord data is marked *(to verify)* in the source |
| Tags | competitive-analysis, google-maps, aggregator, B2, RQ3, real-time, operator-feeds, trenord-delays, coverage |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md](../CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md), [CompetitiveAnalysis-GoogleMaps-DelayShownOnDepartureNotConnection-Low.md](CompetitiveAnalysis-GoogleMaps-DelayShownOnDepartureNotConnection-Low.md), [CompetitiveAnalysis-GoogleMaps-FollowsTripOnlyIfGuidanceStarted-Low.md](CompetitiveAnalysis-GoogleMaps-FollowsTripOnlyIfGuidanceStarted-Low.md), [CompetitiveAnalysis-GoogleMaps-UserMustSearchAgain-Low.md](CompetitiveAnalysis-GoogleMaps-UserMustSearchAgain-Low.md), [CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md](../CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md), [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [Interview-C3-ThreeAppsNeededOutsideMilan-High.md](../Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md), [Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md](../Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md), [Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md](../Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md), [Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md](../Reviews-GoogleMaps/Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md), [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md) |
| Subject | Google Maps — general map app with a transit planner (aggregator) |
| Assumption | B2 — Real-time information is split between operators and apps |
| Research question | RQ3 — Do they have to combine information from several operators and apps? (tool side) |
| Reading | Supports in part — one planner for the whole trip, but the delay data depend on what each operator publishes |

# Google Maps — B2, real time in one place

## Answer from the source: partial

> "Real-time departures depend on the feed of each operator; Trenord delays may be missing or late *(to verify)*"

Source: comparison table, row Google Maps, column B2.

## One planner for the whole trip

Google Maps covers "all modes and operators, as far as the operators publish their data", and is "already on almost every phone". It is one of the three tools that know the whole trip.

Source: "The six tools"; "Tool by tool", Google Maps, strengths.

## The quality of the delay data is not in its hands

> "the quality of delay data depends on what each operator publishes"

The aggregator knows the trip but may get the delay late. The most reliable delay data stay in the operator apps.

Source: "Tool by tool", Google Maps, weaknesses; comparison table, closing paragraph.

## To verify

Are Trenord delays shown in real time on the scenario trip, and how long after the Trenord app?

Source: "To verify in the hands-on review".

## Signals

Same pain point, bus and metro real-time data are not trusted, especially outside big cities: see [Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md](../Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md), [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md), [Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md](../Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md), [Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md](../Reviews-GoogleMaps/Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md), [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md), [CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md](../CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md), [CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md](../CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md).

Same pain point, Google Maps is the one tool that lines up all the legs, seen from the tool and from its users: see [Interview-C2-SixSourcesThatDoNotAgree-High.md](../Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md), [Interview-C3-ThreeAppsNeededOutsideMilan-High.md](../Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md).
