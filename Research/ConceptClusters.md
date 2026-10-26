# Concept clusters

The concepts in [ConceptsHuman.md](ConceptsHuman.md) and [Concepts.md](Concepts.md), grouped by direction: two concepts are in the same family if they answer the question in the same way. Nothing here is new; the families are not ranked.

**Numbers and authors**
- **H1–H7** — concepts from ConceptsHuman.md, numbered as in that file. Author: **you**.
- **C1–C36** — concepts from Concepts.md, numbered in the order they appear there (C1–C12 HMW1, C13–C24 HMW2, C25–C36 HMW3). Author: **Claude**.

## Families

| family | its direction, one line | concepts (by number) | authors |
|---|---|---|---|
| The service speaks first, on a personal channel | A message reaches the commuter's own channel without being asked: app notification, e-mail, chat, a dedicated message. | H1 push notification, H2 e-mail, H3 WhatsApp assistant chat, C1 Exit-time warning, C2 Silence means on time, C3 Escalating warning, C27 Personal message at the suppression | you + Claude |
| The warning waits where the commuter already looks | The information is ready inside a tool the commuter opens, without coming to them. | H6 warning in app | you |
| The surroundings tell | The places and objects around the commuter before leaving (home, the station heard from home, the office exit) carry the warning. | H4 smart home assistant, C7 Station sound at a distance, C8 Office-door status, C9 Home object that changes | you + Claude |
| People as the source | Other people bring the information or the help: fellow commuters, staff, a chosen contact. | H7 social group of commuters, C10 Fellow commuters relay, C11 Warning to the person who would collect me, C33 Staff at the arrival platform, C34 Fellow passengers who know | you + Claude |
| The message carries the decision | The warning brings what is needed to decide: the reason, the options, the deadline. | C4 Warning with the reason, C5 Warning with the options, C6 Last safe moment | Claude |
| A verdict, not data | The answer is "you will / will not make it", with its margin or certainty, not a list of delays. | C13 Catch or miss verdict, C14 Margin in minutes, C15 Verdict with how sure it is, C28 Can I make it, with the platform change | Claude |
| Choose at the fork | The information arrives where two routes split, while both are still open. | C16 Fork comparison, C17 Stay-on or get-off cue | Claude |
| Count the change, not only the trains | Walking time, levels, crowd and personal pace are part of the answer. | C18 The walk counted in, C19 Personal pace | Claude |
| Information in the vehicle | The metro or the train itself announces or shows what comes next. | C20 Announcement in the metro car, C21 Screen in the metro car, C25 Announcement with the next step, C26 On-board screen before arrival | Claude |
| Information in the station | Boards and signs where the commuter is standing show the updated truth. | C30 Signs at the arrival platform, C31 Board that clears a departed train | Claude |
| Guide the change | The commuter is led along the path from one platform to the next. | C29 Way to the new platform, C32 Lit path in the station | Claude |
| Change the operation, not the information | The connection or the replacement train is held or placed so the information is not needed. | C22 Passante holds for the metro, C23 "I am coming" signal, C35 Next train on the same platform, C36 Next train waits for the transfer | Claude |
| Learn from habit and past trips | What usually happens, or what the commuter usually does, fills in what nobody has said. | C12 Usual train learned, not entered, C24 Typical delay of this train | Claude |

## Unclassified

| concept | why it is not in a family |
|---|---|
| H5 smart alarm | The file gives only the name. It could be an alarm that warns at home (it would join "The surroundings tell") or an alarm that changes the wake-up time when the train is late (a planning answer, which has no family here). Placing it would mean choosing what it does for you. |

## Families held by one hand only

- **Yours alone:** "The warning waits where the commuter already looks" (H6). It is the only answer in either file where the information does not come to the commuter: it is there when they open the tool.
- **Claude's alone:** nine families. They are "The message carries the decision", "A verdict, not data", "Choose at the fork", "Count the change, not only the trains", "Information in the vehicle", "Information in the station", "Guide the change", "Change the operation, not the information" and "Learn from habit and past trips".
  - **Eight of them answer HMW2 or HMW3:** ConceptsHuman.md has concepts for HMW1 only. One of the eight, "Learn from habit and past trips", also answers HMW1.
  - **One answers HMW1 only, the question both files share:** "The message carries the decision".
- **Both hands:** "The service speaks first, on a personal channel", "The surroundings tell", and "People as the source".
  - On HMW1 your seven concepts fall almost entirely in these three families. They name **channels**: app, e-mail, chat, home assistant, social group.
  - Claude's HMW1 concepts in the same families name **when and how** the warning speaks: at exit time, silent if on time, escalating.

## Count

| | Number |
|---|---|
| Concepts in | 43 (7 yours, 36 Claude's) |
| Families out | 13 (1 yours alone, 9 Claude's alone, 3 shared) |
| Unclassified | 1 (H5) |
