
# Information architecture

The pages of the prototype app, what each one holds, how they connect, and which rule of the specifications each one answers.

**Sources:**
- **The Trenord app** (Android, version 5.1.6), the app the prototype lives in. Its screens are in [Moodboard/Trenord/](Moodboard/Trenord/); the map below follows its pages, navigation and components. They are also the reference for the visual style, described in [Design-instructions.md](Design-instructions.md) ([Project-foundations.md](Project-foundations.md) §1bis).
- [Spec-F2-ConnectionCheck.md](../Research/PromptSpecs/Spec-F2-ConnectionCheck.md) and [Spec-F4-OtherWayHomeDuringADisruption.md](../Research/PromptSpecs/Spec-F4-OtherWayHomeDuringADisruption.md) (in `Research/PromptSpecs/`), their section 13 "Prototype proposals" and the **Keep** column.
- [PromptSpec-F29-SettingMyUsualTrip.md](../Research/Specifications/PromptSpec-F29-SettingMyUsualTrip.md) for F29 (it replaces `Research/PromptSpecs/Spec-F29-MyUsualTripWithItsBackups.md` and its proposals P29.1–P29.6).
- The current prototype ([index.html](index.html), [js/main.js](js/main.js), [data/](data/)) and the build rules in [Project-foundations.md](Project-foundations.md) and [Spec-P0-PrototypeFoundations.md](../Research/Specifications/Spec-P0-PrototypeFoundations.md).

**How proposals are used:**
- ✅ kept → a page or a block below.
- ❌ dropped → not in the map (P2.5, P4.3, P4.4).
- F29 has no proposals: its pages follow its requirements F29-R1 to F29-R16 and edge cases E1–E19.

**F29 knows the trip; F2 and F4 speak.** F29 sends no warning about a train or a connection. It holds the usual trips, decides when they are followed (F29-R9), and decides whether F2 and F4 may speak at all (warnings switch, F29-R10; pause, F29-R13). There is no backup saved with the trip and no 10-minute rule of the rider's own: the Cadorna move belongs to F2, the other trips to F4.

**Status of each page:**
- *Trenord* — exists in the real app; the prototype shows it only as far as the screens above, or as "Non disponibile in questo prototipo".
- *New* — added by F2, F4 or F29, placed inside the Trenord structure.
- *Built* — already in the prototype.

Labels are in Italian, as the app. Rule numbers such as "F2 · 7.5" point to section 7 (Logic) of that specification; "F29-R7" and "F29 · E8" point to the requirements and edge cases of the F29 specification. Reference screens are named by their file, for example `03-home`.

## 1 · Site map

```
App Trenord (360 px)
│
├── Home ............................................ #home              Trenord · built       03-home
│   ├── Header: Profilo · logo · Notifiche (red dot only while trip warnings are unseen)
│   ├── "Ciao, <nome>!"
│   ├── Cerca viaggio (field) ....................... → Cerca viaggio
│   ├── Prossime partenze da <stazione> (selector) .. → Tabelloni treni
│   ├── Il mio viaggio (card, app-today-trip) ....... F29-R9, R16, E3; F2, F4   New · built
│   ├── Acquisti rapidi (carousel) .................. → Acquista
│   └── Info e news (carousel) + Vedi altro ......... → Info e notizie
│
├── Acquista ........................................ #buy               Trenord · not simulated   01-acquista
│   ├── Acquista per titolo di viaggio: Biglietti · Carnet · Abbonamenti · Malpensa
│   └── Acquista: Biglietto integrato Mi1-Mi3 …
│       └── Biglietto bus extraurbano ............... F4 · P4.5 (out of spec, kept)   New
│
├── Biglietti ....................................... #tickets           Trenord · not simulated   02-biglietti
│   ├── Promozioni (carousel)
│   ├── I tuoi biglietti (ticket cards)
│   └── Per i tuoi viaggi: Digitalizza biglietto …
│
├── Viaggi .......................................... #my-trips          New · built (tab added to the bottom bar)
│   └── I miei viaggi ............................... #my-trips    F29-R3–R4, R9   built
│       ├── Un viaggio che fai spesso (proposal)
│       ├── <viaggio> ............................... #my-trips/<id>   F29-R7, R8, R9, R12–R15, E8, E18   built
│       │   │                                         (the trip in use: "In corso", first in the list; #journey opens it)
│       │   ├── Modifica viaggio .................... #trip-edit/<id>  F29-R8   built
│       │   └── while in use (Viaggio in corso, 3.5):
│       │       ├── Verifica coincidenza ............ F2 · P2.1, P2.2, P2.4
│       │       └── Altri modi per arrivare .......... F4 · P4.1
│       │           └── Scendi a <fermata> .......... F4 · P4.2
│       └── Aggiungi un viaggio ..................... #trip-new        F29-R7, E7, E17   built
│           └── Nessun problema sul viaggio ......... (empty state: all silent rules)
│
├── Infomobilità .................................... #infomobility      Trenord, unchanged · built   09-infomobilita
│   ├── I tuoi preferiti: Treni · Stazioni · Linee (Gestisci)
│   ├── Cerca per: Treno · Stazione · Linea
│   │   ├── Cerca treno ............................. #train-search       13-cerca-treno
│   │   │   └── Cerca per tratte da - a ............. → Cerca viaggio
│   │   ├── Cerca stazione .......................... #station-search     12-cerca-stazione
│   │   │   └── Tabelloni treni ..................... #board/<stazione>  07-tabelloni-treni
│   │   │       └── Dettaglio stazione .............. #station/<stazione> 08-dettaglio-stazione
│   │   └── Cerca linea ............................. #line-search        10, 11-cerca-linea
│   └── News per te + Vedi tutte .................... #news-for-you       04-news-per-te
│
├── Cerca viaggio (from Home) ....................... #search            Trenord · not simulated   14, 15, 16-cerca-viaggio
│
├── Info e notizie (from Home) ...................... #news              Trenord · not simulated   05-info-e-notizie
│   └── Dettaglio notizia ........................... #news/<id>         06-dettaglio-notizia
│
├── Notifiche (bell in the header) .................. #notifications     Trenord + new tab Viaggi · built     17-notifiche
│   ├── Infomobilità | Offerte (tabs)
│   └── <notifica> → opens the page it is about
│
└── Profilo (icon in the header) .................... #profile          Trenord · built (only the widget works)   18, 21-profilo
    ├── Account: nome, email, Gestisci account
    ├── Accesso rapido (widgets) + Personalizza ..... #widgets, #widgets/order   19, 20
    │   └── widget I miei viaggi .................... → #my-trips   New
    ├── Per i tuoi viaggi: Attiva il Phone Pass
    ├── Gestione profilo · Impostazioni e consensi · Servizi utili (accordions)
    └── Esci · version

Outside the screens
├── Notifica push (simulated, over any page)  F2 · 8, F4 · 8; F29: proposal, end of pause, timetable change
└── Controlli di test (bar under the bottom bar, opens a sheet)   P0-R9   built · see 6.1
```

