
# Information architecture

The pages of the prototype app, what each one holds, how they connect, and which rule of the specifications each one answers.

**Sources:** [Spec-F2-ConnectionCheck.md](../Research/PromptSpecs/Spec-F2-ConnectionCheck.md) and [Spec-F4-OtherWayHomeDuringADisruption.md](../Research/PromptSpecs/Spec-F4-OtherWayHomeDuringADisruption.md) (in `Research/PromptSpecs/`), their section 13 "Prototype proposals" and the **Keep** column; [PromptSpec-F29-SettingMyUsualTrip.md](../Research/Specifications/PromptSpec-F29-SettingMyUsualTrip.md) for F29 (it replaces `Research/PromptSpecs/Spec-F29-MyUsualTripWithItsBackups.md` and its proposals P29.1–P29.6); the current prototype ([index.html](index.html), [js/main.js](js/main.js), [data/](data/)); the build rules in [Project-foundations.md](Project-foundations.md) and [Spec-P0-PrototypeFoundations.md](../Research/Specifications/Spec-P0-PrototypeFoundations.md).

**How proposals are used:**
- ✅ kept → a page or a block below.
- ❌ dropped → not in the map (P2.5, P4.3, P4.4).
- F29 has no proposals: its pages follow its requirements F29-R1 to F29-R16 and edge cases E1–E19.

**F29 knows the trip; F2 and F4 speak.** F29 sends no warning about a train or a connection. It holds the usual trips, decides when they are followed (F29-R9), and decides whether F2 and F4 may speak at all (warnings switch, F29-R10; pause, F29-R13). There is no backup saved with the trip and no 10-minute rule of the rider's own: the Cadorna move belongs to F2, the other trips to F4.

Labels are in Italian, as the app. Rule numbers such as "F2 · 7.5" point to section 7 (Logic) of that specification; "F29-R7" and "F29 · E8" point to the requirements and edge cases of the F29 specification.

## 1 · Site map

```
App (360 px, bottom navigation)
│
├── Home ...................................... #home        (exists)
│   ├── Il mio viaggio di oggi (card) ......... F29-R9, R12, R16, E3   (built)
│   ├── Cerca viaggio                                      (exists, not simulated)
│   ├── Prossime partenze da <stazione>                    (exists, not simulated)
│   ├── Banner novità                                      (exists)
│   ├── Acquisti rapidi                                    (exists)
│   └── Info e news                                        (exists)
│
├── Acquista .................................. #buy         (exists in nav, not simulated)
│   └── Biglietto bus extraurbano ............. P4.5        (out of spec F4, kept)
├── Biglietti ................................. #tickets     (exists in nav, not simulated)
│
├── Infomobilità .............................. #trip        (today #journey)
│   ├── Viaggio in corso ...................... #trip/now
│   │   ├── Verifica coincidenza .............. F2 · P2.1, P2.2, P2.4
│   │   └── Altri modi per tornare ............ F4 · P4.1
│   │       └── Scendi a <fermata> ............ F4 · P4.2
│   └── Nessun problema sul viaggio ........... (empty state: all silent rules)
│
├── Notifiche (bell in the header) ............ #notifications
│   └── <notifica> → opens the page it is about
│
└── Profilo (icon in the header) .............. #my-trips    (built)
    └── I miei viaggi ......................... #my-trips    F29-R1, R6, R10, R11, R13–R15, R3–R4
        ├── Posizione / Avvisi (switches)
        ├── Pausa
        ├── Un viaggio che fai spesso (proposal)
        ├── <viaggio> ......................... #my-trips/<id>   F29-R7, R8, R12, E8, E18
        │   └── Cambia ........................ #trip-new/<id>   F29-R8
        └── Aggiungi un viaggio ............... #trip-new        F29-R7, E7, E17

Outside the screens
├── Notifica push (simulated, over any page)  F2 · 8, F4 · 8; F29: proposal, end of pause, timetable change
└── Controlli di test (outside the phone)     P0-R9
```

