| Field | Value |
|---|---|
| Source | [RatingReviews-analysis.md](../../DeskResearch/RatingReviews-analysis.md), section ATM Milano; [Google Play](https://play.google.com/store/apps/details?id=it.atm.appmobile&hl=it&gl=IT), [App Store](https://apps.apple.com/it/app/id415637297?see-all=reviews) |
| Date | 2026-10-14 |
| Channel | Store reviews — Google Play and App Store, Italian stores |
| Method | Reading of written reviews (Google Play: 40 most relevant; App Store: 50 most recent); quotes verbatim; insights extracted by Claude Code |
| Confidence | Medium — the complaint recurs on both stores; one review says the opposite |
| Tags | reviews, atm, operator-app, B2, B4, RQ3, RQ4, real-time, waiting-time, data-reliability, diversions, strikes, metro |
| Related | [Plan.md](../../Plan.md), [CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md](../CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md), [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md), [CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md](../CompetitiveAnalysis-GoogleMaps/CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md), [CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md](../CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md), [CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md), [Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md](../Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md), [Reviews-ATMMilano-UpdateHidFavouriteStopsAndWaitingTimes-Medium.md](Reviews-ATMMilano-UpdateHidFavouriteStopsAndWaitingTimes-Medium.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md), [Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md](../Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md), [Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md](../Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md), [Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md](../Reviews-GoogleMaps/Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md), [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md), [Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md](../Reviews-Trenord/Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md) |
| Subject | ATM Milano — official operator app (metro, tram, bus) |
| Assumption | B2 — Real-time information is split between operators and apps; B4 — The alternatives are not offered |
| Research question | RQ3 — Do they have to combine information from several sources?; RQ4 — How do they decide what to do? |
| Reading | Supports B2 — waiting times are doubted, metro shows only scheduled times, diversions and strikes are not reflected in routes |

# ATM Milano — waiting times that do not match reality

## Times that do not match the vehicles

> "Gli orari dei mezzi mostrati dall'app non corrispondono mai a quelli effettivi"

> "tempi di arrivo dei bus non aggiornati e non veritieri"

Source: App Store, 1★, 2026-06-11; App Store, 1★, 2026-09-13.

## A bus announced in 3 minutes that never came

> "Aspettavo ora la 57, era scritto 3 minuti, poco dopo in arrivo .. e non arrivata si è aggiornato il display 12 minuti ... un altro Bus fantasma..."

Source: Google Play, 1★, 2026-08-31.

## Only scheduled times for the metro

> "Permette di vedere i minuti di attesa di attesa dei mezzi di superficie ma non delle metro, delle quali permette di visionare solo gli orari “programmati”, poco utili nella pratica quotidiana."

Source: App Store, 2★, 2026-06-26.

## Strikes and diversions not used in the route

The same reviewer says the app notifies that metro lines are stopped "ma non considera ció nel calcolo di percorsi alternativi".
Another says the app is useless with diverted lines, "perché non fornisce indicazioni aggiornate né per pianificare il percorso, né per avere orari aggiornati".

Source: App Store, 2★, 2026-06-26; Google Play, 1★, 2026-06-16.

## The other side

One reviewer finds "molto utile la possibilità di vedere in tempo reale lo stato dei mezzi e gli orari di arrivo", and asks for fewer steps to reach them.

Source: App Store, 4★, 2026-09-16.

## Signals

Same pain point, bus and metro real-time data are not trusted, especially outside big cities: see [Reviews-Moovit-LiveBusDataNotReliable-Medium.md](../Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md), [Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md](../Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md), [Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md](../Reviews-GoogleMaps/Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md), [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md](../Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md), [CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md](../CompetitiveAnalysis-GoogleMaps/CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md), [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md](../CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md), [CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md](../CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md), [CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md](../CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md).

Same pain point, no tool offers connections and alternatives once the trip has broken: see [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md](../CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md), [CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md](../CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md), [Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md](../Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md), [Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md](../Reviews-Trenord/Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md), [Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md](../Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md).
