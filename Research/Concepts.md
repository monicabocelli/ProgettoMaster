# Concepts

Twelve concepts for each How Might We question in [HowMightWe-Human.md](HowMightWe-Human.md), spanning several directions. A direction is a family of answers, not a variation of one answer.
The concepts widen the range: there is no ranking and no recommendation. Concepts marked **[risky]** lean on assumptions the user stories in HowMightWe-Human.md do not support.

The three questions:
- **HMW1** — HMW warn the commuter about a delay or a cancellation of their usual train? (story F1: the Somma Lombardo rider, in the minutes before leaving the office)
- **HMW2** — HMW inform the commuter whether they can catch the passante on the metro? (story F2: the Garbagnate rider, on the metro before Porta Venezia)
- **HMW3** — HMW inform the commuter about the platform and departure time updated following a train change as the train approaches the station? (story F3: the Garbagnate rider, before Bovisa, after the suppression is announced)

## HMW1 — warn about a delay or cancellation of the usual train

| concept | question it answers | what it does, one line | direction |
|---|---|---|---|
| Exit-time warning | HMW1 | Warns the commuter at their usual leaving time, only if their usual train is late or cancelled. | Speak first, to the person |
| Silence means on time | HMW1 | Stays quiet when the usual train is on time and speaks only when it is not, so no news is good news. | Speak first, to the person |
| Escalating warning | HMW1 | Starts with a light warning when a delay appears and grows louder only if it becomes a cancellation or a long delay. | Speak first, to the person |
| Warning with the reason | HMW1 | Says not only that the train is late or cancelled but why, so the commuter can judge how serious it is. | Warning that carries a decision |
| Warning with the options | HMW1 | Pairs the warning with the choices open at that moment: leave later, take an earlier train, go another way. | Warning that carries a decision |
| Last safe moment | HMW1 | Tells the commuter until when they can still decide, for example the last minute to leave the office and still catch an alternative. | Warning that carries a decision |
| Station sound at a distance **[risky]** | HMW1 | Lets the commuter hear the announcements about their own train from their station while still at home or at work, as C2 does through the window. | Bring the station to the person |
| Office-door status **[risky]** | HMW1 | Shows the status of the trains people take home at the place they pass when leaving work. | Bring the station to the person |
| Home object that changes **[risky]** | HMW1 | An object at home changes state when the usual morning train is late, without opening anything. | Bring the station to the person |
| Fellow commuters relay | HMW1 | Commuters who use the same train pass the warning to each other when one of them sees a problem first. | People as the source |
| Warning to the person who would collect me **[risky]** | HMW1 | Sends the same warning to someone the commuter chooses, so a lift can be arranged before it is needed. | People as the source |
| Usual train learned, not entered **[risky]** | HMW1 | Learns which train the commuter usually takes from their habits, so the warning needs no set-up. | Know the trip without being told |

## HMW2 — tell, on the metro, whether the passante can still be caught

| concept | question it answers | what it does, one line | direction |
|---|---|---|---|
| Catch or miss verdict | HMW2 | Says, on the metro, whether the passante can still be caught at Porta Venezia. | A verdict, not data |
| Margin in minutes | HMW2 | Shows how many minutes of margin are left between arriving at Porta Venezia and the passante leaving. | A verdict, not data |
| Verdict with how sure it is | HMW2 | Gives the verdict together with how reliable it is, since the delay data may lag behind the board. | A verdict, not data |
| Fork comparison | HMW2 | Compares, before the decisive stop, the arrival home via Porta Venezia and via Cadorna. | Choose at the fork |
| Stay-on or get-off cue | HMW2 | Tells the commuter at the right stop whether to get off for the passante or stay on to Cadorna. | Choose at the fork |
| The walk counted in | HMW2 | Includes the walk from the metro to the passante platform, and the crowd at that hour, in the answer. | Count the change, not only the trains |
| Personal pace **[risky]** | HMW2 | Adjusts the answer to how fast this commuter usually walks the change. | Count the change, not only the trains |
| Announcement in the metro car **[risky]** | HMW2 | Announces on the metro, before Porta Venezia, whether the connecting passante is late. | Information in the vehicle |
| Screen in the metro car **[risky]** | HMW2 | Shows the status of the connecting passante on the metro itself, before the interchange. | Information in the vehicle |
| Passante holds for the metro **[risky]** | HMW2 | The passante waits a short time when many metro passengers are about to make the connection. | Change the connection, not the information |
| "I am coming" signal **[risky]** | HMW2 | Commuters on their way signal that they intend to catch the passante, so the connection can be protected. | Change the connection, not the information |
| Typical delay of this train | HMW2 | Tells the commuter how late this passante usually is at this time, when live data is missing. | Learn from past trips |

