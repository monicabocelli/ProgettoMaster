# Spec · F27 · Leaving earlier to keep a margin

**Story:** [Story-F27-LeavingEarlierToKeepAMargin.md](../UserStories/Story-F27-LeavingEarlierToKeepAMargin.md)

## 1 · Header

| | |
|---|---|
| Spec | Spec-F27-LeavingEarlierToKeepAMargin.md |
| Feature | F27 · Planning help for leaving earlier or keeping a buffer · [strong] |
| Rider | The Garbagnate passante rider home for the son's dinner |
| Moment | The morning of a day in the office, when the rider chooses which train to take |
| Status | Draft |

## 2 · User story

As **the Garbagnate passante rider home for the son's dinner**, in **the morning of a day in the office, when I choose which train to take**, I want **to know when to leave, or which earlier train to take, to keep a time margin**, so that **I can leave work early and catch evening trains whose delay is usually small, avoiding the trains from 18:00 on**.

## 3 · Purpose

When choosing the morning train, the rider knows which one lets them leave work in time for the evening trains whose delay is usually small, and so keep a margin for the evening.

## 4 · Rider and situation

The rider must be home for their son's dinner. In the evening the trains from 18:00 on have longer delays; the return is the fragile half of the day. To avoid them the rider takes the 6:48 in the morning, is in the office before 8:00 and leaves at 17:00. Entering at 8:30 or 9:00 would force them onto the later trains. When a delay does hit the evening, the cost falls on the family: they arrive just before dinner, in a hurry, tired and nervous. They work this out alone, from experience.

> "Mi sono sentito stanco e comunque nervoso"

## 5 · What the service needs to know

- **The rider's usual trip** — morning and evening, with the trains they can take.
- **The rider's evening constraint** — the time they must be home (for this rider, the son's dinner) **[to define]** for each rider.
- **The time the rider stays at work** — from entering to leaving (for this rider, about 9 hours: before 8:00 to 17:00).
- **The usual delay of each evening train** — how late each evening train usually is, from past days.
- **The margin the rider wants** — how much spare time they want before the constraint **[to define]**.
- **The travel days** — the days the rider goes to the office.

## 6 · When it acts

**It acts when:**
- it is the morning of a travel day, before the rider leaves home, and
- the rider is choosing the morning train.

**It stays silent when:**
- it is not a travel day;
- the rider's usual morning train already leads to an evening train with a usually small delay and the wanted margin.

## 7 · Logic

1. For each morning train, the service works out the time the rider would leave work, from the time they stay at work.
2. For that leaving time, it finds the first evening train the rider can take, and its usual delay.
3. If that evening train usually brings the rider home within the constraint and with the wanted margin, then the morning train keeps the margin.
4. The service tells the rider the latest morning train that keeps the margin, and when to leave home for it.
5. If no morning train keeps the margin, then the service says so, and gives the one that comes closest.
6. If, after the rider has been told, the usual delays of the evening trains change, then the next morning's advice follows them.
7. The behaviour ends when the rider leaves home.

## 8 · What the rider is told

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
| The rider does not follow the suggestion | Nothing more: the rider chose another train. |
| The moment to act has passed | Once the rider has left home, nothing more. |
| The disruption ends | Not applicable: this specification works on usual delays, not on a disruption. |

## 10 · Out of this specification

- **F1 · Warning about my usual means of transport before I leave** — the state of today's train is F1; here the subject is usual delays.
- **The rider's own delay rule checked every evening** (concept 11, family G) is not here.

## 11 · Acceptance scenarios

**Scenario 1 — The 6:48 to leave at 17:00**
Given the rider must be home for their son's dinner, and the evening trains from 18:00 on usually have longer delays
When the rider chooses the morning train on a day in the office
Then the rider is told that the 6:48 lets them leave work at 17:00 and catch evening trains whose delay is usually small, so they avoid the trains from 18:00 on

**Scenario 2 — The usual choice already works**
Given the rider's usual morning train already leads to an evening train with a usually small delay and the wanted margin
When the rider is choosing
Then the rider is told nothing

**Scenario 3 — Not enough past days**
Given the usual delays of the evening trains are not known
When the rider is choosing
Then the rider is told that the advice is uncertain, and no train is suggested

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, rider, moment | [UserStories.md](../UserStories.md), F27; [Features.md](../Features.md), F27 |
| 4 · The 6:48, 17:00, trains from 18:00 | [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](../Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) |
| 5 · Margin per rider | [C3 · EarlierTrainAndDoubleBuffer](../Insights/Interview-C3/Interview-C3-EarlierTrainAndDoubleBuffer-Medium.md) (7:27 instead of 7:57; 2 hours for a 1¼-hour trip); [C1 · FortyMinutesLateAndWeeklyDelays](../Insights/Interview-C1/Interview-C1-FortyMinutesLateAndWeeklyDelays-Medium.md) ("un po' di cuscinetto di tempo") |
| 5, 7.2 · Usual delay of evening trains | The story ("evening trains whose delay is usually small") |
| 7.1–7.4 · The calculation | [untraced] — the rider's own reasoning in C4's note, written as a rule |
| 7.5 · No train keeps the margin | [untraced] |
| 7.6 · Changes | R6.2 — [untraced] |
| 9 · Unknown usual delays | R7.3 |
| 11 · Scenario 1 | [C4 · HalfHourLateAndEarlyTrainToAvoidEvening](../Insights/Interview-C4/Interview-C4-HalfHourLateAndEarlyTrainToAvoidEvening-High.md) |

**Open questions**
- **F27 has no touchpoint** in Touchpoint.md (UserStories.md): leaving earlier is a habit with no moment of contact. The story rests on the interview notes alone.
- **The evening constraint and the margin [to define]**, per rider.
- **How many past days make a usual delay [to define].**
- **Chance from past evenings** ("Odds from past evenings", Q3-8) was removed at your request for Q3; this specification uses usual delays only because the story asks for them.
