| Field | Value |
|---|---|
| Source | [RatingReviews-analysis.md](../../DeskResearch/RatingReviews-analysis.md), section Citymapper; [Google Play](https://play.google.com/store/apps/details?id=com.citymapper.app.release&hl=it&gl=IT), [App Store](https://apps.apple.com/it/app/id469463298?see-all=reviews) |
| Date | 2026-10-14 |
| Channel | Store reviews — Google Play and App Store, Italian stores |
| Method | Reading of written reviews (Google Play: 40 most relevant; App Store: 50 most recent); quotes verbatim; insights extracted by Claude Code |
| Confidence | Low — two reviews; both are precise and first-hand |
| Tags | reviews, citymapper, aggregator, B1, B4, RQ2, RQ4, follows-the-trip, re-planning, connection, on-board, gps |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md), [CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md), [CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md), [Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md](../Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md), [Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md](../Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md), [Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md](Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md), [Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md](../Reviews-Trenord/Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md) |
| Subject | Citymapper — urban multimodal planner (aggregator) |
| Assumption | B1 — Planners do not follow the user during the trip; B4 — The alternatives are not offered |
| Research question | RQ2 — How do they understand what the delay means for the next connection?; RQ4 — How do they decide what to do? |
| Reading | Supports B1 and B4 — the best-rated planner cannot be started from a train already moving, and loses the user underground |

# Citymapper — no way to re-plan once already on a late train

## The exact scenario of the project

> "non si può avviare la navigazione dopo che si è già partiti. Spesso mi è capitato di prendere il treno e dopo un po' scoprire di aver accumulato troppo ritardo per prendere la coincidenza e di voler quindi cercare un'alternativa, eventualmente scendendo a stazioni intermedie. Però al momento non è possibile far capire all'app che si è già fisicamente su un treno già in viaggio."

The reviewer gives 4 stars and names this as the one missing feature.

Source: Google Play, 4★, 2026-04-19.

## Without GPS the app does not know where the user is

> "se sei in metro, o non prende il gps, non sa dove ti trovi. Quindi possono passare parecchi minuti e non ti da le indicazioni corrette. Quando hai delle coincidenze e/o cambi da prendere questo diventa molto limitante e pericoloso."

Source: App Store, 3★, 2026-08-23.

## Signals

Same pain point, no tool offers connections and alternatives once the trip has broken: see [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md), [Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md](../Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md), [Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md](../Reviews-Trenord/Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md), [Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md](../Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md).

Same pain point, Citymapper cannot be told that the user is already on a late train: see [CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md), [CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md).
