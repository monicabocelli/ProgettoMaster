# Spec F4 · Other way home during a disruption

Specification written under the rules of [PromptSpec_Instructions.md](PromptSpec_Instructions.md). **[untraced]** marks what no source supports (R8.3); every such mark is in [Open questions](#open-questions) (R8.4).

**Moved here from F29, at your request (2026-11-18):** the warnings that the usual train is late or cancelled, and the list of trips that comes with every warning (fastest first, each with its duration, the usual trip always included). F29 now only knows the usual trip ([Spec-F29-SettingMyUsualTrip.md](Spec-F29-SettingMyUsualTrip.md)); F4 speaks when the trip is disrupted; F2 speaks about the connection on the metro before Porta Venezia ([Spec-F2-ConnectionCheck.md](Spec-F2-ConnectionCheck.md)). The order and durations of the list come from your request, not from concept 37.

## Header

| Field | Value |
|---|---|
| Feature | F4 · Alternative with other modes during a disruption — "When trains stop, shows another way home from where the commuter is, including the buses nearby" ([Features.md](../Features.md)) |
| Family | N · Next move ([ConceptDocument.md](../ConceptDocument.md)) |
| Concepts covered | 37, 44 ([ConceptsMerged.md](../ConceptsMerged.md)) |
| Moment | During a disruption of the usual trip: before leaving, at the station or on board. In the story, on a train out of Garibaldi during a line fault, boarded "senza sapere bene cosa fare" |

### Story served

As **the Lissone rider with flexible hours**, in **the moment at Garibaldi, during a line fault, when I get on a train to Monza "senza sapere bene cosa fare"**, I want **to see another way home from where I am, including the buses nearby**, so that **I get off at the right stop for the bus near home instead of being stuck at Monza**.

- Story file: [Story-F4-OtherWayHomeDuringADisruption.md](../UserStories/Story-F4-OtherWayHomeDuringADisruption.md) · line in [UserStories.md](../UserStories.md) · question Q7 in [HowMightWe.md](../HowMightWe.md).
- Quote: "Knowing it, C3 would have got off one stop earlier, at Sesto San Giovanni, and taken a bus that goes near home" ([C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md)).
- Touchpoints:
  - [#40](../Touchpoint.md#q40) Boarding any train going in the right direction, without a plan — "inizio ad avvicinarmi e poi vedo cosa fare" ([C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md)).
  - [#30](../Touchpoint.md#q30) Working out an alternative trip from own experience — "ho capito che la situazione non si sarebbe risolta presto più per esperienza" ([C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md)); C3's plan B via Monza or Sesto San Giovanni ([C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md)); every train home passes through Rho Fiera, "uno snodo imprescindibile" ([C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md)).
  - [#32](../Touchpoint.md#q32) Searching for bus lines outside the centre of Milan — "Vuoto di informazioni sulle linee di autobus fuori Milano" ([C3 · ThreeAppsNeededOutsideMilan](../Insights/Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md)); "sul mondo autobus non so cosa guardare come applicazioni" ([C2 · SixSourcesThatDoNotAgree](../Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md)); a run that "non esisteva (linea Z315)" ([Reviews · Citymapper · RealTimeGapsOutsideBigCities](../Insights/Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md)).
  - [#34](../Touchpoint.md#q34) Boarding a bus outside the station and reading its route in Google Maps — "un pullman a caso" ([C3 · ThreeAppsNeededOutsideMilan](../Insights/Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md)).
  - [#35](../Touchpoint.md#q35) Checking for an alternative route as a last resort — "provo come estrema cosa quello, ma ormai ho abbandonato perché non esistono alternative" ([C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md)).
  - [#41](../Touchpoint.md#q41) Learning that a bus runs near Monza station — ambiguous: the notes and the transcript disagree on who suggested it ([C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md)).
  - [#1](../Touchpoint.md#q1) Checking the operator app before leaving — "vedo se c'è qualche ritardo, così un po' mi regolo anche su cosa fare" ([C1 · ChecksTrainAtBreakfastNoPlanner](../Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md)) — moved from F29.
  - [#22](../Touchpoint.md#q22) No notification from any app — "Asked if any app sends alerts, C2 answers no, none of them" ([C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md)) — moved from F29.
- Other references:
  - What C3 asks for: "se l'app riuscisse a propormi effettivamente il percorso migliore nonostante il disagio, sarebbe ottimale" ([C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md)).
  - The alert was "molto generico", with no times ([C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md)).
  - Stopped lines left out of alternatives: the ATM app "non considera ció nel calcolo di percorsi alternativi" ([Reviews · ATMMilano · WaitingTimesNotReliable](../Insights/Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md)).
  - A tool that "speaks first": C2 wants warnings from 18:00 for an 18:15 exit, because "l'apertura dell'app non è detto che venga fatta per tempo" ([C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md)).
  - The board is trusted more than the app, which "magari ha qualche leggero ritardo di aggiornamento" ([C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md)).

### Sources (R2.2)

[ConceptDocument.md](../ConceptDocument.md) · [ConceptsMerged.md](../ConceptsMerged.md) · [Features.md](../Features.md) · [UserStories.md](../UserStories.md) · [Story-F4-OtherWayHomeDuringADisruption.md](../UserStories/Story-F4-OtherWayHomeDuringADisruption.md) · [Touchpoint.md](../Touchpoint.md) · [Spec-F29-SettingMyUsualTrip.md](Spec-F29-SettingMyUsualTrip.md) · the insight notes linked above · your request of 2026-11-18.

## Requirements

Terms used below:
- **the usual trip**, **the usual train**, **the destination**, **the starting point**: as known by F29, and *in use* on its days and hours ([Spec-F29-SettingMyUsualTrip.md](Spec-F29-SettingMyUsualTrip.md), F29-R9). For C3, the destination is home in Lissone ([Story-F4](../UserStories/Story-F4-OtherWayHomeDuringADisruption.md), "Who").
- **a leg of the usual trip**: the usual train of a learned trip; for a trip set by hand, every leg of the saved trip — train, metro, tram or bus ([Spec-F29](Spec-F29-SettingMyUsualTrip.md), F29-R7). F4-R1 to F4-R3 apply to each leg, with or without tracking.
- **where the rider is**: with tracking on, the rider's position; with tracking off, the position of the current leg's vehicle once the rider has said "I'm on board" ([Spec-F29](Spec-F29-SettingMyUsualTrip.md), F29-R12); otherwise the starting point before leaving, and after that the stop the usual trip reaches at that time by the timetable **[untraced]** (E2).
- **the list of trips**: the trips given with every warning (F4-R5) — the usual trip and 3 other trips by any public transport (trains, metro, trams and buses, including the buses outside Milan; not taxis, car-sharing or lifts, cut concept 38), ordered from the fastest to the slowest, each with its duration.
- **duration**: the time from now until the arrival at the destination, waiting included (your request, 2026-11-18).
- **the last stop for the bus**: the last stop ahead on the rider's train where getting off still leads to a bus to the destination (concept 44).

### F4-R1 · Warning on a line fault

- **Actor:** Third party (the operator — Trenord, ATM or the bus operator: a notice of a fault on the line of a leg of the usual trip).
- **Action:** The notice arrives while the usual trip is *in use*: before leaving, at the station, or on board.
- **Response:** Without the rider having to look, the product warns that the line has a fault, and gives the list of trips (F4-R5).
- **Conditions:** The fault is on the rider's way between where the rider is and the destination.
- **State change:** The trip is *warned, list given*. Lasts until the rider reaches the destination or the disruption ends (E5).
- **Source:** Concept 37; story F4; #40, #30, #32, #22.

### F4-R2 · Warning: a leg of the usual trip is cancelled

- **Actor:** Third party (the operator: a notice that a train, metro, tram or bus run of the usual trip is cancelled, or suppressed on the rider's part of the line).
- **Action:** The notice arrives while the usual trip is *in use*.
- **Response:** Without the rider having to look, the product warns which leg is cancelled, and gives the list of trips (F4-R5).
- **Conditions:** The cancellation touches the part of the leg between the rider's boarding and alighting stops. Not while F2 speaks about the same train (F4-R11).
- **State change:** As F4-R1.
- **Source:** Concept 37; story F29 ("a train […] cancelled"), moved from F29-R11; #22. **[untraced]** for C3: the episode is a line fault only.

### F4-R3 · Warning: a leg of the usual trip is late

- **Actor:** Third party (the operator: the updated time of a train, metro, tram or bus run of the usual trip).
- **Action:** While the usual trip is *in use*, an updated time arrives that shows a leg late.
- **Response:** Without the rider having to look, the product warns which leg is late and by how much, and gives the list of trips (F4-R5). Before the rider leaves the starting point, the warning arrives in time to change how they leave **[untraced]**.
- **Conditions:** The delay is above a threshold, or puts a connection of the usual trip at risk **[untraced]**. The rider is not already on another train (E9). Not while F2 speaks about the same train (F4-R11).
- **State change:** As F4-R1. A new warning is sent only if the delay changes by more than a margin **[untraced]** (E6).
- **Source:** Concept 37 ("an expected delay that puts the connection at risk"); story F29 ("a train late"), moved from F29-R10; #1; #22.

### F4-R4 · Warning on a missed connection

- **Actor:** System.
- **Action:** A connection of the usual trip leaves before the rider can reach it.
- **Response:** The product warns that the connection is lost, and gives the list of trips (F4-R5).
- **Conditions:** The usual trip is *in use* and its legs are known (F29). Not while F2 speaks about the same connection (F4-R11).
- **State change:** As F4-R1.
- **Source:** Concept 37; #30 ("If the train at Garibaldi is lost or very late (one every half hour), C3 takes any train that stops at Monza or Sesto San Giovanni", [C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md)).

### F4-R5 · The list of trips, fastest first

- **Actor:** System.
- **Action:** A warning of F4-R1 to F4-R4 is sent.
- **Response:** With every warning, the product gives the list of trips from where the rider is to the destination. The list:
  - always includes the usual trip: with the late leg (F4-R3), with the next run of the cancelled or missed leg on the usual way (F4-R2, F4-R4), or waiting for the line (F4-R1);
  - adds 3 other trips, including the buses near the stops ahead;
  - is ordered from the fastest to the slowest, so the usual trip can be anywhere in it;
  - shows the duration of each trip: the time from now until the arrival at the destination, waiting included.
- **Conditions:** Every warning. The 3 other trips are the fastest that do not use the disrupted service (F4-R8). If fewer than 3 exist, the list gives those there are (E4). The usual trip keeps its place by duration, even when it is the slowest.
- **State change:** The list is kept for the trip; it changes with F4-R7 and E6.
- **Source:** Your request (moved from F29-R12); concept 37; story F4 ("including the buses nearby"); C3's "il percorso migliore nonostante il disagio".

### F4-R6 · The last stop for the bus

- **Actor:** System.
- **Action:** The rider's train, during the disruption, approaches the last stop for the bus (in the story, Sesto San Giovanni).
- **Response:** The product tells the rider that this is the last stop where getting off still leads to a bus to the destination, and which bus it is. It reaches the rider before the train arrives at that stop **[untraced]**.
- **Conditions:** The trip is *warned, list given*. At least one trip in the list starts with a bus from that stop. Tracking is on, or the rider has said "I'm on board" (F29-R12).
- **State change:** The trip is *last stop given*. The stop is marked as given for this trip.
- **Source:** Concept 44; story F4 ("so that I get off at the right stop for the bus near home"); quote of the story.

### F4-R7 · The list follows where the rider is

- **Actor:** System (where the rider is changes).
- **Action:** The rider's train leaves a stop during the disruption, or the rider gets off.
- **Response:** The product drops the trips that start from the stop just left, and gives the list again from where the rider is now, reordered by the new durations.
- **Conditions:** The trip is *warned, list given* or *last stop given*.
- **State change:** The list on hand is the one from where the rider is. If the last stop for the bus is left behind, the trip goes back to *warned, list given* (E3).
- **Source:** Story F4 ("from where I am"); #40.

### F4-R8 · The list leaves the disrupted service out

- **Actor:** System.
- **Action:** The product works out the other trips of F4-R5.
- **Response:** No other trip uses the faulted line, the cancelled or late leg, or the missed connection.
- **Conditions:** Always. The usual trip is the only one in the list that may use them.
- **State change:** No change.
- **Source:** Concept 37 ("alternative routes"); [Reviews · ATMMilano · WaitingTimesNotReliable](../Insights/Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md).

### F4-R9 · Rider opens the list

- **Actor:** Rider (the Lissone rider with flexible hours).
- **Action:** The rider opens the product during the disruption.
- **Response:** The product shows the list of trips from where the rider is now, and the last stop for the bus if it is still ahead.
- **Conditions:** The trip is *warned, list given* or *last stop given*.
- **State change:** No change.
- **Source:** Story F4; [C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) (the red banner "was seen because C3 opened the app").

### F4-R10 · Nothing while the usual trip runs

- **Actor:** System.
- **Action:** While the usual trip is *in use*, every leg of the usual trip is on time or late below the threshold of F4-R3, and no fault or cancellation touches the trip.
- **Response:** Nothing.
- **Conditions:** Every update while the trip is *in use*.
- **State change:** No change.
- **Source:** Story F29 ("tell me only what touches that trip"), moved from F29-R13.

### F4-R11 · One voice with F2

- **Actor:** System.
- **Action:** A delay, cancellation or missed connection touches the passante at Porta Venezia while F2 follows the trip on the metro, before its decision point ([Spec-F2-ConnectionCheck.md](Spec-F2-ConnectionCheck.md), F2-R10).
- **Response:** F4 sends nothing: F2 speaks. If F2 has no move to give (F2, E4), F2's warning carries the list of trips of F4-R5.
- **Conditions:** Until F2 closes at Porta Venezia (F2-R9); after that, F4 speaks on any disruption that is left.
- **State change:** No change for F4.
- **Source:** Your request (F2, F4 and F29 are complementary).

## Edge cases

| # | Case (R6.3) | Response | State change | Mark |
|---|---|---|---|---|
| E1 | The fault notice gives no times ("molto generico"), bus times outside Milan are missing, or app and board disagree ([C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md)) | The list is given with the times that are known; a trip with a leg of unknown time goes last, shown as such, and the product says the times may not be up to date **[untraced]** | No change | [note] — the product does not estimate the fault's length (removed concept Q7-2; cut concept 39) |
| E2 | Tracking is off, or the position is unknown | If the rider has said "I'm on board" (F29-R12), the list is given from where the vehicle of the current leg is, and the last stop for the bus can be given. Otherwise the list is given from the starting point before leaving, and after that from the stop the usual trip reaches by the timetable; the product says which stop that is **[untraced]**, and gives no last stop for the bus | No change | [fixable] |
| E3 | The last stop for the bus has already been passed when the disruption is known | No last stop is given; the list starts from the next stop (in the story, Monza) | *warned, list given* | [note] |
| E4 | Fewer than 3 other trips exist, or none (#35: "non esistono alternative") | The list gives the other trips there are, and says so; with none, the warning comes with the usual trip alone, saying no other trip by public transport is available | *warned, list given*, or *warned, usual trip only* | [fixable] — what C2 had to find out alone |
| E5 | The disruption ends: the fault is cleared, the delay shrinks under the threshold, or the cancellation is withdrawn | The product says the usual trip runs again as planned and drops the list **[untraced]** | *in use* (F29) | [fixable] |
| E6 | The delay grows, or a trip in the list stops running or its run does not exist | The list is given again, reordered by the new durations, saying what changed **[untraced]** | *warned, list given*, new list | [fixable] |
| E7 | The rider ignores the last stop and stays on the train | Nothing more about that stop; F4-R7 gives the list from the next stops | *warned, list given* | [note] — C3 stayed on to Monza "because the train is faster than the bus" |
| E8 | The rider gets off at a stop that is not on a trip of the list | The list from that stop (F4-R7) | No change | [note] |
| E9 | The rider is already on another train today (an earlier one, or one from the list) | No warning about the usual train | No change | [fixable] — needs tracking on |
| E10 | The usual train is cancelled and no other train runs on the usual way that day | The usual trip is shown at the bottom of the list as not available today, with no duration **[untraced]** | *warned, list given* | [note] |
| E11 | Two trips have the same duration | Ordered by fewer changes **[untraced]** | No change | [note] |
| E12 | The rider ignores the warning and waits for the usual train | Nothing more, unless the delay changes (E6) | No change | [note] |

## Error cases

The ways the product can break this specification (R6.5).

| # | Error | Breaks | Mark |
|---|---|---|---|
| X1 | A bus is given that does not run at that hour, or a run that does not exist (Z315, [Citymapper reviews](../Insights/Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md)) | F4-R5, F4-R6 | [fatal] — the rider gets off the train for a bus that never comes |
| X2 | The last stop is given after the train has left it | F4-R6 (timing) | [fatal] — it repeats C3's "one stop too late" |
| X3 | An other trip uses the faulted line, the cancelled or late train, or the missed connection | F4-R8 | [fatal] |
| X4 | The buses outside Milan are left out, and only trains are given | F4-R5 ("including the buses near the stops ahead") | [fatal] — the rider is stuck at Monza, as today |
| X5 | No warning while a leg of the usual trip (train, metro, tram or bus) is late or cancelled, or the line has a fault | F4-R1 to F4-R3 | [fatal] — a rider who trusts the product no longer checks the app (#1, #25) |
| X6 | The warning arrives after the rider has left, or on the platform | F4-R3 (timing) | [fatal] — "era tardi per fare il tragitto" |
| X7 | The list is not ordered by duration, or a duration is wrong, so the rider leaves the usual trip for a slower one | F4-R5 | [fatal] — the rider gets home later than with no product |
| X8 | The usual trip is missing from the list | F4-R5 | [fixable] — the rider cannot compare with waiting |
| X9 | A warning comes with no list | F4-R5 | [fixable] |
| X17 | The list gives fewer than 3 other trips while more exist, or more than 3 | F4-R5 | [fixable] |
| X18 | A duration leaves out the waiting, so a trip that leaves later looks faster | F4-R5 | [fatal] — the order sends the rider to a slower trip |
| X10 | The list starts from a stop already left | F4-R7 | [fixable] |
| X11 | No message arrives until the rider opens the product | F4-R1 to F4-R4 ("without the rider having to look") | [fixable] |
| X12 | A warning is sent while the usual trip runs | F4-R10 | [fixable] |
| X13 | F2 and F4 both speak about the same train before Porta Venezia | F4-R11 | [fixable] |
| X14 | The trips end at a station far from the destination | F4-R5 (destination) | [note] — ways ending near home, not at a station, are cut concept 47 |
| X15 | The same warning is sent more than once for the same delay | F4-R3 | [note] |
| X16 | A trip needs a ticket the rider does not have | F4-R5 | [note] — the ticket is cut concept 41; the Monza buses are in C3's integrated ticket ([C3 · ThreeAppsNeededOutsideMilan](../Insights/Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md)) |

## States

| State | Entered by | Left by |
|---|---|---|
| *in use* (F29) | F29-R9, E5 | F4-R1 to F4-R4 → *warned, list given*; E4 → *warned, usual trip only*; destination reached → *closed* |
| *warned, list given* | F4-R1 to F4-R4, E3, E6, E7 | F4-R6 → *last stop given*; E5 → *in use*; destination reached → *closed* |
| *last stop given* | F4-R6 | F4-R7 (stop left behind, or rider gets off) → *warned, list given*; E5 → *in use* |
| *warned, usual trip only* | E4 | An other trip becomes available → *warned, list given*; E5 → *in use* |
| *closed* | Destination reached | Next usual day |

## Open questions

1. **How the usual trip is known** (F4-R1 to F4-R4): specified in [Spec-F29-SettingMyUsualTrip.md](Spec-F29-SettingMyUsualTrip.md), a feature outside family N. **[untraced]** for a trip that is not the usual one.
2. **[untraced] The margins**: before the last stop for the bus (F4-R6), and before the rider leaves the starting point (F4-R3).
3. **[untraced] The delay threshold** for a warning, and **the margin for a new one** (F4-R3). C3 does not worry "finché intorno ai 10 minuti di ritardo" ([C3 · ChecksTrainPositionBeforeLeaving](../Insights/Interview-C3/Interview-C3-ChecksTrainPositionBeforeLeaving-Medium.md)) — one rider, in the morning.
4. **[untraced] F4-R2 and F4-R3 for this rider.** Concept 37 covers expected delays, missed connections, suppressed trains and line faults; C3's episode is a line fault only ([ConceptDocument.md](../ConceptDocument.md), "Where the material is thin").
5. **[untraced] Where the rider is with tracking off** (E2), and **how missing or out-of-date times are shown** (E1).
6. **[untraced] Telling the rider the trip runs again** (E5) and **what changed in a new list** (E6): no source asks for it.
7. **The list by duration** (F4-R5): duration (from now until arrival, waiting included) and the size (3 other trips plus the usual one) are set by your request. Ordering the usual trip against the others by time is close to cut concepts 53 and 55 and removed concept Q3-7; it is kept at your request.
8. **[untraced] How ties are ordered** (E11), and **the usual trip when nothing runs** (E10).
9. **How much of the bus to give** at the last stop (F4-R6): naming the bus is part of the trip; its next departure before Sesto is close to cut concept 46.
10. **The destination: home or the home station.** The story says "a bus that goes near home"; ways ending near home, not at a station, are cut concept 47.
11. **F4's moment leans on one note.** #40 has one Medium-confidence note; the "so that" leans on one sentence of another (C3 · GenericRedBannerNoTimes). #41 is ambiguous on who suggested the bus.
12. **[untraced] The move itself.** The story asks to *see* another way home; the last stop (concept 44) goes one step further, on the brief's "what to do instead".
