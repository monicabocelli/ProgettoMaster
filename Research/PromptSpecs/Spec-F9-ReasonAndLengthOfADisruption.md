# Spec · F9 · Reason and length of a disruption

## 1 · Header

| | |
|---|---|
| Spec | Spec-F9-ReasonAndLengthOfADisruption.md |
| Story | [Story-F9-ReasonAndLengthOfADisruption.md](../UserStories/Story-F9-ReasonAndLengthOfADisruption.md) |
| Feature | F9 · Reason and expected length of a delay or disruption · [strong] |
| Commuter | The Somma Lombardo commuter who must leave work by 18:15 |
| Moment | The evening of a blockage, when the commuter arrives at Rho Fiera and "non c'erano avvisi da nessuna parte" |
| Status | Confirmed |

## 2 · User story

As **the Somma Lombardo commuter who must leave work by 18:15**, in **the evening of a blockage, when I arrive at Rho Fiera and "non c'erano avvisi da nessuna parte"**, I want **to know why the train is late or the line is blocked, and how long it is expected to last**, so that **I can take a different decision, such as asking to be collected, instead of waiting two hours**.

## 3 · Purpose

The commuter knows why their train is late or the line is blocked, and how long it is expected to last, in time to decide instead of waiting.

## 4 · Commuter and situation

The commuter goes home from Rho Fiera by regional train. One evening a person was hit by a train at Vanzago, just after Rho Fiera. The commuter arrived at the station and found no notice anywhere. The boards showed times, the loudspeaker said the train was arriving, then trains turned cancelled or 40 minutes late; their own train stayed "in limbo". The cause came only from other passengers. Without the reason they could not judge how serious it was, and they waited two hours. Knowing it, they would have asked to be collected, taken a bus more seriously, or asked a colleague for a lift.

> "aver saputo prima qual era la motivazione mi avrebbe portato a prendere decisioni diverse"

## 5 · What the service needs to know

- **The commuter's usual trip** — the line and the train they take home.
- **The disruption on that line** — whether the commuter's train is late, cancelled or blocked.
- **The cause** — what happened and where, in words a commuter understands (for example, a person hit by a train at Vanzago).
- **The expected length** — until when the disruption is expected to last, if known.
- **How sure the length is** — whether the operator has given an end, or not yet.
- **Where the commuter is along the trip** — still at the office, on the way, or at the station.

## 6 · When it acts

**It acts when:**
- the commuter's train is late by at least the threshold **[to define]**, cancelled, or the line is blocked, and
- the commuter has not yet left on a way home.

**It stays silent when:**
- the delay is below the threshold;
- the disruption is not on the commuter's line;
- nothing about the cause or the length has changed since the last message.

## 7 · Logic

1. If a disruption hits the commuter's train, then the service tells the commuter the cause and the expected length, as soon as they are known, wherever the commuter is along the trip.
2. If the cause is known but the length is not, then the service gives the cause and says the length is not known yet.
3. If neither is known, then the service says there is a disruption whose cause and length are not known yet, and that it will tell more as soon as it knows.
4. If the cause or the expected length changes, then the service tells the commuter the new one.
5. If the length grows beyond what was said before, then the service says so plainly.
6. The behaviour ends when the commuter's train leaves, or the commuter leaves on another way home.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| Cause and length known | What happened and where · what it means for the commuter's train · until when | "Linea bloccata a Vanzago per un investimento. Il tuo treno da Rho Fiera non parte. Ripresa prevista non prima delle 21:00." |
| Cause known, length not | What happened · the length is not known yet | "Linea bloccata a Vanzago per un investimento. Non è ancora noto quanto durerà: ti avviso appena si sa." |
| The length grows | The new expected end | "Aggiornamento: la ripresa a Vanzago è prevista ora dopo le 22:00." |
| The service is not sure | What is not known | "C'è un problema sulla linea dopo Rho Fiera. Causa e durata non sono ancora note." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | Rule 3; it does not stay silent because the cause is missing. |
| Sources disagree | Says the information is contradictory, gives what each says, and does not choose one as certain. |
| The commuter does not follow the suggestion | There is no suggestion: the commuter decides. |
| The moment to act has passed | Once the commuter has left on a way home, nothing more. |
| The disruption ends | The behaviour stops; a message that service has resumed is not part of this specification. |

## 10 · Out of this specification

