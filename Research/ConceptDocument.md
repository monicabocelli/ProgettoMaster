# Concept document — Next move

**Draft.** Every line is a draft until you commit it. The choice is yours: family N · Next move, from [ConceptClusters.md](ConceptClusters.md) (it replaces the earlier choice, B · Name the move). This document writes it down; it does not revisit it.
Sources: [ConceptClusters.md](ConceptClusters.md), [ConceptMarks.md](ConceptMarks.md), [ConceptsMerged.md](ConceptsMerged.md), [Concepts.md](Concepts.md), [UserStories.md](UserStories.md), [Features.md](Features.md), [Touchpoint.md](Touchpoint.md).
Each story recalled here links to its own file in [UserStories/](UserStories/) and, where one exists, to its design specification in [PromptSpecs/](PromptSpecs/).
**[untraced]** marks a sentence that no story, touchpoint or quote supports.

## The concept

**Next move** warns a commuter on the way home that their connection will not hold, while there is still time to act, and gives them the move or route to take instead: stay on, get off, or another way home. It is for workers who come home from Milan to its outskirts by train and metro: the Garbagnate passante rider home for the son's dinner (C4) and the Lissone rider with flexible hours (C3). It speaks at two moments.
- **On the metro home, before Porta Venezia**, while the choice between Porta Venezia and Cadorna is still open ([#25](Touchpoint.md#q25)): a warning that the late passante can no longer be caught, worked out from where the rider is or from the train's updated arrival time, and the suggestion to stay on the metro to Cadorna. Today C4 finds out on the platform, when "era tardi per fare il tragitto per prendere la metro e andare a Cadorna", because nothing follows the trip: "Non viene monitorato il percorso" (F2 · [story](UserStories/Story-F2-ConnectionCheck.md) · [spec](PromptSpecs/Spec-F2-ConnectionCheck.md)).
- **On a train out of Garibaldi during a line fault**, boarded "senza sapere bene cosa fare" ([#40](Touchpoint.md#q40)): the other routes home with the public transport available, and the last stop where getting off still leads to a bus near home. "Knowing it, C3 would have got off one stop earlier, at Sesto San Giovanni, and taken a bus that goes near home" (F4 · [story](UserStories/Story-F4-OtherWayHomeDuringADisruption.md) · [spec](PromptSpecs/Spec-F4-OtherWayHomeDuringADisruption.md)).

**[untraced]** That being *given the move* is what these riders want. The stories ask to "know whether the delay still lets me catch the passante" and to "see another way home" — the warning (1, 2) and the routes (37) answer that; the suggestion of a move (5, 6, 44) goes one step further. The closest trace is the brief in [Project.md](../Project.md): "tell them in time that a connection is at risk and what to do instead".

## The reduced feature set

Family N's six concepts, under the features of [Features.md](Features.md) they come from. Kept as decided: nothing added, improved or merged.
**To confirm:** no reduced feature set is written in any file; I read it as family N's concepts.

### F2 · Connection check

**Touchpoints it answers:**
- [#25](Touchpoint.md#q25) Checking the Trenord app on the metro to choose the station for the train home — on the metro before Porta Venezia, while the choice between Porta Venezia and Cadorna is still open (2 notes, both C4).
- [#24](Touchpoint.md#q24) Working out in the head whether there is time to catch the connection — at the change (3 notes: C1, C2, C4).

**User story** ([UserStories.md](UserStories.md)): As **the Garbagnate passante rider home for the son's dinner**, in **the minutes on the metro home, before Porta Venezia, while the 17:39 passante may be late**, I want **to know whether the delay still lets me catch the passante**, so that **I can stay on the metro to Cadorna in time, instead of finding out on the platform when it is too late to go back**.
Quote: "era tardi per fare il tragitto per prendere la metro e andare a Cadorna" ([C4 · FoundOutOnThePlatformTooLate](Insights/Interview-C4/Interview-C4-FoundOutOnThePlatformTooLate-High.md)).
Story file: [Story-F2-ConnectionCheck.md](UserStories/Story-F2-ConnectionCheck.md) · Specification: [Spec-F2-ConnectionCheck.md](PromptSpecs/Spec-F2-ConnectionCheck.md).

| concept | author | what it does | marks V · F · R |
|---|---|---|---|
| 1 | [me] | Trenord app alert on whether the connection can be made, based on the user's real-time position | 4 · 3 · 4 |
| 2 | [me] | Trenord app alert on whether the connection can be made, based on the train's updated arrival time | 4 · 4 · 4 |
| 5 | [me] | Suggestion to stay on the metro and get off at Cadorna, to avoid running to catch the train from Porta Venezia (a calmer journey) | 2 · 4 · 3 |
| 6 | [me] | Suggestion to stay on the metro and get off at Cadorna when there is a risk of not catching the train from Porta Venezia, because of overcrowding on the train or service problems in reaching the platform | 3 · 4 · 4 |

### F4 · Alternative with other modes during a disruption

**Touchpoints it answers:**
- [#40](Touchpoint.md#q40) Boarding any train going in the right direction, without a plan — at Garibaldi, during the line fault (1 note, C3): "'senza sapere bene cosa fare', C3 got on a train going to Monza".
- [#30](Touchpoint.md#q30) Working out an alternative trip from own experience and knowledge of the network — when the connection is lost or the line is blocked (4 notes).
- [#32](Touchpoint.md#q32) Searching for information about bus lines outside the centre of Milan — when the train fails and a bus could be the way home (4 notes).
- [#35](Touchpoint.md#q35) Checking for an alternative route in Google Maps, as a last resort (2 notes, C2): "provo come estrema cosa quello, ma ormai ho abbandonato perché non esistono alternative".

**User story:** As **the Lissone rider with flexible hours**, in **the moment at Garibaldi, during a line fault, when I get on a train to Monza "senza sapere bene cosa fare"**, I want **to see another way home from where I am, including the buses nearby**, so that **I get off at the right stop for the bus near home instead of being stuck at Monza**.
Quote: "Knowing it, C3 would have got off one stop earlier, at Sesto San Giovanni, and taken a bus that goes near home" ([C3 · GenericRedBannerNoTimes](Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md)).
Story file: [Story-F4-OtherWayHomeDuringADisruption.md](UserStories/Story-F4-OtherWayHomeDuringADisruption.md) · Specification: [Spec-F4-OtherWayHomeDuringADisruption.md](PromptSpecs/Spec-F4-OtherWayHomeDuringADisruption.md).

| concept | author | what it does | marks V · F · R |
|---|---|---|---|
| 37 | [me] | Suggestion of alternative routes to the destination that include all the available public transport, in case of an expected delay that puts the connection at risk, a missed connection, a suppressed train or faults on the line | 3 · 3 · 4 |
| 44 | [agent] | The last stop where getting off still leads to a bus home | 4 · 4 · 4 |

## The cut list

Every concept dropped, with its reason. Numbers are those of [ConceptsMerged.md](ConceptsMerged.md); marks are valuable · feasible · relevant from [ConceptMarks.md](ConceptMarks.md).

### Not in the chosen family (34)

| concept | question | what it did | reason |
|---|---|---|---|
| 3 [me] | Q3 | ATM app alert with the arrival times of the next metros at the favourite stop, and the travel time to the stop where to get off to change means of transport | Not in the chosen family: H · Accurate raw status — times and positions are given truthfully, and the rider works the connection out. Marks 2 · 4 · 4. |
| 4 [me] | Q3 | Phone alert to set off from where one is (e.g. office/home) to catch the first means of transport and then make the connection in time | Not in the chosen family: G · Decide before the moment — the choice, or the knowledge it needs, is settled earlier: at the office, the night before, on an ordinary day. Marks 2 · 4 · 1. Also out in ConceptMarks.md (a 1). |
| 7 [both] | Q3 | Other commuters, already at Porta Venezia, say whether the train is still at the platform or has left | Not in the chosen family: K · Other riders as the source — people on the spot or ahead on the route report what they see. Marks 3 · 2 · 4. |
| 8 [agent] | Q3 | Go or stay on: at the stop before Porta Venezia, "get off here" or "stay on to Cadorna" | Not in the chosen family: B · Name the move — the rider is told what to do: get off, stay on, take the one after. Marks 4 · 4 · 4. |
| 10 [agent] | Q3 | Passante seen from the metro: its state at Porta Venezia inside the metro carriage | Not in the chosen family: A · Connection verdict — the service works out whether the connection still holds and tells the rider yes or no. Marks 3 · 2 · 4. |
| 11 [agent] | Q3 | The rider's own rule ("10 minutes late → Cadorna and the 18:00") checked every evening for them | Not in the chosen family: G · Decide before the moment — the choice, or the knowledge it needs, is settled earlier: at the office, the night before, on an ordinary day. Marks 4 · 3 · 4. |
| 17 [agent] | Q3 | ATM and Trenord share the passante's state, so it reaches people on the metro | Not in the chosen family: I · Change the service — the operators act, so the problem shrinks: information is shared between them. Marks 3 · 2 · 4. |
| 18 [agent] | Q3 | A fellow commuter ahead on the same route warns | Not in the chosen family: K · Other riders as the source — people on the spot or ahead on the route report what they see. Marks 2 · 2 · 4. |
| 19 [me] | Q5 | Conductor announcement giving the trains leaving from the station where the train stops, with their departure times and platforms | Not in the chosen family: D · The next way on after a break — once the train stops short, the next train and its platform are given. Marks 4 · 2 · 4. |
| 20 [me] | Q5 | Trenord app alert that the train stops, which is the next train to take to reach the destination, and its departure time and platform | Not in the chosen family: D · The next way on after a break — once the train stops short, the next train and its platform are given. Marks 4 · 4 · 4. |
| 21 [me] | Q5 | Trenord app suggestion of the carriage to stand in to reach the exit for the change sooner | Not in the chosen family: J · Ease the change on foot — the walk between platforms is made shorter or safer: where to stand, what is broken, which way to go. Marks 2 · 3 · 3. |
| 22 [me] | Q5 | Conductor and Trenord app alert if the station has service problems, such as escalators or lifts out of order, that could prevent reaching the platform in time | Not in the chosen family: J · Ease the change on foot — the walk between platforms is made shorter or safer: where to stand, what is broken, which way to go. Marks 2 · 2 · 3. |
| 23 [me] | Q5 | Trenord app alert if the next available train is too crowded and there is a risk of missing it by not being able to board | Not in the chosen family: F · Crowding decides — how full the train or station is becomes the information the choice rests on. Marks 3 · 2 · 4. |
| 24 [me] | Q5 | Trenord app suggestion of the least crowded carriages | Not in the chosen family: F · Crowding decides — how full the train or station is becomes the information the choice rests on. Marks 1 · 2 · 2. Also out in ConceptMarks.md (a 1). |
| 25 [agent] | Q5 | Make it or not: whether the next train can be reached on foot from the arriving platform | Not in the chosen family: A · Connection verdict — the service works out whether the connection still holds and tells the rider yes or no. Marks 4 · 3 · 4. |
| 26 [agent] | Q5 | Permission not to run: if the next train cannot be made, the one after and its platform | Not in the chosen family: B · Name the move — the rider is told what to do: get off, stay on, take the one after. Marks 4 · 4 · 4. |
| 27 [agent] | Q5 | How many people from the suppressed train are heading for the same train | Not in the chosen family: F · Crowding decides — how full the train or station is becomes the information the choice rests on. Marks 3 · 2 · 4. |
| 28 [agent] | Q5 | A departed train leaves the board under the platform | Not in the chosen family: H · Accurate raw status — times and positions are given truthfully, and the rider works the connection out. Marks 3 · 2 · 3. |
| 29 [agent] | Q5 | Next train and platform as soon as the suppression is decided, before the conductor speaks | Not in the chosen family: D · The next way on after a break — once the train stops short, the next train and its platform are given. Marks 4 · 4 · 4. |
| 30 [agent] | Q5 | Warn at Porta Venezia that a train this late usually stops at Bovisa | Not in the chosen family: G · Decide before the moment — the choice, or the knowledge it needs, is settled earlier: at the office, the night before, on an ordinary day. Marks 2 · 2 · 4. |
| 35 [agent] | Q5 | Path marked from the arriving platform to the Garbagnate platform | Not in the chosen family: J · Ease the change on foot — the walk between platforms is made shorter or safer: where to stand, what is broken, which way to go. Marks 2 · 2 · 3. |
| 38 [both] | Q7 | Ways home that are not public transport (e.g. taxi, car-sharing, a lift) | Not in the chosen family: C · Show the other ways — the rider is given the other routes home and chooses. Marks 2 · 4 · 4. |
| 39 [me] | Q7 | Communication via the app, and through a conductor or station announcement, of the reason for the disruption, its expected length and other information useful to weigh the alternatives and take a decision | Not in the chosen family: E · What the delay means — the delay is turned into why and how long. Marks 3 · 2 · 4. |
| 40 [me] | Q7 | Detailed real-time map of all the available public transport, including bus lines outside Milan | Not in the chosen family: H · Accurate raw status — times and positions are given truthfully, and the rider works the connection out. Marks 2 · 2 · 3. |
| 41 [me] | Q7 | Purchase in the Trenord or ATM app of the ticket for buses outside Milan, and information on the line of interest | Not in the chosen family: L · Remove the ticket barrier — the other way home is made usable by solving the ticket. Marks 2 · 2 · 2. |
| 45 [agent] | Q7 | The conductor announces, before Sesto, that riders for Lissone can get off there for the bus | Not in the chosen family: B · Name the move — the rider is told what to do: get off, stay on, take the one after. Marks 4 · 2 · 4. |
| 46 [agent] | Q7 | The bus from Sesto that goes near home, with its next departure, offered before Sesto | Not in the chosen family: C · Show the other ways — the rider is given the other routes home and chooses. Marks 4 · 4 · 4. |
| 47 [agent] | Q7 | Ways from the current position that end near home, not at a station | Not in the chosen family: C · Show the other ways — the rider is given the other routes home and chooses. Marks 3 · 3 · 4. |
| 49 [agent] | Q7 | Bus lines near home kept ready before they are needed | Not in the chosen family: G · Decide before the moment — the choice, or the knowledge it needs, is settled earlier: at the office, the night before, on an ordinary day. Marks 2 · 4 · 1. Also out in ConceptMarks.md (a 1). |
| 52 [agent] | Q7 | What riders ahead on the line, or a colleague, saw at Monza and did | Not in the chosen family: K · Other riders as the source — people on the spot or ahead on the route report what they see. Marks 2 · 2 · 4. |
| 53 [agent] | Q3 | Wait or switch, in minutes home: on the metro before Porta Venezia, the time home waiting for the late 17:39 against the time home via Cadorna and the 18:00, and whether the switch is worth it | Not in the chosen family: M · Worth making a change — the rider is told whether waiting for the next train or changing the usual route gets them home sooner — the trade-off the design challenge names ("wait for the next service, change mode, or take a different route"). Marks 4 · 4 · 4. |
| 54 [agent] | Q5 | Wait at Bovisa or change: whether the next passante, likely late again, is worth waiting for, against another way towards Garbagnate [risky] | Not in the chosen family: M · Worth making a change — the rider is told whether waiting for the next train or changing the usual route gets them home sooner — the trade-off the design challenge names ("wait for the next service, change mode, or take a different route"). Marks 2 · 3 · 4. |
| 55 [agent] | Q7 | Stay on or get off at Sesto: the expected wait at Monza against the bus from Sesto to home, and whether getting off is worth it | Not in the chosen family: M · Worth making a change — the rider is told whether waiting for the next train or changing the usual route gets them home sooner — the trade-off the design challenge names ("wait for the next service, change mode, or take a different route"). Marks 4 · 3 · 4. |
| 56 [agent] | Q9 | When waiting stops paying: on arriving at Rho Fiera during a blockage, whether the wait is likely to last long enough that asking to be collected or taking a bus gets home sooner | Not in the chosen family: M · Worth making a change — the rider is told whether waiting for the next train or changing the usual route gets them home sooner — the trade-off the design challenge names ("wait for the next service, change mode, or take a different route"). Marks 4 · 3 · 4. |

### Removed at your request before the clustering (16)

IDs from [Concepts.md](Concepts.md); all [agent].

| concept | question | what it did | reason |
|---|---|---|---|
| Q3-2 Speak only on change | Q3 | Stays silent while the 17:39 can be caught, and reaches the rider without looking only when that stops being true | Removed at your request, before the clustering. |
| Q3-5 Choose at the office door | Q3 | Settles Porta Venezia or Cadorna before entering the metro, while both are still equally easy | Removed at your request, before the clustering. |
| Q3-6 Last call on the mezzanine [risky] | Q3 | Answers on the way down at Porta Venezia, before the platform, while going back to the metro may still be worth it | Removed at your request, before the clustering. |
| Q3-7 Home time both ways | Q3 | Turns the delay into the time home via Porta Venezia and via Cadorna | Removed at your request, before the clustering. |
| Q3-8 Odds from past evenings [risky] | Q3 | Gives the chance of catching the 17:39 from how it ran on past evenings, when today's state is uncertain | Removed at your request, before the clustering. |
| Q3-9 Passante waits for the metro [risky] | Q3 | Holds the passante briefly at Porta Venezia for metro arrivals when its delay is small | Removed at your request, before the clustering. |
| Q5-7 Ask and get the answer | Q5 | Lets the rider ask "next to Garbagnate?" and get the train and platform at once | Removed at your request, before the clustering. |
| Q5-8 One message for the whole carriage [risky] | Q5 | Gives everyone on the suppressed train the same "next train, platform" at once | Removed at your request, before the clustering. |
| Q5-9 Next train waits [risky] | Q5 | Holds the next Garbagnate train at Bovisa until the passengers of the suppressed one have changed | Removed at your request, before the clustering. |
| Q5-10 Across the platform [risky] | Q5 | Brings the next train to the platform opposite, so there is no going up and down | Removed at your request, before the clustering. |
| Q5-12 Staff at the change | Q5 | People at Bovisa direct the passengers of the suppressed train to the next one | Removed at your request, before the clustering. |
| Q7-1 How bad it is at Monza | Q7 | Shows how crowded Monza is right now, before the train reaches Sesto | Removed at your request, before the clustering. |
| Q7-2 A rough wait is better than none | Q7 | Gives the expected wait as a range, even when the fault's length is uncertain | Removed at your request, before the clustering. |
| Q7-8 Fallback set in calm times | Q7 | Lets the rider settle once, on an ordinary day, "on a fault: Sesto, then that bus" | Removed at your request, before the clustering. |
| Q7-10 Replacement bus from Sesto [risky] | Q7 | Runs a bus from Sesto towards Lissone when the line has a fault | Removed at your request, before the clustering. |
| Q7-11 Train ticket valid on the bus [risky] | Q7 | Lets the train ticket or pass count on the bus during a fault | Removed at your request, before the clustering. |

### Dropped while generating, for not answering the question (7)

From the "Dropped" table in [Concepts.md](Concepts.md); all [agent].

| concept | question | reason |
|---|---|---|
| Quickest way to Cadorna, shown on the Porta Venezia platform | Q3 | It speaks on the platform, the moment the question wants to avoid. |
| Tell the family at home the new arrival time | Q3 | It answers the son's dinner, not whether the 17:39 can be caught. |
| Leave work earlier to keep a margin | Q3 | It answers Q13 (F27 · [story](UserStories/Story-F27-LeavingEarlierToKeepAMargin.md) · [spec](PromptSpecs/Spec-F27-LeavingEarlierToKeepAMargin.md)), not this moment. |
| Don't suppress the late train at Bovisa | Q5 | It removes the change instead of saying the next train; it fits Q6, not Q5. |
| Where to stand on the train for the change | Q5 | It answers Q14 (F28 · [story](UserStories/Story-F28-WhereToStandForTheChange.md) · [spec](PromptSpecs/Spec-F28-WhereToStandForTheChange.md)). |
| Refund for the delay | Q7 | It does not get the rider home. |
| Tell work you will be late | Q7 | C3 is going home; nothing in the story is about work. |

## Where the material is thin

- **The move itself is [untraced].** The stories ask to know whether the connection holds and to see another way home; none asks to be told what to do. 1, 2 and 37 answer the stories; 5, 6 and 44 rest on the brief's "what to do instead".
- **Concept 5 leans on no quote.** "A calmer journey" is not in the F2 story or its note; it scores valuable 2.
- **Concept 6 borrows its trigger.** Crowding and service problems on the way to the platform come from C4's sum at Bovisa (#24) and C2's change at Rho Fiera, not from the Porta Venezia episode, whose trigger is the delay.
- **Concept 37 is wider than its story.** It covers expected delays, missed connections, suppressed trains and line faults; C3's episode is a line fault only, and #35 shows C2 finding "non esistono alternative".
- **F2 rests on one participant.** The story, touchpoint #25 and the quote are C4 alone (High-confidence notes, one episode).
- **F4's moment leans on one note.** #40 has one note (C3 · AlternativeCameFromAColleague, Medium); the "so that" leans on one sentence of a Medium-confidence note (C3 · GenericRedBannerNoTimes).
- **The Bovisa moment is not in the concept.** F3 (the next train after a suppression, Q5 · [story](UserStories/Story-F3-NextWayOnAfterASuppressedTrain.md) · [spec](PromptSpecs/Spec-F3-NextWayOnAfterASuppressedTrain.md)) has no concept in N; its concepts are in the cut list.
- **The reduced feature set is my reading** of your choice; no file names it.

## Count

| | Number |
|---|---|
| Features in the set | 2 (F2, F4), carrying 6 concepts (1, 2, 5, 6, 37, 44) |
| Concepts cut | 57 (34 outside family N, 16 removed at your request, 7 dropped while generating) |
| Reasons given | 57, one per cut concept |
| Sentences marked [untraced] | 1 |
