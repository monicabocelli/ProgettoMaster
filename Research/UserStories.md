# User stories

One user story for each feature in the first list of [Features.md](Features.md) (the main table): F1, F2, F3, F4, F5, F6, F9, F13, F14, F15, F23, F26, F27, F28 and F29. The features in the "Set aside" list of Features.md have no story here. The F28 stories are kept apart, in "Set aside" at the end, at your request. The person, the moment and the value come from the notes; each story is followed by its source line: feature · note · quote.
Strength ([strong] / [weak]) is carried over from Features.md.

## Who the stories are about

Only what the notes say about each person.

| persona | from the notes |
|---|---|
| **The Somma Lombardo rider who must leave work by 18:15** (C2) | Regional train to Rho Fiera, metro M1 to Bonola, 3 days a week; handles sensitive data; the evening train is the constraint ("devo uscire tassativamente entro le 18:15") |
| **The Lissone rider with flexible hours** (C3) | Train to Garibaldi, passante to Lancetti, tram or walk; a train every half hour from Garibaldi; flexible hours |
| **The Garbagnate passante rider home for the son's dinner** (C4) | Passante to Porta Venezia, metro M1 to Sesto Marelli, 3 days a week; in the evening, a delay pushes the arrival home up against the son's dinner time |
| **Store reviewers** | People who wrote a review of the app named in the story; the notes say nothing else about them, so the story names only the app and what the review says |

## Stories

**F1 · [strong] Warning about my usual means of transport before I leave**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the minutes before leaving the office for the evening train, before reaching Rho Fiera**, I want **to be told that my usual train is late or cancelled without having to look**, so that **I can decide differently before I reach the station**.
Source: F1 · [C2 · AnnouncementGivesTrainNumberNotConsequence](Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) · "aver saputo prima qual era la motivazione mi avrebbe portato a prendere decisioni diverse"; [C2 · OpensAppsOnlyWhenSomethingLooksWrong](Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) · "l'apertura dell'app non è detto che venga fatta per tempo"

**F2 · [strong] Connection check**
As **the Garbagnate passante rider home for the son's dinner**, in **the minutes on the metro home, before Porta Venezia, while the 17:39 passante may be late**, I want **to know whether the delay still lets me catch the passante**, so that **I can stay on the metro to Cadorna in time, instead of finding out on the platform when it is too late to go back**.
Source: F2 · [C4 · FoundOutOnThePlatformTooLate](Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) · "era tardi per fare il tragitto per prendere la metro e andare a Cadorna"

**F3 · [strong] Next way on after a suppressed means of transport or a missed connection**
As **the Garbagnate passante rider home for the son's dinner**, in **the minutes before Bovisa on the passante, right after the conductor announces that the train stops there**, I want **to see the next train towards Garbagnate and its platform**, so that **I do not have to run between platforms without knowing whether I will make it**.
Source: F3 · [C4 · TenMinutesLateBecameSuppressedTrain](Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md) · "Affrettarsi nel cambiare treno da un binario all'altro senza avere certezza di riuscire a prenderlo"

**F4 · [strong] Alternative with other modes during a disruption**
As **the Lissone rider with flexible hours**, in **the moment at Garibaldi, during a line fault, when I get on a train to Monza "senza sapere bene cosa fare"**, I want **to see another way home from where I am, including the buses nearby**, so that **I get off at the right stop for the bus near home instead of being stuck at Monza**.
Source: F4 · [C3 · GenericRedBannerNoTimes](Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) · "Knowing it, C3 would have got off one stop earlier, at Sesto San Giovanni, and taken a bus that goes near home"

**F5 · [strong] Following the means of transport I am already on**
As **a Citymapper reviewer who takes the train**, in **the moment on a train already moving when I find out it has built up too much delay for the connection**, I want **the app to keep track of the train I am on without me starting anything**, so that **I can look for an alternative, maybe getting off at an intermediate station**.
Source: F5 · [Reviews · Citymapper · CannotReplanOnceOnBoard](Insights/Reviews-Citymapper/Reviews-Citymapper-CannotReplanOnceOnBoard-Low.md) · "di voler quindi cercare un'alternativa, eventualmente scendendo a stazioni intermedie"

**F9 · [strong] Reason and expected length of a delay or disruption**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the evening of a blockage, when I arrive at Rho Fiera and "non c'erano avvisi da nessuna parte"**, I want **to know why the train is late or the line is blocked, and how long it is expected to last**, so that **I can take a different decision, such as asking to be collected, instead of waiting two hours**.
Source: F9 · [C2 · AnnouncementGivesTrainNumberNotConsequence](Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) · "aver saputo prima qual era la motivazione mi avrebbe portato a prendere decisioni diverse"; [C2 · NoAlternativeFoundWaitedTwoHours](Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) · "Knowing about Vanzago, C2 would have considered a bus more seriously, asked to be collected at Rho Fiera, or asked a colleague for a lift"

**F13 · [weak] Crowding on the means of transport I'm going to take**
As **the Lissone rider with flexible hours**, in **the moment on the train to Monza, during a line fault, when I do not know how crowded the platforms ahead are**, I want **to know that the next train is likely too full to board**, so that **I can get off one stop earlier and take the bus from Sesto**.
Source: F13 · [C3 · GenericRedBannerNoTimes](Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) · "non sarei comunque riuscita a salire"; "Knowing it, C3 would have got off one stop earlier, at Sesto San Giovanni, and taken a bus that goes near home"

