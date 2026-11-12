# Index

Every note in [Insights/](Insights/), with its type and status. The structure of the notes is described in [PromptAndInfo](Insights/PromptAndInfo).
Note names follow the format `Method-Source-Topic-Confidence.md`.

**Type**
- Evidence, interview: what one participant said or did, from the transcript and the interview notes.
- Evidence, desk research: what the competitive analysis says about one tool.
- Evidence, store reviews: what the written reviews of one app on Google Play and the App Store say.
- Insight, desk research / store reviews: a conclusion across all the tools.

**Status**
- Ready: extracted and consistent with its sources.
- To confirm with participant: the transcript and the interview notes differ on one point, described in the note.
- To verify hands-on: comes from the desk analysis, which was not tested on the apps.

## Synthesis files

The files built from the notes, in the order the work went. "By hand" files are your drafts; the others were drafted by the agent. All of them are also in [research.html](research.html), with search.

| File | What it holds | Written |
|---|---|---|
| [Plan.md](Plan.md) | The research plan: assumptions, research questions, method | — |
| [DeskResearch/Competitive-analysis.md](DeskResearch/Competitive-analysis.md) | Competitive analysis of the commuter tools | Agent |
| [DeskResearch/RatingReviews-analysis.md](DeskResearch/RatingReviews-analysis.md) | Analysis of the store ratings and reviews | Agent |
| [Touchpoint.md](Touchpoint.md) | 47 touchpoints by commute phase, with importance, evidence, flags and quotes | Agent, importance by hand |
| [TouchpointByMe.md](TouchpointByMe.md) | Your touchpoint list, with the notes behind each | By hand |
| [Features.md](Features.md) | Features from the High touchpoints: main list, set aside, dropped | Agent, choices by hand |
| [UserStories.md](UserStories.md) | One user story per main-list feature, with source and quote | Agent |
| [UserStories/](UserStories/) | The 12 stories of UserStories.md, one file each (11 main list, F28 set aside), with persona, source, notes and a link to the specification | Agent |
| [HowMightWeByMe.md](HowMightWeByMe.md) | Your HMW template and drafts HMW1–HMW3 | By hand |
| [HowMightWe.md](HowMightWe.md) | HMW questions Q1–Q14, one or two per story, with width and comparison to your drafts | Agent |
| [ConceptsByMe.md](ConceptsByMe.md) | Your concepts for Q3, Q5 and Q7 | By hand |
| [Concepts.md](Concepts.md) | Twelve concepts each for Q3, Q5 and Q7, with directions, [risky] marks and dropped concepts | Agent |
| [ConceptsMerged.md](ConceptsMerged.md) | Your concepts and the agent's in one numbered list, with author marks | Agent |
| [ConceptClusters.md](ConceptClusters.md) | The 40 concepts grouped into 14 families by direction (N · Next move and M · Worth making a change added), ordered by total score | Agent |
| [ConceptMarks.md](ConceptMarks.md) | Each concept scored 1–4 on valuable, feasible and relevant; family rankings, recomputed after N took concepts from A, B and C | Agent |
| [ConceptDocument.md](ConceptDocument.md) | Draft concept document for the chosen family, N · Next move (replaces B · Name the move): concept, feature set F2 and F4, cut list | Agent, draft |
| [../Specs/SpecInstructions.md](../Specs/SpecInstructions.md) | Rules for the design specifications (R1–R11) and the template: one specification per user story of the main list, logic of the product, no technology | Agent |
| [PromptSpecs/Spec-F1-WarningBeforeLeaving.md](PromptSpecs/Spec-F1-WarningBeforeLeaving.md) | Design specification for the user story of F1 · Warning about my usual means of transport before I leave: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F2-ConnectionCheck.md](PromptSpecs/Spec-F2-ConnectionCheck.md) | Design specification for the user story of F2 · Connection check: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F3-NextWayOnAfterASuppressedTrain.md](PromptSpecs/Spec-F3-NextWayOnAfterASuppressedTrain.md) | Design specification for the user story of F3 · Next way on after a suppressed means of transport or a missed connection: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F4-OtherWayHomeDuringADisruption.md](PromptSpecs/Spec-F4-OtherWayHomeDuringADisruption.md) | Design specification for the user story of F4 · Alternative with other modes during a disruption: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F5-FollowingTheTrainImOn.md](PromptSpecs/Spec-F5-FollowingTheTrainImOn.md) | Design specification for the user story of F5 · Following the means of transport I am already on: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F9-ReasonAndLengthOfADisruption.md](PromptSpecs/Spec-F9-ReasonAndLengthOfADisruption.md) | Design specification for the user story of F9 · Reason and expected length of a delay or disruption: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F13-CrowdingOnTheNextTrain.md](PromptSpecs/Spec-F13-CrowdingOnTheNextTrain.md) | Design specification for the user story of F13 · Crowding on the means of transport I'm going to take: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F14-ObstaclesOnTheChangePath.md](PromptSpecs/Spec-F14-ObstaclesOnTheChangePath.md) | Design specification for the user story of F14 · Obstacles on the change path: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F26-HelpArrangingALift.md](PromptSpecs/Spec-F26-HelpArrangingALift.md) | Design specification for the user story of F26 · Help arranging a lift by car: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F27-LeavingEarlierToKeepAMargin.md](PromptSpecs/Spec-F27-LeavingEarlierToKeepAMargin.md) | Design specification for the user story of F27 · Planning help for leaving earlier or keeping a buffer: logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F28-WhereToStandForTheChange.md](PromptSpecs/Spec-F28-WhereToStandForTheChange.md) | Design specification for the user story of F28 · Guidance to the right boarding point (set aside story, written at your request): logic of the product, no technology | Agent, draft |
| [PromptSpecs/Spec-F29-MyUsualTripWithItsBackups.md](PromptSpecs/Spec-F29-MyUsualTripWithItsBackups.md) | Design specification for the user story of F29 · My usual trip, set once, with its backups (new feature, written at your request): logic of the product, no technology | Agent, draft |

