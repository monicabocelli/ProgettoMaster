# Spec · F4 · Other way home during a disruption

## 1 · Header

| | |
|---|---|
| Spec | Spec-F4-OtherWayHomeDuringADisruption.md |
| Story | [Story-F4-OtherWayHomeDuringADisruption.md](../UserStories/Story-F4-OtherWayHomeDuringADisruption.md) |
| Feature | F4 · Alternative with other modes during a disruption · [strong] |
| Commuter | The Lissone commuter with flexible hours |
| Moment | At Garibaldi, during a line fault, when the commuter gets on a train to Monza "senza sapere bene cosa fare" |
| Status | Confirmed |

## 2 · User story

As **the Lissone commuter with flexible hours**, in **the moment at Garibaldi, during a line fault, when I get on a train to Monza "senza sapere bene cosa fare"**, I want **to see another way home from where I am, including the buses nearby**, so that **I get off at the right stop for the bus near home instead of being stuck at Monza**.

## 3 · Purpose

During a disruption, the commuter knows the other ways home from where they are, and the last stop where getting off still leads to a bus near home, before the train passes it.

## 4 · Commuter and situation

The commuter goes home from Garibaldi to Lissone by train, one every half hour. During a line fault they get on any train towards Monza, to get closer and decide later. Nothing tells them how bad it is at Monza, or which buses run near the stations on the way. At Monza the platforms are full; they take a bus at random in front of the station and only then look where it goes. Buses outside Milan are, for them, an information void, even though their ticket already covers the urban buses of Monza. Knowing how things stood, they would have got off one stop earlier, at Sesto San Giovanni, and taken a bus that goes near home.

> "inizio ad avvicinarmi e poi vedo cosa fare"

## 5 · What the service needs to know

- **The commuter's usual trip and home** — the line home and the place where the commuter lives (Lissone).
- **The disruption on the commuter's line** — where it is, and whether trains towards home are stopped, cancelled or turned back.
- **Where the commuter is along the trip** — the station they are at, or the train they are on and its next stops.
- **The ways home from each place ahead** — from the station where the commuter is and from each next stop: buses, trams and trains that end near home, with their next departures.
- **The last stop for the bus home** — the last stop ahead where getting off still leads to a bus that goes near home.
- **Whether each way runs** — a way that is itself stopped or diverted is not offered.

## 6 · When it acts

**It acts when:**
- a disruption stops or breaks the commuter's usual way home, and the commuter is on the way: at a station, or on a train.

**It stays silent when:**
- there is no disruption on the commuter's way home;
- the usual way home still works, with no more delay than the commuter's usual alternatives would add.

## 7 · Logic

1. If a disruption breaks the commuter's way home, then the service gives the other ways home that start from where the commuter is, including buses and trams nearby.
2. If the commuter is on a train, then the service also looks at each stop ahead and finds the last one where getting off still leads to a bus near home.
3. If such a last stop exists, then the service tells the commuter its name and the bus, before the train reaches it.
4. If no way home exists from where the commuter is or from the stops ahead, then the service says so plainly.
5. If, after the commuter has been told, a way offered stops running or its bus leaves, then the service tells them the next way that still works.
6. If the train passes the last stop for the bus home, then the service gives the ways home from the next places ahead, if any.
7. If the disruption ends while the commuter is still on the way, then the service tells them once that the usual way home works again.
8. The behaviour ends when the commuter is on a way home that leads near home, or arrives.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| The way home is broken | Trains home are stopped · other ways from here, with the buses · until when each can be taken | "Treni per Lissone fermi per un guasto. Da qui puoi tornare con il bus che parte da Sesto San Giovanni alle 18:25 e ferma vicino a casa." |
| The last stop for the bus home | Get off at this stop for the bus · which bus and when · this is the last stop where it works | "Scendi a Sesto San Giovanni: da lì il bus per Lissone parte alle 18:25. È l'ultima fermata da cui c'è un bus vicino a casa." |
| No way found | No other way home from here · what is known | "Da qui non c'è un altro modo per tornare a Lissone con i mezzi pubblici." |
| The service is not sure | What is uncertain · the way that is known | "Non è sicuro che il bus delle 18:25 da Sesto sia in orario. È comunque l'ultima fermata da cui c'è un bus per Lissone." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | If the times of a bus are not known, it says the bus exists and that its time is unknown; it does not hide the way. |
| Sources disagree | Says which way is uncertain and why, and keeps the ways whose state is known first. |
| The commuter does not follow the suggestion | If the commuter stays on past the last stop for the bus home, rule 6 applies. |
| The moment to act has passed | Once the last stop is passed, it is no longer offered. |
| The disruption ends | Rule 7. |

## 10 · Out of this specification