## 2 · Global navigation

| Element | Where | Goes to | Notes |
|---|---|---|---|
| Bottom navigation: Home · Acquista · Biglietti · Infomobilità | Every page except the flows | `#home`, `#buy`, `#tickets`, `#trip` | Exists in `index.html` (Infomobilità points to `#journey` today) |
| Profile icon | Header, left | `#my-trips` | Built: Profilo opens I miei viaggi |
| Bell | Header, right; red dot when unread | `#notifications` | Exists (`hasUnreadNotifications` in `home.json`); the list is not simulated |
| Push notification | Over any page, at the top | The page it is about | Simulated: drawn inside the 360 px frame, not a real browser notification (P0-R8) |
| Back | Top left in detail pages and flows; browser back | The previous page | Hash routing (P0-R2) |

## 3 · Pages

### 3.1 Home · `#home`

| | |
|---|---|
| Purpose | Start of the app. While a usual trip is in use, it shows that trip; while the rider is not warned, it shows what was already sent. |
| Blocks | Header (greeting, Cerca viaggio, Prossime partenze) · **Il mio viaggio di oggi** · banner · Acquisti rapidi · Info e news |
| Il mio viaggio di oggi · trip in use | "<partenza> → <arrivo> · In corso" · each saved leg (mode, line, from → to, times) · when the rider said "Sono a bordo": "Sei a bordo: <tratta> (secondo l'orario)"; tap → `#my-trips/<id>` (F29-R9, R12) |
| Il mio viaggio di oggi · warnings off or paused | "Avvisi spenti" or "In pausa fino a <giorno> alle <ora>" · every message already sent, each with its time · "Messaggi già inviati, non più aggiornati." (F29-R16, X19, X20); tap → `#my-trips` |
| Il mio viaggio di oggi · no usual trip | "Imposta il tuo viaggio abituale…" → `#my-trips` (F29 · E3) |
| When the block shows | Warnings off or paused: always. Otherwise only while a trip is in use: on its days, from 15 minutes before the first leg **[untraced]** to the last arrival (F29-R9); not after the departure if tracking is on and the rider has not left (F29 · E1) |
| Mock data | `home.json`, `usual-trips.json`, `usual-trip-texts.json`, the scenario playing |

### 3.2 Infomobilità · Viaggio in corso · `#trip/now`

The one page where the commuter sees what is happening to the trip they are making. Its main block changes with the situation; only one is shown at a time.

| State of the trip | Main block | Specs |
|---|---|---|
| All runs as planned, or delay with no effect | **Nessun problema**: the legs of the trip with their times, nothing to choose | F2 · 7.1; F4 · 6 (silent) |
| On the metro, connection lost or too late | **Verifica coincidenza** (3.3) | F2 · 7.2–7.6 |
| Line broken by a disruption | **Altri modi per tornare** (3.4) | F4 · 7.1–7.6 |
| On the train, a bus leaves from a stop ahead | **Scendi a <fermata>** (3.5), above the list | F4 · 7.2–7.3 |
| No way home found | **Nessun'altra soluzione**: "Da qui non c'è un altro modo per tornare… con i mezzi pubblici." | F4 · 7.4 |
| Information missing | The leg with "orario non disponibile"; the known choice named | F2 · 9; F4 · 9 |

| | |
|---|---|
| Always visible | Where the commuter is (e.g. "Sulla M1, prossima fermata Palestro"), the destination, the last point to choose ("puoi decidere fino a Porta Venezia") |
| Which trip | The usual trip in use, handed over by F29 (F29-R9). After "Sono a bordo", where the rider is comes from the current leg (F29-R12) |
| Entry points | Bottom nav Infomobilità · Home card · a push notification · a notification in the list |
| Mock data | `journey.json` (exists: legs with `status`, `delayMinutes`) + the scenario playing (P0-R8) |

### 3.3 Verifica coincidenza (block of `#trip/now`)

