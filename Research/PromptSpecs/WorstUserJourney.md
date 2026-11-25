# Worst user journey · The evening everything breaks

## About this journey

This journey follows one commuter through their worst possible day. It is not the happy path: at almost every step the service meets the hard cases its specifications describe, such as sources that disagree, information that is missing, suggestions the commuter does not follow, moments to act that pass, and the case where no way home exists.

- **Commuter:** a composite built on the Garbagnate passante commuter (C4), who must be home for their son's dinner. Their route: passante Garbagnate ↔ Porta Venezia, metro M1 Porta Venezia ↔ Sesto Marelli. The other way home in the evening: stay on the metro to Cadorna and take the 18:00 train. Situations from the other commuters (Rho Fiera, Monza, Garibaldi) are moved onto this route so one day can cover most specifications.
- **Day:** an ordinary office day (a Monday) that turns into a line fault in the evening.
- **Usual trips:** the commuter's two usual trips are known to the service (F29): Garbagnate Milanese → Sesto Marelli, passante S1 06:48 then M1 07:21, and Sesto Marelli → Garbagnate Milanese, M1 17:12 then passante S1 17:39. F2 and F4 speak about these trips only while they are *in use*.
- **Coverage:** all 12 specifications appear: the 11 of this folder and [F29 · My usual trip](../Specifications/PromptSpec-F29-SettingMyUsualTrip.md). F27 is *Rejected* and F13 is *Rejected?*; they are kept because they shape the worst case.
- **References:** each step names the specification, section (§) and rule that the event triggers. "§7.4" means section 7 (Logic), rule 4. "§9" means the Exceptions table. For the three specifications the prototype builds (F2, F4, F29), the rule ids of the prototype specs are given as well: F2-R5, F4-E9, F29-R9 ([Research/Specifications](../Specifications/)).
- **Prototype:** each step has a **Prototype** row saying what the prototype shows. *Built* means worked out by the prototype (F2, F4, F29, the card "Il mio viaggio" on Home, the page Notifiche); *message only* means the spec is not built, and the prototype only sends its message as a push. The whole day is the demo "Demo completa · La giornata peggiore" in the test controls (`demo-worst-evening`).
- **Times, platforms and messages** are illustrative and follow the examples in the specifications.

---

## Phase 1 · Morning: the day starts without a margin

### 1.1 · 06:20 · At home, choosing the morning train

| | |
|---|---|
| **Event** | The commuter wants to know which morning train lets them leave work early enough for the punctual evening trains (before 18:00). |
| **Service** | It has too few days of history for the evening trains, so it gives no advice. *"Ci sono pochi giorni di storico per i treni della sera: il consiglio è incerto."* |
| **Commuter** | With no advice, they skip the 6:48 and take the 7:48 out of habit. That means a later exit from work and the evening trains from 18:00 on, which are the ones they try to avoid. |
| **Feeling** | Unsure, slightly uneasy. |
| **Specs** | [F27 §8 "not sure"](Spec-F27-LeavingEarlierToKeepAMargin.md), [F27 §9 information missing](Spec-F27-LeavingEarlierToKeepAMargin.md) (no advice when usual delays are not known), [F27 §9 commuter does not follow](Spec-F27-LeavingEarlierToKeepAMargin.md) |
| **Prototype** | Message only (F27). *Built:* the card "Il mio viaggio" on Home shows the morning trip "In programma · Oggi, partenza alle 06:48" ([F29-R9](../Specifications/PromptSpec-F29-SettingMyUsualTrip.md)) |

### 1.1b · 07:40 · Leaving later than the usual trip: «Parto ora»

| | |
|---|---|
| **Event** | The commuter does not take the 06:48 they never left for. The morning usual trip is *in use* from 06:33 and is still followed as if they were on it. At 07:40, on the way to the station, they open the trip and press «Parto ora». |
| **Service** | Today's run of the usual trip is worked out again from now, on the same legs: passante S1 07:48 → Porta Venezia 08:18, M1 08:21 → Sesto Marelli 08:33. The saved trip does not change; tomorrow the usual times are back. The card on Home follows the new runs. |
| **Commuter** | They see their real train on Home instead of one that left an hour ago. |
| **Feeling** | A little more in control. |
| **Specs** | [F29-R9](../Specifications/PromptSpec-F29-SettingMyUsualTrip.md) (followed on its days and hours), [F29 · E13](../Specifications/PromptSpec-F29-SettingMyUsualTrip.md) (on another train: back to the timetable of the train taken), [F4 · E9](../Specifications/PromptSpec-F4-OtherWayHomeDuringADisruption.md) (on another train today: nothing about the usual one) |
| **Prototype** | *Built:* «Parto ora» on the trip page (it replaces "Sono a bordo", F29-R12); the runs come from each line's frequency (`headwayMinutes`) |

