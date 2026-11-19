# Spec F29 · My usual trip

Specification written under the rules of [PromptSpec_Instructions.md](PromptSpec_Instructions.md). **[untraced]** marks what no source supports (R8.3); every such mark is in [Open questions](#open-questions) (R8.4).

**Outside family N, added at your request (2026-11-18).** F29 is not in the reduced feature set of [ConceptDocument.md](../ConceptDocument.md), so R1.1 and R1.2 do not apply and it has no concepts to cover.

**The point of this feature:** once the rider allows position tracking, the product learns the rider's usual trip — days, hours, starting point and destination, and the usual train — and follows it on its days and hours. Setting the usual trip **by hand** is the secondary way: for riders who do not allow tracking, have no regular pattern, or want to correct what was learned. The two ways come from your request; where no note supports them they are marked **[untraced]**.

**F29 knows the trip; F2 and F4 speak.** The three features are complementary. The warnings that the usual train is late or cancelled, and the list of trips that comes with them, were moved to [Spec-F4-OtherWayHomeDuringADisruption.md](Spec-F4-OtherWayHomeDuringADisruption.md) (F4-R1 to F4-R5, F4-R10). The connection on the metro before Porta Venezia is [Spec-F2-ConnectionCheck.md](Spec-F2-ConnectionCheck.md). F2-R10 and F4-R11 say which one speaks when both could.

## Header

| Field | Value |
|---|---|
| Feature | F29 · My usual trip, set once, with its backups — "Knows the commuter's usual trip, days and hours in both directions, and the backups they already know; tells them only what touches that trip, with the backup, when a train is late or cancelled or a connection is lost" ([Features.md](../Features.md)) |
| Family | none — outside N |
| Concepts covered | none |
| Ways of setting | Main: learned from position, after the rider allows tracking. Secondary: set by hand |
| Used by | [Spec-F2-ConnectionCheck.md](Spec-F2-ConnectionCheck.md) (F2-R1, E8) · [Spec-F4-OtherWayHomeDuringADisruption.md](Spec-F4-OtherWayHomeDuringADisruption.md) (F4-R1 to F4-R4, F4-R10) |

### Story served

As **the Garbagnate passante rider home for the son's dinner**, on **every travel day, before and during my usual trip from home to the office and back, at the hours I always travel**, I want **the service to know my usual trip, my hours and the other ways I already know, and to tell me only what touches that trip, with my backup ready when the usual way breaks (a train late or cancelled, a connection lost)**, so that **I can switch to my backup while it can still be taken, instead of finding out on the platform when it is too late**.

The part "tell me only what touches that trip, with my backup ready" is served by F4 and F2; this specification serves "the service to know my usual trip, my hours".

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
  - Commuters save their train: Treninoo "follows a train, saved as a favourite or searched by its number, not a trip"; favourite trains make "the status of the usual train quick to reach" ([CompetitiveAnalysis · Treninoo · FollowsATrainOnlyWhenOpened](../Insights/CompetitiveAnalysis-Treninoo/CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md)); [#44](../Touchpoint.md#q44) opening the favourite station's board "per sapere se il treno che devo prendere è in orario" — the model for saving a trip by hand. Treninoo saves one train; F29 saves the whole trip, with its other modes (your request).
  - Commuters save their station and stops to check them at a glance: "con un clic sulla stazione salvata nei preferiti […] avevo già tutte le informazioni" ([Reviews · Trenord · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md)) — the closest trace for setting by hand.
  - Days: C4 travels "3 days a week" ([Story-F29](../UserStories/Story-F29-MyUsualTripWithItsBackups.md), "Who"); C3 has "flexible hours" ([Story-F4](../UserStories/Story-F4-OtherWayHomeDuringADisruption.md), "Who").

### Sources (R2.2)

[Features.md](../Features.md) · [UserStories.md](../UserStories.md) · [Story-F29-MyUsualTripWithItsBackups.md](../UserStories/Story-F29-MyUsualTripWithItsBackups.md) · [Touchpoint.md](../Touchpoint.md) · the insight notes linked above · your request of 2026-11-18.

## Requirements

Terms used below:
- **the usual trip**: one trip the rider makes regularly — to work, home, or anywhere else — with its **days** of the week, its **hour** of departure, its **starting point** and **destination**, and its **usual train** (the train or run the rider takes on it). There is **no limit** on how many usual trips a rider has, learned or set by hand (your request, 2026-11-18).
- **the saved trip**: in a trip set by hand, the trip the rider picked (F29-R7), saved as a favourite with all its **legs** — each with its mode (train, metro, tram, bus), line, boarding and alighting stop, and time. Its trains are the usual train; every leg, of any mode, is watched for warnings. Saving it works as commuters already save a favourite train — Treninoo's favourite trains make "the usual train […] one tap away" ([CompetitiveAnalysis · Treninoo · FollowsATrainOnlyWhenOpened](../Insights/CompetitiveAnalysis-Treninoo/CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md)) — but for the whole trip.
- **a noted trip**: one trip the product has noted from the rider's position: starting point, destination, the trains or lines taken, day and times.
- **learned** / **set by hand**: how the usual trip came to be known.

### Main way: learned from position

#### F29-R1 · The rider allows position tracking

- **Actor:** Rider.
- **Action:** The rider allows the product to follow their position to learn the usual trip.
- **Response:** The product says what it will note (where trips start and end, the trains and lines taken, days and times), that it keeps nothing of the rider's movements outside those trips, and that the rider can stop it at any time. It then starts noting trips.
- **Conditions:** Nothing is noted before the rider allows it. **[untraced]** — no note asks for tracking; consent is required by the privacy of a rider's movements.
- **State change:** Tracking is *on*. Lasts until the rider stops it (F29-R6).
- **Source:** Your request.

#### F29-R2 · A trip is noted

- **Actor:** System (the rider's position).
- **Action:** While tracking is on, the rider's position moves along public transport, from a starting point to a destination.
- **Response:** The product notes the trip: starting point, destination, trains or lines taken, day and times. The rider is told nothing.
- **Conditions:** The movement matches a public transport line and its stops **[untraced]**. Movements with no public transport in them are not noted.
- **State change:** One *noted trip* is added, kept for a limited time **[untraced]**.
- **Source:** Your request; story F29 ("know my usual trip, my hours").

#### F29-R3 · The product proposes the usual trip

- **Actor:** System.
- **Action:** Noted trips repeat: the same starting point and destination, in the same direction, on the same days, at about the same hour.
- **Response:** The product proposes this trip as a usual trip — days, hour, starting point, destination and usual train — to confirm, change or refuse.
- **Conditions:** The number of repeats and the spread of hours that count as "usual" are **[untraced]**. No proposal for a usual trip already *set by hand* (E6).
- **State change:** That trip is *proposed*. Lasts until the rider answers (F29-R4).
- **Source:** Story F29; C2's "a tool that knows the usual time of the trip".

#### F29-R4 · The rider answers the proposal

- **Actor:** Rider.
- **Action:** The rider confirms, changes or refuses the proposed trip.
- **Response:** Confirmed or changed: the product shows the trip back as one line (days, hour, starting point, destination, usual train). Refused: the product says it will not propose the same trip again **[untraced]**.
- **Conditions:** Only a confirmed or changed trip is used (F29-R9).
- **State change:** Confirmed → *learned*; changed → *set by hand*; refused → *refused*. Each lasts until the rider changes it.
- **Source:** Your request.

#### F29-R5 · The usual trip drifts

- **Actor:** System.
- **Action:** While tracking is on, noted trips keep differing from a usual trip (another day, hour, starting point, destination or train).
- **Response:** The product proposes the new trip as in F29-R3. The old one stays in use until the rider answers.
- **Conditions:** The number of differing trips is **[untraced]**. Trips taken from a list of trips given by F4 (F4-R5), or on the Cadorna move of F2 (F2-R5), are not counted (E4).
- **State change:** The new trip is *proposed*; the old one stays *learned* or *set by hand*.
- **Source:** Your request.

#### F29-R6 · The rider switches off position tracking

- **Actor:** Rider.
- **Action:** The rider switches off position tracking, at any time.
- **Response:** The product stops noting trips at once, deletes the noted trips, and says so. Usual trips already *learned* or *set by hand* are kept, and still followed (F29-R9): the rider goes on receiving warnings about every leg saved for the trip — the trains and the other modes (F29-R7). Warnings are not touched: they stay as they are (F29-R10).
- **Conditions:** Always.
- **State change:** Tracking is *off*; no *noted trips* remain. Lasts until the rider switches it on again (F29-R1).
- **Source:** **[untraced]** — required by F29-R1.

### Secondary way: set by hand

#### F29-R7 · The rider sets the usual trip by hand and saves it as a favourite

- **Actor:** Rider.
- **Action:** The rider enters a usual trip — the days, the starting station, the destination, and the hour of departure or the hour of arrival — and picks one of the trips the product shows.
- **Response:** The product shows the trips for that hour, each with its legs and the mode of each (train, metro, tram, bus), lines, stops and times. Once the rider picks one, the product saves it as a favourite with all its legs, and shows it back as one line — days, starting station, each leg with its mode and time, destination — to check before it is kept.
- **Conditions:** Offered when the rider does not allow tracking, when no usual trip can be learned (E3, E5), or to correct a learned one. The rider can save as many trips as they want; there is no limit. The list shows only the trips that leave at exactly the hour of departure given, or arrive at exactly the hour of arrival given (your request, 2026-11-18), and that run on the days given. How many are shown when several match is **[untraced]**. If a leg does not run on one of the days, E7.
- **State change:** That trip is *set by hand*, with its *saved trip*: every leg of it is watched on the days and hours of the trip (F29-R9). Lasts until the rider changes or deletes it (F29-R8).
- **Source:** Story F29; C2's exit time; the saved trains of Treninoo ([CompetitiveAnalysis · Treninoo · FollowsATrainOnlyWhenOpened](../Insights/CompetitiveAnalysis-Treninoo/CompetitiveAnalysis-Treninoo-FollowsATrainOnlyWhenOpened-Low.md)); the saved stations of the Trenord reviews; [#44](../Touchpoint.md#q44); your request (2026-11-18).

#### F29-R8 · The rider changes or deletes the usual trip

- **Actor:** Rider.
- **Action:** The rider changes the days, starting station, destination or hour of a usual trip, picks another trip to save in place of the old one (as F29-R7), or deletes the trip.
- **Response:** The product shows the changed trip back, as in F29-R7. If deleted, it says this trip is no longer followed, and its saved legs are no longer watched.
- **Conditions:** Always, whether the trip was learned or set by hand.
- **State change:** The changed trip is *set by hand* from the next trip **[untraced]**; a deleted one is *not set*.
- **Source:** Story F29 ("set once" implies it stays until changed).

### Following the usual trip

#### F29-R9 · The usual trip is followed on its days and hours

- **Actor:** System (the clock).
- **Action:** A day and hour of a *learned* or *set by hand* usual trip come.
- **Response:** Nothing is told by this feature. The product starts watching the trip — for a learned trip, the usual train and its line; for a *saved trip*, every saved leg, trains and other modes — and hands the trip to F4 (disruptions, from before leaving to the destination) and F2 (the connection on the metro before Porta Venezia).
- **Conditions:** Warnings are *on* (F29-R10) and the product is not *paused* (F29-R13); otherwise the trip is not handed to F2 and F4. Watching starts before the departure hour; how long before is **[untraced]** (C2: from 18:00 for an 18:15 exit).
- **State change:** That day's trip is *in use*. Lasts until the rider reaches the destination, or the hour has passed with no travel (E1).
- **Source:** Story F29 ("tell me only what touches that trip"); C2; #22.

### Switching off warnings

#### F29-R10 · The rider switches off warnings

- **Actor:** Rider.
- **Action:** The rider switches off the warnings and other messages about the usual trip, at any time.
- **Response:** The product says that it will send nothing about the usual trip until warnings are switched on again. From then on, F2 and F4 send nothing: no warning, no move, no list of trips, no message that the trip runs again. Everything already communicated stays visible (F29-R16). Position tracking is not touched: it stays as it is (F29-R6).
- **Conditions:** Always, for all usual trips. A warning already on its way when the rider switches off is not sent.
- **State change:** Warnings are *off*. The usual trip stays *learned* or *set by hand*. Lasts until the rider switches warnings on again (F29-R11).
- **Source:** Your request (2026-11-18).

#### F29-R11 · The rider switches warnings on again

- **Actor:** Rider.
- **Action:** The rider switches the warnings on again.
- **Response:** The product says that warnings are on, and from which trip they start.
- **Conditions:** If the usual trip is *in use* at that moment, it is handed to F2 and F4 at once, and they speak if something touches it **[untraced]** (E11).
- **State change:** Warnings are *on*. Lasts until the rider switches them off (F29-R10).
- **Source:** Your request (2026-11-18).

### "I'm on board"

#### F29-R12 · The rider says "I'm on board"

- **Actor:** Rider.
- **Action:** On a day and hour of the usual trip, the rider says "I'm on board" for a usual trip *set by hand*.
- **Response:** The product confirms, and from then on takes the rider to be on the saved trip: where the rider is becomes the position of the vehicle of the current leg, when its operator gives it (for trains, Trenord), or else the leg's place by the timetable **[untraced]**. F4 gives its lists from there and can give the last stop for the bus ([Spec-F4](Spec-F4-OtherWayHomeDuringADisruption.md), F4-R6, E2).
- **Conditions:** The usual trip is *set by hand*. Saying it is never needed for warnings: without it, the trip is followed from the clock as before (F29-R9). The rider can take it back (E13).
- **State change:** That day's trip is *in use, on board*. Lasts until the last saved leg reaches the destination, or the rider takes it back.
- **Source:** Your request (2026-11-18).

### Pausing, and what stays visible

#### F29-R13 · The rider pauses the product for a period

- **Actor:** Rider.
- **Action:** The rider pauses the product, choosing how long: until a date and hour they set.
- **Response:** The product says until when it is paused. Until then it notes no trip and sends nothing about the usual trip: F2 and F4 stay silent. Everything already communicated stays visible (F29-R16).
- **Conditions:** Always. The choices of period offered are **[untraced]**. Noted trips are kept, not deleted (unlike F29-R6). The switches of tracking and warnings are not changed.
- **State change:** The product is *paused* until the chosen date and hour.
- **Source:** Your request (2026-11-18); a usual day with no travel (E1; C4 travels "3 days a week").

#### F29-R14 · The pause ends

- **Actor:** System (the clock).
- **Action:** The date and hour chosen in F29-R13 come.
- **Response:** The product says the pause is over. Tracking and warnings go back to how the rider had set them before the pause. If the usual trip is *in use* at that moment, it is handed to F2 and F4 at once (as F29-R11).
- **Conditions:** Always.
- **State change:** The product is no longer *paused*.
- **Source:** Your request (2026-11-18).

#### F29-R15 · The rider ends the pause early

- **Actor:** Rider.
- **Action:** The rider ends the pause before the chosen date and hour.
- **Response:** As F29-R14.
- **Conditions:** The product is *paused*.
- **State change:** As F29-R14.
- **Source:** Your request (2026-11-18).

#### F29-R16 · What was communicated stays visible

- **Actor:** Rider.
- **Action:** The rider opens the product after switching off warnings (F29-R10) or during a pause (F29-R13).
- **Response:** The product shows everything it communicated before the switch-off or the pause — warnings, moves, lists of trips — each with the time it was sent, and says it is no longer updated **[untraced]**.
- **Conditions:** Always. Nothing shown is updated while warnings are *off* or the product is *paused*.
- **State change:** No change.
- **Source:** Your request (2026-11-18).

## Edge cases

| # | Case (R6.3) | Response | State change | Mark |
|---|---|---|---|---|
| E1 | A usual day with no travel (holiday, illness, working from home; C4 travels 3 days a week) | With tracking on: once the rider has not left the starting point by the hour, the trip is no longer *in use* and F2 and F4 stay silent **[untraced]**. With tracking off: the trip stays *in use* | That day: *not in use* | [fixable] — with tracking off, the product cannot tell |
| E2 | Position missing or wrong (underground, no signal) | The trip is not noted, or noted as incomplete and not used for a proposal; the usual trip is still followed from the clock | No change | [note] |
| E3 | The rider does not allow tracking | The product offers to set the usual trip by hand (F29-R7) | Tracking *off* | [note] |
| E4 | The rider takes a trip from F4's list, or the Cadorna move of F2 | That trip is not counted as a drift (F29-R5) | No change | [fixable] |
| E5 | No usual trip: the rider has no repeat (flexible hours, as C3) | No proposal; after a time **[untraced]** the product offers to set the trip by hand | Tracking stays *on* | [note] |
| E6 | A usual trip *set by hand* and the noted trips differ | The trip set by hand stays; the product proposes the difference once (F29-R5) | No change | [note] — what the rider sets wins |
| E7 | A leg of the trip picked does not run on one of the days given (e.g. a bus on weekdays only) | The product says which leg and which day, and offers the trips for that day, before keeping the trip | Trip not kept until corrected | [fixable] |
| E8 | The timetable changes and a saved leg no longer exists, or runs at another hour | The product says so and offers the trips now running at about the same hour, to save one in its place (F29-R8) **[untraced]** | *set by hand*, saved trip to replace | [fixable] |
| E17 | No trip leaves at exactly the hour of departure, or arrives at exactly the hour of arrival | The product says that no trip matches that hour, and asks the rider to enter another one; trips at other hours are not shown | Nothing kept until the rider enters a matching hour | [note] |
| E18 | A leg's operator gives no real-time data (some buses outside Milan, [Reviews · Citymapper · RealTimeGapsOutsideBigCities](../Insights/Reviews-Citymapper/Reviews-Citymapper-RealTimeGapsOutsideBigCities-Medium.md)) | That leg is watched for notices of cancellations and disruptions only; the product says, when the trip is saved, that it cannot warn of delays on it **[untraced]** | No change | [note] |
| E19 | Two or more saved trips are *in use* at the same time, or share a leg | Each trip is followed on its own; a disruption on a shared leg is told once, naming the trips it touches **[untraced]** | Each trip *in use* | [note] |
| E9 | The rider sets or confirms the trip while already on it | The usual trip is followed from the next trip **[untraced]** | *set by hand* / *learned* | [note] |
| E10 | The rider switches off warnings, or pauses, during a disruption, after a warning was sent | No more messages: no update of the list, no message that the trip runs again. What was sent stays visible, with its time (F29-R16) | Warnings *off*, or *paused* | [note] — a list kept visible may go out of date |
| E11 | The rider switches warnings on again in the middle of a disrupted trip | F2 or F4 speaks at once on the disruption under way, as if it had just begun **[untraced]** | Warnings *on*; the trip *in use* | [fixable] |
| E12 | Both tracking and warnings are off | The usual trip stays known; nothing is noted and nothing is sent. The product does nothing until the rider switches one of them on | Tracking *off*, warnings *off* | [note] |
| E13 | The rider said "I'm on board" by mistake, or is on another train | The rider takes it back; where the rider is goes back to the clock and the timetable (F4, E2) **[untraced]** | *in use* | [note] |
| E14 | The rider says "I'm on board" on a day or hour that is not of the usual trip | The product asks whether this is the usual trip today; if yes, the trip is *in use, on board* from then **[untraced]** | *in use, on board*, or no change | [note] |
| E15 | The pause ends in the middle of a disrupted trip | F2 or F4 speaks at once on the disruption under way (as E11) | Not *paused*; trip *in use* | [fixable] |
| E16 | The rider switches warnings off during a pause | When the pause ends, warnings stay *off* (F29-R14: back to how the rider set them) | Warnings *off* | [note] |

## Error cases

The ways the product can break this specification (R6.5).

| # | Error | Breaks | Mark |
|---|---|---|---|
| X1 | Position is noted before the rider allows it, or after they stop it | F29-R1, F29-R6 | [fatal] — the rider's movements are kept without consent |
| X2 | Movements outside trips are kept (at home, at the office) | F29-R2 | [fatal] |
| X3 | Noted trips are not deleted when tracking stops | F29-R6 | [fatal] |
| X4 | A learned trip is used without the rider's confirmation | F29-R4 | [fatal] — F2 and F4 speak about a trip the rider never agreed to |
| X5 | The usual trip is not handed to F2 and F4 on its day and hour | F29-R9 | [fatal] — F2 and F4 stay silent and the rider, trusting them, no longer checks (#1, #25) |
| X6 | The trip is *in use* on a day the rider does not travel, and F2 or F4 speak | F29-R9, E1 | [fixable] |
| X7 | A learned trip replaces one set by hand | E6 | [fixable] |
| X8 | A trip from F4's list, or the Cadorna move, is learned as the new usual trip | F29-R5, E4 | [fixable] |
| X9 | A refused proposal comes back | F29-R4 | [note] |
| X10 | A warning or message is sent while warnings are off | F29-R10 | [fixable] — the rider asked for silence |
| X11 | Switching off tracking also switches off warnings, without the rider knowing | F29-R6 | [fatal] — the rider expects warnings, gets none, and no longer checks (#1, #25) |
| X12 | Switching off warnings also switches off tracking, or the reverse switch fails to turn tracking on | F29-R10 | [fixable] |
| X13 | Warnings stay off after the rider switched them on again | F29-R11 | [fatal] — as X11 |
| X14 | Warnings are held back because the rider did not say "I'm on board" | F29-R12 | [fatal] — saying it is never needed for warnings |
| X15 | After "I'm on board", lists still start from the starting point | F29-R12 | [fixable] |
| X16 | "I'm on board" is not offered for a usual trip set by hand | F29-R12 | [fixable] |
| X17 | The pause does not end at the date and hour chosen | F29-R14 | [fatal] — the rider expects warnings back and gets none |
| X18 | A trip is noted or a message sent during the pause | F29-R13 | [fixable] |
| X19 | Messages sent before the switch-off or the pause disappear | F29-R16 | [fixable] |
| X20 | A message kept visible is shown without its time, as if it were current | F29-R16 | [fixable] — the rider may follow a list that is out of date |
| X21 | The product watches a leg other than the one saved (same hour, another run, line or stop) | F29-R7 | [fatal] — warnings are about a vehicle the rider does not take |
| X22 | After a timetable change, the old leg is still watched, or quietly replaced without the rider choosing | E8 | [fixable] |
| X23 | With tracking off, only the trains of the saved trip are watched, not its metro, tram or bus legs | F29-R6, F29-R9 | [fatal] — a cancelled bus leg goes unwarned and the rider is stranded at the change |
| X24 | Only part of the trip picked is saved (e.g. the first leg) | F29-R7 | [fixable] |
| X25 | The rider cannot save another trip because a limit is reached, or an older saved trip is dropped to make room | F29-R7 | [fixable] — there is no limit |
| X26 | The same disruption is told several times, once for each saved trip that shares the leg | E19 | [note] |
| X27 | The list shows trips leaving or arriving at an hour other than the one given | F29-R7 | [fixable] |

## States

For each usual trip (there is no limit on how many):

| State | Entered by | Left by |
|---|---|---|
| *not set* | — ; F29-R8 (deleted) | F29-R3 → *proposed*; F29-R7 → *set by hand* |
| *proposed* | F29-R3, F29-R5, E8 | F29-R4 → *learned*, *set by hand* or *refused* |
| *learned* | F29-R4 | F29-R8 → *set by hand* or *not set* |
| *set by hand* | F29-R4 (changed), F29-R7, F29-R8 | F29-R8 → *set by hand* (new) or *not set* |
| *refused* | F29-R4 | F29-R7 → *set by hand* |

For each day's trip: *in use* (F29-R9) → *in use, on board* (F29-R12; back with E13) → *done* (destination reached); or *in use* → *not in use* (E1). What happens while *in use* is in F2 and F4.

For tracking: *off* → F29-R1 → *on* → F29-R6 → *off*.

For warnings: *on* (at the start) → F29-R10 → *off* → F29-R11 → *on*. The two switches are independent (E12).

For the pause: *not paused* → F29-R13 → *paused* until a date and hour → F29-R14 or F29-R15 → *not paused*, with tracking and warnings as before the pause (E16).

## Open questions

1. **[untraced] Position tracking at all.** No participant asks the product to follow where they go; C2 and C4 know their trip by heart. The main way rests on your request.
2. **The backups.** The story wants "the other ways I already know"; here the other trips are worked out by F4. Should the rider's own backup be set too? Close to cut concept 11 and removed concept Q7-8.
3. **[untraced] Consent, what is said, and how long noted trips are kept** (F29-R1, F29-R2, F29-R6).
4. **[untraced] Matching a movement to a line** (F29-R2).
5. **[untraced] What counts as "usual"**: repeats and spread of hours (F29-R3); differing trips for a drift (F29-R5); time before offering to set by hand (E5).
6. **[untraced] Refused proposals** (F29-R4): asked again or never.
7. **[untraced] When a change takes effect** (F29-R8, E9).
8. **[untraced] Saving the trip** (F29-R7): how many trips are shown when several leave or arrive at exactly the hour given; legs with no real-time data (E18); saved trips that share a leg (E19). Only exact hours are shown, at your request; with no match, the rider enters another hour (E17).
9. **[untraced] A saved leg that does not run** (F29-R7, E7), and **a timetable change** (E8).
10. **[untraced] When watching starts** before the departure hour (F29-R9).
11. **[untraced] A usual day with no travel** (E1): when the product stops waiting, and what to do with tracking off.
12. **[untraced] Warnings back on mid-trip** (E11, E15): whether F2 or F4 speak at once on a disruption already under way.
13. **[untraced] What stays visible** (F29-R16): for how long, and whether it is marked with its time and as no longer updated.
14. **[untraced] The periods offered for a pause** (F29-R13), and whether a pause can cover one usual trip only.
15. **[untraced] "I'm on board"** (F29-R12): taking it back (E13), saying it on another day or hour (E14), and whether it should also be offered for a learned usual trip with tracking off.
16. **The persona.** The story is C4's; the strongest quote is C2's. C3, with flexible hours, may have no usual trip to learn (E5).
