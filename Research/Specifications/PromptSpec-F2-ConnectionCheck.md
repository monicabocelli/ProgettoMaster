# Spec F2 · Connection check

Specification written under the rules of [PromptSpec_Instructions.md](PromptSpec_Instructions.md). **[untraced]** marks what no source supports (R8.3); every such mark is in [Open questions](#open-questions) (R8.4).

## Header

| Field | Value |
|---|---|
| Feature | F2 · Connection check — "Says whether the current delay still lets the commuter catch their next connection" ([Features.md](../Features.md)) |
| Family | N · Next move ([ConceptDocument.md](../ConceptDocument.md)) |
| Concepts covered | 1, 2, 5, 6 ([ConceptsMerged.md](../ConceptsMerged.md)) |
| Moment | On the metro home, before Porta Venezia, while the choice between Porta Venezia and Cadorna is still open |

### Story served

As **the Garbagnate passante rider home for the son's dinner**, in **the minutes on the metro home, before Porta Venezia, while the 17:39 passante may be late**, I want **to know whether the delay still lets me catch the passante**, so that **I can stay on the metro to Cadorna in time, instead of finding out on the platform when it is too late to go back**.

- Story file: [Story-F2-ConnectionCheck.md](../UserStories/Story-F2-ConnectionCheck.md) · line in [UserStories.md](../UserStories.md) · question Q3 in [HowMightWe.md](../HowMightWe.md).
- Quote: "era tardi per fare il tragitto per prendere la metro e andare a Cadorna" ([C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md)).
- Touchpoints:
  - [#25](../Touchpoint.md#q25) Checking the Trenord app on the metro to choose the station for the train home — "almeno sono sicuro che quello è in orario, sempre controllando con l'app" ([C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md)).
  - [#24](../Touchpoint.md#q24) Working out in the head whether there is time to catch the connection — "ci avrei messo troppo tempo" ([C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md)); "un bel po' al pelo" ([C1 · WorksOutConnectionInTheHead](../Insights/Interview-C1/Interview-C1-WorksOutConnectionInTheHead-Medium.md)); "un conto a mente" ([C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md)).
- Other references:
  - Nothing follows the trip: "Non viene monitorato il percorso" (same note).
  - From Cadorna "a train runs every half hour and is usually more punctual" ([C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md)).
  - The board is trusted more than the app, which "magari ha qualche leggero ritardo di aggiornamento" ([C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md)).

### Sources (R2.2)

[ConceptDocument.md](../ConceptDocument.md) · [ConceptsMerged.md](../ConceptsMerged.md) · [Features.md](../Features.md) · [UserStories.md](../UserStories.md) · [Story-F2-ConnectionCheck.md](../UserStories/Story-F2-ConnectionCheck.md) · [Touchpoint.md](../Touchpoint.md) · the insight notes linked above.

## Requirements

Terms used below:
- **the trip**: the rider's way home — metro M1 to Porta Venezia, the 17:39 passante to Garbagnate, with Cadorna and the next train from there as the other way ([Story-F2](../UserStories/Story-F2-ConnectionCheck.md), "Who"; [C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md)).
- **the connection holds**: the rider can reach the passante platform at Porta Venezia before the passante leaves it.
- **the decision point**: the metro reaching Porta Venezia; after it, staying on to Cadorna is no longer a choice ([C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md): "the choice between the two routes closes when C4 gets off the metro at Porta Venezia").

### F2-R1 · Following the trip

- **Actor:** System.
- **Action:** The rider's metro home leaves the first station of the trip before Porta Venezia.
- **Response:** The product starts checking whether the connection holds. The rider is told nothing yet.
- **Conditions:** The trip is the rider's usual trip, set as in [Spec-F29-SettingMyUsualTrip.md](Spec-F29-SettingMyUsualTrip.md) (F29-R9). It applies only on the evening trip home.
- **State change:** The trip is *followed*. Lasts until the decision point is passed (F2-R9).
- **Source:** "Non viene monitorato il percorso" ([C4 · FoundOutOnThePlatformTooLate](../Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md)); #25.

### F2-R2 · Warning from the train's updated time

- **Actor:** Third party (Trenord: the updated departure time of the 17:39 passante from Porta Venezia).
- **Action:** A new departure time for the passante at Porta Venezia arrives while the trip is followed and the metro is before Porta Venezia.
- **Response:** If the connection no longer holds, the product warns the rider that the 17:39 passante cannot be caught at Porta Venezia, without the rider having to look. The warning reaches the rider before the metro reaches the station before Porta Venezia **[untraced]** (the margin needed to read it and decide is not in the research).
- **Conditions:** The rider's expected arrival on the passante platform is later than the passante's updated departure. The walking time from the metro to the passante platform at Porta Venezia is **[untraced]**.
- **State change:** The trip is *at risk*; the warning is marked as sent for this trip. Lasts for the trip.
- **Source:** Concept 2; story F2; #25.

### F2-R3 · Warning from the rider's position

- **Actor:** System (the rider's position on the metro changes).
- **Action:** The rider's metro reaches a station, or is held between stations, before Porta Venezia.
- **Response:** If, from where the rider is now, the connection no longer holds, the product warns the rider that the 17:39 passante cannot be caught at Porta Venezia. Same timing as F2-R2.
- **Conditions:** The time the metro still needs to reach Porta Venezia, plus the walk to the passante platform, ends after the passante leaves. Both times are **[untraced]**.
- **State change:** As F2-R2. If the warning is already sent, no second warning (R7.4: no change).
- **Source:** Concept 1; story F2.

### F2-R4 · Nothing while the connection holds

- **Actor:** System.
- **Action:** A check of F2-R2 or F2-R3 finds that the connection holds with no risk of F2-R6 or F2-R7.
- **Response:** Nothing. The rider is not told.
- **Conditions:** Every check while the trip is followed.
- **State change:** No change: the trip stays *followed*.
- **Source:** Story F2 (the rider wants to know *whether* the delay still lets them catch the passante); [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md): "la volta che ho rischiato, il treno era in ritardo e quindi non l'ho perso" — a delay is not always bad news.

### F2-R5 · The move: stay on to Cadorna

- **Actor:** System.
- **Action:** The warning of F2-R2 or F2-R3 is sent.
- **Response:** With the warning, the product suggests staying on the metro to Cadorna and gives the next train from Cadorna.
- **Conditions:** The train from Cadorna is not announced as cancelled or suppressed **[untraced]** (otherwise see edge case E4).
- **State change:** The trip is *move suggested: Cadorna*. Lasts until the decision point is passed.
- **Source:** Story F2 ("so that I can stay on the metro to Cadorna in time"); [ConceptDocument.md](../ConceptDocument.md), "The concept".

### F2-R6 · The move when the connection is tight

- **Actor:** System.
- **Action:** A check of F2-R2 or F2-R3 finds that the connection holds only if the rider runs to the platform.
- **Response:** The product suggests staying on the metro to Cadorna, to avoid running for the train at Porta Venezia, and gives the train from Cadorna.
- **Conditions:** The margin under which a connection counts as "only by running" is **[untraced]**.
- **State change:** The trip is *move suggested: Cadorna (tight)*. Lasts until the decision point is passed.
- **Source:** Concept 5. **[untraced]** "a calmer journey" leans on no quote ([ConceptDocument.md](../ConceptDocument.md), "Where the material is thin").

### F2-R7 · The move when the train is overcrowded

- **Actor:** Third party (the operator's information on how full the passante is).
- **Action:** Information arrives, while the trip is followed, that the passante is overcrowded.
- **Response:** The product suggests staying on the metro to Cadorna, because there is a risk of not catching the passante from Porta Venezia, and gives the train from Cadorna.
- **Conditions:** The level of crowding that makes boarding at risk is **[untraced]**.
- **State change:** The trip is *move suggested: Cadorna (crowding)*. Lasts until the decision point is passed.
- **Source:** Concept 6; #24 ("the number of people on board", [C4 · TenMinutesLateBecameSuppressedTrain](../Insights/Interview-C4/Interview-C4-TenMinutesLateBecameSuppressedTrain-High.md)).

### F2-R8 · The move when the way to the platform has problems

- **Actor:** Third party (the operator's notices of service problems at Porta Venezia, such as escalators or lifts out of order).
- **Action:** A notice arrives, while the trip is followed, of a problem on the way from the metro to the passante platform at Porta Venezia.
- **Response:** The product suggests staying on the metro to Cadorna, because the problem puts the connection at risk, and gives the train from Cadorna.
- **Conditions:** The problem lengthens the walk so that the connection no longer holds or becomes tight (F2-R6). How much each problem lengthens the walk is **[untraced]**.
- **State change:** The trip is *move suggested: Cadorna (way to the platform)*. Lasts until the decision point is passed.
- **Source:** Concept 6; #24 ("the stairs because escalators and lifts are out of order", [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md)).

### F2-R9 · Stopping at the decision point

- **Actor:** System.
- **Action:** The metro leaves Porta Venezia with the rider on board, or the rider gets off at Porta Venezia.
- **Response:** Nothing is sent. Any suggestion of Cadorna not yet sent is dropped.
- **Conditions:** Always, once the decision point is passed.
- **State change:** The trip is *closed* for F2. Lasts for the trip.
- **Source:** [C4 · KnowsTheAlternativesNeedsThemEarlier](../Insights/Interview-C4/Interview-C4-KnowsTheAlternativesNeedsThemEarlier-High.md): "After that point an alternative offered by a tool would have had nothing to propose".

### F2-R10 · One voice with F4

- **Actor:** System.
- **Action:** A delay, cancellation or missed connection of the passante at Porta Venezia comes while the trip is followed, before the decision point.
- **Response:** F2 speaks (F2-R2 to F2-R8); F4 sends nothing about the same train ([Spec-F4-OtherWayHomeDuringADisruption.md](Spec-F4-OtherWayHomeDuringADisruption.md), F4-R11). After the decision point (F2-R9), any disruption left is F4's.
- **Conditions:** Only for the passante at Porta Venezia. A disruption elsewhere on the trip (e.g. a fault further along the line) is F4's at any time.
- **State change:** No change.
- **Source:** Your request (F2, F4 and F29 are complementary).

## Edge cases

| # | Case (R6.3) | Response | State change | Mark |
|---|---|---|---|---|
| E1 | The passante's time is missing, late or disagrees with the board at Porta Venezia ([C4 · StationBoardBeatsTheApp](../Insights/Interview-C4/Interview-C4-StationBoardBeatsTheApp-High.md); [C1 · AppAndStationBoardDisagree](../Insights/Interview-C1/Interview-C1-AppAndStationBoardDisagree-High.md)) | The product tells the rider it cannot say whether the connection holds, before the decision point, and gives no move **[untraced]** | The trip is *unknown*; it goes back to *followed* when the time arrives | [fixable] |
| E2 | The rider's position is unknown (e.g. no signal on the metro) | The product checks with the passante's time alone (F2-R2), from the metro's scheduled time to Porta Venezia **[untraced]** | No change | [note] |
| E3 | The decision point has already passed when the connection stops holding | No warning and no move (F2-R9) | *closed* | [note] — what follows (Bovisa, the next train) is F3, outside family N |
| E4 | No alternative: the train from Cadorna is cancelled, suppressed or would leave before the rider reaches Cadorna | The warning is sent without the Cadorna move, and carries F4's list of trips instead ([Spec-F4](Spec-F4-OtherWayHomeDuringADisruption.md), F4-R5, F4-R11) | *at risk*, list given | [note] |
| E5 | The delay shrinks after the warning and the connection holds again ("il treno era in ritardo e quindi non l'ho perso", C2) | The product tells the rider the 17:39 can be caught again and withdraws the move | Back to *followed* | [fixable] |
| E6 | The delay grows, or the passante is announced suppressed, after the move was suggested | No new message: the move already stands | No change | [note] — the cut concept 30 ("a train this late usually stops at Bovisa") must not come back through this case |
| E7 | The rider ignores the move and gets off at Porta Venezia | Nothing: F2-R9 applies | *closed* | [note] |
| E8 | The rider is on the metro but not going home (another day, another hour) | Nothing is sent: the trip does not match the usual trip's days and hours (F29-R9) | No change | [note] |

## Error cases

The ways the product can break this specification (R6.5).

| # | Error | Breaks | Mark |
|---|---|---|---|
| X1 | The warning reaches the rider after the metro has left the station before Porta Venezia, or on the platform | F2-R2, F2-R3 (timing) | [fatal] — it repeats today's failure: "era tardi per fare il tragitto" |
| X2 | No warning is sent although the connection does not hold | F2-R2, F2-R3 | [fatal] — a rider who trusts the product no longer checks the app on the metro, as C4 does today (#25) |
| X3 | A warning is sent although the connection holds; the rider stays on to Cadorna for nothing | F2-R2, F2-R3, F2-R4 | [fatal] — the rider gets home later than with no product |
| X4 | The move sends the rider to a Cadorna train that is cancelled or has already left | F2-R5 to F2-R8, E4 | [fatal] |
| X5 | The warning is sent more than once for the same trip | F2-R3 (state change) | [note] |
| X6 | The move is sent without the warning, or the warning names a different train | F2-R5 | [fixable] |
| X7 | A suggestion arrives after the rider has got off at Porta Venezia | F2-R9 | [fixable] |

## States

| State | Entered by | Left by |
|---|---|---|
| *not followed* | — | F2-R1 → *followed* |
| *followed* | F2-R1, E1 (time back), E5 | F2-R2 / F2-R3 → *at risk*; F2-R6 / F2-R7 / F2-R8 → *move suggested*; E1 → *unknown*; F2-R9 → *closed* |
| *unknown* | E1 | Time arrives → *followed*; F2-R9 → *closed* |
| *at risk* | F2-R2, F2-R3 | F2-R5 → *move suggested*; E4 → stays *at risk*, with F4's list instead of the move; E5 → *followed*; F2-R9 → *closed* |
| *move suggested* (Cadorna; tight; crowding; way to the platform) | F2-R5 to F2-R8 | E5 → *followed*; F2-R9 → *closed* |
| *closed* | F2-R9, E3, E7 | Next trip |

## Open questions

1. **How the trip is known** (F2-R1, E8): now specified in [Spec-F29-SettingMyUsualTrip.md](Spec-F29-SettingMyUsualTrip.md), a feature outside family N; its own open questions apply.
2. **[untraced] The warning's margin** before Porta Venezia (F2-R2, F2-R3).
3. **[untraced] The walking time** from the metro to the passante platform at Porta Venezia, and how much a broken escalator or lift adds to it (F2-R2, F2-R3, F2-R8).
4. **[untraced] The metro's remaining time** to Porta Venezia from each station (F2-R3, E2).
5. **[untraced] The margin for "only by running"** (F2-R6), and whether concept 5 is wanted at all: "a calmer journey" has no quote and scores valuable 2.
6. **[untraced] The crowding level** that puts boarding at risk (F2-R7). Concept 6 borrows this trigger from Bovisa (#24) and Rho Fiera, not from Porta Venezia.
7. **[untraced] The Cadorna train is running** (F2-R5); when it is not, F4's list takes its place (E4).
8. **[untraced] What the rider is told when the data is missing** (E1).
9. **[untraced] The move itself.** The story asks to *know*, not to be told what to do ([ConceptDocument.md](../ConceptDocument.md), "The concept"); F2-R5 to F2-R8 rest on the brief.
10. **One participant.** The story, #25 and the quote are C4 alone; whether the rules hold for other riders is not known (R3.2).