| | |
|---|---|
| Purpose | On the metro before Porta Venezia, the commuter sees whether the 17:39 passante can still be caught, while Cadorna is still a choice (F2 · 3). |
| Content | **The two ways side by side** (P2.2): "Passante 17:39 da Porta Venezia" with its state · "Treno 18:00 da Cadorna" with its state · the line "Puoi decidere fino a Porta Venezia" · the suggested one marked |
| Variants | Connection lost (F2 · 7.2) · too late (7.3) · at risk for a slower walk (7.4) · both fail, nothing suggested (7.6) · in time again, "puoi scendere a Porta Venezia come sempre" (7.7, P2.4) |
| Ends | When the commuter gets off at Porta Venezia or stays on past it (F2 · 9) |
| Specs | F2 · P2.1 ✅, P2.2 ✅, P2.4 ✅. Not here: P2.5 ❌ "Connessione incerta" (the uncertain case still follows F2 · 9 in text) |

### 3.4 Altri modi per tornare (block of `#trip/now`)

| | |
|---|---|
| Purpose | During a disruption, the other ways home from where the commuter is, buses and trams included (F4 · 3). |
| Content | Header "Treni per <destinazione> fermi per un guasto" · list of ways: mode icons (treno, metro, tram, bus), where it starts, departure, where it ends near home · each way with its state |
| Per way | Tap → detail of the way (stops, times); for a bus outside Milan, line info and a link "Acquista il biglietto" → `#buy` (P4.5 ✅, outside the F4 rules) |
| Variants | A way stops running → replaced by the next (F4 · 7.5) · last stop passed → ways from the next places (7.6) · disruption ends → "La linea è tornata regolare" (7.7, text only: P4.4 ❌ is not a page) |
| Specs | F4 · P4.1 ✅, P4.5 ✅ (out of spec). Not here: P4.3 ❌ |

### 3.5 Scendi a <fermata> (block above 3.4, and a push)

| | |
|---|---|
| Purpose | On the train, the last stop where getting off still leads to a bus near home, before the train reaches it (F4 · 7.2–7.3). |
| Content | "Scendi a Sesto San Giovanni" · the bus, its departure, where it goes · "È l'ultima fermata da cui c'è un bus vicino a casa" · button to the way's detail |
| Disappears | When the train leaves that stop (F4 · 9, "the moment to act has passed") |
| Specs | F4 · P4.2 ✅ |

### 3.6 Notifiche · `#notifications`

| | |
|---|---|
| Purpose | Every message already sent about the commuter's trips, newest first. |
| Item | Time · the message text · unread dot · tap → the page it is about |
| Empty state | "Nessuna notifica" |
| While warnings are off or paused | Nothing new arrives; what is there stays, with its time (F29-R16). In the prototype this list is shown on the Home card (3.1); the bell is not simulated |
| Specs | F2 · 8; F4 · 8; F29-R16 |
| Mock data | Filled by the scenario and the controllers (`state.notifications`) |

### 3.7 I miei viaggi · `#my-trips`

