# Spec F4 · Other way home during a disruption

Specification written under the rules of [PromptSpec_Instructions.md](PromptSpec_Instructions.md). **[untraced]** marks what no source supports (R8.3); every such mark is in [Open questions](#open-questions) (R8.4).

## Header

| Field | Value |
|---|---|
| Feature | F4 · Alternative with other modes during a disruption — "When trains stop, shows another way home from where the commuter is, including the buses nearby" ([Features.md](../Features.md)) |
| Family | N · Next move ([ConceptDocument.md](../ConceptDocument.md)) |
| Concepts covered | 37, 44 ([ConceptsMerged.md](../ConceptsMerged.md)) |
| Moment | On a train out of Garibaldi during a line fault, boarded "senza sapere bene cosa fare" |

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
- Other references:
  - What C3 asks for: "se l'app riuscisse a propormi effettivamente il percorso migliore nonostante il disagio, sarebbe ottimale" ([C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md)).
  - The alert was "molto generico", with no times ([C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md)).
  - Stopped lines left out of alternatives: the ATM app "non considera ció nel calcolo di percorsi alternativi" ([Reviews · ATMMilano · WaitingTimesNotReliable](../Insights/Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md)).

### Sources (R2.2)

[ConceptDocument.md](../ConceptDocument.md) · [ConceptsMerged.md](../ConceptsMerged.md) · [Features.md](../Features.md) · [UserStories.md](../UserStories.md) · [Story-F4-OtherWayHomeDuringADisruption.md](../UserStories/Story-F4-OtherWayHomeDuringADisruption.md) · [Touchpoint.md](../Touchpoint.md) · the insight notes linked above.

## Requirements

Terms used below:
- **the destination**: where the rider is going — for C3, home in Lissone ([Story-F4](../UserStories/Story-F4-OtherWayHomeDuringADisruption.md), "Who").
- **other routes**: ways from where the rider is to the destination, using any public transport available — trains, metro, trams and buses, including the buses outside Milan (concept 37). Not taxis, car-sharing or lifts (cut concept 38).
- **the last stop for the bus**: the last stop ahead on the rider's train where getting off still leads to a bus to the destination (concept 44).

### F4-R1 · Other routes on a line fault

- **Actor:** Third party (Trenord: a notice of a fault on the line the rider is travelling).
- **Action:** The notice arrives while the rider is on a train, or at the station, on the way home.
- **Response:** Without the rider having to look, the product gives the other routes from where the rider is to the destination, including the buses near the stops ahead.
- **Conditions:** The fault is on the rider's way to the destination. The rider's destination is that of the usual trip ([Spec-F29-SettingMyUsualTrip.md](Spec-F29-SettingMyUsualTrip.md), F29-R8).
- **State change:** The trip is *disrupted, routes given*. Lasts until the rider reaches the destination or the fault notice ends (E5).
- **Source:** Concept 37; story F4; #40, #30, #32.

### F4-R2 · Other routes on a suppressed train

- **Actor:** Third party (Trenord: a notice that the rider's train is suppressed).
- **Action:** The notice arrives while the rider is on that train or waiting for it.
- **Response:** As F4-R1.
- **Conditions:** The suppression leaves the rider short of the destination.
- **State change:** As F4-R1.
- **Source:** Concept 37. **[untraced]** for this rider: C3's episode is a line fault only.

### F4-R3 · Other routes on a missed connection

- **Actor:** System.
- **Action:** The rider's connection on the way home leaves before the rider can reach it.
- **Response:** As F4-R1.
- **Conditions:** The rider's next leg is known **[untraced]**.
- **State change:** As F4-R1.
- **Source:** Concept 37; #30 ("If the train at Garibaldi is lost or very late (one every half hour), C3 takes any train that stops at Monza or Sesto San Giovanni", [C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md)).

### F4-R4 · Other routes on an expected delay

- **Actor:** Third party (Trenord: the updated time of a train on the rider's way).
- **Action:** An updated time arrives that puts the rider's connection at risk.
- **Response:** As F4-R1.
- **Conditions:** The delay makes the connection unlikely to hold. The threshold is **[untraced]**.
- **State change:** As F4-R1.
- **Source:** Concept 37. **[untraced]** for this rider: C3's episode is a line fault only.

### F4-R5 · The last stop for the bus

- **Actor:** System.
- **Action:** The rider's train, during the disruption, approaches the last stop for the bus (in the story, Sesto San Giovanni).
- **Response:** The product tells the rider that this is the last stop where getting off still leads to a bus to the destination, and which bus it is. It reaches the rider before the train arrives at that stop **[untraced]** (the margin to get ready to get off is not in the research).
- **Conditions:** The trip is *disrupted, routes given*. At least one of the other routes starts with a bus from that stop.
- **State change:** The trip is *last stop given*. The stop is marked as given for this trip.
- **Source:** Concept 44; story F4 ("so that I get off at the right stop for the bus near home"); quote of the story.

### F4-R6 · Routes follow where the rider is

- **Actor:** System (the rider's position changes).
- **Action:** The rider's train leaves a stop during the disruption.
- **Response:** The product drops the routes that start from the stop just left, and gives the routes from where the rider is now.
- **Conditions:** The trip is *disrupted, routes given* or *last stop given*.
- **State change:** The routes on hand are those from the rider's position. If the last stop for the bus is left behind, the trip goes back to *disrupted, routes given* (E3).
- **Source:** Story F4 ("from where I am"); #40.

### F4-R7 · Routes leave the disrupted service out

- **Actor:** System.
- **Action:** The product works out the other routes of F4-R1 to F4-R4.
- **Response:** No route given uses the faulted line, the suppressed train or the missed connection.
- **Conditions:** Always.
- **State change:** No change.
- **Source:** Concept 37 ("alternative routes"); [Reviews · ATMMilano · WaitingTimesNotReliable](../Insights/Reviews-ATMMilano/Reviews-ATMMilano-WaitingTimesNotReliable-Medium.md).

### F4-R8 · Rider opens the routes

- **Actor:** Rider (the Lissone rider with flexible hours).
- **Action:** The rider opens the product during the disruption.
- **Response:** The product shows the other routes from where the rider is now, and the last stop for the bus if it is still ahead.
- **Conditions:** The trip is *disrupted, routes given* or *last stop given*.
- **State change:** No change.
- **Source:** Story F4; [C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) (the red banner "was seen because C3 opened the app").

## Edge cases

| # | Case (R6.3) | Response | State change | Mark |
|---|---|---|---|---|
| E1 | The fault notice gives no times ("molto generico") or the bus times outside Milan are missing | Routes are given with the times that are known; a leg with no known time is shown as such **[untraced]** | No change | [note] — the product does not estimate the fault's length (removed concept Q7-2; cut concept 39) |
| E2 | The rider's position is unknown | Routes are given from the last known stop, and the product says which stop that is **[untraced]** | No change | [fixable] |
| E3 | The last stop for the bus has already been passed when the disruption is known | No last stop is given; the routes start from the next stop (in the story, Monza) | *disrupted, routes given* | [note] |
| E4 | No other route exists (#35: "non esistono alternative") | The product tells the rider that no other route by public transport is available from where they are | *disrupted, no route* | [fixable] — what C2 had to find out alone |
| E5 | The fault ends, or trains start running again, after the routes were given | The product tells the rider the line is running again and drops the routes **[untraced]** | *closed* | [fixable] |
| E6 | A bus of a given route is cancelled, or its run does not exist, after the routes were given | The route is dropped and the others are given again | No change | [fixable] |
| E7 | The rider ignores the last stop and stays on the train | Nothing more about that stop; F4-R6 gives the routes from the next stops | *disrupted, routes given* | [note] — C3 stayed on to Monza "because the train is faster than the bus" |
| E8 | The rider gets off at a stop that is not on a given route | Routes from that stop (F4-R6) | No change | [note] |

## Error cases

The ways the product can break this specification (R6.5).

| # | Error | Breaks | Mark |
|---|---|---|---|
| X1 | A bus is given that does not run at that hour, or a run that does not exist (Z315, [Citymapper reviews](../Insights/Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md)) | F4-R1, F4-R5 | [fatal] — the rider gets off the train for a bus that never comes |
| X2 | The last stop is given after the train has left it | F4-R5 (timing) | [fatal] — it repeats C3's "one stop too late" |
| X3 | A route uses the faulted line or the suppressed train | F4-R7 | [fatal] |
| X4 | The buses outside Milan are left out, and only trains are given | F4-R1 ("including the buses nearby") | [fatal] — the rider is stuck at Monza, as today |
| X5 | Routes start from a stop already left | F4-R6 | [fixable] |
| X6 | The routes end at a station far from the destination | F4-R1 (destination) | [note] — ways ending near home, not at a station, are cut concept 47 |
| X7 | No message arrives until the rider opens the product | F4-R1 ("without the rider having to look") | [fixable] |
| X8 | A route needs a ticket the rider does not have | F4-R1 | [note] — the ticket is cut concept 41; the Monza buses are in C3's integrated ticket ([C3 · ThreeAppsNeededOutsideMilan](../Insights/Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md)) |

## States

| State | Entered by | Left by |
|---|---|---|
| *undisturbed* | — | F4-R1 to F4-R4 → *disrupted, routes given*; E4 → *disrupted, no route* |
| *disrupted, routes given* | F4-R1 to F4-R4, E3, E7 | F4-R5 → *last stop given*; E4 → *disrupted, no route*; E5 or destination reached → *closed* |
| *last stop given* | F4-R5 | F4-R6 (stop left behind) → *disrupted, routes given*; rider gets off → *disrupted, routes given* from that stop; E5 → *closed* |
| *disrupted, no route* | E4 | A route becomes available → *disrupted, routes given*; E5 → *closed* |
| *closed* | E5, destination reached | Next trip |

## Open questions

1. **How the destination and the next leg are known** (F4-R1, F4-R3): for the usual trip, specified in [Spec-F29-SettingMyUsualTrip.md](Spec-F29-SettingMyUsualTrip.md), a feature outside family N. **[untraced]** for any other trip.
2. **[untraced] The margin** before the last stop for the bus (F4-R5).
3. **[untraced] The delay threshold** that puts a connection at risk (F4-R4).
4. **[untraced] F4-R2 and F4-R4 for this rider.** Concept 37 covers expected delays, missed connections, suppressed trains and line faults; C3's episode is a line fault only ([ConceptDocument.md](../ConceptDocument.md), "Where the material is thin").
5. **[untraced] How missing times are shown** (E1) and **the last known stop** (E2).
6. **[untraced] Telling the rider the line runs again** (E5): no source asks for it.
7. **How many routes, and in what order.** The research does not say; "il percorso migliore" (C3) suggests one, concept 37 says routes. Comparing them against waiting is cut concept 55.
8. **How much of the bus to give** at the last stop (F4-R5): naming the bus is part of the route; its next departure before Sesto is close to cut concept 46.
9. **The destination: home or the home station.** The story says "a bus that goes near home"; ways ending near home, not at a station, are cut concept 47.
10. **F4's moment leans on one note.** #40 has one Medium-confidence note; the "so that" leans on one sentence of another (C3 · GenericRedBannerNoTimes). #41 is ambiguous on who suggested the bus.
11. **[untraced] The move itself.** The story asks to *see* another way home; the last stop (concept 44) goes one step further, on the brief's "what to do instead".