**F14 · [strong] Obstacles on the change path**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the change at Rho Fiera, while I run from the metro to platform 3 for the evening train**, I want **to know when the escalators or lifts on my change are out of order**, so that **I do not miss the train because the change took longer than I counted**.
Source: F14 · [C2 · HomeAtElevenAndStrictExitTime](Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md) · "None of these is a delay of a service, and each can make C2 miss the train"

**F26 · [strong] Help arranging a lift by car**
As **the Somma Lombardo rider who must leave work by 18:15**, in **the evening of the blockage, stuck at Rho Fiera with no train leaving and no bus I know of**, I want **help arranging a lift by car from where I am**, so that **I can still get home: without the lift, "non sarei più riuscita ad arrivare a casa in nessun modo"**.
Source: F26 · [C2 · HomeAtElevenAndStrictExitTime](Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md) · "non sarei più riuscita ad arrivare a casa in nessun modo"; [C2 · NoAlternativeFoundWaitedTwoHours](Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) · "Knowing about Vanzago, C2 would have considered a bus more seriously, asked to be collected at Rho Fiera, or asked a colleague for a lift"

**F27 · [strong] Planning help for leaving earlier or keeping a buffer**
As **the Garbagnate passante rider home for the son's dinner**, in **the morning of a day in the office, when I choose which train to take**, I want **to know when to leave, or which earlier train to take, to keep a time margin**, so that **I can leave work early and catch evening trains whose delay is usually small, avoiding the trains from 18:00 on**.
Source: F27 · [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) · "C4 takes the 6:48 in the morning and is in the office before 8:00, to leave at 17:00 and catch trains whose delay is usually small"; "The trains from 18:00 on have longer delays"

**F29 · [strong] My usual trip, set once, with its backups** (new feature, added at your request)
As **the Garbagnate passante rider home for the son's dinner**, on **every travel day, before and during my usual trip from home to the office and back, at the hours I always travel**, I want **the service to know my usual trip, my hours and the other ways I already know, and to tell me only what touches that trip, with my backup ready when the usual way breaks (a train late or cancelled, a connection lost)**, so that **I can switch to my backup while it can still be taken, instead of finding out on the platform when it is too late**.
Source: F29 · [C4 · FoundOutOnThePlatformTooLate](Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md) · "era tardi per fare il tragitto per prendere la metro e andare a Cadorna"; [C2 · OpensAppsOnlyWhenSomethingLooksWrong](Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) · "a tool that knows the usual time of the trip and speaks first"

## Back on the list — value not traced

These features stay in the main list of Features.md. They did not become stories, because the notes show the moment but not the outcome the person seeks.

| feature | what the notes show | what is missing |
|---|---|---|
| **F6 · [strong] Updated arrival time at the destination** | C1 on a late train: "sai quando parti … ma non sai quando arrivi"; the experience is "frustrante" ([C1 · WorksOutConnectionInTheHead](Insights/Interview-C1/Interview-C1-WorksOutConnectionInTheHead-Medium.md), [C1 · FortyMinutesLateAndWeeklyDelays](Insights/Interview-C1/Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium.md)) | What C1 would do with the arrival time. "So that I know when I arrive" would only repeat the feature. |
| **F15 · [strong] Season pass ready at once** | C2 at the gates: "Everything else in those apps is in the way: C2 would like to open the app and see the pass immediately" ([C2 · OpensAppsOnlyWhenSomethingLooksWrong](Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md)) | The note gives the annoyance, not the result C2 is after. A quicker change at Rho Fiera would be my inference. |
| **F23 · [weak] Strikes and diversions in the route** | The app "notifica le linee metro ferme ma non considera ció nel calcolo di percorsi alternativi"; with diversions it gives no updated indications ([Reviews · ATMMilano · WaitingTimesNotReliable](Insights/Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md)) | What the reviewers wanted to achieve that day. The reviews end with a request ("Sistemate per cortesia"), not an outcome. |

## Notes on the stories

- **F5's value comes from a note that is no longer in F5's evidence.** The Citymapper review belongs to #17, which is not rated High; F5 now cites only #15. The notes behind #15 (C1, Treninoo reviews) show people following the train, but not what they would do next.
- **F26 and F27 have no touchpoint in Touchpoint.md**, as noted in Features.md. Their stories rest on the interview notes alone.

## Count

| | Number |
|---|---|
| Features in the main list | 15 |
| Stories in the main list | 11, for 11 features (F29 added at your request) |
| Stories set aside | 1, for F28 (where to stand for the change), at your request |
| Back on the list, value not traced | 3 (F6, F15, F23) |
| Stories removed | 11, for the features now in the "Set aside" list of Features.md (F7, F8, F10, F11, F12, F16, F17, F19, F20, F21, F22); the stories of F18 and F25 became the two parts of F28 |

## Set aside

Stories moved out of the main list at your request. F28 is still in the main list of [Features.md](Features.md).

**F28 · [weak] Guidance to the right boarding point: where my train leaves, and where to stand on it for the change** — one story, for the part about where to stand on the train

As **the Lissone rider with flexible hours**, in **the moment on the train to Garibaldi when I choose where to sit before the change to the passante**, I want **to know which part of the train is closest to the way out for my change**, so that **I avoid the crowd at the change**.
Source: F28 · [C3 · EarlierTrainAndDoubleBuffer](Insights/Interview-C3/Interview-C3-EarlierTrainAndDoubleBuffer-Medium.md) · "It is a way to protect the change from the crowd"

F28 joins two features. Only the story for the part about where to stand on the train (C3) is kept; the story for the part about where the train leaves (a Google Maps reviewer) was deleted at your request, so that part of F28 has no story.