| | |
|---|---|
| Purpose | Everything about knowing the usual trips: how they are learned, whether the rider is warned, the pause, and the list. |
| **Impara i miei viaggi dalla mia posizione** (switch) | On: says what is noted (start and end of each trip, trains and lines, days and times), that nothing outside those trips is kept, that it can be stopped (F29-R1). Off: stops noting, deletes the noted trips, says that the usual trips stay and every saved leg is still watched (F29-R6). Warnings are not touched (X11) |
| **Avvisi sui miei viaggi** (switch) | Off: "Non ti mando più nulla sui tuoi viaggi finché non riaccendi gli avvisi…"; F2 and F4 send nothing (F29-R10). On: says from which trip they start (F29-R11). Tracking is not touched (X12) |
| **Pausa** | "Non sei in pausa." · Giorno + Ora + "Metti in pausa" (F29-R13). While paused: "In pausa fino a <giorno> alle <ora>." + "Riprendi ora" (F29-R15). At the hour, a push "La pausa è finita…" (F29-R14); switches back as before (E16) |
| **Un viaggio che fai spesso** (proposal) | Shown when noted trips repeat (F29-R3) or drift from a known one (F29-R5): the trip as one line · Conferma (→ *learned*, replacing the old one if it drifted) · Cambia (→ `#trip-new/proposal`, saved as *set by hand*) · No (never proposed again, X9) (F29-R4) |
| List item | "<partenza> → <arrivo>" · days · each leg with mode, line, time and starting stop · destination · "Imparato dai tuoi spostamenti" or "Impostato da te"; tap → `#my-trips/<id>`. No limit on the number (X25) |
| Empty state | "Non hai ancora un viaggio abituale." |
| Tracking off | "Non segui la tua posizione: imposta i tuoi viaggi a mano." (F29 · E3) |
| Action | **Aggiungi un viaggio** → `#trip-new` (F29-R7) |
| Component | `app-screen-my-trips` |
| Mock data | `usual-trips.json` (`settings`, `trips`, `noted`, `refused`, `proposal`, `onBoard`), `usual-trip-texts.json` |

### 3.8 Il viaggio · `#my-trips/<id>`

| | |
|---|---|
| Giorni e ora | Days · "Partenza alle <ora>" or "Arrivo alle <ora>" · how it came to be known |
| Tratte | Every saved leg: mode, line, from → to, times. "senza tempo reale" on a leg whose operator gives no real-time data (F29 · E18). "Questa tratta non c'è più nell'orario" + **Scegli un altro viaggio** → `#trip-new/<id>` after a timetable change (F29 · E8) |
| Sono a bordo | Only for a trip *set by hand* (X16). Pressed: "Sei a bordo: <tratta> (secondo l'orario)"; off the trip's day or hour, it asks first (E14). "Non sono a bordo" takes it back (E13). Never needed for warnings (X14) (F29-R12) |
| Actions | **Cambia** → `#trip-new/<id>` (F29-R8) · **Elimina**: "Non seguo più questo viaggio e non controllo più le sue tratte." (F29-R8) |
| Component | `app-screen-my-trip` |

### 3.9 Nuovo viaggio / Cambia viaggio · `#trip-new`, `#trip-new/<id>`, `#trip-new/proposal`

| Step | What the rider does, what the product answers | Specs |
|---|---|---|
| 1 · Search | Giorni (checkboxes) · Da · A (stations of the timetable) · Ora di partenza / arrivo · Ora → **Cerca viaggi**. Prefilled when changing a trip or a proposal | F29-R7, R8, R4 |
| 2 · Pick | Only the trips leaving or arriving at exactly that hour, at most 3 **[untraced]**, each with its legs (X27). None: "Nessun viaggio con partenza alle <ora>. Prova con un'altra ora." (E17) | F29-R7, E17 |
| 3 · Check | A leg not running on a day chosen: "<mezzo> <linea> non circola <giorno>…", not kept (E7). Otherwise the trip as one line, with a note for each leg without real time (E18) and "lo seguo dal prossimo" if the rider is on it now (E9) | F29-R7, E7, E9, E18 |
| 4 · Save | **Salva tra i preferiti**: saved with all its legs (X24), *set by hand*, in place of the trip changed or as a new one → `#my-trips/<id>` | F29-R7, R8 |

Back goes to `#my-trips`. Component: `app-screen-new-trip`. Mock data: `timetable.json`.

### 3.10 Pages that exist but are not simulated

Acquista (`#buy`), Biglietti (`#tickets`), Cerca viaggio, Prossime partenze, Notifiche. They stay reachable from the navigation and show a short "Non disponibile in questo prototipo" (P0, E10), except the bus ticket reached from 3.4 (P4.5).

## 4 · Notifications (push, simulated)

