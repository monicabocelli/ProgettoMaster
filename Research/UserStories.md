# User stories

One user story for each feature in [Features.md](Features.md). The person, the moment and the value come from the notes; each story is followed by its source line: feature · note · quote.
Strength ([strong] / [weak]) is carried over from Features.md.

## Who the stories are about

Only what the notes say about each person.

| persona | from the notes |
|---|---|
| **The Meda train-and-metro rider** (C1) | Meda → Cadorna by a train every half hour, then metro M2 to Moscova, 3 days a week; checks the train at breakfast; the car is the plan B |
| **The Somma Lombardo rider who must leave work by 18:15** (C2) | Regional train to Rho Fiera, metro M1 to Bonola, 3 days a week; handles sensitive data; the evening train is the constraint ("devo uscire tassativamente entro le 18:15") |
| **The Lissone rider with flexible hours** (C3) | Train to Garibaldi, passante to Lancetti, tram or walk; a train every half hour from Garibaldi; flexible hours |
| **The Garbagnate passante rider home for the son's dinner** (C4) | Passante to Porta Venezia, metro M1 to Sesto Marelli, 3 days a week; in the evening, a delay pushes the arrival home up against the son's dinner time |
| **Store reviewers** | People who wrote a review of the app named in the story; the notes say nothing else about them, so the story names only the app and what the review says |

## Stories

**F1 · [strong] Warning about my usual train before I leave**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the minutes before leaving the office for the evening train, before reaching Rho Fiera**, I want **to be told that my usual train is late or cancelled without having to look**, so that **I can decide differently before I reach the station**.
Source: F1 · [C2 · AnnouncementGivesTrainNumberNotConsequence](Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) · "aver saputo prima qual era la motivazione mi avrebbe portato a prendere decisioni diverse"; [C2 · OpensAppsOnlyWhenSomethingLooksWrong](Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) · "l'apertura dell'app non è detto che venga fatta per tempo"

**F2 · [strong] Connection check**
As **the Garbagnate passante rider home for the son's dinner**, in **the minutes on the metro home, before Porta Venezia, while the 17:39 passante may be late**, I want **to know whether the delay still lets me catch the passante**, so that **I can stay on the metro to Cadorna in time, instead of finding out on the platform when it is too late to go back**.
Source: F2 · [C4 · FoundOutOnThePlatformTooLate](Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) · "era tardi per fare il tragitto per prendere la metro e andare a Cadorna"

**F3 · [strong] Next way on after a suppressed train or a missed connection**
As **the Garbagnate passante rider home for the son's dinner**, in **the minutes before Bovisa on the passante, right after the conductor announces that the train stops there**, I want **to see the next train towards Garbagnate and its platform**, so that **I do not have to run between platforms without knowing whether I will make it**.
Source: F3 · [C4 · TenMinutesLateBecameSuppressedTrain](Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md) · "Affrettarsi nel cambiare treno da un binario all'altro senza avere certezza di riuscire a prenderlo"

**F4 · [strong] Alternative with other modes during a disruption**
As **the Lissone rider with flexible hours**, in **the moment at Garibaldi, during a line fault, when I get on a train to Monza "senza sapere bene cosa fare"**, I want **to see another way home from where I am, including the buses nearby**, so that **I get off at the right stop for the bus near home instead of being stuck at Monza**.
Source: F4 · [C3 · GenericRedBannerNoTimes](Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) · "Knowing it, C3 would have got off one stop earlier, at Sesto San Giovanni, and taken a bus that goes near home"

**F5 · [strong] Following the train I am already on**
As **a Citymapper reviewer who takes the train**, in **the moment on a train already moving when I find out it has built up too much delay for the connection**, I want **the app to keep track of the train I am on without me starting anything**, so that **I can look for an alternative, maybe getting off at an intermediate station**.
Source: F5 · [Reviews · Citymapper · CannotReplanOnceOnBoard](Insights/Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md) · "di voler quindi cercare un'alternativa, eventualmente scendendo a stazioni intermedie"

**F7 · [strong] The same delay in the app as on the station board**
As **the Meda train-and-metro rider**, in **the moment at breakfast when I read the train's delay in the Trenord app before leaving**, I want **the delay in the app to match the one on the station board**, so that **I can act on it from home, without having to reach the station to know the real delay**.
Source: F7 · [C1 · AppAndStationBoardDisagree](Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md) · "in realtà è più affidabile il tabellone in stazione, però per vederlo devi arrivare in stazione"

**F8 · [strong] Platform board that clears a departed train**
As **the Garbagnate passante rider home for the son's dinner**, in **the moment at Bovisa when I run down to the platform of the connection and its board still shows the train as arriving**, I want **the board to stop showing a train once it has left**, so that **I know at once what to do next, without going back upstairs to the other boards**.
Source: F8 · [C4 · StationBoardBeatsTheApp](Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md) · "To understand what to do, C4 had to go back upstairs, to the boards that list all trains, platforms and delays"

