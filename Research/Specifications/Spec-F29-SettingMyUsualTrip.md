# Spec F29 · Setting my usual trip

Specification written under the rules of [PromptSpec_Instructions.md](PromptSpec_Instructions.md). **[untraced]** marks what no source supports (R8.3); every such mark is in [Open questions](#open-questions) (R8.4).

**Outside family N, added at your request (2026-11-18).** F29 is not in the reduced feature set of [ConceptDocument.md](../ConceptDocument.md), so R1.1 and R1.2 do not apply and it has no concepts to cover. It specifies what F2-R1 and F4-R1 need: the usual trip the product follows. It covers only **setting** the usual trip, in two ways: set by the rider by hand, or learned from how the rider travels (position, or validated tickets). The two ways come from your request, not from the research; where no note supports them they are marked **[untraced]**. The backups of F29 ("the other ways I already know") are left out (Open question 1).

## Header

| Field | Value |
|---|---|
| Feature | F29 · My usual trip, set once, with its backups — "Knows the commuter's usual trip, days and hours in both directions, and the backups they already know; tells them only what touches that trip" ([Features.md](../Features.md)) |
| Family | none — outside N |
| Concepts covered | none |
| Part covered | Setting the usual trip: by hand, or learned from position or validated tickets |
| Used by | [Spec-F2-ConnectionCheck.md](Spec-F2-ConnectionCheck.md) (F2-R1, E8) · [Spec-F4-OtherWayHomeDuringADisruption.md](Spec-F4-OtherWayHomeDuringADisruption.md) (F4-R1, F4-R3) |

### Story served

As **the Garbagnate passante rider home for the son's dinner**, on **every travel day, before and during my usual trip from home to the office and back, at the hours I always travel**, I want **the service to know my usual trip, my hours and the other ways I already know, and to tell me only what touches that trip, with my backup ready when the usual way breaks (a train late or cancelled, a connection lost)**, so that **I can switch to my backup while it can still be taken, instead of finding out on the platform when it is too late**.

- Story file: [Story-F29-MyUsualTripWithItsBackups.md](../UserStories/Story-F29-MyUsualTripWithItsBackups.md) · line in [UserStories.md](../UserStories.md).
- Quotes:
  - "a tool that knows the usual time of the trip and speaks first" ([C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md));
  - "The problem is knowing in time" ([C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md));
  - "era tardi per fare il tragitto per prendere la metro e andare a Cadorna" ([C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md)).
- Touchpoints ([Features.md](../Features.md), F29):
  - [#1](../Touchpoint.md#q1) Checking the operator app before leaving — "spesso io la mattina mentre faccio colazione guardo il tragitto del treno" ([C1 · ChecksTrainAtBreakfastNoPlanner](../Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md)).
  - [#22](../Touchpoint.md#q22) No notification from any app — "Asked if any app sends alerts, C2 answers no, none of them" ([C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md)).
  - [#25](../Touchpoint.md#q25) Checking the Trenord app on the metro to choose the station for the train home — "almeno sono sicuro che quello è in orario, sempre controllando con l'app" ([C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md)).
  - [#30](../Touchpoint.md#q30) Working out an alternative trip from own experience — the trip and its plan B known by heart ([C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md)).
- Other references:
  - The trip "lives in no app"; C2 wants the app to know the exit time (18:15) and start warning at 18:00, because "l'apertura dell'app non è detto che venga fatta per tempo" ([C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md)).
  - "devo uscire tassativamente entro le 18:15 da lavoro" ([C2 · HomeAtElevenAndStrictExitTime](../Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md)).
  - On a normal day C2's phone is only the season pass, "for the train and for the metro" ([C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md)) — the closest trace for the ticket way.
  - Commuters save their station and their stops: "con un clic sulla stazione salvata nei preferiti […] avevo già tutte le informazioni" ([Reviews · Trenord · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md)); "La gestione delle fermate preferite è pessima" ([Reviews · ATMMilano · UpdateHidFavouriteStopsAndWaitingTimes](../Insights/Reviews-ATMMilano/Reviews-ATMMilano-UpdateHidFavouriteStopsAndWaitingTimes-Medium.md)) — the closest trace for the manual way.
  - Days: C4 travels "3 days a week" ([Story-F29](../UserStories/Story-F29-MyUsualTripWithItsBackups.md), "Who"); C3 has "flexible hours" ([Story-F4](../UserStories/Story-F4-OtherWayHomeDuringADisruption.md), "Who").

### Sources (R2.2)

[Features.md](../Features.md) · [UserStories.md](../UserStories.md) · [Story-F29-MyUsualTripWithItsBackups.md](../UserStories/Story-F29-MyUsualTripWithItsBackups.md) · [Touchpoint.md](../Touchpoint.md) · the insight notes linked above · your request of 2026-11-18 (the two ways of setting).

## Requirements

Terms used below:
- **the usual trip**: for each direction (to work, home), the places at each end, the legs in order (line, boarding station, change stations, alighting station, and the train or run when there is one), the days of the week and the hour of departure ([Features.md](../Features.md), F29: "usual trip, days and hours in both directions").
- **a recorded trip**: one trip the product has noted from the rider's position or tickets — its stations, lines, day and times.
- **set by hand** / **learned**: how the usual trip came to be known.

### Set by hand

#### F29-R1 · The rider sets the usual trip

- **Actor:** Rider.
- **Action:** The rider enters one direction of the usual trip: the two ends, the legs, the days and the hour of departure.
- **Response:** The product shows the direction back to the rider as one line of legs, with its days and hour, to check before it is kept.
- **Conditions:** Every leg is a service that exists on the days and at the hour given **[untraced]** (otherwise E7).
- **State change:** That direction is *set by hand*. Lasts until the rider changes or deletes it (F29-R2).
- **Source:** Story F29 ("know my usual trip, my hours"); C2's exit time; the saved stations and stops of the Trenord and ATM reviews.

#### F29-R2 · The rider changes or deletes the usual trip

- **Actor:** Rider.
- **Action:** The rider changes a leg, a day or the hour of a direction, or deletes the direction.
- **Response:** The product shows the changed direction back, as in F29-R1. If deleted, it says that this direction is no longer followed.
- **Conditions:** Always.
- **State change:** The changed direction replaces the old one from the next trip **[untraced]**; a deleted direction is *not set*.
- **Source:** Story F29 ("set once" implies it stays until changed).

### Learned from how the rider travels

#### F29-R3 · The rider allows learning

- **Actor:** Rider.
- **Action:** The rider allows the product to learn the usual trip, choosing from position, from validated tickets, or both.
- **Response:** The product says what it will note (stations, lines, days, times of the trips), that it notes nothing outside travel, and that the rider can stop it at any time. It then starts noting trips.
- **Conditions:** Nothing is noted before the rider allows it. **[untraced]** — no note asks for it; it is required by R6.3 and the privacy of a rider's movements.
- **State change:** Learning is *on* for the ways chosen. Lasts until the rider stops it (F29-R9).
- **Source:** Your request; **[untraced]** in the research.

#### F29-R4 · A trip noted from position

- **Actor:** System (the rider's position).
- **Action:** While learning from position is on, the rider's position moves along a public transport line, from boarding to alighting.
- **Response:** The product notes the trip: lines, stations, day and times. The rider is told nothing.
- **Conditions:** The movement matches a line and its stops **[untraced]**. Position away from public transport is not noted.
- **State change:** One *recorded trip* is added. Kept for a limited time **[untraced]**.
- **Source:** Your request; **[untraced]** in the research.

#### F29-R5 · A trip noted from a validated ticket

- **Actor:** Third party (the operator: a ticket or pass validated by the rider, with its station and time).
- **Action:** While learning from tickets is on, a validation of the rider's ticket or pass arrives.
- **Response:** The product notes the validations of the same journey as one trip: stations, day and times. The rider is told nothing.
- **Conditions:** Validations close enough in time are the same journey **[untraced]**.
- **State change:** One *recorded trip* is added. Kept as in F29-R4.
- **Source:** Your request; C2's phone as "only the season pass, for the train and for the metro" ([C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md)).

#### F29-R6 · The product proposes a usual trip

- **Actor:** System.
- **Action:** Recorded trips repeat: the same legs, in the same direction, on the same days, at about the same hour.
- **Response:** The product proposes this direction to the rider as their usual trip, as one line of legs with days and hour, to confirm, change or refuse.
- **Conditions:** The number of repeats and the spread of hours that count as "usual" are **[untraced]**. No proposal while a direction is *set by hand* for the same ends (E6).
- **State change:** That direction is *proposed*. Lasts until the rider answers (F29-R7) or E5.
- **Source:** Story F29 ("my usual trip, my hours"); your request.

#### F29-R7 · The rider answers the proposal

- **Actor:** Rider.
- **Action:** The rider confirms, changes or refuses the proposed direction.
- **Response:** Confirmed or changed: the product shows the direction back as in F29-R1. Refused: the product says it will not propose the same direction again **[untraced]**.
- **Conditions:** Only a confirmed or changed direction is used (F29-R8).
- **State change:** Confirmed or changed → *learned*, which then behaves as *set by hand* (F29-R2). Refused → *refused*, for that direction. Both last until the rider changes them.
- **Source:** Your request; **[untraced]** in the research.

### Using the usual trip

#### F29-R8 · The usual trip is followed on its days and hours

- **Actor:** System (the clock).
- **Action:** A day and hour of a *set by hand* or *learned* direction come.
- **Response:** Nothing is told by this feature: the direction is handed to F2 and F4, which follow it and speak only when something touches it.
- **Conditions:** The direction is *set by hand* or *learned*. The time before departure when following starts is **[untraced]** (C2: from 18:00 for an 18:15 exit).
- **State change:** That day's trip is *in use*. Lasts until the trip ends or the day's hour has passed with no travel (E1).
- **Source:** Story F29 ("tell me only what touches that trip"); C2's "starts warning at 18:00"; #22.

#### F29-R9 · The rider stops learning

- **Actor:** Rider.
- **Action:** The rider stops learning from position, from tickets, or both.
- **Response:** The product stops noting trips at once, deletes the recorded trips, and says so. Directions already *set by hand* or *learned* are kept.
- **Conditions:** Always.
- **State change:** Learning is *off* for the ways stopped; no *recorded trips* remain for them. Lasts until the rider allows it again.
- **Source:** **[untraced]** — required by F29-R3 and the privacy of a rider's movements.

#### F29-R10 · The usual trip drifts

- **Actor:** System.
- **Action:** While learning is on, recorded trips in one direction keep differing from the usual trip (another leg, day or hour).
- **Response:** The product proposes the new direction as in F29-R6. The old one stays in use until the rider answers.
- **Conditions:** The number of differing trips is **[untraced]**. Trips on the backup way are not counted as a drift (E4).
- **State change:** The new direction is *proposed*; the old one stays *set by hand* or *learned*.
- **Source:** Your request.

## Edge cases

| # | Case (R6.3) | Response | State change | Mark |
|---|---|---|---|---|
| E1 | A usual day with no travel (holiday, illness, working from home; C4 travels 3 days a week) | Nothing is told; the day's trip ends when its hour has passed with no travel noted or validated **[untraced]** | That day: *not in use* | [note] |
| E2 | Data missing or contradictory: gaps in position underground, or position and validations disagree | The trip is noted only from what agrees; a trip with gaps is not used for a proposal | No *recorded trip*, or one marked incomplete | [fixable] |
| E3 | Position unknown, and no validation (a season pass not validated per journey) | Nothing is noted; if no trip can be learned, the product offers to set it by hand (F29-R1) | Learning stays *on*, no records | [note] — C2's pass is shown, not validated |
| E4 | The rider takes the backup on bad days (C4 via Cadorna) | Those trips are not proposed as the usual trip, and not counted as a drift | No change | [fixable] — the product cannot tell a backup from a new habit without backups (Open question 1) |
| E5 | No repeat: the rider has no usual trip (flexible hours, as C3) | No proposal; the product offers to set it by hand | Learning stays *on* | [note] |
| E6 | A direction is *set by hand* and the learned trips differ | The trip set by hand stays; the product proposes the difference once, as F29-R10 | No change | [note] — what the rider sets wins |
| E7 | A leg set by hand does not run on a day or at the hour given | The product says which leg and which day, before keeping the direction | Direction not kept until corrected | [fixable] |
| E8 | The rider sets or confirms the trip while already on it | The direction is followed from the next trip **[untraced]** | *set by hand* / *learned* | [note] |
| E9 | The rider ignores the proposal | Nothing more; the proposal is not repeated more than once **[untraced]** | Stays *proposed* | [note] |

## Error cases

The ways the product can break this specification (R6.5).

| # | Error | Breaks | Mark |
|---|---|---|---|
| X1 | Position or validations are noted before the rider allows it, or after the rider stops it | F29-R3, F29-R9 | [fatal] — the rider's movements are kept without consent |
| X2 | Position is noted away from public transport (at home, at the office) | F29-R4 | [fatal] |
| X3 | A learned trip is used without the rider's confirmation | F29-R7, F29-R8 | [fatal] — F2 and F4 speak about a trip the rider never agreed to |
| X4 | The usual trip is not handed to F2 and F4 on its day and hour | F29-R8 | [fatal] — F2 and F4 stay silent and the rider, trusting them, no longer checks (#22, #25) |
| X5 | A learned trip replaces one set by hand | E6 | [fixable] |
| X6 | The backup is learned as the usual trip | E4 | [fixable] |
| X7 | The trip is followed on a day the rider does not travel, and F2 or F4 speak | F29-R8, E1 | [fixable] |
| X8 | Recorded trips are not deleted when learning stops | F29-R9 | [fatal] |
| X9 | The same proposal comes back after being refused | F29-R7 | [note] |

## States

For each direction of the usual trip:

| State | Entered by | Left by |
|---|---|---|
| *not set* | — ; F29-R2 (deleted) | F29-R1 → *set by hand*; F29-R6 → *proposed* |
| *proposed* | F29-R6, F29-R10 | F29-R7 → *learned* or *refused* |
| *set by hand* | F29-R1, F29-R2 (changed) | F29-R2 → *set by hand* (new) or *not set* |
| *learned* | F29-R7 | F29-R2 → *set by hand* or *not set* |
| *refused* | F29-R7 | The rider sets it by hand (F29-R1) |
| *in use* (that day) | F29-R8 | Trip ends, or E1 |

For learning, per way (position, tickets): *off* → F29-R3 → *on* → F29-R9 → *off*.

## Open questions

1. **The backups.** F29 also knows "the other ways I already know", and F2 needs one (Cadorna). Setting them is close to cut concept 11 (the rider's own rule) and removed concept Q7-8 (fallback set in calm times). Should backups be set here, by hand or learned (E4, X6)?
2. **[untraced] Learning from position or tickets at all.** No participant asks the product to watch where they go; both ways come from your request. C2 and C4 know their trip by heart and might prefer to set it by hand.
3. **[untraced] Consent and deletion** (F29-R3, F29-R9): what is said, and how long recorded trips are kept (F29-R4).
4. **[untraced] Matching a movement to a line** (F29-R4) and **validations to one journey** (F29-R5).
5. **[untraced] What counts as "usual"**: repeats and spread of hours (F29-R6), and differing trips for a drift (F29-R10).
6. **[untraced] Refused proposals** (F29-R7) and **ignored proposals** (E9): asked again or never.
7. **[untraced] When following starts** before the departure hour (F29-R8).
8. **[untraced] When a change takes effect** (F29-R2, E8).
9. **[untraced] A leg that does not run** (F29-R1, E7).
10. **[untraced] A usual day with no travel** (E1): when the product stops waiting.
11. **Validated tickets may not exist for passes** (E3): C2 shows the season pass and does not say it is validated.
12. **The persona.** The story is C4's; the strongest quote is C2's. C3, with flexible hours, may have no usual trip to learn (E5).