- **F13 · Crowding on the means of transport I'm going to take** — how full Monza is (concept 23, Q7-1) is F13.
- **F9 · Reason and expected length of a delay or disruption** — why the line is down and for how long is F9.
- **F26 · Help arranging a lift by car** — ways home that are not public transport (concept 38) are not here.
- **Buying the ticket for the bus** (concept 41, family L) is not here.

## 11 · Acceptance scenarios

**Scenario 1 — Garibaldi, train to Monza, bus from Sesto**
Given the commuter is at Garibaldi during a line fault and gets on a train towards Monza
And a bus from Sesto San Giovanni goes near the commuter's home
When the train leaves Garibaldi
Then the commuter is told, before Sesto San Giovanni, that Sesto is the last stop where getting off leads to the bus near home, with its departure, so they get off there instead of being stuck at Monza

**Scenario 2 — No disruption**
Given the trains to Lissone run as usual
When the commuter is at Garibaldi
Then the commuter is told nothing

**Scenario 3 — No other way**
Given the line home is blocked and no bus or train from the places ahead goes near home
When the commuter is on the way
Then the commuter is told plainly that there is no other way home by public transport

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F4; [Features.md](../Features.md), F4; [#40](../Touchpoint.md#q40), [#30](../Touchpoint.md#q30), [#32](../Touchpoint.md#q32), [#34](../Touchpoint.md#q34), [#35](../Touchpoint.md#q35), [#41](../Touchpoint.md#q41) |
| 4 · The episode | [C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md); [C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md); [C3 · ThreeAppsNeededOutsideMilan](../Insights/Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md) |
| 7.1 · Other ways with all public transport | Concept 37, [ConceptDocument.md](../ConceptDocument.md) |
| 7.2–7.3 · Last stop for the bus home | Concept 44, [ConceptDocument.md](../ConceptDocument.md) — **[untraced]** (the move itself); the "so that" of the story |
| 7.4 · Say when there is no way | [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) ("non esistono alternative") |
| 7.5–7.6 · Changes after | R6.2 — [untraced] |
| 7.7 · Disruption ends | [untraced] |
| 6 · Silent without a disruption | R6.3 |
| 9 · Uncertain bus times | [Moovit · LiveBusDataNotReliable](../Insights/Reviews-Moovit/Reviews-Moovit-LiveBusDataNotReliable-Medium.md); R8.4 |
| 11 · Scenario 1 | [C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) |

**Open questions**
- **The move itself is [untraced]** (ConceptDocument.md): the story asks to see another way home; naming the last stop (concept 44) goes one step further.
- **Concept 37 is wider than its story** (ConceptDocument.md): it covers delays, missed connections and suppressed trains; this specification keeps it to disruptions, as the story does.
- **F4's moment leans on one note** (#40, C3, Medium).
- **#41 is ambiguous**: the notes and the transcript disagree on who suggested the bus.
- **"Near home" [to define]**: how close a bus must end to count.
- **Times in the examples** are illustrative.

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P4.1 | **"Other ways home" when the line is broken**, from where the commuter is, including buses and trams nearby | Missing: the Trenord app stops at the information and gives no alternative with metro, bus or tram; a reviewer asks for it | 6, 7.1, 7.4, 8 | [Trenord · StopsAtTheInformation](../Insights/CompetitiveAnalysis-Trenord/CompetitiveAnalysis-Trenord-StopsAtTheInformation-Low.md); [Trenord reviews · AsksForConnectionsAndAlternatives](../Insights/Reviews-Trenord/Reviews-Trenord-AsksForConnectionsAndAlternatives-Low.md): "Altre app ti dicono se ci sono coincidenze , se ci sono mezzi alternativi al treno" | ✅ |
| P4.2 | **"Get off at Sesto San Giovanni" warning** on board: the last stop where getting off still le ads to a bus near home, with the bus and its time | None in the research | 7.2–7.3, 7.6 | [C3 · ThreeAppsNeededOutsideMilan](../Insights/Interview-C3/Interview-C3-ThreeAppsNeededOutsideMilan-High.md) | ✅ |
| P4.3 | **Only ways that run**: stopped, diverted or cancelled services are left out | The train information screen offered tickets for trains already cancelled during a strike | 5 "Whether each way runs", 7.5 | [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md): "consente l'acquisto di treni che sono già stati soppressi" | ❌ |
| P4.4 | **"The usual way works again"** message, once | None in the app; trains reappear on the boards after a blockage | 7.7 | [#39](../Touchpoint.md#q39) | ❌ |
| P4.5 | **Information on the bus line of interest, and buying its ticket** in the Trenord app (concept 41) | Tickets and passes are in the app | Out of this spec (section 10: buying the ticket is not here) | [ConceptsMerged.md](../ConceptsMerged.md), concept 41 | ✅ |

**Caveats from the research**
- C2 looked for alternatives with Google Maps, not with the Trenord app (InterviewNotes-C2, B4). For C3 buses outside Milan are an information void. Bus times in the prototype are mock data.
- P4.5 is listed only so you can decide: the specification leaves the ticket out.