**F9 · [strong] Cause and expected length of a disruption**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the evening of a blockage, when I arrive at Rho Fiera and "non c'erano avvisi da nessuna parte"**, I want **to know what has happened and how long it is expected to last**, so that **I can take a different decision, such as asking to be collected, instead of waiting two hours**.
Source: F9 · [C2 · AnnouncementGivesTrainNumberNotConsequence](Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) · "aver saputo prima qual era la motivazione mi avrebbe portato a prendere decisioni diverse"; [C2 · NoAlternativeFoundWaitedTwoHours](Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) · "Knowing about Vanzago, C2 would have considered a bus more seriously, asked to be collected at Rho Fiera, or asked a colleague for a lift"

**F10 · [strong] One status for my train across sources**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the hours of the blockage at Rho Fiera, while I check Treninoo, Trenord, Trenitalia and the web in turn**, I want **one answer on my own train**, so that **I do not have to put the pieces together from several apps**.
Source: F10 · [C2 · SixSourcesThatDoNotAgree](Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md) · "è molto scomodo dover anche solo iniziare a mettere insieme i pezzi guardando le varie app"

**F11 · [strong] Announcement that names my trip**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the moment in the station when a delay announcement starts with a train number**, I want **to know at once whether the delay concerns my train**, so that **I understand it is my train without having to remember its number**.
Source: F11 · [C2 · AnnouncementGivesTrainNumberNotConsequence](Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) · "dichiarano il numero del treno e quindi è scomodo perché solitamente uno non si ricorda il numero del treno"

**F12 · [strong] Platform change for my train**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the evening wait on the platform at Rho Fiera, as trains for many destinations arrive on the same platform**, I want **to be told when my train's platform changes**, so that **I match my destination to the right platform without keeping my eyes on the board**.
Source: F12 · [C2 · AnnouncementGivesTrainNumberNotConsequence](Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) · "C2 keeps the eyes on the board to match destination and platform"

**F13 · [strong] Crowding on the next train**
As **the Lissone rider with flexible hours**, in **the moment on the train to Monza, during a line fault, when I do not know how crowded the platforms ahead are**, I want **to know that the next train is likely too full to board**, so that **I can get off one stop earlier and take the bus from Sesto**.
Source: F13 · [C3 · GenericRedBannerNoTimes](Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) · "non sarei comunque riuscita a salire"; "Knowing it, C3 would have got off one stop earlier, at Sesto San Giovanni, and taken a bus that goes near home"

**F14 · [strong] Obstacles on the change path**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the change at Rho Fiera, while I run from the metro to platform 3 for the evening train**, I want **to know when the escalators or lifts on my change are out of order**, so that **I do not miss the train because the change took longer than I counted**.
Source: F14 · [C2 · HomeAtElevenAndStrictExitTime](Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md) · "None of these is a delay of a service, and each can make C2 miss the train"

**F16 · [strong] Live or scheduled, said plainly**
As **a Moovit reviewer who travels in Milan**, in **the moment at the stop when I read an arrival time in the app**, I want **to know whether the time comes from the vehicle's live position or from the timetable**, so that **I know whether I can rely on it**.
Source: F16 · [Reviews · Moovit · LiveBusDataNotReliable](Insights/Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md) · "il viaggiatore o viaggiatrice non può più fare affidamento neanche sull'app"

**F17 · [weak] Late train kept visible after its scheduled time**
As **a Trenord reviewer waiting for a late train**, in **the minutes after the train's scheduled time has passed and its information has disappeared from the app**, I want **the late train to stay on show until it leaves or is cancelled**, so that **I know whether it is still coming or has been cancelled**.
Source: F17 · [Reviews · Trenord · DelaysShownLateOrNotAtAll](Insights/Reviews-Trenord/Reviews-Trenord-DelaysShownLateOrNotAtAll-Medium.md) · "dopo l'orario schedulato le info spariscono così non sai se il treno accumula ritardo o è stato cancellato"

**F18 · [weak] Where to board for the change**
As **the Lissone rider with flexible hours**, in **the moment on the train to Garibaldi when I choose where to sit before the change to the passante**, I want **to know which part of the train is closest to the way out for my change**, so that **I avoid the crowd at the change**.
Source: F18 · [C3 · EarlierTrainAndDoubleBuffer](Insights/Interview-C3/Interview-C3-EarlierTrainAndDoubleBuffer-Medium.md) · "It is a way to protect the change from the crowd"