### 1.2 · 07:55 · On the passante, choosing where to sit for the change

| | |
|---|---|
| **Event** | The commuter wants to sit in the part of the train closest to the way out to the M1 at Porta Venezia. |
| **Service** | Sources disagree on the arrival platform, so it names no part of the train. *"Non si sa su quale binario arriverà il treno: non posso dirti dove sederti."* One stop before Porta Venezia the platform is confirmed, but there is no time left to move along the train, so the service says nothing more. |
| **Commuter** | They stay in the middle of the train and get off into the crowd heading for the same stairs. |
| **Feeling** | Squeezed, irritated. |
| **Specs** | [F28 §8 "not sure"](Spec-F28-WhereToStandForTheChange.md), [F28 §9 sources disagree](Spec-F28-WhereToStandForTheChange.md) (no part of the train given), [F28 §7.4](Spec-F28-WhereToStandForTheChange.md) (new part of the train only if there is still time to move), [F28 §9 moment passed](Spec-F28-WhereToStandForTheChange.md) |
| **Prototype** | Message only (F28) |

### 1.3 · 08:10 · Before the change at Porta Venezia

| | |
|---|---|
| **Event** | The escalator from the passante to the M1 is out of order. A few minutes later the lift on the same path also stops. |
| **Service** | First it does not know the escalator's state: *"Non si sa se la scala mobile verso la M1 funzioni oggi."* Then it reports the lift as a second obstacle, with no extra time to count because that is not known. |
| **Commuter** | They climb the stairs in the crowd, miss two metros and reach the office 25 minutes late. To work their hours, they will leave at 17:25 instead of 17:00. |
| **Feeling** | Frustrated; the day's margin is gone. |
| **Specs** | [F14 §7.1](Spec-F14-ObstaclesOnTheChangePath.md), [F14 §7.2](Spec-F14-ObstaclesOnTheChangePath.md) (time to count only if known), [F14 §7.4](Spec-F14-ObstaclesOnTheChangePath.md) (second obstacle), [F14 §8 "not sure"](Spec-F14-ObstaclesOnTheChangePath.md), [F14 §9 information missing](Spec-F14-ObstaclesOnTheChangePath.md) (does not say the change is clear) |
| **Prototype** | Message only (F14). The same obstacle in the evening, before the change, is built in F2 ([F2-R8](../Specifications/PromptSpec-F2-ConnectionCheck.md): the move when the way to the platform has problems) |

---

## Phase 2 · Leaving work: the train "in limbo"

### 2.1 · 17:10 · At the office, warning window open

| | |
|---|---|
| **Event** | The 17:39 passante from Porta Venezia shows on time on one source, while other trains on the line turn cancelled or 40 minutes late. |
| **Service** | It warns without being asked that the state is uncertain. *"Le informazioni sul tuo treno non concordano: potrebbe essere in ritardo o soppresso. Il tabellone in stazione sarà la fonte più affidabile."* |
| **Commuter** | They cannot decide on an uncertain state, so they leave as planned. |
| **Feeling** | Anxious, alert. |
| **Specs** | [F1 §6](Spec-F1-WarningBeforeLeaving.md) (acts inside the warning window), [F1 §9 sources disagree](Spec-F1-WarningBeforeLeaving.md), [F1 §11 scenario 3](Spec-F1-WarningBeforeLeaving.md) (the train "in limbo") |
| **Prototype** | Message only (F1). *Built:* the evening trip is *in use* from 16:57: the card "Il mio viaggio" shows it with the label **In corso** ([F29-R9](../Specifications/PromptSpec-F29-SettingMyUsualTrip.md)) |

### 2.2 · 17:15 · Still at the office: why?