## Interviews

| Note | Type | Status |
|---|---|---|
| [Interview-C1-AppAndStationBoardDisagree-High](Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md) | Evidence, interview | Ready |
| [Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium](Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md) | Evidence, interview | Ready |
| [Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium](Insights/Interview-C1/Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium.md) | Evidence, interview | Ready |
| [Interview-C1-WaitsOrSwitchesToTheCar-Medium](Insights/Interview-C1/Interview-C1-WaitsOrSwitchesToTheCar-Medium.md) | Evidence, interview | To confirm with participant |
| [Interview-C1-WorksOutConnectionInTheHead-Medium](Insights/Interview-C1/Interview-C1-WorksOutConnectionInTheHead-Medium.md) | Evidence, interview | To confirm with participant |
| [Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High](Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) | Evidence, interview | Ready |
| [Interview-C2-HomeAtElevenAndStrictExitTime-Medium](Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md) | Evidence, interview | Ready |
| [Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium](Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) | Evidence, interview | Ready |
| [Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High](Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) | Evidence, interview | Ready |
| [Interview-C2-SixSourcesThatDoNotAgree-High](Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md) | Evidence, interview | Ready |
| [Interview-C3-AlternativeCameFromAColleague-Medium](Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md) | Evidence, interview | To confirm with participant |
| [Interview-C3-ChecksTrainPositionBeforeLeaving-Medium](Insights/Interview-C3/Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md) | Evidence, interview | Ready |
| [Interview-C3-EarlierTrainAndDoubleBuffer-Medium](Insights/Interview-C3/Interview-C3-EarlierTrainAndDoubleBuffer-Medium.md) | Evidence, interview | Ready |
| [Interview-C3-GenericRedBannerNoTimes-Medium](Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) | Evidence, interview | Ready |
| [Interview-C3-ThreeAppsNeededOutsideMilan-High](Insights/Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md) | Evidence, interview | Ready |
| [Interview-C4-FoundOutOnThePlatformTooLate-High](Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) | Evidence, interview | Ready |
| [Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High](Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) | Evidence, interview | Ready |
| [Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High](Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md) | Evidence, interview | Ready |
| [Interview-C4-StationBoardBeatsTheApp-High](Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md) | Evidence, interview | Ready |
| [Interview-C4-TenMinutesLateBecameSuppressedTrain-High](Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md) | Evidence, interview | Ready |

## Competitive analysis