| # | When | Text | Opens | Specs |
|---|---|---|---|---|
| N1 | Passante can no longer be caught | "Non riesci a prendere il passante delle 17:39 a Porta Venezia. Resta sulla metro fino a Cadorna per il treno delle 18:00: puoi deciderlo fino a Porta Venezia." | `#trip/now` · 3.3 | F2 · 7.2, 8 |
| N2 | Passante too late | "Il passante delle 17:39 ha 10 minuti di ritardo. Il treno delle 18:00 da Cadorna è in orario: resta sulla metro fino a Cadorna." | `#trip/now` · 3.3 | F2 · 7.3, 8 |
| N3 | Passante in time again | "Il passante è di nuovo in tempo: puoi scendere a Porta Venezia come sempre." | `#trip/now` · 3.3 | F2 · 7.7, P2.4 |
| N5 | Way home broken | "Treni per Lissone fermi per un guasto. Da qui puoi tornare con il bus che parte da Sesto San Giovanni alle 18:25 e ferma vicino a casa." | `#trip/now` · 3.4 | F4 · 7.1, 8 |
| N6 | Last stop for the bus | "Scendi a Sesto San Giovanni: da lì il bus per Lissone parte alle 18:25. È l'ultima fermata da cui c'è un bus vicino a casa." | `#trip/now` · 3.5 | F4 · 7.3, 8 |
| N7 | No way found | "Da qui non c'è un altro modo per tornare a Lissone con i mezzi pubblici." | `#trip/now` | F4 · 7.4 |
| N9 | A usual trip is proposed | "Ho notato un viaggio che fai spesso: <viaggio>. Vuoi che lo segua?" | `#my-trips` · 3.7 | F29-R3, R5 |
| N10 | The pause is over | "La pausa è finita: avvisi e posizione tornano come li avevi impostati." | `#my-trips` · 3.7 | F29-R14 |
| N11 | A saved leg left the timetable | "Il passante S1 delle 06:48 da Garbagnate Milanese non c'è più nell'orario. Scegli un altro viaggio alla stessa ora." | `#my-trips/<id>` · 3.8 | F29 · E8 |

N4 and N8 of the earlier map came from the old F29 specification (backup and next train) and are gone.

Every push also goes into Notifiche (3.6). A push is sent once for each change that changes the choice, never again for the same state (F2 · 6). **With warnings off or during a pause, N1–N7 are not sent** (F29-R10, R13, X10, X18); when warnings come back, or the pause ends, during a disruption, F2 or F4 speaks at once on it (F29 · E11, E15).

## 5 · Main journeys (to test)

Each F29 journey has a scenario in the test controls (`data/scenarios/f29-*.json`).

| Journey | Pages in order | Spec | Scenario |
|---|---|---|---|
| A · Set the usual trip by hand | Home (invite) → I miei viaggi → Aggiungi un viaggio → search, pick, check, save → the trip | F29-R7, E3, E7, E17 | `f29-no-trip` |
| B · Learned from position | I miei viaggi, position on → three similar trips → push N9 → proposal → Conferma / Cambia / No | F29-R1–R4 | `f29-learn` |
| C · The usual trip drifts | Learned 06:48 → three trips on the 07:03 → push N9 → Conferma replaces the 06:48 | F29-R5, E6 | `f29-drift` |
| D · Not counted | Position off (`f29-tracking-off`), or incomplete trips and trips from an alternative (`f29-not-counted`): no proposal | X1, E2, E4 | as named |
| E · Followed on its hours | Home: the card appears 15 minutes before 17:12, leaves after 18:12; with position on and the rider still at Sesto Marelli, it leaves after the departure | F29-R9, E1 | `f29-in-use`, `f29-day-off` |
| F · "Sono a bordo" | The trip → Sono a bordo → Home shows the current leg, M1 then S1 | F29-R12 | `f29-on-board` |
| G · Warnings off, then on | I miei viaggi → Avvisi off → Home "Avvisi spenti" with what was sent → the connection breaks, no push → Avvisi on → push N1 at once | F29-R10, R11, R16, E11 | `f29-warnings-off` |
| H · Pause | Pausa until 17:30 → Home "In pausa" → the connection breaks, no push → 17:30 push N10, then N1 | F29-R13, R14, E15 | `f29-pause` |
| I · Timetable change | Push N11 → the trip, leg marked → Scegli un altro viaggio → save in its place | F29 · E8, R8 | `f29-timetable-change` |
| J · "RIT 10" on the 17:39 | On the metro → push N2 → Viaggio in corso · Verifica coincidenza → stays on to Cadorna | F2 · Scenario 1 | `f2-*` |
| K · Small delay | On the metro → nothing is sent → Viaggio in corso shows "Nessun problema" | F2 · Scenario 2 | `f2-*` |
| L · Fault, train to Monza | Garibaldi → push N5 → Altri modi per tornare → push N6 → Scendi a Sesto → detail of the bus way | F4 · Scenario 1 | `f4-garibaldi-sesto` |
| M · No other way | Push N7 → Viaggio in corso · Nessun'altra soluzione | F4 · Scenario 3 | `f4-no-way` |

