# User test script · The "Viaggi" section

**Goal:** can a commuter use what the new "Viaggi" section offers, in the scenarios selected for the prototype ([Design/data/scenarios/index.json](../Design/data/scenarios/index.json))?

**Length:** 12 minutes, with the tester thinking aloud.

| Part | Time |
|---|---|
| Intro | 1 min |
| Task 1 · Set up the trip home | 3 min |
| Task 2 · Let the app learn a trip | 2 min |
| Task 3 · The metro is late | 2 min |
| Task 4 · The train is cancelled | 2.5 min |
| Follow-up | 1.5 min |

**Setup:** open [Design/index.html](../Design/index.html) on a local server, on a phone-sized window. The moderator runs the **Controlli di test** (the bar under the bottom bar) and never starts a scenario with **Avvia**: steps only move forward with **Passo successivo**, so nothing changes while the tester is working. Close the test sheet before handing the prototype over.

**Note for the moderator:** read the scenario text as written (in Italian). Do not name screens or buttons, and do not help. If the tester is stuck for 60 seconds, note it as a fail and move on.

---

## 1. Intro (read aloud)

> Thank you for helping us today. We are testing a new part of a train app, not you, so nothing you do can be wrong, and if something is hard, that is exactly what we need to find out. While you use it, please think aloud: say what you are looking at, what you expect, and what you are trying to do. I can't answer questions during the tasks, but I'll answer them all at the end.

---

## 2. Tasks

### Task 1 · Set up the trip home (3 min)

**Moderator setup:** scenario **«F29 · E3 + R7 · Nessun viaggio abituale»** (`f29-no-trip`). Press **Passo successivo** once (17:01, Monday, no usual trip). The prototype is on Home.

**Scenario (read aloud):**
> Lavori a Sesto San Giovanni e abiti a Garbagnate Milanese. Ogni giorno, dal lunedì al venerdì, esci dall'ufficio e prendi la metro delle 17:12 da Sesto Marelli per tornare a casa. Vorresti che l'app tenesse d'occhio questo viaggio al posto tuo, ogni giorno, così non devi controllarlo tu. Prepara l'app a farlo.

**Expected path:**
1. Home › card **Il mio viaggio** (`app-today-trip`, empty state) › **Aggiungi un viaggio** — or bottom bar **Viaggi** › **I miei viaggi** (`app-screen-my-trips`) › **Aggiungi un viaggio**.
2. **Nuovo viaggio** (`app-screen-new-trip`): **Da** "Sesto Marelli", **A** "Garbagnate Milanese" (suggested from the 3rd letter); **Giorni e orari** › bottom sheet **Scegli i giorni del viaggio** (`app-bottom-sheet`) › lunedì–venerdì › **Conferma**; hour selector › **Ora** sheet (`app-time-sheet`), tab **Partenza**, 17:12 › **Conferma**; **Cerca viaggi**.
3. **Scegli il tuo viaggio** (`#trip-new/options`): list of `app-trip-row`, one marked **Viaggio più veloce**. Tap one.
4. **Dettagli viaggio** panel from the bottom: legs (`app-way-stops`). If the tester picked the trip via Cadorna, **Un viaggio più veloce** (`app-faster-way`) suggests the passante S1 from Porta Venezia: **Usa questo viaggio** or **Tengo il mio**.
5. **Salva viaggio** › back on **I miei viaggi**, the trip is listed with **Impostato da te**.

**Success criterion:** a trip Sesto Marelli → Garbagnate Milanese, Monday to Friday, leaving 17:12, is listed in **I miei viaggi** without moderator help. Also note: did the tester notice and understand **Un viaggio più veloce** (if shown), and did they find the trip again on Home, labelled **In programma**?

---

### Task 2 · Let the app learn a trip (2 min)

**Moderator setup:** scenario **«F29 · R1–R4 · Attivi la posizione»** (`f29-suggest-new`). Press **Passo successivo** twice (09:01, Saturday, no usual trip, position off). The prototype is on Home.

**Scenario, part A (read aloud):**
> Non hai voglia di inserire a mano ogni viaggio che fai. Preferiresti che l'app capisse da sola quali viaggi fai spesso. Fai in modo che succeda.

**Expected path, part A:** Home › card **Il mio viaggio** › **Attiva la posizione** — or the profile icon › **Profilo** (`app-screen-profile`) › switch **Impara i miei viaggi dalla mia posizione** (`app-switch`). The card then reads **Posizione attiva · Sto imparando i tuoi viaggi**.

**Moderator, between A and B:** press **Passo successivo** three times (three weekend trips Garbagnate Milanese → Milano Cadorna with the S3 of 09:18; on the third, a proposal is made). Bring the prototype back to Home.

**Scenario, part B (read aloud):**
> Sono passati tre fine settimana. Il sabato e la domenica vai spesso a Milano, da Garbagnate a Cadorna, sempre con lo stesso treno del mattino. Dai un'occhiata all'app e occupati di quello che ha per te.

**Expected path, part B:** Home › card **Il mio viaggio** with the badge **Un viaggio che fai spesso** › **Vedi dettagli** › **I miei viaggi** › proposal card (`app-trip-row`, "L'ho notato dai tuoi spostamenti. Vuoi aggiungerlo ai tuoi viaggi?") › **Conferma** or **No**. (The red dot on the bell › **Notifiche** › **Viaggi** also leads there.)

