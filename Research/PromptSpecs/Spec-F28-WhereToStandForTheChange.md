# Spec · F28 · Where to stand for the change

## 1 · Header

| | |
|---|---|
| Spec | Spec-F28-WhereToStandForTheChange.md |
| Story | [Story-F28-WhereToStandForTheChange.md](../UserStories/Story-F28-WhereToStandForTheChange.md) |
| Feature | F28 · Guidance to the right boarding point: where my train leaves, and where to stand on it for the change · [weak] |
| Commuter | The Lissone commuter with flexible hours |
| Moment | On the train to Garibaldi, when the commuter chooses where to sit before the change to the passante |
| Status | Confirmed |

## 2 · User story

As **the Lissone commuter with flexible hours**, in **the moment on the train to Garibaldi when I choose where to sit before the change to the passante**, I want **to know which part of the train is closest to the way out for my change**, so that **I avoid the crowd at the change**.

## 3 · Purpose

Before the change, the commuter knows which part of the train stops closest to the way out that leads to their connection, so they can sit there and avoid the crowd at the change.

## 4 · Commuter and situation

The commuter goes to work from Lissone by train to Garibaldi, then takes the passante to Lancetti. At Garibaldi many people get off and head for the same stairs. The commuter knows, from years of travelling, that one staircase at Garibaldi leads only to the passante and few people use it, so they sit at the head of the train to get off next to it. It is their own way to protect the change from the crowd. A commuter who does not know the station has nothing to tell them where to sit.