| Note | Type | Status |
|---|---|---|
| [CompetitiveAnalysis-ATMMilano-DisruptionNewsSeparateFromTrip-Low](Insights/CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-DisruptionNewsSeparateFromTrip-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-ATMMilano-PlannerAtDepartureOnly-Low](Insights/CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-PlannerAtDepartureOnly-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium](Insights/CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-RealTimeForATMNetworkOnly-Medium.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-ATMMilano-UserReadsNewsAndSearchesAgain-Low](Insights/CompetitiveAnalysis-ATMMilano/CompetitiveAnalysis-ATMMilano-UserReadsNewsAndSearchesAgain-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low](Insights/CompetitiveAnalysis-AllTools-GapRisksAndOpenChecks-Low.md) | Insight, desk research | To verify hands-on |
| [CompetitiveAnalysis-Citymapper-ArrivalTimeUpdatesNoLostConnectionMessage-Low](Insights/CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-ArrivalTimeUpdatesNoLostConnectionMessage-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low](Insights/CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-GoModeFollowsTripLegByLeg-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low](Insights/CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-MaySuggestNewRouteByItself-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low](Insights/CompetitiveAnalysis-Citymapper/CompetitiveAnalysis-Citymapper-RealTimeInRouteResultsHinterlandUnsure-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low](Insights/CompetitiveAnalysis-GoogleMaps/CompetitiveAnalysis-GoogleMaps-DelayDataDependOnOperatorFeeds-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-GoogleMaps-DelayShownOnDepartureNotConnection-Low](Insights/CompetitiveAnalysis-GoogleMaps/CompetitiveAnalysis-GoogleMaps-DelayShownOnDepartureNotConnection-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-GoogleMaps-FollowsTripOnlyIfGuidanceStarted-Low](Insights/CompetitiveAnalysis-GoogleMaps/CompetitiveAnalysis-GoogleMaps-FollowsTripOnlyIfGuidanceStarted-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-GoogleMaps-UserMustSearchAgain-Low](Insights/CompetitiveAnalysis-GoogleMaps/CompetitiveAnalysis-GoogleMaps-UserMustSearchAgain-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Moovit-AlertsAboutLinesNotThisTrip-Low](Insights/CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-AlertsAboutLinesNotThisTrip-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Moovit-LiveDirectionsOnlyIfStarted-Low](Insights/CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-LiveDirectionsOnlyIfStarted-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Moovit-ReplanningStartedByUser-Low](Insights/CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-ReplanningStartedByUser-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low](Insights/CompetitiveAnalysis-Moovit/CompetitiveAnalysis-Moovit-SeveralOperatorsAndUserReports-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low](Insights/CompetitiveAnalysis-Treninoo/CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Treninoo-NewSearchByTrainOnly-Low](Insights/CompetitiveAnalysis-Treninoo/CompetitiveAnalysis-Treninoo-NewSearchByTrainOnly-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Treninoo-OneMorePlaceForTrainsOnly-Low](Insights/CompetitiveAnalysis-Treninoo/CompetitiveAnalysis-Treninoo-OneMorePlaceForTrainsOnly-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Treninoo-ShowsDelayNotWhatFollows-Low](Insights/CompetitiveAnalysis-Treninoo/CompetitiveAnalysis-Treninoo-ShowsDelayNotWhatFollows-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Trenord-DelayWithoutTheNextLeg-Low](Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-DelayWithoutTheNextLeg-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low](Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-FollowsATrainNotTheTrip-Low.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium](Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-RealTimeForTrainsOnly-Medium.md) | Evidence, desk research | To verify hands-on |
| [CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low](Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md) | Evidence, desk research | To verify hands-on |

## Store reviews

| Note | Type | Status |
|---|---|---|
| [Reviews-ATMMilano-UpdateHidFavouriteStopsAndWaitingTimes-Medium](Insights/Reviews-ATMMilano/Reviews-ATMMilano-UpdateHidFavouriteStopsAndWaitingTimes-Medium.md) | Evidence, store reviews | Ready |
| [Reviews-ATMMilano-WaitingTimesNotReliable-Medium](Insights/Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md) | Evidence, store reviews | Ready |
| [Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium](Insights/Reviews-AllTools-RealTimeDataDoubtedInEveryApp-Medium.md) | Insight, store reviews | Ready |
| [Reviews-Citymapper-CannotReplanOnceOnBoard-Low](Insights/Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md) | Evidence, store reviews | Ready |
| [Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium](Insights/Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md) | Evidence, store reviews | Ready |
| [Reviews-GoogleMaps-TransitResultsOutOfDate-Low](Insights/Reviews-GoogleMaps/Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md) | Evidence, store reviews | Ready |
| [Reviews-Moovit-AdsCostTheBusAtTheCriticalMoment-Medium](Insights/Reviews-Moovit/Reviews-Moovit-AdsCostTheBusAtTheCriticalMoment-Medium.md) | Evidence, store reviews | Ready |
| [Reviews-Moovit-LiveBusDataNotReliable-Medium](Insights/Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md) | Evidence, store reviews | Ready |
| [Reviews-Treninoo-CommutersAskForDelayNotifications-Medium](Insights/Reviews-Treninoo/Reviews-Treninoo-CommutersAskForDelayNotifications-Medium.md) | Evidence, store reviews | Ready |
| [Reviews-Treninoo-FastTrainStatusForCommuters-Medium](Insights/Reviews-Treninoo/Reviews-Treninoo-FastTrainStatusForCommuters-Medium.md) | Evidence, store reviews | Ready |
| [Reviews-Trenord-AsksForConnectionsAndAlternatives-Low](Insights/Reviews-Trenord/Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md) | Evidence, store reviews | Ready |
| [Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium](Insights/Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md) | Evidence, store reviews | Ready |
| [Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium](Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md) | Evidence, store reviews | Ready |
