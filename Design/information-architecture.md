
# Information architecture

The pages of the prototype app, what each one holds, how they connect, and which rule of the specifications each one answers.

**Sources:** [Spec-F2-ConnectionCheck.md](../Research/PromptSpecs/Spec-F2-ConnectionCheck.md), [Spec-F4-OtherWayHomeDuringADisruption.md](../Research/PromptSpecs/Spec-F4-OtherWayHomeDuringADisruption.md), [Spec-F29-MyUsualTripWithItsBackups.md](../Research/PromptSpecs/Spec-F29-MyUsualTripWithItsBackups.md) (in `Research/PromptSpecs/`), their section 13 "Prototype proposals" and the **Keep** column; the current prototype ([index.html](index.html), [js/main.js](js/main.js), [data/home.json](data/home.json)); the build rules in [Project-foundations.md](Project-foundations.md) and [Spec-P0-PrototypeFoundations.md](../Research/Specifications/Spec-P0-PrototypeFoundations.md).

**How proposals are used:**
- ✅ kept → a page or a block below.
- ❌ dropped → not in the map (P2.5, P4.3, P4.4).
- no mark (all of F29: P29.1–P29.6) → in the map, marked **[to choose]**, because the F29 specification is a draft and its Keep column is empty.

Labels are in Italian, as the app. Rule numbers such as "F2 · 7.5" point to section 7 (Logic) of that specification.

## 1 · Site map

```
App (360 px, bottom navigation)
│
├── Home ...................................... #home        (exists)
│   ├── Il mio viaggio di oggi (card) ......... P29.4       [to choose]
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
│   │   ├── Altri modi per tornare ............ F4 · P4.1
│   │   │   └── Scendi a <fermata> ............ F4 · P4.2
│   │   └── Prossimo treno .................... F29 · P29.6 [to choose]
│   └── Nessun problema sul viaggio ........... (empty state: all silent rules)
│
├── Notifiche (bell in the header) ............ #notifications
│   └── <notifica> → opens the page it is about
│
└── Profilo (icon in the header) .............. #profile
    ├── I miei viaggi ......................... #my-trips    F29 · P29.1 [to choose]
    │   └── <viaggio> ......................... #my-trips/<id>
    │       ├── Tratte, giorni, orari ......... F29 · 5
    │       ├── Alternativa e regola .......... F29 · P29.2, F2 · P2.3 [to choose]
    │       └── Modifica / elimina
    ├── Nuovo viaggio (flow, 4 steps) ......... #my-trips/new
    └── Avvisi .............................. #alerts      F29 · P29.5 [to choose]

Outside the screens
├── Notifica push (simulated, over any page)  F2 · 8, F4 · 8, F29 · P29.3
└── Controlli di test (outside the phone)     P0-R9
```

## 2 · Global navigation

| Element | Where | Goes to | Notes |
|---|---|---|---|
| Bottom navigation: Home · Acquista · Biglietti · Infomobilità | Every page except the flows | `#home`, `#buy`, `#tickets`, `#trip` | Exists in `index.html` (Infomobilità points to `#journey` today) |
| Profile icon | Header, left | `#profile` | Exists, no action today |
| Bell | Header, right; red dot when unread | `#notifications` | Exists (`hasUnreadNotifications` in `home.json`) |
| Push notification | Over any page, at the top | The page it is about | Simulated: drawn inside the 360 px frame, not a real browser notification (P0-R8) |
| Back | Top left in detail pages and flows; browser back | The previous page | Hash routing (P0-R2) |

## 3 · Pages

### 3.1 Home · `#home`

| | |
|---|---|
| Purpose | Start of the app. On a travel day, it shows at once the state of today's usual trip. |
| Blocks | Header (greeting, Cerca viaggio, Prossime partenze) · **Il mio viaggio di oggi** · banner · Acquisti rapidi · Info e news |
| New block: Il mio viaggio di oggi | The direction in use now (e.g. "Ufficio → Casa"), the usual train and its state (in orario / ritardo X min / soppresso), the backup and its state, and **which one to take now**; tap → `#trip/now` |
| When the block shows | Travel day and inside the commuter's hours (F29 · 6). Outside them, or with no trip set, the block invites "Imposta il tuo viaggio" → `#my-trips/new` (F29 · 7.1) |
| Specs | F29 · P29.4 [to choose], 7.2–7.5, 8 |
| Mock data | `home.json` (exists) + `today.json` (state of the trip in use) |

### 3.2 Infomobilità · Viaggio in corso · `#trip/now`

The one page where the commuter sees what is happening to the trip they are making. Its main block changes with the situation; only one is shown at a time.