## 6 · Pages, components and mock data

For the build (Spec-P0: one component per piece, data only from `data/`). F29 rows are built; the others are planned.

| Page | Screen component | Main child components | Mock data |
|---|---|---|---|
| Home | `app-screen-home` | `app-today-trip`, the existing header, banner and cards | `home.json`, `usual-trips.json`, `usual-trip-texts.json` |
| Viaggio in corso | `app-screen-trip` | `app-trip-legs`, `app-connection-check`, `app-ways-home`, `app-get-off-here`, `app-empty-state` | `journey.json`, scenario |
| Notifiche | `app-screen-notifications` | `app-notification-item` | scenario |
| I miei viaggi | `app-screen-my-trips` | — | `usual-trips.json`, `usual-trip-texts.json` |
| Il viaggio | `app-screen-my-trip` | — | `usual-trips.json`, `usual-trip-texts.json` |
| Nuovo / Cambia viaggio | `app-screen-new-trip` | — | `timetable.json`, `usual-trip-texts.json` |
| Over every page | — | `app-push`, `app-bottom-nav` | scenario |
| Outside the phone | — | `app-test-controls` | `scenarios/*.json` |

F29 logic: [js/f29/usual-trip.js](js/f29/usual-trip.js) (pure, checked by `node js/f29/usual-trip.test.js`) and [js/f29/controller.js](js/f29/controller.js). The F2 and F4 controllers ask F29 whether they may speak (`canWarn`).

## 7 · Open points

1. **F2 and F4 are not yet held to "the trip in use".** They are silenced by the warnings switch and the pause, but not by F29-R9: they still speak on a day or hour with no usual trip in use (X6). Their scenarios set no usual trip, so gating them would silence them all.
2. **"Sono a bordo" does not reach F4.** F29 shows the current leg, but F4's lists do not yet start from it (F29-R12, X15).
3. **What "no longer updated" covers.** While warnings are off or paused, only pushes stop; the blocks of Viaggio in corso still change with the scenario (F29-R16 asks that nothing shown is updated).
4. **The pause uses weekdays, not dates.** The simulated clock has no calendar; a pause is from a day and hour to a day and hour within the week (F29-R13).
5. **Two or more trips in use at once.** The Home card shows the first only; a disruption on a shared leg told once is not simulated (F29 · E19, X26).
6. **Values the F29 spec leaves [untraced]**, set in `usual-trips.json` `settings`: watching starts 15 minutes before the first leg; 3 similar trips within 10 minutes make a proposal; at most 3 trips are listed when several match.
7. **Who speaks first.** F2-R10 and F4-R11 say which of the two speaks when both could; here Verifica coincidenza (F2) and Altri modi per tornare (F4) are blocks of the same page.
8. **`#journey` becomes `#trip/now`.** The Infomobilità link and `main.js` would change together.
9. **"Near home"** is [to define] in F4.