## HMW3 — updated platform and departure time after a train change, as the train approaches the station

| concept | question it answers | what it does, one line | direction |
|---|---|---|---|
| Announcement with the next step | HMW3 | When the suppression is announced on board, the same announcement gives the next train towards the destination, its time and platform. | Information on board |
| On-board screen before arrival | HMW3 | Shows on the train, before Bovisa, the next train to take and its platform. | Information on board |
| Personal message at the suppression | HMW3 | Sends the commuter the next train, its time and platform as soon as their train is suppressed. | Speak first, to the person |
| Can I make it, with the platform change | HMW3 | Says whether the next train can be caught given the change of level and the crowd, before the commuter starts running. | A verdict, not data |
| Way to the new platform | HMW3 | Shows the way from the arrival platform to the platform of the next train. | Guide the change |
| Signs at the arrival platform | HMW3 | Shows the next train to the destination and its platform right where the passengers get off, so they do not have to go upstairs to the main boards. | Information in the station |
| Board that clears a departed train | HMW3 | Removes a train from the platform board as soon as it has left, so the departure time shown is always the real one. | Information in the station |
| Lit path in the station **[risky]** | HMW3 | Marks on the ground or the walls the path to the platform of the replacement train. | Guide the change |
| Staff at the arrival platform **[risky]** | HMW3 | Puts a person where the suppressed train stops, telling passengers which train to take and where. | People as the source |
| Fellow passengers who know **[risky]** | HMW3 | Lets passengers on the suppressed train share with each other where the next train leaves. | People as the source |
| Next train on the same platform **[risky]** | HMW3 | Has the next train leave from the platform where the suppressed train stops, or next to it, so no platform change is needed. | Change the operation, not the information |
| Next train waits for the transfer **[risky]** | HMW3 | Holds the next train until the passengers of the suppressed train have reached it. | Change the operation, not the information |

## Directions found

| direction | one line |
|---|---|
| Speak first, to the person | The service tells the commuter, at the right moment, without being asked. |
| Warning that carries a decision | The message brings what the commuter needs to decide: reason, options, deadline. |
| Bring the station to the person | What the station already says reaches the commuter where they are. |
| People as the source | Information or help comes from other commuters, staff, or a chosen contact. |
| Know the trip without being told | The service learns the usual trip from habit, with no set-up. |
| A verdict, not data | The answer is "you will / will not make it", not a list of delays. |
| Choose at the fork | Information arrives at the point where two routes split, while both are still open. |
| Count the change, not only the trains | Walking time, levels and crowd are part of the answer. |
| Information in the vehicle | The metro or the train itself carries the information. |
| Information in the station | Boards and signs where people are standing say the updated truth. |
| Guide the change | The commuter is led along the path between two platforms. |
| Change the connection, not the information | The connection itself is protected, so the information is not needed. |
| Change the operation, not the information | The replacement train is placed or held so the change becomes easy. |
| Learn from past trips | What usually happens fills the gap when live data is missing or unreliable. |

Directions per question: HMW1 uses five (speak first, warning that carries a decision, bring the station to the person, people as the source, know the trip without being told); HMW2 uses six; HMW3 uses seven.

## Dropped

Concepts I considered and did not keep, because they do not answer the question.

| concept considered | question | why dropped |
|---|---|---|
| Earlier train to keep a buffer | HMW1 | It plans the trip to avoid delays (story F27); it does not warn about a delay of the usual train. |
| Lift arranged automatically | HMW1 | It answers being stuck (story F26), not being warned. Only "warning to the person who would collect me" stays, because it is still a warning. |
| Escalator and lift status at Rho Fiera | HMW2 | It is about C2's change at Rho Fiera (story F14), not about catching the passante from the metro at Porta Venezia. |
| Crowding on the next train | HMW2 | Whether the passante is too full (story F13) does not say whether it can be reached in time. |
| Bus from the station during a line fault | HMW3 | It answers being stuck with no train (story F4), not the updated platform and time of the next train. |
| Reason and length of the disruption | HMW3 | It answers why and how long (story F9), not where and when the next train leaves. |
| Re-planning from the train I am on | HMW3 | It answers finding an alternative route (story F5); HMW3 asks for the updated platform and departure time of the train change. |

The stories F4, F5, F9, F13, F14, F26 and F27 in HowMightWe-Human.md sit under HMW3 but have no HMW question of their own, so no concepts were written for them.