| | |
|---|---|
| **Event** | Something is wrong on the line, but nobody has said what. |
| **Service** | *"C'è un problema sulla linea. Causa e durata non sono ancora note."* It promises to say more as soon as it knows. |
| **Commuter** | With no cause, they cannot judge how serious it is. |
| **Feeling** | In the dark. |
| **Specs** | [F9 §7.3](Spec-F9-ReasonAndLengthOfADisruption.md) (neither cause nor length known), [F9 §9 information missing](Spec-F9-ReasonAndLengthOfADisruption.md) (does not stay silent) |
| **Prototype** | Message only (F9) |

### 2.3 · 17:22 · Leaving the office: a later change

| | |
|---|---|
| **Event** | The 17:39 passante is now 10 minutes late. |
| **Service** | It tells the commuter once, because the change is big enough to affect their choice. *"Aggiornamento: il passante delle 17:39 è in ritardo di 10 minuti."* |
| **Feeling** | Resigned. |
| **Specs** | [F1 §7.3](Spec-F1-WarningBeforeLeaving.md) (late change before the station), [F1 §7.4](Spec-F1-WarningBeforeLeaving.md) (tell again only on a real change) |
| **Prototype** | Message only (F1). *Built:* the card "Il mio viaggio" shows the line "Treno S1 delle 17:39 da Porta Venezia è in ritardo di 10 min." with the CTA **Altri modi per tornare** |

---

## Phase 3 · On the metro: the right choice that turns wrong

### 3.1 · 17:30 · On the M1, before Porta Venezia

