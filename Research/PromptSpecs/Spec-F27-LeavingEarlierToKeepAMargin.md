# Spec · F27 · Leaving earlier to keep a margin

## 1 · Header

| | |
|---|---|
| Spec | Spec-F27-LeavingEarlierToKeepAMargin.md |
| Story | [Story-F27-LeavingEarlierToKeepAMargin.md](../UserStories/Story-F27-LeavingEarlierToKeepAMargin.md) |
| Feature | F27 · Planning help for leaving earlier or keeping a buffer · [strong] |
| Commuter | The Garbagnate passante commuter home for the son's dinner |
| Moment | The morning of a day in the office, when the commuter chooses which train to take |
| Status | Confirmed |

## 2 · User story

As **the Garbagnate passante commuter home for the son's dinner**, in **the morning of a day in the office, when I choose which train to take**, I want **to know when to leave, or which earlier train to take, to keep a time margin**, so that **I can leave work early and catch evening trains whose delay is usually small, avoiding the trains from 18:00 on**.

## 3 · Purpose

When choosing the morning train, the commuter knows which one lets them leave work in time for the evening trains whose delay is usually small, and so keep a margin for the evening.

## 4 · Commuter and situation

The commuter must be home for their son's dinner. In the evening the trains from 18:00 on have longer delays; the return is the fragile half of the day. To avoid them the commuter takes the 6:48 in the morning, is in the office before 8:00 and leaves at 17:00. Entering at 8:30 or 9:00 would force them onto the later trains. When a delay does hit the evening, the cost falls on the family: they arrive just before dinner, in a hurry, tired and nervous. They work this out alone, from experience.

> "Mi sono sentito stanco e comunque nervoso"

## 5 · What the service needs to know

- **The commuter's usual trip** — morning and evening, with the trains they can take.
- **The commuter's evening constraint** — the time they must be home (for this commuter, the son's dinner) **[to define]** for each commuter.
- **The time the commuter stays at work** — from entering to leaving (for this commuter, about 9 hours: before 8:00 to 17:00).
- **The usual delay of each evening train** — how late each evening train usually is, from past days.
- **The margin the commuter wants** — how much spare time they want before the constraint **[to define]**.
- **The travel days** — the days the commuter goes to the office.

## 6 · When it acts

**It acts when:**
- it is the morning of a travel day, before the commuter leaves home, and
- the commuter is choosing the morning train.

**It stays silent when:**
- it is not a travel day;
- the commuter's usual morning train already leads to an evening train with a usually small delay and the wanted margin.

## 7 · Logic

1. For each morning train, the service works out the time the commuter would leave work, from the time they stay at work.
2. For that leaving time, it finds the first evening train the commuter can take, and its usual delay.
3. If that evening train usually brings the commuter home within the constraint and with the wanted margin, then the morning train keeps the margin.
4. The service tells the commuter the latest morning train that keeps the margin, and when to leave home for it.
5. If no morning train keeps the margin, then the service says so, and gives the one that comes closest.
6. If, after the commuter has been told, the usual delays of the evening trains change, then the next morning's advice follows them.
7. The behaviour ends when the commuter leaves home.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| A morning train keeps the margin | Which morning train · when to leave home · the evening train it leads to | "Per essere a casa in tempo stasera prendi il treno delle 6:48: esci dall'ufficio alle 17:00 e prendi un treno di solito puntuale, prima di quelli delle 18:00." |
| No train keeps the margin | No train keeps the margin · the closest one | "Oggi nessun treno ti lascia il margine che vuoi: quello delle 6:48 è il più vicino." |
| The service is not sure | The usual delays are not known well enough | "Ci sono pochi giorni di storico per i treni della sera: il consiglio è incerto." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | If the usual delays of the evening trains are not known, it says so and gives no advice. |
| Sources disagree | Says the advice is uncertain. |
| The commuter does not follow the suggestion | Nothing more: the commuter chose another train. |
| The moment to act has passed | Once the commuter has left home, nothing more. |
| The disruption ends | Not applicable: this specification works on usual delays, not on a disruption. |

## 10 · Out of this specification

- **F1 · Warning about my usual means of transport before I leave** — the state of today's train is F1; here the subject is usual delays.
- **The commuter's own delay rule checked every evening** (concept 11, family G) is not here.

## 11 · Acceptance scenarios

**Scenario 1 — The 6:48 to leave at 17:00**
Given the commuter must be home for their son's dinner, and the evening trains from 18:00 on usually have longer delays
When the commuter chooses the morning train on a day in the office
Then the commuter is told that the 6:48 lets them leave work at 17:00 and catch evening trains whose delay is usually small, so they avoid the trains from 18:00 on

**Scenario 2 — The usual choice already works**
Given the commuter's usual morning train already leads to an evening train with a usually small delay and the wanted margin
When the commuter is choosing
Then the commuter is told nothing

**Scenario 3 — Not enough past days**
Given the usual delays of the evening trains are not known
When the commuter is choosing
Then the commuter is told that the advice is uncertain, and no train is suggested

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F27; [Features.md](../Features.md), F27 |
| 4 · The 6:48, 17:00, trains from 18:00 | [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](../Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) |
| 5 · Margin per commuter | [C3 · EarlierTrainAndDoubleBuffer](../Insights/Interview-C3/Interview-C3-EarlierTrainAndDoubleBuffer-Medium.md) (7:27 instead of 7:57; 2 hours for a 1¼-hour trip); [C1 · FortyMinutesLateAndWeeklyDelays](../Insights/Interview-C1/Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium.md) ("un po' di cuscinetto di tempo") |
| 5, 7.2 · Usual delay of evening trains | The story ("evening trains whose delay is usually small") |
| 7.1–7.4 · The calculation | [untraced] — the commuter's own reasoning in C4's note, written as a rule |
| 7.5 · No train keeps the margin | [untraced] |
| 7.6 · Changes | R6.2 — [untraced] |
| 9 · Unknown usual delays | R7.3 |
| 11 · Scenario 1 | [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](../Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) |

**Open questions**
- **F27 has no touchpoint** in Touchpoint.md (UserStories.md): leaving earlier is a habit with no moment of contact. The story rests on the interview notes alone.
- **The evening constraint and the margin [to define]**, per commuter.
- **How many past days make a usual delay [to define].**
- **Chance from past evenings** ("Odds from past evenings", Q3-8) was removed at your request for Q3; this specification uses usual delays only because the story asks for them.

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P27.1 | **Morning advice**: the latest morning train that keeps the margin, when to leave home, and the evening train it leads to | No planner: C1 checks the train in the Trenord app at breakfast but uses no planner | 7.1–7.5, 8 | [C1 · ChecksTrainAtBreakfastNoPlanner](../Insights/Interview-C1/Interview-C1-ChecksTrainAtBreakfastNoPlanner-Medium.md); [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](../Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) | |
| P27.2 | **My day settings**: the evening constraint, the margin wanted, the hours at work, the travel days | None in the research | 5 | [C3 · EarlierTrainAndDoubleBuffer](../Insights/Interview-C3/Interview-C3-EarlierTrainAndDoubleBuffer-Medium.md) | |
| P27.3 | **The usual delay of each evening train**, shown when choosing, with "few days of history" when it is not known well enough | None in the research | 5, 7.6, 8 "not sure" | [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](../Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) (trains from 18:00 on are later) | |

**Caveats from the research**
- F27 has no touchpoint: leaving earlier is a habit, with no moment of contact. No proposal here starts from an existing Trenord app element.
