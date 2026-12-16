# Agent test run · the "Viaggi" section · after fix B10

- **Date:** 2026-12-16
- **Link:** https://monicabocelli.github.io/ProgettoMaster/Design/#home (the only site opened)
- **Deployed version:** `origin/main` at `7fa5ff7`, which contains fix B10 (`49ed8d2`). Before the run, the live `Design/js/f29/usual-trip.js` was checked to contain the fix.
- **Script:** [test/script.md](../script.md), the same as the run before the fix.
- **Tester:** Claude, in headless Microsoft Edge at a 412 × 915 viewport. It acted through clicks and typing via the DevTools protocol and read the screen after every action (a text dump of the page, plus screenshots).
- **Log before the fix:** [log-before-B10.md](log-before-B10.md).

**Read this before the results.** This was not a naive test. The same agent wrote the script, the report, the backlog and fix B10, and had read the source code. Treat each PASS as "the path works", not "a user found it".

**Limits of the setup:**
- Native pop-ups (station suggestions, the open `<select>`) don't render headless. Station names were typed in full, and the scenario was picked by its option text.
- I also ran the moderator steps in the Controlli di test. Those lines are marked *(moderator)*.
- **Screenshots:** this run saved one, for the fixed step (T1-08). The problems carried over from the first run were seen again as text, not photographed again. Their screenshots from the first run are still in `screenshots/`.

**Change to the run, for B10:** in Task 1 I set the hour to **17:00**, as the human tester did ("imposteri tipo dalle 5"), instead of 17:12. That is the case B10 is about. The 17:12 case is covered by the unit check in `usual-trip.test.js`.

---

## Task 1 · Set up the trip home

- T1-01 *(moderator)* Picked «F29 · E3 + R7 · Nessun viaggio abituale», pressed Passo successivo once → 17:01, step 17:01 «eseguito». Closed the sheet.
- T1-02 Home: card «Il mio viaggio», «Ricevi indicazioni e avvisi in tempo reale per i tuoi viaggi abituali», «Aggiungi un viaggio», «Attiva la posizione».
- T1-03 Tapped «Aggiungi un viaggio» → «Nuovo viaggio»: Da / A, «Giorni e orari», «Scegli i giorni», «Partenza · Scegli l'ora», «Cerca viaggi».
- T1-04 Typed "Sesto Marelli" in Da and "Garbagnate Milanese" in A → both filled.
- T1-05 «Scegli i giorni» → sheet «Scegli i giorni del viaggio»; ticked lunedì–venerdì; «Conferma» → "lunedì, martedì, mercoledì, giovedì, venerdì".
- T1-06 «Scegli l'ora» → sheet «Ora», tab Partenza, wheels on 17 : 01. Tapped 00 in the minutes → 17 : 00.
- T1-07 «Conferma» → «Partenza · Alle 17:00».
- T1-08 «Cerca viaggi» → «Scegli il tuo viaggio» with **17:12 → 18:12** (M1 17:12–17:25 + S1 17:39–18:12, «Viaggio più veloce») and **17:12 → 18:22** (M1 17:12–17:38 + S3 18:00–18:22). **Fixed (B10):** the search at 17:00 now shows the real 17:12 runs. Before the fix, the runs were moved to 17:00. Screenshot: `task1-10-search-1700-shows-real-1712.png`.
- T1-09 Tapped 17:12 → 18:12 → «Dettagli viaggio»: «Partenza alle 17:12 · Arrivo alle 18:12», days, stops, «Cambio a Porta Venezia · 14 min», «Salva viaggio».
- T1-10 «Salva viaggio» → «I miei viaggi»: the trip, M1 17:12–17:25, S1 17:39–18:12, «Impostato da te». **Problem (as before, T1-12):** no message says the trip was saved or what the app will now do.
- T1-11 Home → «In programma», «Oggi», M1 17:12–17:25, S1 17:39–18:12, «Parti prima o più tardi del solito?», «Parto ora». **Problem (as before, T1-13):** "del solito" on a trip saved a minute ago.
- T1-12 «Un viaggio più veloce» not reached: I picked the fastest trip. As before.

**Task 1: PASS.** A trip Sesto Marelli → Garbagnate Milanese, Monday to Friday, leaving 17:12, is listed in I miei viaggi, and Home shows it «In programma», even though the hour typed was 17:00.

## Task 2 · Let the app learn a trip

