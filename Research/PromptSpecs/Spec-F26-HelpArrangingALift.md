# Spec · F26 · Help arranging a lift

## 1 · Header

| | |
|---|---|
| Spec | Spec-F26-HelpArrangingALift.md |
| Story | [Story-F26-HelpArrangingALift.md](../UserStories/Story-F26-HelpArrangingALift.md) |
| Feature | F26 · Help arranging a lift by car · [strong] |
| Commuter | The Somma Lombardo commuter who must leave work by 18:15 |
| Moment | The evening of the blockage, stuck at Rho Fiera with no train leaving and no bus the commuter knows of |
| Status | Confirmed |

## 2 · User story

As **the Somma Lombardo commuter who must leave work by 18:15**, in **the evening of the blockage, stuck at Rho Fiera with no train leaving and no bus I know of**, I want **help arranging a lift by car from where I am**, so that **I can still get home**.

## 3 · Purpose

When no public transport takes the commuter home, they get the information they need to arrange a lift by car, so they can still get home.

## 4 · Commuter and situation

On the evening of the Vanzago blockage the commuter was at Rho Fiera with no train leaving and no bus they knew of. They thought of asking someone to come by car, then waited because trains came back on the boards. After two hours they took the first train as far as Gallarate and were collected there. Knowing the situation earlier, they would have asked to be collected at Rho Fiera, or a colleague for a lift to a station after the blocked point. Other commuters do the same: they call someone to ask where they are and whether they have the car, or rely on a partner at home.

> "non sarei più riuscita ad arrivare a casa in nessun modo"

## 5 · What the service needs to know

- **Where the commuter is** — the station where they are stuck (Rho Fiera).
- **That the commuter is stuck** — no train towards home will leave within the time limit **[to define]**, and no other public transport way home is known.
- **The commuter's home** — where the lift would take them.
- **The places a lift could start from** — the station where the commuter is, and the stations after the blocked point from where trains towards home still run.
- **How long the blockage is expected to last** — if known.

## 6 · When it acts

**It acts when:**
- the commuter is stuck: no train towards home within the time limit, and no other public transport way home.

**It stays silent when:**
- a train towards home will leave within the time limit;
- another public transport way home exists.

## 7 · Logic

1. If the commuter is stuck, then the service tells them that waiting will be long and that a lift is a way home.
2. If a station after the blocked point has trains towards home, then the service gives it as a place to be driven to, as well as the station where the commuter is.
3. When the commuter chooses a place, the service gives them where and when to be collected, in words they can pass on to the person who drives.
4. If, after the commuter has been told, trains towards home start running again within the time limit, then the service tells them once, so they can call off the lift.
5. The behaviour ends when the commuter leaves the station, by car or by train.

## 8 · What the commuter is told

| When | What the message says, in order | Example |
|---|---|---|
| The commuter is stuck | No train home for a long time · a lift is a way home · from where | "Da Rho Fiera non partono treni per Somma Lombardo per almeno due ore. Puoi farti venire a prendere qui, oppure a Gallarate, da dove i treni circolano." |
| The place is chosen | Where and when to be collected, to pass on | "Punto di ritrovo: stazione di Rho Fiera, uscita principale, dalle 19:15." |
| Trains run again | Trains home run again · from when | "I treni da Rho Fiera per Somma Lombardo sono ripartiti: il prossimo parte alle 19:40." |
| The service is not sure | The length is not known | "Non si sa quando i treni riprenderanno. Se aspetti, potrebbe volerci molto." |

## 9 · Exceptions

| Case | What the service does |
|---|---|
| Information missing or late | If the length of the blockage is not known, it says so; it does not wait for it before telling the commuter they are stuck. |
| Sources disagree | Says whether trains will leave is uncertain, and that a lift remains a way home. |
| The commuter does not follow the suggestion | If the commuter waits, the service tells them only when trains run again. |
| The moment to act has passed | Once the commuter has left the station, nothing more. |
| The disruption ends | Rule 4. |

## 10 · Out of this specification

- **F9 · Reason and expected length of a delay or disruption** — why the line is blocked is F9; here the length is used only to say that waiting will be long.
- **F4 · Alternative with other modes during a disruption** — public transport ways home are F4; this specification acts when there are none.
- **Taxi and car-sharing** (concept 38, family C) are not here.