> "It is a way to protect the change from the crowd" (the note's words; the transcript is in Italian)

## 5 · What the service needs to know

- **The commuter's change** — the station where they change (Garibaldi), the train they arrive on and the connection they take there (the passante).
- **The arrival platform** — where the train stops at the station of the change.
- **The ways out of that platform** — the staircases or passages, and which of them lead to the connection.
- **Where each way out is along the platform** — near the head, the middle or the tail of the train, once it has stopped **[to define]** for each train length.
- **Where the commuter is along the trip** — on the train, with stops still ahead before the change.

## 6 · When it acts

**It acts when:**
- the commuter is on a train whose next change has a way out that leads to their connection, and
- there is still time to move along the train before arriving **[to define]**.

**It stays silent when:**
- the commuter's trip has no change at the next station where they get off;
- the part of the train closest to the way out cannot be known (it says so instead, see section 9);
- it has already told the commuter on this trip and nothing has changed.

## 7 · Logic

1. If the commuter is on a train towards a change, then the service finds the way out of the arrival platform that leads to their connection.
2. If that way out is known, then the service tells the commuter which part of the train (head, middle or tail) stops closest to it.
3. If more than one way out leads to the connection, then the service gives the part of the train closest to the nearest one **[untraced]**.
4. If, after the commuter has been told, the train is moved to another platform or the way out is closed, then the service tells them the new part of the train, if there is still time to move.
5. The behaviour ends when the commuter gets off at the change.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| Before the change | Where to sit · why: the way out it leads to · before which station | "Per il passante a Garibaldi siediti in testa al treno: scendi accanto alla scala che porta solo al passante." |
| The platform or the way out changes | What changed · the new part of the train | "A Garibaldi il treno arriva su un altro binario: per il passante ora conviene stare in coda." |
| The service is not sure | What is not known | "Non si sa su quale binario arriverà il treno a Garibaldi: non posso dirti dove sederti." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | If the arrival platform or the position of the ways out is not known, it says so; it does not guess a part of the train. |
| Sources disagree | Says the arrival platform is uncertain, and gives no part of the train. |
| The commuter does not follow the suggestion | Nothing more: the commuter chose where to sit. |
| The moment to act has passed | Once the train is arriving at the change, nothing more. |
| The disruption ends | Not applicable: this specification works on an ordinary change, not on a disruption. |

## 10 · Out of this specification

- **F28, the part about where the train leaves** — bringing the commuter to the place where their train actually leaves has no story; it was deleted at your request.
- **F13 · Crowding on the means of transport I'm going to take** — how full the next train is, is F13.
- **F3 · Next way on after a suppressed means of transport or a missed connection** — the carriage to stand in at Bovisa (concept 21, family J) belongs to the Bovisa moment, not here.
- **A marked path between platforms** (concept 35, family J) is not here.

## 11 · Acceptance scenarios

**Scenario 1 — The staircase to the passante at Garibaldi**
Given the commuter is on the train from Lissone to Garibaldi, where they change for the passante
And at Garibaldi a staircase that leads only to the passante is near the head of the train
When the train still has stops before Garibaldi
Then the commuter is told to sit at the head of the train, next to the way out for the passante, so they avoid the crowd at the change

**Scenario 2 — No change ahead**
Given the commuter's next station is where they leave the trip, with no change
When the commuter is on the train
Then the commuter is told nothing

**Scenario 3 — Platform not known**
Given the arrival platform at Garibaldi is not known
When the commuter is on the train
Then the commuter is told that where to sit cannot be said

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F28 (Set aside); [Features.md](../Features.md), F28; [HowMightWe.md](../HowMightWe.md), Q14; [#18](../Touchpoint.md#q18) |
| 4 · The head of the train, the staircase to the passante | [C3 · EarlierTrainAndDoubleBuffer](../Insights/Interview-C3/Interview-C3-EarlierTrainAndDoubleBuffer-Medium.md) ("C3 sits at the head of the train to get off next to a staircase at Garibaldi that leads only to the passante and that few people use") |
| 4 · Trip Lissone, Garibaldi, passante to Lancetti | [UserStories.md](../UserStories.md), "Who the stories are about" (C3) |
| 6, 7.1–7.2 · The part of the train closest to the way out | The story |
| 6 · Time to move along the train | R8.2 — [untraced] |
| 7.3 · Nearest of several ways out | [untraced] |
| 7.4 · Platform or way out changes | R6.2; [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) (platforms changed at the last minute, at Rho Fiera) |
| 9 · Do not guess | R7.3 |
| 10 · The deleted part of F28 | [UserStories.md](../UserStories.md), Set aside |
| 11 · Scenario 1 | [C3 · EarlierTrainAndDoubleBuffer](../Insights/Interview-C3/Interview-C3-EarlierTrainAndDoubleBuffer-Medium.md) |

**Open questions**
- **F28 is set aside** in UserStories.md, and R1.2 excluded it; this specification was written at your request.
- **F28 is [weak]** (Features.md): this part rests on one Medium-confidence note (C3), and #18 is rated Medium.
- **F28 joins two features** (F18 and F25); only the part about where to stand on the train has a story.
- **The value is C3's own habit**: the note shows what C3 does, from experience. Whether a commuter who already knows the station wants to be told every time is not in the research **[to define]**.
- **"Few people use it"**: the note says C3's staircase is also less used. The story asks only for the closest way out; choosing the least crowded one is not in this specification.
- **Position of the ways out by train length [to define].**
- **Time needed to move along the train [to define].**

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P28.1 | **"Sit at the head of the train"** before Garibaldi, with the way out it leads to (concept 21) | None in the research | 7.1–7.2, 8 | [ConceptsMerged.md](../ConceptsMerged.md), concept 21; [C3 · EarlierTrainAndDoubleBuffer](../Insights/Interview-C3/Interview-C3-EarlierTrainAndDoubleBuffer-Medium.md) | |
| P28.2 | **Update when the arrival platform changes**: the new part of the train, if there is still time to move | The platform is shown in the app | 7.4, 8 | [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md) (platform useful) | |
| P28.3 | **"Platform not known"** message: no advice on where to sit | None in the research | 8 "not sure" | Spec section 8 | |

**Caveats from the research**
- F28 is a set-aside, [weak] story. Whether a commuter who already knows the station wants to be told every time is not in the research.