- **F1 · Warning about my usual means of transport before I leave** — telling that the train is late or cancelled before leaving is F1; here the subject is why and for how long.
- **F4 · Alternative with other modes during a disruption** — proposing other ways home is F4.
- **F26 · Help arranging a lift by car** — arranging the lift the commuter may decide on is F26.
- **A signal that service has resumed** — dropped in Features.md (#39).

## 11 · Acceptance scenarios

**Scenario 1 — The Vanzago evening**
Given a person has been hit by a train at Vanzago, just after Rho Fiera, and the commuter's train cannot run
When the cause and an expected end are known
Then the commuter is told the cause and how long it is expected to last, so they can decide, for example, to ask to be collected instead of waiting two hours

**Scenario 2 — An ordinary small delay**
Given the commuter's train is a few minutes late, below the threshold
When the commuter is on the way
Then the commuter is told nothing

**Scenario 3 — Nobody knows yet**
Given there is a fault on the line and no expected end has been given
When the commuter is at the station
Then the commuter is told the cause and that the length is not known yet

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F9; [Features.md](../Features.md), F9; [#33](../Touchpoint.md#q33), [#36](../Touchpoint.md#q36), [#37](../Touchpoint.md#q37) |
| 4 · The Vanzago evening | [C2 · SixSourcesThatDoNotAgree](../Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md); [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) |
| 5 · The cause, to judge seriousness | [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) ("saperne le motivazioni … capirne la gravità") |
| 7.1 · As soon as known, wherever the commuter is | R8.2; [C2 · OpensAppsOnlyWhenSomethingLooksWrong](../Insights/Interview-C2/Interview-C2-OpensAppsOnlyWhenSomethingLooksWrong-High.md) (would check before leaving work) |
| 7.2–7.3 · Say what is not known | R7.3; [C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md) ("non sapevano bene neanche loro") |
| 7.4–7.5 · Changes | R6.2; [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md) (an accident "will grow") |
| 9 · Sources disagree | R8.4; [#37](../Touchpoint.md#q37) |
| 9 · No resumed signal | [Features.md](../Features.md), Dropped (#39) |
| 11 · Scenario 1 | [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) |

**Open questions**
- **The ordinary-delay part** of F9 rests on C2's wish ("saperne le motivazioni…"); its closest touchpoint, #12, is Medium (Features.md).
- **Threshold [to define]** for when a delay is worth a reason.
- **An estimate given as a range** ("a rough wait is better than none", Q7-2) was removed at your request; this specification says "not known yet" instead.
- **Times in the examples** are illustrative.

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P9.1 | **The red banner with content**: cause, place and expected end, instead of a generic notice | During a line fault the Trenord app showed a generic red banner, with no times | 7.1–7.3, 8 | [C3 · GenericRedBannerNoTimes](../Insights/Interview-C3/Interview-C3-GenericRedBannerNoTimes-Medium.md): "Io ricordo che fosse molto generico"; [#33](../Touchpoint.md#q33) | ✅ |
| P9.2 | **The notice linked to my train**: the disruption shown on the commuter's own train, not only in a list of notices | After the update, notices by station are hidden and a train's delay is no longer linked to its notice | 7.1 | [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md): "Il ritardo di un treno non è più linkato l relativo avviso" | |
| P9.3 | **On the home screen, wherever the commuter is**, as the strike notice is today | The red strike notice on the home screen is one of the few points reviewers like | 7.1 | [Trenord reviews · UpdateBuriedTheFavouriteStationBoard](../Insights/Reviews-Trenord/Reviews-Trenord-UpdateBuriedTheFavouriteStationBoard-Medium.md) | |
| P9.4 | **States of the length**: "not known yet", the expected end, "it has grown" | None in the research | 7.2, 7.4–7.5 | [C2 · AnnouncementGivesTrainNumberNotConsequence](../Insights/Interview-C2/Interview-C2-AnnouncementGivesTrainNumberNotConsequence-High.md): "saperne le motivazioni perché ti aiuta a capirne la gravità" | |
| P9.5 | **The train "in limbo"**: when boards, loudspeaker and app disagree, the commuter's train is shown as uncertain, not as on time | On the evening of Vanzago the Trenord app gave nothing coherent | 7.3, 9 | [C2 · SixSourcesThatDoNotAgree](../Insights/Interview-C2/Interview-C2-SixSourcesThatDoNotAgree-High.md) | |