- T2-00 *(moderator)* Picked «F29 · R1–R4 · Attivi la posizione». The 09:00 step was already «eseguito»; **one** Passo successivo → 09:01. The script still says two (as before, T2-00).
- T2-01 Home: the same invite card as T1-02.
- T2-02 Tapped «Attiva la posizione» → «Posizione attiva», «Sto imparando i tuoi viaggi», "quando noto un viaggio che fai spesso, te lo propongo qui. Per disattivarla, vai nel Profilo." **Problem (as before):** one tap, nothing on what is recorded or kept (F29-R1).
- T2-03 *(moderator)* Passo successivo three times → 09:47, 09:48, 09:49 «scenario concluso».
- T2-04 Home: «Un viaggio che fai spesso», Garbagnate Milanese → Milano Cadorna, sabato, domenica, S3 09:18–09:46, «Vedi dettagli». **Problem (as before):** «Non vuoi aspettare? Aggiungi tu il viaggio da seguire.» still shown.
- T2-05 «Vedi dettagli» → «I miei viaggi»: "L'ho notato dai tuoi spostamenti. Vuoi che lo segua?", «Conferma», «No».
- T2-06 «Conferma» → «Seguo questo viaggio: sabato, domenica · Treno S3 09:18 da Garbagnate Milanese · Milano Cadorna.»; the trip listed «Imparato dai tuoi spostamenti».

**Task 2: PASS.** A: location on in one tap. B: proposal confirmed, and the message says what it means.

## Task 3 · The metro is late

- T3-00 *(moderator)* Picked the full demo scenario; Passo successivo four times → 16:56, 16:57, 17:20, 17:28. This time no press missed: I checked the clock after each.
- T3-01 Home: «In corso», M1 17:12–17:25 «In ritardo (+12 min)», S1 17:39–18:12 «Coincidenza a rischio», "La Metro M1 delle 17:12 da Sesto Marelli è in ritardo di 12 min. La coincidenza con il Treno S1 delle 17:39 a Porta Venezia è a rischio.", «Verifica coincidenza». **Problem (as before):** «Parti prima o più tardi del solito? · Parto ora» still offered while on the metro.
- T3-02 «Verifica coincidenza» → "Sulla M1 · ora a Loreto", "Rischi di perdere il treno delle 17:39 a Porta Venezia. Ti conviene restare sulla metro fino a Cadorna: da lì il treno parte alle 18:00. Puoi deciderlo fino a Porta Venezia.", «Cosa scegli?»: Treno 17:39 S1 «Coincidenza a rischio» («Continua con questo viaggio»), and «Consigliato» Treno 18:00 S3 from Cadorna, «In orario» («Conferma viaggio consigliato»). **Problem (as before):** neither card says when I'd get home.
- T3-03 «Conferma viaggio consigliato» → Home, no message: M1 Sesto Marelli → Cadorna 17:12–17:49, S3 Cadorna → Garbagnate 18:00–18:28.
- T3-04 **Problem (as before):** the M1, "+12 min" a moment earlier, now says «In orario».

**Task 3: PASS.** Reached Verifica coincidenza, understood the 17:39 would be missed and the advice to stay on to Cadorna, and chose.

## Task 4 · The train is cancelled

- T4-00 *(moderator)* Passo successivo three times → 17:38, 17:50, 17:52.
- T4-01 Home: S3 18:00–18:28 «Soppresso», "Il treno delle 18:00 da Milano Cadorna è soppresso.", «Altri modi per tornare».
- T4-02 «Altri modi per tornare» → "Sei a Milano Cadorna", "Per arrivare a Garbagnate Milanese, dal più veloce":
  - M2 + S1, «Consigliato», 18:08 → 18:52, 60 min
  - S3, «Il mio viaggio», 18:30 → 18:58, 66 min
  - M2 + S5 + bus, 18:10 → 19:10, 78 min, "Questa tratta richiede un biglietto aggiuntivo…"
  - Malpensa Express + S1, 18:27 → 19:22, 90 min, "Questa tratta richiede un biglietto aggiuntivo…"
- T4-03 Tapped «metro M2 + treno S1» → stops of each leg, «Cambio a Milano Porta Garibaldi · 9 min», «Frequenza», «Biglietto: Biglietto integrato STIBM Mi1–Mi4…», «Conferma viaggio». **Problem (as before):** "Il tuo abbonamento copre tutta la tratta…" sits below «Conferma viaggio».
- T4-04 «Conferma viaggio» → Home, no message: M1 → Cadorna, M2 Cadorna FN → Garibaldi FS 18:08–18:13, S1 Porta Garibaldi → Garbagnate 18:22–18:52, all «In orario».

**Task 4: PASS.** Confirmed M2 + S1, covered by the subscription.

---

## Summary

| Task | Before the fix | After the fix | Change |
|---|---|---|---|
| 1 · Set up the trip home | PASS (hour typed 17:12) | PASS (hour typed 17:00) | B10 fixed: 17:00 now finds the real 17:12 trips |
| 2 · Let the app learn a trip | PASS | PASS | none |
| 3 · The metro is late | PASS | PASS | none |
| 4 · The train is cancelled | PASS | PASS | none |

**Problems still open, unchanged from the first run:** T1-10 (B6), T1-11 (B15), T2-00 (B17), T2-02 (B5), T2-04 (B11), T3-01 (B14), T3-02 (B1), T3-04 (B13), T4-03 (B12).