## 11 · Acceptance scenarios

**Scenario 1 — Stuck at Rho Fiera**
Given the line after Rho Fiera is blocked and no train towards Somma Lombardo will leave for a long time
And the commuter knows no bus home
When the commuter is at Rho Fiera
Then the commuter is told that waiting will be long, that they can be collected at Rho Fiera or at a station after the blocked point, and where and when, so they can still get home

**Scenario 2 — A train leaves soon**
Given a train towards home will leave within the time limit
When the commuter is at the station
Then the commuter is told nothing

**Scenario 3 — Trains come back**
Given the commuter has arranged a lift
When trains towards home start running again within the time limit
Then the commuter is told once that trains run again

## 12 · Traceability

| Rule | Source |
|---|---|
| Purpose, commuter, moment | [UserStories.md](../UserStories.md), F26; [Features.md](../Features.md), F26 |
| 4 · The episode | [C2 · HomeAtElevenAndStrictExitTime](../Insights/Interview-C2/Interview-C2-HomeAtElevenAndStrictExitTime-Medium.md); [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) |
| 4 · Other commuters | [C1 · WaitsOrSwitchesToTheCar](../Insights/Interview-C1/Interview-C1-WaitsOrSwitchesToTheCar-Medium.md) ("tu dove sei … sei in macchina?"); [C3 · AlternativeCameFromAColleague](../Insights/Interview-C3/Interview-C3-AlternativeCameFromAColleague-Medium.md) |
| 6 · Only when stuck | The story ("no train leaving and no bus I know of") |
| 7.1 · Waiting will be long | [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) (would have asked to be collected) |
| 7.2 · A station after the blocked point | [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) ("a lift to a station after the blocked point") |
| 7.3 · Where and when, to pass on | [untraced] |
| 7.4 · Trains come back | [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) (waited because trains appeared again) |
| 11 · Scenario 1 | [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) |

**Open questions**
- **F26 has no touchpoint** in Touchpoint.md (UserStories.md): lifts are contacts between people, not with the service. The story rests on the interview notes alone.
- **What "help arranging" covers** beyond the place and time to be collected is not in the research; contacting the driver is left out.
- **Time limit for "stuck" [to define].**
- **Times and the meeting point in the examples** are illustrative.

## 13 · Prototype proposals from the Trenord app

> **To choose.** This section is added on request, outside the template. It names the Trenord app, its screens and its notifications, which R4 keeps out of sections 1–12. Each proposal starts from what the research says the Trenord app already does or lacks, and is tied to the rules of this specification. Nothing comes from outside `Research/`. In the **Keep** column, write ✅ to keep a proposal or ❌ to drop it.

| # | Proposal for the prototype | Starting point in the Trenord app (from the research) | Spec rules | Evidence | Keep |
|---|---|---|---|---|---|
| P26.1 | **"Long wait" warning with the lift as a way home**, from the station where the commuter is (Rho Fiera) or from a station after the blocked point where trains run (Gallarate) | None: the research shows no Trenord app element for lifts | 6, 7.1–7.2, 8 | [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md): "asked to be collected at Rho Fiera, or asked a colleague for a lift to a station after the blocked point" | |
| P26.2 | **Meeting point ready to pass on**: where and when to be collected, as a text the commuter can send to the person who drives | None in the research | 7.3, 8 | [C1 · WaitsOrSwitchesToTheCar](../Insights/Interview-C1/Interview-C1-WaitsOrSwitchesToTheCar-Medium.md): "tu dove sei … sei in macchina?" | |
| P26.3 | **"Trains run again"** message, so the commuter can call off the lift | None in the research | 7.4 | [C2 · NoAlternativeFoundWaitedTwoHours](../Insights/Interview-C2/Interview-C2-NoAlternativeFoundWaitedTwoHours-Medium.md) (waited because trains appeared again); [#39](../Touchpoint.md#q39) | |

**Caveats from the research**
- F26 has no touchpoint: lifts are contacts between people. No proposal here starts from the Trenord app; all are new.