The hashes of Trenord pages that the prototype does not simulate (`#infomobility`, `#search`, `#news`, `#profile`, …) are proposals: today only `#home`, `#buy`, `#tickets`, `#journey`, `#my-trips`, `#trip-new` and the F2/F4 pages exist in [js/main.js](js/main.js).

**Viaggi is the one tab added to the Trenord app.** Everything about the usual trips and the trip being made lives there; the Infomobilità pages stay as they are in the app.

## 2 · Global navigation

The Trenord app has two kinds of page, and the prototype keeps them apart.

| Kind | Pages | Top | Bottom |
|---|---|---|---|
| **Main** (the five tabs) | Home, Acquista, Biglietti, Viaggi (I miei viaggi), Infomobilità | Home: profile icon, logo, bell. The others: the page title only | Bottom navigation, current tab marked |
| **Secondary** (everything reached from a main page) | Cerca viaggio, Tabelloni, Dettaglio stazione, Cerca treno/stazione/linea, News, Notifiche, Profilo, widgets, and the new pages: Viaggio in corso, Il viaggio, Nuovo viaggio | Back arrow on the left, title in the middle, an optional action on the right (filters, settings) | No bottom navigation. A fixed action bar when the page has one main action (Ricerca, Salva, Conferma) |

| Element | Where | Goes to | Notes |
|---|---|---|---|
| Bottom navigation: Home · Acquista · Biglietti · Viaggi · Infomobilità | Main pages | `#home`, `#buy`, `#tickets`, `#my-trips`, `#infomobility` | Built in `app-bottom-nav`, Viaggi between Biglietti and Infomobilità; Infomobilità opens its page (3.4) |
| Profile icon | Home header, left | `#profile` | Built |
| Bell | Home header, right; red dot only when trip warnings arrived since Notifiche was last opened, none when there are no notifications | `#notifications` | Built: the dot is `state.notifications.length > state.notificationsSeen` |
| Push notification | Over any page, at the top | The page it is about | Simulated: drawn inside the 360 px frame, not a real browser notification (P0-R8) |
| Back | Top left on secondary pages; browser back | The previous page | Hash routing (P0-R2) |

## 3 · Pages

### 3.1 Home · `#home` · `03-home`