**F19 · [weak] Pass that opens the gate**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the moment at the metro gates at Rho Fiera, during the change to the evening train**, I want **my digital season pass to open the gate every time**, so that **the gate does not make me miss the train**.
Source: F19 · [C2 · HomeAtElevenAndStrictExitTime](Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md) · "a season pass that some days does not open the gate"; "None of these is a delay of a service, and each can make C2 miss the train"

**F20 · [weak] My station or stop, one step away**
As **an ATM Milano reviewer who saves stops in the app**, in **the moment I open the app to see which tram or bus to take**, I want **the next departures from my saved stop to be the first thing I see**, so that **I can tell at a glance which vehicle to take**.
Source: F20 · [Reviews · ATMMilano · UpdateHidFavouriteStopsAndWaitingTimes](Insights/Reviews-ATMMilano/Reviews-ATMMilano-UpdateHidFavouriteStopsAndWaitingTimes-Medium.md) · "permettendo di capire al volo quale mezzo prendere, ora non più"

**F21 · [weak] Times without logging in**
As **an ATM Milano reviewer who takes a tram to the station**, in **the moment I check the saved stop just before the tram to the station, and the app asks me to log in again**, I want **to see the departure times without signing in**, so that **I do not miss the tram I need to reach the station on time**.
Source: F21 · [Reviews · ATMMilano · UpdateHidFavouriteStopsAndWaitingTimes](Insights/Reviews-ATMMilano/Reviews-ATMMilano-UpdateHidFavouriteStopsAndWaitingTimes-Medium.md) · "mi chiede di fare nuovamente il login e di conseguenza non potendo vedere al volo i miei preferiti ho perso il tram che mi serviva per arrivare in stazione in orario"

**F22 · [weak] No interruption while checking a bus**
As **a Moovit reviewer who checks buses in the app**, in **the moment I check whether the bus is coming, to catch it**, I want **to see when my bus comes without anything in the way**, so that **I do not miss the bus**.
Source: F22 · [Reviews · Moovit · AdsCostTheBusAtTheCriticalMoment](Insights/Reviews-Moovit/Reviews-Moovit-AdsCostTheBusAtTheCriticalMoment-Medium.md) · "Ti mette le pubblicità mentre controlli i bus cosi li perdi"

**F25 · [weak] Directions to the right boarding point**
As **a Google Maps reviewer travelling to a train**, in **the walk to the train, following the app's public-transport directions**, I want **to be brought to the place where my train actually leaves**, so that **I do not miss the train**.
Source: F25 · [Reviews · GoogleMaps · TransitResultsOutOfDate](Insights/Reviews-GoogleMaps/Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md) · "missed the most important train of my life. i ran for 20 mins just to arrive to the wrong location"

## Back on the list — value not traced

These features stay in Features.md. They did not become stories, because the notes show the moment but not the outcome the person seeks.

| feature | what the notes show | what is missing |
|---|---|---|
| **F6 · [strong] Updated arrival time at the destination** | C1 on a late train: "sai quando parti … ma non sai quando arrivi"; the experience is "frustrante" ([C1 · WorksOutConnectionInTheHead](Insights/Interview-C1/Interview-C1-WorksOutConnectionInTheHead-Medium.md), [C1 · FortyMinutesLateAndWeeklyDelays](Insights/Interview-C1/Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium.md)) | What C1 would do with the arrival time. "So that I know when I arrive" would only repeat the feature. |
| **F15 · [strong] Season pass ready at once** | C2 at the gates: "Everything else in those apps is in the way: C2 would like to open the app and see the pass immediately" ([C2 · OpensAppsOnlyWhenSomethingLooksWrong](Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md)) | The note gives the annoyance, not the result C2 is after. A quicker change at Rho Fiera would be my inference. |
| **F23 · [weak] Strikes and diversions in the route** | The app "notifica le linee metro ferme ma non considera ció nel calcolo di percorsi alternativi"; with diversions it gives no updated indications ([Reviews · ATMMilano · WaitingTimesNotReliable](Insights/Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md)) | What the reviewers wanted to achieve that day. The reviews end with a request ("Sistemate per cortesia"), not an outcome. |
| **F24 · [weak] Only services that will run** | The Trenord app "consente l'acquisto di treni che sono già stati soppressi"; Google Maps "fa vedere corse cancellate" ([Reviews · Trenord · UpdateBuriedTheFavouriteStationBoard](Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md), [Reviews · GoogleMaps · TransitResultsOutOfDate](Insights/Reviews-GoogleMaps/Reviews-GoogleMaps-TransitResultsOutOfDate-Low.md)) | The outcome sought. The full Trenord review mentions the lost refund, but that sentence is not in the note. |

## Count

| | Number |
|---|---|
| Features read | 25 |
| Stories written | 21, one per feature |
| Features split | 0 — no feature needed two stories |
| Back on the list, value not traced | 4 (F6, F15, F23, F24) |
