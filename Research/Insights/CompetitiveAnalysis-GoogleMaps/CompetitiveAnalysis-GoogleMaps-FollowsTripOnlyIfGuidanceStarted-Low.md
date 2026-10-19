| Field | Value |
|---|---|
| Source | [Competitive-analysis.md](../../DeskResearch/Competitive-analysis.md) |
| Date | 2026-10-08 |
| Channel | Desk research |
| Method | AI-generated competitive analysis (Claude Code), not tested hands-on; insights extracted by Claude Code |
| Confidence | Low — based on general knowledge of the app; every point marked *(to verify)* in the source is still open |
| Tags | competitive-analysis, google-maps, aggregator, B1, RQ1, follows-the-trip, transit-guidance, get-off-alerts, navigation-mode |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md](CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md), [CompetitiveAnalysis-GoogleMaps-DelayShownOnDepartureNotConnection-Low.md](CompetitiveAnalysis-GoogleMaps-DelayShownOnDepartureNotConnection-Low.md), [CompetitiveAnalysis-GoogleMaps-UserMustSearchAgain-Low.md](CompetitiveAnalysis-GoogleMaps-UserMustSearchAgain-Low.md), [Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md](../Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md), [Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md](../Interview-C3/Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md) |
| Subject | Google Maps — general map app with a transit planner (aggregator) |
| Assumption | B1 — Planners calculate the route once, at departure, and do not follow the user during the trip |
| Research question | RQ1 — How do commuters find out that a leg is delayed, and which tool or signal tells them? (tool side) |
| Reading | Supports in part — it can follow a trip, but only if the user starts the guidance, and it is not known if it watches the next connection |

# Google Maps — B1, follows the trip

## Answer from the source: partial

> "Step-by-step transit guidance with alerts to get off, if the user starts it. Not known if it watches the next connection *(to verify)*"

Source: comparison table, row Google Maps, column B1.

## The route is calculated at departure

The source lists among the weaknesses that "the route is calculated at departure". The guidance that follows is about where the user is, with alerts to get off.

Source: "Tool by tool", Google Maps, weaknesses; Summary.

## Following depends on a gesture of the user

The trip is followed only when the user starts the guidance. The source doubts that a commuter does this on the usual route, and leaves the point to the interviews.

Source: comparison table, closing paragraph.

## In the moment of the delay

> "the user sees that the train is late only if they open the app and look"

The app does not speak first.

Source: "Tool by tool", Google Maps.

## To verify

Does the transit guidance need to be started every time, and does it notice that the next connection is at risk?

Source: "To verify in the hands-on review".

## Signals

Same pain point, Google Maps is not used to follow the usual commute, seen from the tool and from its users: see [Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md](../Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md), [Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md](../Interview-C3/Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md).