| | |
|---|---|
| Purpose | Start of the app. While a usual trip is in use, it shows that trip; while the rider is not warned, it shows what was already sent. |
| Blocks, in the order of the app | Header (profile, logo, bell) · "Ciao, <nome>!" · Cerca viaggio · Prossime partenze da <stazione> · **Il mio viaggio** (new, `app-today-trip`, under the header) · Acquisti rapidi · Info e news |
| Il mio viaggio (`app-today-trip`) | Title "Il mio viaggio" · the state of the trip as a **label** on the right (`app-badge`) · the trip name, tap → `#my-trips/<id>`. One of four states, below |
| · In corso | Label **In corso** (filled green) · each leg of today's run (mode, line, from → to, times; the runs of "Parto ora" when used) (F29-R9) |
| · In corso, something wrong | Below the legs, on a warning ground, one line for each problem: first the legs: cancelled, late (e.g. "La Metro M1 delle 17:12 da Sesto Marelli è in ritardo di 12 min."); then the connection at risk, only the risk (e.g. "La coincidenza con il Treno S1 delle 17:39 a Porta Venezia è a rischio.", said once; F2's advice is on `#connection`, and after the choice there it is no longer said); a disruption on the line (F4 message; the usual train cancelled makes its leg "Soppresso"), or a new time from the timetable (E8). F2 and F4 count only for the trip going to their destination. Then **one CTA per page that can help**: **Verifica coincidenza** → `#connection` (F2) and/or **Altri modi per arrivare** → `#other-ways` (F4, also for a leg changed with no F2 or F4 problem). The first CTA is filled, the second outlined. Worked out by `tripAlerts` in `js/f29/usual-trip.js` |
| · In pausa / Avvisi spenti | Label **In pausa** (outlined grey) for a paused trip; with warnings off the label stays In corso and the text says "Avvisi spenti" · every message already sent, each with its time · "Messaggi già inviati, non più aggiornati." (F29-R16, X19, X20); no warning lines, no CTA |
| · In programma | No trip in use: the **next** followed trip to leave, label **In programma** (outlined grey) · "Oggi, partenza alle <ora>" or "<Giorno>, partenza alle <ora>" · its legs. Worked out by `nextTrip` in `js/f29/usual-trip.js` |
| · Empty state | No usual trip: "Imposta il tuo viaggio abituale…" · **Aggiungi un viaggio** → `#trip-new` (F29-R7) · **Attiva la posizione** → `#profile`, where the switch explains what is noted (F29-R1), so usual trips are learned and proposed (F29-R3); with the position already on, only the first button and "quando noto un viaggio che fai spesso, te lo propongo" (F29 · E3) |
| When the block shows | Warnings off or paused: always. Otherwise only while a trip is in use: on its days, from 15 minutes before the first leg **[untraced]** to the last arrival (F29-R9); not after the departure if tracking is on and the rider has not left (F29 · E1) |
| Links out | Cerca viaggio → 3.6 · Prossime partenze → Tabelloni (3.7) · avviso and Info e news → 3.9 · Acquisti rapidi → Acquista (3.2) |
| Mock data | `home.json`, `usual-trips.json`, `usual-trip-texts.json`, the scenario playing |

### 3.2 Acquista · `#buy` · `01-acquista` · not simulated

Main page. Blocks: **Acquista per titolo di viaggio** (four tiles: Biglietti, Carnet, Abbonamenti, Malpensa, each with an icon and one line) · **Acquista** (list of products, each with "Acquista →").

### 3.3 Biglietti · `#tickets` · `02-biglietti` · not simulated

Main page. Blocks: promotions carousel · **I tuoi biglietti** (ticket card: kind, state such as "Da attivare", name, zones, trips left) · **Per i tuoi viaggi** (rows with icon and chevron, e.g. Digitalizza biglietto).

### 3.4 Infomobilità · `#infomobility` · `09-infomobilita`

| | |
|---|---|
| Purpose | Main page for everything about trains running: favourites, searches, notices. |
| Blocks of the app | **I tuoi preferiti** + Gestisci (chips Treni · Stazioni · Linee; empty state "Personalizza la tua esperienza!" + Aggiungi treno) · **Cerca per** (tiles Treno, Stazione, Linea) · **News per te** + Vedi tutte (carousel of circulation notices) |
| Changes | None: the page and the pages under it (3.7–3.9) stay as they are in the app. The trip being made lives in Viaggi (3.5, 3.12) |
| Status | Built with the pages under it, from mock data in `infomobility.json`. Working: the chips, the search fields, Partenze · Arrivi, Servizi · Notizie, the line kind sheet, and the star on Tabelloni treni, which adds the station to I tuoi preferiti › Stazioni. Not simulated ("Non disponibile"): Gestisci, Cerca per tratte da - a, Mappa linee, Vedi avvisi di circolazione, Punti vendita vicini, the cart buttons. Trains and lines cannot be added to the favourites: the reference screens show no way to do it |

### 3.5 Viaggio in corso · part of `#my-trips/<id>` while the trip is in use (`#journey` opens it)

Not a page of its own: the page of the usual trip in use (3.13) shows it, so the trip, its pause and what is happening to it are in one place. It is where the commuter sees what is happening to the trip they are making. Its main block changes with the situation; only one is shown at a time.

| State of the trip | Main block | Specs |
|---|---|---|
| All runs as planned, or delay with no effect | **Nessun problema**: the legs of the trip with their times, nothing to choose | F2 · 7.1; F4 · 6 (silent) |
| On the metro, connection lost or too late | **Verifica coincidenza** (3.5.1) | F2 · 7.2–7.6 |
| Line broken by a disruption | **Altri modi per arrivare** (3.5.2) | F4 · 7.1–7.6 |
| On the train, a bus leaves from a stop ahead | **Scendi a <fermata>** (3.5.3), above the list | F4 · 7.2–7.3 |
| No way home found | **Nessun'altra soluzione**: "Da qui non c'è un altro modo per tornare… con i mezzi pubblici." | F4 · 7.4 |
| Information missing | The leg with "orario non disponibile"; the known choice named | F2 · 9; F4 · 9 |

| | |
|---|---|
| Always visible | Where the commuter is (e.g. "Sulla M1, prossima fermata Palestro"), the destination, the last point to choose ("puoi decidere fino a Porta Venezia") |
| Which trip | The usual trip in use, handed over by F29 (F29-R9). After "Sono a bordo", where the rider is comes from the current leg (F29-R12) |
| Trains and stations | A train or a station named on the page opens the Trenord pages that already show it: Tabelloni treni (3.7) for a station's departures. Not simulated |
| Entry points | Viaggi · the trip marked "In corso" · Home card · a push notification · a notification in the list (`#journey` → the trip in use, or the list when none is) |
| Mock data | the legs of the trip in `usual-trips.json`, with `status` and `delayMinutes` set by the scenario playing (P0-R8) |

#### 3.5.1 Verifica coincidenza (block of `#trip/now`)

| | |
|---|---|
| Purpose | On the metro before Porta Venezia, the commuter sees whether the 17:39 passante can still be caught, while Cadorna is still a choice (F2 · 3). |
| Content | **The two ways side by side** (P2.2): "Passante 17:39 da Porta Venezia" with its state · "Treno 18:00 da Cadorna" with its state · the suggested one marked |
| Variants | Connection lost (F2 · 7.2) · too late (7.3) · at risk for a slower walk (7.4) · both fail, nothing suggested (7.6) · in time again, "puoi scendere a Porta Venezia come sempre" (7.7, P2.4) |
| Ends | When the commuter gets off at Porta Venezia or stays on past it (F2 · 9) |
| Specs | F2 · P2.1 ✅, P2.2 ✅, P2.4 ✅. Not here: P2.5 ❌ "Connessione incerta" (the uncertain case still follows F2 · 9 in text) |

#### 3.5.2 Altri modi per arrivare (block of `#trip/now`)

| | |
|---|---|
| Purpose | During a disruption, the other ways home from where the commuter is, buses and trams included (F4 · 3). |
| Content | No alert at the top (the disruption is said by the push and on Il mio viaggio in Home) · where the commuter is · list of ways, fastest first, the fastest with the badge "Consigliato" and a green border: mode icons (treno, metro, tram, bus), where it starts, departure, where it ends near home · each way with its state |
| Per way | Tap → detail of the way: its stops leg by leg (`app-way-stops`: mode and line, each stop with its timetable time, the change with the wait; data `info.legs`), frequency, ticket · "Conferma viaggio": the choice, then back to Home, where Il mio viaggio shows it · a line saying the subscription covers the whole way · a way with an extra-urban bus (`extraTicket`): on its card and here, a line saying an extra ticket is needed, and here only "Acquista il biglietto" → `#buy` (P4.5), no "Conferma viaggio" |
| Variants | A way stops running → replaced by the next (F4 · 7.5) · last stop passed → ways from the next places (7.6) · disruption ends → "La linea è tornata regolare" (7.7, text only: P4.4 ❌ is not a page) |
| Specs | F4 · P4.1 ✅, P4.5 ✅ (out of spec). Not here: P4.3 ❌ |

#### 3.5.3 Scendi a <fermata> (block above 3.5.2, and a push)

| | |
|---|---|
| Purpose | On the train, the last stop where getting off still leads to a bus near home, before the train reaches it (F4 · 7.2–7.3). |
| Content | "Scendi a Sesto San Giovanni" · the bus, its departure, where it goes · "È l'ultima fermata da cui c'è un bus vicino a casa" · button to the way's detail |
| Disappears | When the train leaves that stop (F4 · 9, "the moment to act has passed") |
| Specs | F4 · P4.2 ✅ |

### 3.6 Cerca viaggio · `#search` · `14`, `15`, `16-cerca-viaggio` · not simulated

Secondary page from the Home field, and from "Cerca per tratte da - a" in Cerca treno.

| | |
|---|---|
| Blocks | Da / A card with the swap button · Partenza il <data>, Dalle <ora> · + Ritorno · chip with the nearby station and "Stazioni vicine" · fixed bar **Ricerca** |
| Filters | Icon top right → bottom sheet **Filtri** ("Mostra solo treni diretti" switch) with Ripristina · Conferma |
| Used by F29 | Its structure is the model for Nuovo viaggio (3.14): same Da / A card and time field |

### 3.7 Tabelloni treni · `#board/<stazione>` and Dettaglio stazione · `#station/<stazione>` · `07`, `08` · built

| | |
|---|---|
| Tabelloni treni | "Stazione <nome>" + star (favourite) · row "Vedi info stazione e servizi offerti" → Dettaglio stazione · Tabellone treni, "Aggiornato alle <ora>" + refresh · tabs **Partenze · Arrivi** · rows: ORA (+ delay), DESTINAZIONE and train, BIN, cart button; a row may carry a note ("Titolo non acquistabile") |
| Dettaglio stazione | Name + star · address · zone · Punti vendita vicini · tabs **Servizi · Notizie** · service icons (biglietteria, accessibilità, bus sostitutivi, …) |
| Entry points | Home Prossime partenze · Cerca stazione · a station in I tuoi preferiti |

### 3.8 Cerca treno · Cerca stazione · Cerca linea · `10`–`13` · built

| Page | Blocks |
|---|---|
| Cerca treno `#train-search` | Field "Cerca N° treno" · link "Cerca per tratte da - a" → Cerca viaggio |
| Cerca stazione `#station-search` | Field "Cerca stazione" → Tabelloni treni |
| Cerca linea `#line-search` | Field "Cerca linea" · **Stato linee in tempo reale** with a selector (Suburbane Milano …) → bottom sheet "Scegli tipologia linee" (radio list, Ripristina · Conferma) · Mappa linee (PDF) · list of lines, each with "<n> Vedi avvisi di circolazione" and chevron |

### 3.9 Info e notizie · News per te · Dettaglio notizia · `04`–`06` · News per te built, the others not simulated

| Page | Blocks |
|---|---|
| Info e notizie `#news` (from Home Vedi altro) | List of cards: category tag (Sciopero, Modifiche alla circolazione, Novità …), date, title |
| News per te `#news-for-you` (from Infomobilità Vedi tutte) | Field "Cerca notizia" · list of circulation notices: severity icon, "Ultimo aggiornamento: <data> · <ora>", text cut to three lines |
| Dettaglio notizia `#news/<id>` | Title · date · body with bold key facts and links |

F2 and F4 do not write here: their messages are personal and go to Notifiche (3.10) and Viaggio in corso.

### 3.10 Notifiche · `#notifications` · `17-notifiche`

| | |
|---|---|
| Purpose | Every message already sent, newest first, so the rider can find them all again in one place. |
| Header | Green bar "Notifiche", back to Home, settings icon top right (not simulated) |
| Tabs | **Viaggi** (new) · Infomobilità · Offerte, as a pill (`app-segmented`); Viaggi is first and open by default |
| **Viaggi** | Every warning sent about the rider's trips: F2 (connection), F4 (other ways home), F29 (proposal, timetable change, pause and the rest), newest first. Each card opens the page it is about (`href` of the notification). Empty: "Nessun avviso sui tuoi viaggi. Quando qualcosa cambia su un tuo viaggio, lo ritrovi qui." |
| Infomobilità | The circulation notices of the network (`infomobility.json` › `news`), as in the app |
| Offerte | Empty in the prototype: "Nessuna offerta per te al momento." |
| Card (`app-notification-card`) | Warning icon in an orange circle · red dot when unread · the whole text · clock + "Oggi · hh:mm" (Viaggi) or the date and time of the notice (Infomobilità) |
| Read and unread | Opening the page marks every trip warning as seen (`state.notificationsSeen`): the red dot leaves the bell on Home. On the page, the warnings that arrived since the last visit keep their red dot until the next one. A scenario or Reset starts again from none seen |
| While warnings are off or paused | Nothing new arrives; what is there stays, with its time (F29-R16). The Home card (3.1) shows the same list |
| Specs | F2 · 8; F4 · 8; F29-R16 |
| Component, data | `app-screen-notifications` · `notifications-texts.json` · `state.notifications` (filled by the scenario and the controllers) · `infomobility.json` |

### 3.11 Profilo · `#profile` · `18`, `21-profilo`, widgets `19`, `20`

| | |
|---|---|
| Blocks of the app | Account card (initials, nome, email, Gestisci account) · **Accesso rapido** + Personalizza (widget tiles: Punti Verdi Community, Aiuto e Assistenza; + Aggiungi widgets) · **Per i tuoi viaggi** (the F29 switches **Impara i miei viaggi dalla mia posizione** and **Avvisi sui miei viaggi**, see 3.12; **Pausa** of the trips chosen, see 3.13; Attiva il Phone Pass) · accordions Gestione profilo · Impostazioni e consensi · Servizi utili · Esci · version |
| New widget | **I miei viaggi** → `#my-trips`, a second way to the Viaggi tab. It is in the widget list like the others: added from Personalizza widgets, shown as a tile in Accesso rapido, ordered in Ordina widgets |
| Personalizza widgets `#widgets` | I tuoi widgets (up to 4, locked ones first) + Ordina · Altri widgets by group (accordions); **I miei viaggi** sits in the group *Servizi utili* · fixed bar "Non ci sono nuove modifiche da salvare." + Salva |
| Ordina widgets `#widgets/order` | The widgets with up and down arrows, I miei viaggi among them once added · same fixed bar |

### 3.12 I miei viaggi · `#my-trips` (main page of the Viaggi tab)

| | |
|---|---|
| Purpose | The usual trips: the list, the proposal, adding one. The switches (tracking, warnings) are in Profilo › Per i tuoi viaggi (3.11); the pause, per trip, is in Profilo too (3.13). |
| Header | Title only, no back arrow, as the other main pages; bottom navigation with Viaggi marked |
| Entry points | Bottom navigation Viaggi · widget I miei viaggi in Profilo · Home card · pushes N9, N10 |
| **Impara i miei viaggi dalla mia posizione** (switch, in Profilo) | On: says what is noted (start and end of each trip, trains and lines, days and times), that nothing outside those trips is kept, that it can be stopped (F29-R1). Off: stops noting, deletes the noted trips, says that the usual trips stay and every saved leg is still watched (F29-R6). Warnings are not touched (X11) |
| **Avvisi sui miei viaggi** (switch, in Profilo) | Off: "Non ti mando più nulla sui tuoi viaggi finché non riaccendi gli avvisi…"; F2 and F4 send nothing (F29-R10). On: says from which trip they start (F29-R11). Tracking is not touched (X12) |
| **Un viaggio che fai spesso** (proposal) | Shown when noted trips repeat (F29-R3) or drift from a known one (F29-R5): the trip as one line · Conferma (→ *learned*, replacing the old one if it drifted) · No (never proposed again, X9) (F29-R4). No Cambia: once confirmed, the trip is changed in Modifica viaggio |
| List item | "<partenza> → <arrivo>" · days · each leg with mode, line, time and starting stop · destination · "Imparato dai tuoi spostamenti" or "Impostato da te"; tap → `#my-trips/<id>`. No limit on the number (X25). The trip in use carries the label **In corso** and comes first (F29-R9); a paused one carries the label **In pausa** (outlined grey), next to In corso when both |
| Empty state | "Non hai ancora un viaggio abituale." |
| Tracking off | "Non segui la tua posizione: imposta i tuoi viaggi a mano." (F29 · E3) |
| Action | **Aggiungi un viaggio** → `#trip-new` (F29-R7) |
| Trenord pattern | Cards with a title and rows, as Per i tuoi viaggi; switches as in the Filtri sheet |
| Component | `app-screen-my-trips` |
| Mock data | `usual-trips.json` (`settings`, `trips`, `noted`, `refused`, `proposal`, `onBoard`), `usual-trip-texts.json` |

### 3.13 Il viaggio · `#my-trips/<id>`

| | |
|---|---|
| Viaggio in corso | At the top of the page, only while this trip is in use (F29-R9): **In corso** · title "Viaggio in corso" · "Arrivo previsto <ora>" · each leg (`app-leg`: mode, line, from → to, times) with its state in words (in orario, in ritardo +N min, coincidenza a rischio, soppresso) · **Verifica coincidenza** → `#connection` (F2) · **Altri modi per arrivare** → `#other-ways` (F4). See 3.5 |
| Giorni e ora | Days · "Partenza alle <ora>" or "Arrivo alle <ora>" · how it came to be known |
| Tratte | Every saved leg: mode, line, from → to, times. "senza tempo reale" on a leg whose operator gives no real-time data (F29 · E18). When the timetable changes a leg by itself (E8), the saved trip follows it with no action from the rider: the leg shows the new time + "orario aggiornato dall'orario ufficiale (prima <ora>)", and a notification says it: "Nuovo orario: il <mezzo> <linea> da <fermata> delle <ora> ora parte alle <ora>… Ho aggiornato da solo il tuo viaggio «<nome>»." |
| Parto ora | Replaces "Sono a bordo", no longer shown: the legs are watched and the real-time messages sent all the same. On the trip's days: "Parti più tardi?" + **Parto ora**. Pressed, today's run is worked out again from where the rider is, now: the same legs on their first runs from now (each line runs every few minutes, `settings.headwayMinutes`; changes as short as in the saved trip). "Oggi parti da <fermata> alle <ora>: arrivo previsto alle <ora>." The trip is in use on those runs until they arrive (card "In corso", Home, Viaggio in corso); the saved trip does not change, and the next day the usual times are back. **Torna all'orario abituale** undoes it |
| **Pausa** (in Profilo › Per i tuoi viaggi) | A dropdown "Viaggi da mettere in pausa" with a checkbox per followed trip not paused (several at once) + **Metti in pausa**; none ticked: "Scegli almeno un viaggio da mettere in pausa." (F29-R13). No day or hour: the pause lasts until the rider takes the trip back. Only the trips chosen are paused: the others, tracking and warnings stay as they are; F2 and F4 say nothing about a paused trip. Each paused trip is listed: "<viaggio> · In pausa" + **Riprendi ora** → "Ho ripreso il viaggio <viaggio>: ti avviso di nuovo su questo viaggio.", and a problem already under way is told at once (F29-R15, E15). The trip page, the list and Home say "In pausa" |
| Actions | **Modifica viaggio** → `#trip-edit/<id>`: the rider edits this trip — its name (e.g. "Torno a casa", shown in place of start → destination), days and legs (mode, line, from, to, departure, arrival; add or remove a leg, at most 6); hour, start and destination follow from the legs. Before saving, the product checks the data is correct (known stops from a list, legs that follow one another in place and time, a line the timetable knows leaves at one of its times and runs on the days chosen, E7) and plausible (a name of at most 40 characters, at least one day, a line that looks like one, no leg over 180 min, no change over 60 min); each error is written under its field, the field marked, a summary on top. **Salva modifiche** and **Annulla modifiche** work only once something changes (F29-R8). When what is written is correct, before saving, a faster way of the timetable (same start and destination, leaving no earlier, arriving earlier, running on all the days) is offered: "Un viaggio più veloce" · **Usa questo viaggio** (saved with its legs) · **Tengo il mio** (saved as written) · **Elimina**: "Non seguo più questo viaggio e non controllo più le sue tratte." (F29-R8) |
| Component | `app-screen-my-trip` |

### 3.14 Nuovo viaggio · `#trip-new` (only to add a trip; a saved trip is changed in Modifica viaggio, never swapped)

Built on the structure of Cerca viaggio (3.6): Da / A card, time field, a fixed bar with the main action.

| Step | What the rider does, what the product answers | Specs |
|---|---|---|
| 1 · Search | Giorni (checkboxes) · Da · A (stations of the timetable) · Ora di partenza / arrivo · Ora → **Cerca viaggi**. | F29-R7, R8, R4 |
| 2 · Pick | Only the trips leaving or arriving at exactly that hour, at most 3 **[untraced]**, each with its legs (X27). None: "Nessun viaggio con partenza alle <ora>. Prova con un'altra ora." (E17) | F29-R7, E17 |
| 3 · Check | A leg not running on a day chosen: "<mezzo> <linea> non circola <giorno>…", not kept (E7). Otherwise the trip as one line, with a note for each leg without real time (E18) and "lo seguo dal prossimo" if the rider is on it now (E9) | F29-R7, E7, E9, E18 |
| 3b · Faster | A faster way than the trip picked (same start and destination, leaving no earlier, arriving earlier, on all the days): "Un viaggio più veloce" with its legs and how many minutes earlier · **Usa questo viaggio** replaces the trip picked · **Tengo il mio** keeps it | F29-R7 |
| 4 · Save | **Salva tra i preferiti**: saved with all its legs (X24), *set by hand*, in place of the trip changed or as a new one → `#my-trips/<id>` | F29-R7, R8 |

Back goes to `#my-trips`. Component: `app-screen-new-trip`. Mock data: `timetable.json`.

### 3.15 Pages not simulated

Acquista, Biglietti, Cerca viaggio, Info e notizie and Dettaglio notizia, the settings of Notifiche, the widgets pages, and every item of Profilo except the I miei viaggi widget. Those with a hash in [js/main.js](js/main.js) show a short "Non disponibile in questo prototipo" (P0, E10); the others are reached through events that show the same message.

## 4 · Components of the Trenord app

The pieces the real app repeats, and where the new pages use them. Structure only; the style stays the prototype's.

| Component | In the app | Used by the new pages |
|---|---|---|
| Header of a main page | Home: profile, logo, bell (red dot), greeting. Others: title only | Home (exists: `app-icon-button`) |
| Header of a secondary page | Back arrow, centred title, optional action icon on the right | Viaggio in corso, Il viaggio, Nuovo viaggio |
| Header of a main page (not Home) | Centred title only | I miei viaggi (Viaggi tab) |
| Bottom navigation | Four tabs, current one marked; main pages only | Exists: `app-bottom-nav`, now five tabs with Viaggi |
| Section title + link | "Info e news · Vedi altro >", "I tuoi preferiti · Gestisci >" | I miei viaggi sections |
| Carousel with dots | Acquisti rapidi, Info e news, promotions | Exists: `app-carousel` |
| Card | White card: title, text, action "Acquista →" or chevron | Il mio viaggio (`app-today-trip`), Il mio viaggio in corso, trip list items |
| Row with icon and chevron | "Vedi info stazione…", "Digitalizza biglietto" | — |
| Widget tile | Accesso rapido in Profilo: icon, name, optional action | I miei viaggi widget |
| Tabs (pill) | Partenze · Arrivi, Servizi · Notizie, Infomobilità · Offerte | Notifiche with three: Viaggi · Infomobilità · Offerte (`app-segmented`); partenza / arrivo in Nuovo viaggio |
| Chips | Treni · Stazioni · Linee | Days of a trip |
| Search field | Cerca viaggio, Cerca treno, Cerca notizia | — |
| Da / A card with swap | Cerca viaggio | Nuovo viaggio |
| Bottom sheet | Filtri, Scegli tipologia linee: title, options, Ripristina · Conferma | Pausa (day and hour), when it moves out of the page |
| Fixed action bar | Ricerca, Salva, Conferma at the bottom of secondary pages | Cerca viaggi / Salva tra i preferiti in Nuovo viaggio |
| Accordion | Gestione profilo, Impostazioni e consensi, Servizi utili | — |
| Notification card | Icon, unread dot, text, time | Exists: `app-notification-card` (Notifiche); the list on the Home card |
| Banner | "Sciopero nazionale" with chevron | Exists: `app-info-banner` (in the UI kit; not on Home) |
| Empty state | "Personalizza la tua esperienza!" box with an action | I miei viaggi with no trip |

## 5 · Notifications (push, simulated)

| # | When | Text | Opens | Specs |
|---|---|---|---|---|
| N1 | Passante can no longer be caught | "Rischi di perdere il passante delle 17:39 a Porta Venezia. Ti conviene restare sulla metro fino a Cadorna: da lì il treno parte alle 18:00. Puoi deciderlo fino a Porta Venezia." | `#trip/now` · 3.5.1 | F2 · 7.2, 8 |
| N2 | Passante too late | "Il passante delle 17:39 ha 10 minuti di ritardo. Il treno delle 18:00 da Cadorna è in orario: resta sulla metro fino a Cadorna." | `#trip/now` · 3.5.1 | F2 · 7.3, 8 |
| N3 | Passante in time again | "Il passante è di nuovo in tempo: puoi scendere a Porta Venezia come sempre." | `#trip/now` · 3.5.1 | F2 · 7.7, P2.4 |
| N5 | Way home broken | "Treni per Lissone fermi per un guasto. Da qui puoi tornare con il bus che parte da Sesto San Giovanni alle 18:25 e ferma vicino a casa." | `#trip/now` · 3.5.2 | F4 · 7.1, 8 |
| N6 | Last stop for the bus | "Scendi a Sesto San Giovanni: da lì il bus per Lissone parte alle 18:25. È l'ultima fermata da cui c'è un bus vicino a casa." | `#trip/now` · 3.5.3 | F4 · 7.3, 8 |
| N7 | No way found | "Da qui non c'è un altro modo per tornare a Lissone con i mezzi pubblici." | `#trip/now` | F4 · 7.4 |
| N9 | A usual trip is proposed | "Ho notato un viaggio che fai spesso: <viaggio>. Vuoi aggiungerlo ai tuoi viaggi?" | `#my-trips` · 3.12 | F29-R3, R5 |
| N10 | The pause is over | "La pausa è finita: avvisi e posizione tornano come li avevi impostati." | `#my-trips` · 3.12 | F29-R14 |
| N11 | A saved leg left the timetable | "Il passante S1 delle 06:48 da Garbagnate Milanese non c'è più nell'orario. Scegli un altro viaggio alla stessa ora." | `#my-trips/<id>` · 3.13 | F29 · E8 |

N4 and N8 of the earlier map came from the old F29 specification (backup and next train) and are gone.

Every push also goes into Notifiche (3.10), tab **Viaggi**. A push is sent once for each change that changes the choice, never again for the same state (F2 · 6). **With warnings off or during a pause, N1–N7 are not sent** (F29-R10, R13, X10, X18); when warnings come back, or the pause ends, during a disruption, F2 or F4 speaks at once on it (F29 · E11, E15).

## 6 · Main journeys (to test)

Each F29 journey has a scenario in the test controls (`data/scenarios/f29-*.json`; the controls are in 6.1).

### 6.1 Controlli di test · `app-test-controls` · P0-R9

Not part of the product: the tool to play the scenarios. Deliberately not in the Trenord style (dashed, grey).

| | |
|---|---|
| Where | A thin bar fixed at the bottom of the screen, under the bottom bar, full page width (`--test-bar`, 32 px; the screens and the bottom bar leave room for it). On the bar: "Controlli di test", the simulated time, "in corso" while a scenario plays, "concluso" at its end, ▲/▼ |
| Open and close | Tap the bar (or Esc): a sheet rises above it, up to 85% of the screen, scrolling inside; tap again to close, only the bar is left. The bar says whether the sheet is open (`aria-expanded`) |
| Scenario | A menu of every scenario of `data/scenarios/index.json` (47: 2 full demos F29 + F2 + F4 first, then F4 16, F29 13, F2 14, Demo, Casi limite); long titles cut with "…" on a phone |
| Description and steps | Under the menu, a short description of what the scenario tests, then "Passi dello scenario": each step with its time and its note; a step that has run is marked "✓ … · eseguito" |
| Play | **Avvia** / **Pausa** · **Passo successivo** (jumps to the next step) · **Reset** |
| Time | **Velocità** 1× (default, real time), 10×, 60×, 300× · **Ora simulata** field, which follows the scenario clock (except while the tester types) + **Vai** to jump to a time · "Ora simulata hh:mm · scenario concluso" |
| Starting a scenario | Choosing a scenario, or Reset, brings the store back to its starting state and the prototype back to **Home**. On the first load of the page the address is kept, so a link to a page (and the UI kit previews) still opens it |
| Log | Only the errors of a step (a wrong path in `set`); the step is skipped and the scenario goes on |
| Scenario file | `{ title, description, start, steps: [{ at, note, set?, notify? }] }`: `start` is the simulated time when it is loaded, each step changes the store all at once (`set`, paths such as `usualTrips.trips.1.pause`) and may send a push (`notify`) |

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
| L · Fault, train to Monza | Garibaldi → push N5 → Altri modi per arrivare → push N6 → Scendi a Sesto → detail of the bus way | F4 · Scenario 1 | `f4-garibaldi-sesto` |
| M · No other way | Push N7 → Viaggio in corso · Nessun'altra soluzione | F4 · Scenario 3 | `f4-no-way` |

Every journey that starts from the menu starts from the Viaggi tab: I miei viaggi (A–D, F–I), or I miei viaggi → Il mio viaggio in corso (J–M). The I miei viaggi widget in Profilo leads to the same page.

## 7 · Pages, components and mock data

For the build (Spec-P0: one component per piece, data only from `data/`). F29 rows are built; the others are planned.

| Page | Screen component | Main child components | Mock data |
|---|---|---|---|
| Home | `app-screen-home` | `app-today-trip` (with `app-badge`, `app-button`), the existing header and cards (no banner) | `home.json`, `usual-trips.json`, `usual-trip-texts.json`; F2 and F4 state for the warning lines |
| Infomobilità | `app-screen-infomobility` | `app-notice-card`, `app-carousel`, `app-bottom-nav` | `infomobility.json` |
| Cerca treno · Cerca stazione · News per te | `app-screen-search` (one screen, chosen by the address) | `app-page-header`, `app-notice-card` | `infomobility.json` |
| Cerca linea | `app-screen-line-search` | `app-page-header`, bottom sheet (`<dialog>`) | `infomobility.json` |
| Tabelloni treni · Dettaglio stazione | `app-screen-board`, `app-screen-station` | `app-page-header`, `app-notice-card` | `infomobility.json` |
| Viaggio in corso | `app-screen-trip` | `app-trip-legs`, `app-connection-check`, `app-ways-home`, `app-get-off-here`, `app-empty-state` | `journey.json`, scenario |
| Notifiche | `app-screen-notifications` | `app-page-header`, `app-segmented`, `app-notification-card`, `app-state-message` | `notifications-texts.json`, `infomobility.json`, scenario |
| Profilo | `app-screen-profile` | Accesso rapido with the I miei viaggi widget; the rest "Non disponibile" | `home.json` (user) |
| I miei viaggi (Viaggi tab) | `app-screen-my-trips` | `app-bottom-nav current="my-trips"` | `usual-trips.json`, `usual-trip-texts.json` |
| Il viaggio | `app-screen-my-trip` | — | `usual-trips.json`, `usual-trip-texts.json` |
| Nuovo / Cambia viaggio | `app-screen-new-trip` | — | `timetable.json`, `usual-trip-texts.json` |
| Over every page | — | `app-push`, `app-bottom-nav` | scenario |
| Under every page (bar + sheet) | — | `app-test-controls` | `scenarios/index.json`, `scenarios/*.json` |

F29 logic: [js/f29/usual-trip.js](js/f29/usual-trip.js) (pure, checked by `node js/f29/usual-trip.test.js`) and [js/f29/controller.js](js/f29/controller.js). The F2 and F4 controllers ask F29 whether they may speak (`canWarn`).

## 8 · Open points

1. **F2 and F4 are not yet held to "the trip in use".** They are silenced by the warnings switch and the pause, but not by F29-R9: they still speak on a day or hour with no usual trip in use (X6). Their scenarios set no usual trip, so gating them would silence them all.
2. **"Sono a bordo" does not reach F4.** F29 shows the current leg, but F4's lists do not yet start from it (F29-R12, X15).
3. **What "no longer updated" covers.** While warnings are off or paused, only pushes stop; the blocks of Viaggio in corso still change with the scenario (F29-R16 asks that nothing shown is updated).
4. **The pause uses weekdays, not dates.** The simulated clock has no calendar; a pause is from a day and hour to a day and hour within the week (F29-R13).
5. **Two or more trips in use at once.** The Home card (Il mio viaggio) shows the first only; a disruption on a shared leg told once is not simulated (F29 · E19, X26).
6. **Values the F29 spec leaves [untraced]**, set in `usual-trips.json` `settings`: watching starts 15 minutes before the first leg; 3 similar trips within 10 minutes make a proposal; at most 3 trips are listed when several match.
7. **Who speaks first.** F2-R10 and F4-R11 say which of the two speaks when both could; here Verifica coincidenza (F2) and Altri modi per arrivare (F4) are blocks of the same page.
8. **`#journey` becomes `#trip/now`.** The Infomobilità link and `main.js` would change together.
9. **"Near home"** is [to define] in F4.
10. **Secondary pages lose the simulated Android bar.** It is drawn by `app-bottom-nav`, so pages without the bottom navigation (Viaggio in corso, the F2/F4 pages, Il viaggio, Nuovo viaggio, Profilo) no longer show it. Splitting it into its own component would put it back. Viaggio in corso is reached from the menu only while a usual trip is in use; otherwise only from a push.
11. **"Salva tra i preferiti".** The Save button of Nuovo viaggio points to Infomobilità › I tuoi preferiti, but the usual trips now live in Viaggi. A label such as "Salva nei miei viaggi" would match.
12. **Avvisi switch and Notifiche settings.** The app has a settings icon on Notifiche (not simulated). The F29 warnings switch could also be reached from there; today it is in Profilo › Per i tuoi viaggi.