| State of the trip | Main block | Specs |
|---|---|---|
| All runs as planned, or delay below the rule | **Nessun problema**: the legs of the trip with their times, nothing to choose | F2 · 7.1; F4 · 6 (silent); F29 · 7.6 |
| On the metro, connection lost or too late | **Verifica coincidenza** (3.3) | F2 · 7.2–7.6 |
| Line broken by a disruption | **Altri modi per tornare** (3.4) | F4 · 7.1–7.6 |
| On the train, a bus leaves from a stop ahead | **Scendi a <fermata>** (3.5), above the list | F4 · 7.2–7.3 |
| Usual way and backup both gone | **Prossimo treno** (3.6) | F29 · 7.5, P29.6 [to choose] |
| No way home found | **Nessun'altra soluzione**: "Da qui non c'è un altro modo per tornare… con i mezzi pubblici." | F4 · 7.4 |
| Information missing | The leg with "orario non disponibile"; the known choice named | F2 · 9; F4 · 9; F29 · 9 |

| | |
|---|---|
| Always visible | Where the commuter is (e.g. "Sulla M1, prossima fermata Palestro"), the destination, the last point to choose ("puoi decidere fino a Porta Venezia") |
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

### 3.6 Prossimo treno (block of `#trip/now`)

| | |
|---|---|
| Purpose | When the usual way and the backup both fail, the next train towards home from where the commuter is (F29 · 7.5). |
| Content | "Questo treno non ti porta a casa" · next train, its time and platform |
| Specs | F29 · P29.6 [to choose]; overlaps F3, which is not specified |

### 3.7 Notifiche · `#notifications`

| | |
|---|---|
| Purpose | Every warning already sent about the commuter's trips, newest first. |
| Item | Time · the message text (as in section 8 of each spec) · unread dot · tap → the page it is about (usually `#trip/now`) |
| Empty state | "Nessuna notifica" |
| Specs | F2 · 8; F4 · 8; F29 · 8 |
| Mock data | Filled by the scenario; starting list in `notifications.json` |

### 3.8 I miei viaggi · `#my-trips`

| | |
|---|---|
| Purpose | The commuter's usual trips, set once (F29 · 3). |
| List item | Direction name ("Casa → Ufficio", "Ufficio → Casa") · usual train and time · days · backup set or not |
| Empty state | "Non hai ancora impostato un viaggio" → `#my-trips/new` |
| Detail `#my-trips/<id>` | **Tratte**: the legs in order (passante Garbagnate → Porta Venezia, M1 Porta Venezia → Sesto Marelli) · **Giorni e orari**: travel days, leaving time · **Treno abituale** · **Alternativa**: the backup, where it starts, until where it can be chosen (Porta Venezia), the switch rule (10 min) · Modifica · Elimina |
| Specs | F29 · P29.1, P29.2 [to choose]; F2 · P2.3 ✅ (the connection and the rule saved with the trip) |
| Mock data | `trips.json` |

### 3.9 Nuovo viaggio (flow) · `#my-trips/new`

| Step | Asks | Specs |
|---|---|---|
| 1 · Da dove a dove | Start and destination, direction name | F29 · 5 |
| 2 · Tratte e treno abituale | The legs in order, the usual train of each direction | F29 · 5 |
| 3 · Giorni e orari | Travel days, leaving time | F29 · 5 |
| 4 · Alternativa | Optional: the backup, its last point, the switch rule in minutes | F29 · 5; F2 · P2.3 ✅ |
| End | Summary → Salva → `#my-trips/<id>` | F29 · 7.1 |

The flow hides the bottom navigation; Back goes to the previous step, "Annulla" to `#my-trips`.

### 3.10 Avvisi · `#alerts`

| | |
|---|---|
| Purpose | What the commuter is warned about. |
| Content | "Solo il mio viaggio" (on: no warning about lines outside the usual trip and its backup) · "Silenzio nei giorni in cui non viaggio" · warning window before leaving **[to define in F29]** |
| Specs | F29 · P29.5 [to choose], 6 "stays silent" |
| Mock data | `settings.json` |

### 3.11 Pages that exist but are not simulated

Acquista (`#buy`), Biglietti (`#tickets`), Cerca viaggio, Prossime partenze. They stay reachable from the navigation and show a short "Non disponibile in questo prototipo" (P0, E10), except the bus ticket reached from 3.4 (P4.5).

## 4 · Notifications (push, simulated)

