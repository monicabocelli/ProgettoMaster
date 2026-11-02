# Concept marks

## Highest family on each axis

Made at your request. A family's score on an axis is the average of its concepts' scores on that axis (maximum 4).

| axis | highest family | average | its concepts (score on the axis) | next |
|---|---|---|---|---|
| valuable | D · The next way on after a break | **4.00** | 19: 4, 20: 4, 29: 4 | A · Connection verdict 3.75, B · Name the move 3.50 |
| feasible | B · Name the move | **3.67** | 5: 4, 6: 4, 8: 4, 26: 4, 44: 4, 45: 2 | C · Show the other ways 3.50, D · The next way on after a break 3.33 |
| relevant | tie: A · Connection verdict, C · Show the other ways, D · The next way on after a break, E · What the delay means, I · Change the service, K · Other riders as the source, M · Worth making a change | **4.00** | every concept in these families scores 4 | B, F, G, H, J, L below |

- **M · Worth making a change** scores 3.50 on valuable and 3.25 on feasible, below the leaders on both.
- **Relevant does not separate the families:** seven of the thirteen score the maximum, so on this axis the choice rests on valuable and feasible.
- **E and I hold one concept each** (39 and 17), so their relevant 4.00 rests on a single score.
- **D leads valuable and is third on feasible**, pulled down by 19 (the conductor's announcement, feasible 2); B leads feasible but is third on valuable, pulled down by 5 (valuable 2).

## Top 3 families by score

Ranking made at your request. Each concept scores valuable + feasible + relevant (maximum 12). A family's score is the average of its concepts, so large families do not win by size alone.

| rank | family | concepts | average | total | concepts (score) |
|---|---|---|---|---|---|
| 1 | D · The next way on after a break | 3 | **11.33** | 34 | 20 [me]: 12, 29 [agent]: 12, 19 [me]: 10 |
| 2 | B · Name the move | 6 | **11.00** | 66 | 8, 26, 44 [agent]: 12 · 6 [me]: 11 · 45 [agent]: 10 · 5 [me]: 9 |
| 3 (tie) | A · Connection verdict | 4 | **10.75** | 43 | 2 [me]: 12 · 1 [me]: 11 · 25 [agent]: 11 · 10 [agent]: 9 |
| 3 (tie) | M · Worth making a change | 4 | **10.75** | 43 | 53 [agent]: 12 · 55 [agent]: 11 · 56 [agent]: 11 · 54 [agent]: 9 |

Considerations:
- **M · Worth making a change was added on 2 Nov**, with four new concepts of mine; it ties A for third, on exactly the same scores.
- **C · Show the other ways is next**, at 10.50 on average.
- **Ranked by total instead**, the top three would be B (66), then A and M (43 each), with D down to 34; the total rewards families with many concepts.
- **The three axes weigh the same**, so a concept with valuable 4 and feasible 2 ties with one that has valuable 2 and feasible 4.
- **The scores are proposals** (see Marks below): changing any of them can change the ranking.
- **Out concepts count in the averages**, but none is in the top four families.

## The marks

The 40 concepts of [ConceptClusters.md](ConceptClusters.md) (numbers and authors from [ConceptsMerged.md](ConceptsMerged.md)), each marked on three axes from **1** (weaker) to **4** (stronger). The marks are proposals; the build decision is yours.
Removed at your request: Q3-2, Q3-5, Q3-6, Q3-7, Q3-8, Q3-9; Q5-7, Q5-8, Q5-9, Q5-10, Q5-12; Q7-1, Q7-2, Q7-8, Q7-10, Q7-11 (in this list: 9, 12, 13, 14, 15, 16, 31, 32, 33, 34, 36, 42, 43, 48, 50, 51). The other numbers are unchanged, so gaps are expected.

## How the axes are read

**Valuable** — does it serve the "so that" of the story behind its question ([UserStories.md](UserStories.md))? Reasons trace to these:
- **SO3** (Q3 · F2, C4): "so that I can stay on the metro to Cadorna in time, instead of finding out on the platform when it is too late to go back" — "era tardi per fare il tragitto per prendere la metro e andare a Cadorna".
- **SO5** (Q5 · F3, C4): "so that I do not have to run between platforms without knowing whether I will make it" — "Affrettarsi nel cambiare treno da un binario all'altro senza avere certezza di riuscire a prenderlo".
- **SO9** (Q9 · F9, C2), for the new concept 56: "so that I can take a different decision, such as asking to be collected, instead of waiting two hours".
- **SO7** (Q7 · F4, C3): "so that I get off at the right stop for the bus near home instead of being stuck at Monza" — "Knowing it, C3 would have got off one stop earlier, at Sesto San Giovanni, and taken a bus that goes near home".
- Other quotes from the same notes are named where used.

| score | valuable | feasible | relevant |
|---|---|---|---|
| 4 | Delivers the "so that" itself, traced to a quote | One scripted screen or alert in the prototype flow | At the moment: during the trip, the connection at risk, telling in time or what to do |
| 3 | Serves the "so that" in part: one factor of it, or the rider still works it out | Scriptable, with extra work (position, a station map, a route, a rule) | During the trip, but beside the connection rather than on it |
| 2 | Thin or no trace, or [risky] | Needs hardware, a live feed (timetable, crowding, lift status, history), staff, an organisation to change, or other people to take part | At the edge of the trip, or not about telling or what to do |
| 1 | Does not serve the "so that" | — (nothing scored 1: the brief asks for [weak], not out, on these cases) | Before the trip or on an ordinary day |

Relevant reads the brief in [Project.md](../Project.md): *during the trip, when a delay puts a connection at risk — tell them in time and what to do instead*.

**One broken axis breaks the concept:** any **1** makes the concept out.

## Marks

| concept | valuable | feasible | relevant | the one-line reasons |
|---|---|---|---|---|
| 1 Alert on the connection, from real-time position [me] · A | 4 | 3 | 4 | V: SO3, and it speaks without C4 looking ("Non viene monitorato il percorso") · F: position must be simulated · R: on the metro, connection at risk |
| 2 Alert on the connection, from updated arrival time [me] · A | 4 | 4 | 4 | V: SO3 · F: one scripted alert · R: on the metro, connection at risk |
| 3 ATM alert: next metros and travel time to the change [me] · H | 2 | 4 | 4 | V: gives the inputs, not whether the delay still lets C4 catch the passante (SO3); C4 already does this sum · F: scripted times · R: on the way to the connection |
| 4 Alert to set off from office or home [me] · G | 2 | 4 | 1 | V: SO3 is on the metro; keeping a margin is Q13/F27 · F: one scripted alert · R: before the trip starts |
| 5 Stay on to Cadorna for a calmer journey [me] · B | 2 | 4 | 3 | V: SO3 is about catching a train in time; calm is not in the story · F: scripted suggestion · R: on the metro, but without a connection at risk |
| 6 Stay on to Cadorna when crowding or service problems put the connection at risk [me] · B | 3 | 4 | 4 | V: SO3, "stay on the metro to Cadorna in time"; its trigger is crowding, while the story's is the delay · F: scripted suggestion · R: on the metro, at the decision |
| 7 Other commuters say whether the train is still there [both] · K | 3 | 2 | 4 | V: SO3 in part; it says where the train is, not whether C4 will make it · F: needs other people to take part · R: on the metro, connection at risk |
| 8 Go or stay on [agent] · B | 4 | 4 | 4 | V: SO3, the choice between the two routes · F: scripted verdict · R: the stop before Porta Venezia |
| 10 Passante seen from the metro carriage [agent] · A | 3 | 2 | 4 | V: SO3 in part; it shows the state, C4 still works out the connection · F: needs screens in ATM carriages · R: on the metro |
| 11 The rider's own rule, run for them [agent] · A/G | 4 | 3 | 4 | V: C4's own rule (if the 17:39 shows 10 minutes of delay, stay on to Cadorna for the 18:00); SO3 · F: a rule to set, plus a scripted delay · R: runs on the evening trip |
| 17 ATM and Trenord share the passante's state [agent] · I | 3 | 2 | 4 | V: SO3 in part; the news reaches the metro, but not as an answer · F: two organisations must change · R: on the metro |
| 18 A fellow commuter ahead warns [agent] · K | 2 | 2 | 4 | V: [risky]; no story shows a commuter warning C4 · F: needs other people · R: on the metro |
| 19 Conductor announces the next trains, times and platforms [me] · D | 4 | 2 | 4 | V: SO5; the note: "The announcement says the train stops, not what to take next" · F: Trenord staff practice must change · R: before Bovisa |
| 20 App alert: the train stops, next train and platform [me] · D | 4 | 4 | 4 | V: SO5 · F: one scripted alert · R: before Bovisa |
| 21 Carriage closest to the exit for the change [me] · J | 2 | 3 | 3 | V: speeds the change, but SO5 is about knowing whether you make it · F: one station mapped by hand · R: on the train, beside the connection |
| 22 Alert on broken escalators or lifts at the station [me] · J | 2 | 2 | 3 | V: none in C4's story; the evidence is C2's ("None of these is a delay of a service…") · F: needs a lift and escalator status feed · R: the station, not the delay |
| 23 Alert that the next train is too crowded to board [me] · F | 3 | 2 | 4 | V: SO5 in part; crowding is one factor of C4's sum ("the number of people on board") · F: needs crowding data · R: before Bovisa |
| 24 Least crowded carriages [me] · F | 1 | 2 | 2 | V: comfort, not SO5; nothing in the story about which carriage · F: needs crowding data · R: not the connection |
| 25 Make it or not [agent] · A | 4 | 3 | 4 | V: SO5, "senza avere certezza" · F: walking time at Bovisa measured by hand · R: before Bovisa |
| 26 Permission not to run [agent] · B | 4 | 4 | 4 | V: SO5, no run without knowing · F: one scripted screen · R: before Bovisa |
| 27 How many are heading for the same train [agent] · F | 3 | 2 | 4 | V: SO5 in part; one factor of C4's sum ("the number of people on board") · F: needs crowd counting · R: at the change |
| 28 A departed train leaves the board [agent] · H | 3 | 2 | 3 | V: SO5 in part; "The board under the platform still showed the train as arriving" — it gives certainty only on arrival · F: station hardware, operator · R: on the platform, after the run |
| 29 Next train before the announcement [agent] · D | 4 | 4 | 4 | V: SO5; C4 "learned it a few minutes before having to get off" · F: one scripted alert · R: on the train |
| 30 Warn that suppression is likely [agent] · G | 2 | 2 | 4 | V: [risky]; only C4's experience ("Trenord non lo fa proseguire") · F: needs a prediction from history · R: on the trip, connection at risk |
| 35 Path marked between platforms [agent] · J | 2 | 2 | 3 | V: C4 knows the way ("the way up from the lower level and down again"); the gap is certainty · F: station signage · R: the station, beside the connection |
| 37 Alternative routes with all public transport [me] · C | 3 | 3 | 4 | V: SO7 in part; the bus from Sesto is among them, the stop is still C3's to find · F: one multimodal route to script · R: on the train, line fault |
| 38 Ways home outside public transport [both] · C | 2 | 4 | 4 | V: C3's way home in the story is a bus; no taxi or lift in it · F: one scripted option · R: on the train |
| 39 Reason and expected length, in the app and by announcement [me] · E | 3 | 2 | 4 | V: C3 asks for "un'indicazione più chiara dei tempi di attesa"; the reason is not asked for · F: the app part is scriptable; the announcements need Trenord · R: during the fault |
| 40 Real-time map of all public transport, buses outside Milan included [me] · H | 2 | 2 | 3 | V: leaves the stop choice in SO7 to the rider · F: live feeds from several operators · R: during the fault, but not about the connection |
| 41 Buy the ticket for buses outside Milan [me] · L | 2 | 2 | 2 | V: no ticket problem in the Q7 story · F: payment · R: not the telling or the what-to-do |
| 44 The last good stop [agent] · B | 4 | 4 | 4 | V: SO7, "got off one stop earlier" · F: one scripted screen · R: before Sesto |
| 45 Conductor names the bus stop [agent] · B | 4 | 2 | 4 | V: SO7 · F: Trenord staff practice · R: before Sesto |
| 46 The bus near home, now [agent] · C | 4 | 4 | 4 | V: SO7, "taken a bus that goes near home" · F: one scripted departure · R: before Sesto |
| 47 Ways that end at home [agent] · C | 3 | 3 | 4 | V: SO7 in part; the stop is still C3's to pick among them · F: several routes to script · R: on the train |
| 49 Buses outside Milan kept at hand [agent] · G | 2 | 4 | 1 | V: C3 already knew the bus; what was missing was how bad Monza was · F: one scripted list · R: before the trip |
| 53 Wait or switch, in minutes home [agent] · M | 4 | 4 | 4 | V: SO3; the note: "Going back to the metro and on to Cadorna would have taken longer than waiting for the late train" — the comparison C4 made too late · F: two scripted times and a verdict · R: on the metro, connection at risk |
| 54 Wait at Bovisa or change [agent] · M | 2 | 3 | 4 | V: [risky]; the waiting cost is traced ("The total was half an hour"), but no other way towards Garbagnate is in the story, and SO5 is about not running without knowing · F: the next train's delay must be scripted as a forecast · R: at the change |
| 55 Stay on or get off at Sesto [agent] · M | 4 | 3 | 4 | V: SO7; C3 asks for "un'indicazione più chiara dei tempi di attesa" and "would have got off one stop earlier" · F: a wait estimate and a bus route to script · R: before Sesto |
| 56 When waiting stops paying [agent] · M | 4 | 3 | 4 | V: Q9's "so that": "take a different decision, such as asking to be collected, instead of waiting two hours"; "Knowing about Vanzago, C2 would have considered a bus more seriously, asked to be collected at Rho Fiera, or asked a colleague for a lift" · F: the disruption's length must be scripted as a forecast · R: during the blockage, at the station |
| 52 What riders ahead or a colleague found [agent] · K | 2 | 2 | 4 | V: [risky in part]; a colleague only from the title of C3 · AlternativeCameFromAColleague · F: needs other people · R: during the fault |

## Out — a 1 on one axis

| concept | broken axis |
|---|---|
| 4 Alert to set off from office or home [me] | relevant 1: before the trip |
| 24 Least crowded carriages [me] | valuable 1: comfort, not SO5 |
| 49 Buses outside Milan kept at hand [agent] | relevant 1: before the trip |

## Where the axes disagree — the decision list

High (3–4) on one axis, low (2) on another; none is out.

**Valuable high, feasible low** — the value is traced, but the concept needs data, hardware, staff or an organisation:
7 [both], 10 [agent], 17 [agent], 19 [me], 23 [me], 27 [agent], 28 [agent], 39 [me], 45 [agent].

**Valuable low, feasible and relevant high** — buildable and on the moment, but the trace to the "so that" is thin:
3 [me], 5 [me], 21 [me], 38 [both], 54 [agent].

**Relevant high, valuable and feasible low** — on the moment, but neither traced nor buildable here:
18, 22 [me], 30, 35, 40 [me], 52 (all [agent] except those marked).

**No axis high:** 41 [me].

**No disagreement — 3 or 4 on all three:** 1, 2, 6, 20, 37 [me]; 8, 11, 25, 26, 29, 44, 46, 47, 53, 55, 56 [agent]. Listed for completeness, not as a shortlist.

## Count

| axis | 4 | 3 | 2 | 1 |
|---|---|---|---|---|
| valuable | 15 | 10 | 14 | 1 |
| feasible | 14 | 9 | 17 | 0 |
| relevant | 30 | 6 | 2 | 2 |

40 concepts: 3 out, 20 with disagreeing axes, 1 with no axis high, 16 with 3 or 4 on all three.