**Success criterion:** A: tracking is on (switch or Home button). B: the tester answers the proposal with **Conferma** or **No** and can say what that answer means. Either answer counts; after **Conferma** the trip is listed as **Imparato dai tuoi spostamenti**.

---

### Task 3 · The metro is late (2 min) — *non-happy state: delayed, connection at risk*

**Moderator setup:** scenario **«Demo completa · Il ritorno a casa: coincidenza persa, poi treno soppresso»** (`demo-full-cancelled`). Press **Passo successivo** four times, to 17:28 (Monday; the usual trip Sesto Marelli → Garbagnate Milanese is in use; the M1 is stuck at Loreto, 12 minutes late). The prototype is on Home.

**Scenario (read aloud):**
> È lunedì, sono le 17:28. Sei in metro sul solito viaggio verso casa, e il treno è fermo a Loreto da un po'. Hai paura di perdere la coincidenza con il treno. Scopri se riesci ancora a prenderlo e decidi cosa fare.

**Expected path:**
1. Home › card **Il mio viaggio**, badge **In corso**: the alert says the M1 is late and the connection with the S1 at Porta Venezia is at risk (the bell also has a red dot).
2. **Verifica coincidenza** (CTA in the card; or the notification in **Notifiche › Viaggi**; or the trip page `app-screen-my-trip` › **Verifica coincidenza**).
3. **Verifica coincidenza** screen (`app-screen-connection`, `app-connection-check`): "Rischi di perdere il passante… Ti conviene restare sulla metro fino a Cadorna…", two trains side by side, **Consigliato** on the one from Cadorna, **Cosa scegli?**
4. **Conferma viaggio consigliato** (stay on to Cadorna) or **Continua con questo viaggio** (get off at Porta Venezia) › back to Home, card **Il mio viaggio** shows the trip chosen.

**Success criterion:** the tester reaches **Verifica coincidenza**, says in their own words that the 17:39 passante will be missed and that the app advises staying on the metro to Cadorna, and makes a choice. Either choice counts.

---

### Task 4 · The train is cancelled (2.5 min) — *non-happy state: cancelled*

**Moderator setup:** same scenario. If the tester chose "get off at Porta Venezia" in Task 3, press **Reset**, press **Passo successivo** four times and choose **Conferma viaggio consigliato** yourself. Then press **Passo successivo** three times, to 17:52 (at Milano Cadorna, the 18:00 train is cancelled). The prototype is on Home.

**Scenario (read aloud):**
> Sei appena arrivato a Milano Cadorna per prendere il treno delle 18:00 verso casa, e il telefono ti dice che c'è un problema proprio con quel treno. Vuoi arrivare a casa, a Garbagnate, il prima possibile e senza pagare un biglietto in più. Trova un modo e decidi quale prendere.

**Expected path:**
1. Home › card **Il mio viaggio**: the alert "Il treno delle 18:00 da Milano Cadorna è soppresso" (or the bell › **Notifiche › Viaggi** › the notification).
2. **Altri modi per arrivare** (`app-screen-other-ways`): "Per arrivare a Garbagnate Milanese, dal più veloce"; cards `app-way-card`, the first **Consigliato** (M2 + S1, arrival 18:52), the usual trip tagged **Il mio viaggio** now at 18:30.
3. Tap the first card › way page (`app-screen-way`): stops leg by leg, **Frequenza**, **Biglietto**, "Il tuo abbonamento copre tutta la tratta…".
4. **Conferma viaggio** › back to Home, card **Il mio viaggio** shows the new trip.

**Success criterion:** the tester confirms a way covered by the subscription — M2 + S1 (fastest) or the usual trip at 18:30 — with **Conferma viaggio**. Note it if the tester opens Malpensa Express + S1 or M2 + S5 + bus and understands from **Questa tratta richiede un biglietto aggiuntivo** why there is no **Conferma viaggio** there; note it as a fail if they think the app is broken.

---

## 3. Follow-up (1.5 min)

1. Think of your real commute: which of the things you did today would you use, and which wouldn't you?
2. When the metro was late and when the train was cancelled, did you trust what the app told you? What made you trust it, or not?
3. Was there a moment when you didn't know where to go or what would happen next? Tell me about it.

---

## Not testable yet

The spec promises these, but the prototype doesn't build them, so there is no task for them:

- **"Sono a bordo"** (F29-R12, E13, E14): the texts exist in [usual-trip-texts.json](../Design/data/usual-trip-texts.json), but no screen shows the button.
- **Changing a proposed trip before confirming it** (F29-R4 "confirm, change or refuse"): **I miei viaggi** offers only **Conferma** or **No**. The trip can be changed only after it is confirmed, from **Modifica viaggio**.
- **A pause until a chosen date and hour, ending on its own** (F29-R13, R14): **Profilo** pauses from now until the rider presses **Riprendi ora**, and there is no period to choose.
- **A leg that doesn't run on one of the chosen days** (F29-E7): **Nuovo viaggio** accepts any day ("no E7 here").
- **Exact-hour matching** (F29-R7, E17): the prototype moves the trips it finds to the hour asked for, so "no trip at that hour" shows only when there is no trip at all between the two stations.
- **Push notifications** (P0-R8): `app-push` is only in the UI kit. In the prototype, warnings reach the tester only through the red dot on the bell, **Notifiche › Viaggi** and the card **Il mio viaggio**, never as a banner on top of the screen.
- **Buying the extra ticket** (F4 way page, **Acquista il biglietto**): it opens the "Non disponibile" screen.