| # | When | Text (from the specs) | Opens | Specs |
|---|---|---|---|---|
| N1 | Passante can no longer be caught | "Non riesci a prendere il passante delle 17:39 a Porta Venezia. Resta sulla metro fino a Cadorna per il treno delle 18:00: puoi deciderlo fino a Porta Venezia." | `#trip/now` · 3.3 | F2 · 7.2, 8 |
| N2 | Passante too late | "Il passante delle 17:39 ha 10 minuti di ritardo. Il treno delle 18:00 da Cadorna è in orario: resta sulla metro fino a Cadorna." | `#trip/now` · 3.3 | F2 · 7.3, 8; F29 · 7.2, P29.3 |
| N3 | Passante in time again | "Il passante è di nuovo in tempo: puoi scendere a Porta Venezia come sempre." | `#trip/now` · 3.3 | F2 · 7.7, P2.4 |
| N4 | Usual train cancelled | "Il passante delle 17:39 è soppresso. Per tornare a Garbagnate resta sulla M1 fino a Cadorna, treno delle 18:00. Decidi prima di scendere a Porta Venezia." | `#trip/now` | F29 · 7.3, 8 |
| N5 | Way home broken | "Treni per Lissone fermi per un guasto. Da qui puoi tornare con il bus che parte da Sesto San Giovanni alle 18:25 e ferma vicino a casa." | `#trip/now` · 3.4 | F4 · 7.1, 8 |
| N6 | Last stop for the bus | "Scendi a Sesto San Giovanni: da lì il bus per Lissone parte alle 18:25. È l'ultima fermata da cui c'è un bus vicino a casa." | `#trip/now` · 3.5 | F4 · 7.3, 8 |
| N7 | No way found | "Da qui non c'è un altro modo per tornare a Lissone con i mezzi pubblici." | `#trip/now` | F4 · 7.4 |
| N8 | Backup gone too | "Anche il treno delle 18:00 da Cadorna è in ritardo. Il passante successivo per Garbagnate parte alle 17:54 da Porta Venezia." | `#trip/now` · 3.6 | F29 · 7.5 |

Every push also goes into Notifiche (3.7). A push is sent once for each change that changes the choice, never again for the same state (F2 · 6; F29 · 7.7–7.8).

## 5 · Main journeys (to test)

| Journey | Pages in order | Spec scenario |
|---|---|---|
| A · Set the usual trip | Home (invite) → Nuovo viaggio 1–4 → I miei viaggi / detail → Home (card) | F29 · 7.1 |
| B · "RIT 10" on the 17:39 | Home card or on the metro → push N2 → Viaggio in corso · Verifica coincidenza → stays on to Cadorna | F2 · Scenario 1; F29 · Scenario 1 |
| C · Small delay | On the metro → nothing is sent → Viaggio in corso shows "Nessun problema" | F2 · Scenario 2; F29 · Scenario 2 |
| D · Fault, train to Monza | Garibaldi → push N5 → Altri modi per tornare → push N6 → Scendi a Sesto → detail of the bus way | F4 · Scenario 1 |
| E · No other way | Push N7 → Viaggio in corso · Nessun'altra soluzione | F4 · Scenario 3 |
| F · Backup gone too | On the 17:39 after Porta Venezia → suppressed at Bovisa → push N8 → Prossimo treno | F29 · Scenario 3 [to choose] |

## 6 · Pages, components and mock data

For the build (Spec-P0: one component per piece, data only from `data/`).

| Page | Screen component | Main child components | Mock data |
|---|---|---|---|
| Home | `app-screen-home` | `app-today-trip-card`, the existing header, banner and cards | `home.json`, `today.json` |
| Viaggio in corso | `app-screen-trip` | `app-trip-legs`, `app-connection-check`, `app-ways-home`, `app-get-off-here`, `app-next-train`, `app-empty-state` | `journey.json`, scenario |
| Notifiche | `app-screen-notifications` | `app-notification-item` | `notifications.json`, scenario |
| I miei viaggi / detail | `app-screen-my-trips`, `app-screen-trip-detail` | `app-trip-summary`, `app-backup-summary` | `trips.json` |
| Nuovo viaggio | `app-screen-new-trip` | `app-step`, `app-leg-picker`, `app-days-picker` | `stations.json`, `trains.json` |
| Avvisi | `app-screen-alerts` | `app-switch` | `settings.json` |
| Over every page | — | `app-push`, `app-bottom-nav` | scenario |
| Outside the phone | — | `app-test-controls` | `scenarios/*.json` |

## 7 · Open points

1. **Which F29 specification to follow.** This map follows `Research/PromptSpecs/Spec-F29-MyUsualTripWithItsBackups.md`, as asked. `Research/Specifications/Spec-F29-SettingMyUsualTrip.md` says otherwise on four points: no commuter's 10-minute rule, the trip learned from position tracking, a list of 3 other trips plus the usual one with every warning, and switches, pause and "I'm on board". Choosing that one would add pages (tracking, pause) and change 3.3, 3.4 and 3.8.
2. **F29 proposals P29.1–P29.6 have no Keep mark.** They are in the map as [to choose]; marking them would settle 3.1, 3.6, 3.8, 3.9 and 3.10.
3. **Who speaks first.** F29 · 10 leaves the overlap with F2 and F4 to the author: here Verifica coincidenza (F2) and Altri modi per tornare (F4) are blocks of the same page, and F29 is the setting they read from (I miei viaggi).
4. **`#journey` becomes `#trip/now`.** The Infomobilità link and `main.js` would change together.
5. **The warning window before leaving** and **"near home"** are [to define] in F29 and F4.