| | |
|---|---|
| **Event** | The passante is 10 minutes late, which meets the commuter's own delay rule. The 18:00 from Cadorna runs as planned. |
| **Service** | *"Il passante delle 17:39 ha 10 minuti di ritardo. Il treno delle 18:00 da Cadorna è in orario: resta sulla metro fino a Cadorna."* The choice is open until Porta Venezia. |
| **Commuter** | They follow the suggestion and stay on the metro past Porta Venezia. |
| **Feeling** | A short moment of control. |
| **Specs** | [F2 §7.3](Spec-F2-ConnectionCheck.md) (late by at least the commuter's rule), [F2 §7.5](Spec-F2-ConnectionCheck.md) (suggest staying on, until which stop), [F2 §11 scenario 1](Spec-F2-ConnectionCheck.md) |
| **Prototype** | *Built* ([F2-R2, F2-R5](../Specifications/PromptSpec-F2-ConnectionCheck.md)): the push and the card's CTA **Verifica coincidenza**. The prototype's rule is simpler than the commuter's own delay rule: it suggests Cadorna when the passante can no longer be caught, so in the demo the metro slows down (arrival at Porta Venezia 17:46, passante 17:49) |

### 3.2 · 17:41 · Past Porta Venezia, no way back

| | |
|---|---|
| **Event** | The 18:00 from Cadorna becomes 15 minutes late. Meanwhile, the passante they left behind has recovered. |
| **Service** | It tells them once that the Cadorna train is now late. It does not report that the passante is back in time, because the last point to choose has passed. |
| **Commuter** | They have swapped one late train for another, with no way to go back. |
| **Feeling** | Betrayed by their own good decision. |
| **Specs** | [F2 §7.8](Spec-F2-ConnectionCheck.md) (the other train becomes late after the warning), [F2 §7.7](Spec-F2-ConnectionCheck.md) and [F2 §9 moment passed / disruption ends](Spec-F2-ConnectionCheck.md) (nothing after the last point to choose), [F2 §7.9](Spec-F2-ConnectionCheck.md) |
| **Prototype** | *Built:* F2 says nothing past Porta Venezia ([F2-R9](../Specifications/PromptSpec-F2-ConnectionCheck.md)); at Milano Cadorna, 17:50, F4 tells that the 18:00 is 15 minutes late, with the list of other ways ([F4-R3](../Specifications/PromptSpec-F4-OtherWayHomeDuringADisruption.md)) |

---

## Phase 4 · On the train from Cadorna: stuck, then cut short

### 4.0 · 18:12 · The usual trip's arrival time passes, the commuter is still on the way

| | |
|---|---|
| **Event** | 18:12 is when the evening usual trip should have reached Garbagnate. The commuter is still at Cadorna, on a train 15 minutes late, with the line about to break. |
| **Service** | The usual trip is followed "on its days and hours", up to its last arrival. Read literally, at 18:12 it stops being *in use*: the card on Home would switch to the next trip, "In programma · Mercoledì 06:48", in the middle of the evening. The prototype keeps the trip *in use* while F4 is still following the way home to the same destination, until the commuter arrives. |
| **Commuter** | The card keeps saying "In corso", with the disruption and **Altri modi per tornare**. |
| **Feeling** | Not abandoned, for once. |
| **Specs** | [F29-R9](../Specifications/PromptSpec-F29-SettingMyUsualTrip.md) (in use up to the last arrival), [F4 · States](../Specifications/PromptSpec-F4-OtherWayHomeDuringADisruption.md) (*closed* only when the rider arrives) |
| **Prototype** | *Built:* the trip stays in use while F4 follows a way home to its destination (`tripsInUseNow`) |

### 4.1 · 18:20 · On the train, standing still in the tunnel

| | |
|---|---|
| **Event** | The commuter is on the train from Cadorna, with a bus connection at Garbagnate. The train stops between stations and its expected arrival is no longer updated. |
| **Service** | It follows the train without being asked, and says plainly that it cannot tell the arrival time. *"Il treno è fermo e non è chiaro quando ripartirà: non si può dire se prenderai la coincidenza."* |
| **Commuter** | They keep checking by hand anyway. |
| **Feeling** | Trapped. |
| **Specs** | [F5 §7.1](Spec-F5-FollowingTheTrainImOn.md) (follows without the commuter starting anything), [F5 §7.5](Spec-F5-FollowingTheTrainImOn.md) and [F5 §9 information missing](Spec-F5-FollowingTheTrainImOn.md) (does not keep an old time) |
| **Prototype** | Message only (F5) |

### 4.2 · 18:30 · The cause arrives, and keeps getting longer

| | |
|---|---|
| **Event** | A fault on the line after Bovisa. First expected end: 20:00. Later: after 21:00. |
| **Service** | *"Linea interrotta dopo Bovisa per un guasto. Ripresa prevista non prima delle 20:00."* Then: *"Aggiornamento: la ripresa è prevista ora dopo le 21:00."* |
| **Commuter** | They now know why, but each update pushes home further away. |
| **Feeling** | Sinking. |
| **Specs** | [F9 §7.1](Spec-F9-ReasonAndLengthOfADisruption.md) (cause and length as soon as known, wherever the commuter is), [F9 §7.4](Spec-F9-ReasonAndLengthOfADisruption.md), [F9 §7.5](Spec-F9-ReasonAndLengthOfADisruption.md) (length grows, said plainly) |
| **Prototype** | Message only (F9). *Built* ([F4-R1, F4-R6](../Specifications/PromptSpec-F4-OtherWayHomeDuringADisruption.md)): F4 warns of the fault on the Cadorna – Saronno line, with the list, and "Scendi a Milano Bovisa: è l'ultima fermata da cui c'è un bus per Garbagnate Milanese, il Z113, ma il suo orario non è noto" ([F4 · E1](../Specifications/PromptSpec-F4-OtherWayHomeDuringADisruption.md)) |

### 4.3 · 18:35 · The connection at Garbagnate is lost

| | |
|---|---|
| **Event** | The train moves again, but now arrives too late for the bus at Garbagnate. |
| **Service** | It says the connection is lost and lists the intermediate stations still ahead, as places to look for another way. |
| **Specs** | [F5 §7.3](Spec-F5-FollowingTheTrainImOn.md) (connection lost, stations still ahead) |
| **Prototype** | Message only (F5) |

### 4.4 · 18:38 · Crowding ahead is unknown

| | |
|---|---|
| **Event** | The commuter will have to board another train at Bovisa. With the line down, the platforms there may be packed. |
| **Service** | It has no crowding data: *"Non si sa quanto sia affollata Bovisa in questo momento."* It does not claim the next train can be boarded. |
| **Commuter** | With nothing to go on, they stay on past Domodossola, the last stop before Bovisa. |
| **Specs** | [F13 §8 "not sure"](Spec-F13-CrowdingOnTheNextTrain.md), [F13 §9 information missing](Spec-F13-CrowdingOnTheNextTrain.md) (does not say the train is accessible), [F13 §7.4](Spec-F13-CrowdingOnTheNextTrain.md) (stop before passed, nothing more about getting off earlier) |
| **Prototype** | Message only (F13) |

### 4.5 · 18:40 · The conductor announces: the train ends at Bovisa

| | |
|---|---|
| **Event** | The train is suppressed at Bovisa. The next train towards Garbagnate leaves just after arrival. |
| **Service** | Too close to call. *"Il treno delle 18:47 dal binario 3 è al limite. Se lo perdi, il successivo parte alle 19:02 dal binario 4."* |
| **Commuter** | They run anyway: off the train, up from the lower level, down to platform 3. |
| **Specs** | [F3 §6](Spec-F3-NextWayOnAfterASuppressedTrain.md) (acts as soon as the stop is decided), [F3 §7.4](Spec-F3-NextWayOnAfterASuppressedTrain.md) (tight, both platforms), [F3 §9 commuter does not follow](Spec-F3-NextWayOnAfterASuppressedTrain.md) (does not insist if they run) |
| **Prototype** | Message only (F3) |

---

## Phase 5 · At Bovisa: every way home closes

### 5.1 · 18:48 · Empty platform

| | |
|---|---|
| **Event** | The platform is empty and full of people waiting. The board under the platform still shows the 18:47 as arriving. |
| **Service** | *"Il treno delle 18:47 è partito. Il prossimo per Garbagnate parte alle 19:02 dal binario 4."* Shortly after: the 19:02 is cancelled too, because the line beyond is down. |
| **Commuter** | Platform 4 is so crowded that even if a train came, they would not get on. |
| **Feeling** | Exhausted, out of breath, angry. |
| **Specs** | [F3 §7.6](Spec-F3-NextWayOnAfterASuppressedTrain.md) and [F3 §11 scenario 3](Spec-F3-NextWayOnAfterASuppressedTrain.md) (departed train shown as arriving), [F3 §7.5](Spec-F3-NextWayOnAfterASuppressedTrain.md) (the given train is cancelled), [F3 §9 sources disagree](Spec-F3-NextWayOnAfterASuppressedTrain.md) (the main board is the most reliable), [F13 §4](Spec-F13-CrowdingOnTheNextTrain.md) ("non sarei comunque riuscita a salire") |
| **Prototype** | Message only (F3) |

### 5.2 · 18:55 · Looking for another way: buses

| | |
|---|---|
| **Event** | Trains towards Garbagnate are stopped. |
| **Service** | It offers a bus near Bovisa that goes towards Garbagnate, but its time is unknown: *"C'è un bus verso Garbagnate, ma non si sa se sia in orario."* Ten minutes later that bus is cancelled. No other public transport way home exists from Bovisa. *"Da qui non c'è un altro modo per tornare a Garbagnate con i mezzi pubblici."* |
| **Commuter** | Buses outside Milan are an information void for them; now even the one that was there is gone. |
| **Feeling** | Helpless. |
| **Specs** | [F4 §7.1](Spec-F4-OtherWayHomeDuringADisruption.md) (other ways from where the commuter is), [F4 §9 information missing](Spec-F4-OtherWayHomeDuringADisruption.md) (shows the bus with unknown time), [F4 §7.5](Spec-F4-OtherWayHomeDuringADisruption.md) (a way offered stops running), [F4 §7.4](Spec-F4-OtherWayHomeDuringADisruption.md) and [F4 §11 scenario 3](Spec-F4-OtherWayHomeDuringADisruption.md) (no way home, said plainly) |
| **Prototype** | *Built* ([F4-R5, F4 · E1, E6, E4](../Specifications/PromptSpec-F4-OtherWayHomeDuringADisruption.md)): from Milano Bovisa the list holds only the bus Z113, time unknown; at 19:05 "Il bus Z113 non circola più. Non ci sono altri viaggi con i mezzi pubblici." |

### 5.3 · 19:05 · Stuck: a lift is the only way

| | |
|---|---|
| **Event** | No train home within the time limit, and no other public transport. |
| **Service** | *"Da Bovisa non partono treni per Garbagnate per almeno due ore. Puoi farti venire a prendere qui, oppure a Novate Milanese, da dove i treni circolano."* |
| **Commuter** | Boards briefly show trains again, so they hope and wait instead of calling someone. |
| **Specs** | [F26 §7.1](Spec-F26-HelpArrangingALift.md) (stuck: a lift is a way home), [F26 §7.2](Spec-F26-HelpArrangingALift.md) (a station after the blocked point), [F26 §9 commuter does not follow](Spec-F26-HelpArrangingALift.md) (waits; told only when trains run again) |
| **Prototype** | Message only (F26) |

### 5.4 · 20:15 · Giving up on waiting

| | |
|---|---|
| **Event** | Expected end now after 22:00. The commuter finally asks their partner to come. |
| **Service** | Gives a meeting point to pass on: *"Punto di ritrovo: stazione di Bovisa, uscita principale, dalle 20:45."* Then, at 20:50, as the car arrives, trains start running again: *"I treni da Bovisa per Garbagnate sono ripartiti: il prossimo parte alle 21:02."* |
| **Commuter** | The car is already there; the message comes too late to matter. |
| **Feeling** | Bitter irony. |
| **Specs** | [F9 §7.5](Spec-F9-ReasonAndLengthOfADisruption.md) (length grows again), [F26 §7.3](Spec-F26-HelpArrangingALift.md) (where and when, in words to pass on), [F26 §7.4](Spec-F26-HelpArrangingALift.md) (trains run again, so they can call off the lift), [F26 §7.5](Spec-F26-HelpArrangingALift.md) (ends when the commuter leaves the station) |
| **Prototype** | Message only (F26, F9). *Built:* at 20:50 F4 says the trip runs again ([F4 · E5](../Specifications/PromptSpec-F4-OtherWayHomeDuringADisruption.md)) |

### 5.5 · 21:25 · Home

The son's dinner is over. In Notifiche, tab **Viaggi**, every message of the day is still there, newest first, each with its time; the red dot on the bell goes once the page is opened ([F29-R16](../Specifications/PromptSpec-F29-SettingMyUsualTrip.md): what was communicated stays visible). *Prototype: built (page Notifiche, tab Viaggi).* The commuter is tired and nervous, which is exactly the cost the morning advice was meant to prevent ([F27 §4](Spec-F27-LeavingEarlierToKeepAMargin.md): *"Mi sono sentito stanco e comunque nervoso"*).

---

## Emotional curve

| Time | Moment | Feeling | Main spec |
|---|---|---|---|
| 06:20 | No advice for the morning train | Uneasy | F27 |
| 07:40 | «Parto ora»: the trip follows the 7:48 | A little more in control | F29 |
| 07:55 | Can't tell where to sit | Irritated | F28 |
| 08:10 | Stairs, two obstacles, late to work | Frustrated | F14 |
| 17:10 | Train "in limbo" | Anxious | F1 |
| 17:15 | Cause unknown | In the dark | F9 |
| 17:30 | Stays on to Cadorna | Briefly in control | F2 |
| 17:41 | Cadorna train late too, no way back | Betrayed | F2 |
| 18:12 | The usual trip's arrival passes, still followed | Not abandoned | F29, F4 |
| 18:20 | Standing still in the tunnel | Trapped | F5 |
| 18:40 | Suppressed at Bovisa, tight change | Rushed | F3 |
| 18:48 | Empty platform, crowded platforms | Exhausted | F3, F13 |
| 18:55 | No public transport way home | Helpless | F4 |
| 20:50 | Trains resume as the car arrives | Bitter | F26, F9 |
| 21:25 | Every message of the day in Notifiche › Viaggi | Tired, but nothing lost | F29 |

## Specification coverage

| Spec | Status | Steps | Hard cases used | Prototype |
|---|---|---|---|---|
| [F1 · Warning before leaving](Spec-F1-WarningBeforeLeaving.md) | Confirmed | 2.1, 2.3 | Sources disagree; late change | Message only |
| [F2 · Connection check](Spec-F2-ConnectionCheck.md) | Confirmed | 3.1, 3.2 | Other train fails after the suggestion; last point passed | Built |
| [F3 · Next way on after a suppressed train](Spec-F3-NextWayOnAfterASuppressedTrain.md) | Confirmed | 4.5, 5.1 | Tight; commuter runs anyway; departed train on the board; given train cancelled | Message only |
| [F4 · Other way home during a disruption](Spec-F4-OtherWayHomeDuringADisruption.md) | Confirmed | 5.2 | Unknown bus time; way stops running; no way home | Built |
| [F5 · Following the train I'm on](Spec-F5-FollowingTheTrainImOn.md) | Confirmed | 4.1, 4.3 | Train standing still; connection lost | Message only |
| [F9 · Reason and length of a disruption](Spec-F9-ReasonAndLengthOfADisruption.md) | Confirmed | 2.2, 4.2, 5.4 | Nothing known; length grows twice | Message only |
| [F13 · Crowding on the next train](Spec-F13-CrowdingOnTheNextTrain.md) | Rejected? | 4.4, 5.1 | Crowding unknown; stop before passed | Message only |
| [F14 · Obstacles on the change path](Spec-F14-ObstaclesOnTheChangePath.md) | Confirmed | 1.3 | State unknown; second obstacle; extra time unknown | Message only |
| [F26 · Help arranging a lift](Spec-F26-HelpArrangingALift.md) | Confirmed | 5.3, 5.4 | Commuter waits; trains resume after the lift is arranged | Message only |
| [F27 · Leaving earlier to keep a margin](Spec-F27-LeavingEarlierToKeepAMargin.md) | Rejected | 1.1, 5.5 | Too little history: no advice; commuter takes another train | Message only |
| [F29 · My usual trip](../Specifications/PromptSpec-F29-SettingMyUsualTrip.md) | Confirmed | 1.1, 1.1b, 2.1, 2.3, 4.0, 5.5 | Trip in use but not taken; «Parto ora» later than usual; arrival time passed during a disruption | Built |
| [F28 · Where to stand for the change](Spec-F28-WhereToStandForTheChange.md) | Confirmed | 1.2 | Platform uncertain; too late to move | Message only |

## What this journey shows

- **Honest uncertainty is not enough on its own.** In steps 1.1, 1.2, 1.3, 2.1, 4.4 and 5.2 the service correctly says "not known" instead of guessing, as every spec's §9 requires. On the worst day, that leaves the commuter with nothing to act on six times.
- **A correct suggestion can still end badly.** F2 points to Cadorna by the rules, then the Cadorna train fails after the last point to choose (3.2). The specs tell the commuter about the change, but cannot undo the choice.
- **Hand-offs between specs are where the journey hurts most.** F2 ends at the last point to choose, F5 picks up on the train, F3 at the suppression, F4 and F26 on the platform. Each one behaves correctly, but no spec looks at the evening as a whole.
- **Knowing the usual trip is what lets F2 and F4 speak, and it must bend with the day.** F29 hands the trip to F2 and F4 on its days and hours. On the worst day the commuter is never on the trip as saved: they leave an hour later in the morning (1.1b) and are still on the way long after the evening arrival time (4.0). «Parto ora» and following the trip until the commuter arrives are what keep the warnings about the trains actually taken.
- **The two rejected specs (F27, F13) sit at the two ends of the worst day:** the lost margin in the morning and the uncrossable platform in the evening.

---

## With and without the service

This section compares the journey above with the same day lived without the service. The "without" column comes from each specification's §4 (Commuter and situation), which describes what commuters do today. Arrival times without the service are estimates based on those episodes, not measured data.

**In short:** on the worst day the service does not stop the disruption, and the son's dinner is still missed. What changes is how the evening is lived and how it ends. Without the service the commuter likely gets home around **23:00**, as in C2's Vanzago evening ([F9 §4](Spec-F9-ReasonAndLengthOfADisruption.md), [F26 §4](Spec-F26-HelpArrangingALift.md)). With it they get home at **21:25**, and around **20:00** if they had acted on the lift when it was offered at 19:05.

### Step by step

| Step | Without the service (today) | With the service | Gain |
|---|---|---|---|
| 1.1 Morning train ([F27](Spec-F27-LeavingEarlierToKeepAMargin.md)) | Works it out alone, from experience | No advice: too little history | **None** on this day |
| 1.2 Where to sit ([F28](Spec-F28-WhereToStandForTheChange.md)) | Only knows if they know the station | "Not known" | **None** |
| 1.3 Escalator and lift ([F14](Spec-F14-ObstaclesOnTheChangePath.md)) | Finds the stairs on the spot | Warned before the change, but the extra time is unknown | Small |
| 2.1 Train "in limbo" ([F1](Spec-F1-WarningBeforeLeaving.md)) | Finds out at the station, from boards and loudspeaker | Knows at the office that the state is uncertain, and that the board is the source to trust | Medium: knows before leaving |
| 2.2, 4.2, 5.4 Cause and length ([F9](Spec-F9-ReasonAndLengthOfADisruption.md)) | The cause comes from other passengers, much later | Told plainly it is unknown, then the cause, then each extension | **High**: the commuter can judge how serious it is |
| 3.1–3.2 Stay on to Cadorna ([F2](Spec-F2-ConnectionCheck.md)) | Reads "RIT 10" on the platform when it is too late to go back | Decides in time, but the Cadorna train then fails | Neutral: the fault after Bovisa hits both ways home |
| 4.1, 4.3 Train stopped ([F5](Spec-F5-FollowingTheTrainImOn.md)) | Keeps checking the delay by hand; nothing follows the train | Told it is standing still, then that the connection is lost | Medium: less checking by hand |
| 4.4 Crowding ([F13](Spec-F13-CrowdingOnTheNextTrain.md)) | Sees the full platforms on arrival | "Not known" | **None** |
| 4.5, 5.1 Suppressed at Bovisa ([F3](Spec-F3-NextWayOnAfterASuppressedTrain.md)) | Runs blind and learns on the empty platform; the board shows a train that has already left | Told it is tight, with both platforms; told at once when the train has left | Medium: no false hope from the board |
| 5.2 Buses ([F4](Spec-F4-OtherWayHomeDuringADisruption.md)) | Picks a bus at random and juggles three apps | Shown the bus, then told plainly that no way home exists | **High**: about 20 minutes instead of an open-ended search |
| 1.1b, 4.0, 5.5 Usual trip ([F29](../Specifications/PromptSpec-F29-SettingMyUsualTrip.md)) | Nothing knows which trains are theirs; every app asks for the trip again | The trip is known and followed, also on a later run («Parto ora») and past its arrival time; every message stays in Notifiche › Viaggi | Medium: warnings about the right trains, and nothing to look for afterwards |
| 5.3–5.4 Lift ([F26](Spec-F26-HelpArrangingALift.md)) | Waits two hours, then is collected further down the line (C2: home at 23:00) | Lift offered at 19:05, with where to be collected and a meeting point to pass on | **High**: the only way out of the evening |

### Where the service helps most

1. **It brings decisions earlier.** F1, F2, F9 and F26 move the moment of knowing from the platform to the office, the metro and the first minutes at Bovisa. This is the brief's core promise, and here it holds.
2. **It cuts wasted effort.** There is no blind run (F3), no random bus (F4) and no constant checking by hand (F5).
3. **It gives a way out.** F9 and F26 together turn "wait and hope" into "call someone now". That is where the 1.5 to 3 hours are saved.
4. **It is honest when it does not know.** Without the service, sources contradict each other (C2's six sources that do not agree). With it, "not known" is a clear, stable answer. It does not feel good, but it does not mislead.

### Where the service does not help

- **Six steps end in "not known"** (F27, F28, F14, F1, F13, F4). On those, the commuter is barely better off than today. The worst day is exactly when data is weakest.
- **Three specifications add nothing on this day:** F27, F28 and F13. Two of them (F27, F13) are already rejected, and this journey supports that.
- **The commuter's own choice still decides the outcome.** At 5.3 the service was right, but the commuter waited. The specifications say "the commuter decides", so the service tells them once and then stays silent ([F26 §9](Spec-F26-HelpArrangingALift.md)).
- **No specification looks at the whole evening.** Each one ends where the next starts (F2 → F5 → F3 → F4 → F26). Nothing says at 17:30 "the whole line home is at risk tonight". That gap is the biggest cost in the worst journey.

### Conclusion

On an ordinary bad day, F1, F2 and F3 would probably save the commute outright. On the worst day, the service limits the damage rather than preventing it. The commuter gets home about 1.5 hours earlier, makes fewer wasted moves and is less in the dark, but the evening is still lost.
