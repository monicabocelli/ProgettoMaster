# Agent test run · the "Viaggi" section

- **Date:** 2026-12-14
- **Link:** https://monicabocelli.github.io/ProgettoMaster/Design/#home (the only site opened)
- **Script:** [test/script.md](../script.md), uncommitted working copy with the Italian scenario texts (git blob `bff2157`, on top of commit `3954eb1`)
- **Tester:** Claude, in headless Microsoft Edge at a 412 × 915 phone viewport, acting through taps, typing and scrolling only, with a screenshot read after every action.

**Read this before the results.** This was not a naive test. The same agent wrote test/script.md, and read the expected paths and the source code before this run. The run shows that the paths work on the live site. It does not show that a real commuter would find them. Treat each PASS as "the path works", not "a user found it".

**Limits of the setup:**
- Native pop-ups (the station suggestions, the open state of the `<select>`) don't appear in headless screenshots. The station names were typed out in full.
- I also ran the moderator steps in the Controlli di test. Those lines are marked *(moderator)*.

---

## Task 1 · Set up the trip home

- T1-01 *(moderator)* Opened Controlli di test, picked «F29 · E3 + R7 · Nessun viaggio abituale», pressed Passo successivo once → clock 17:01, step 17:01 marked eseguito.
- T1-02 Closed the test sheet → Home. The card «Il mio viaggio» says «Ricevi indicazioni e avvisi in tempo reale per i tuoi viaggi abituali», with «Aggiungi un viaggio» and «Attiva la posizione».
- T1-03 Tapped «Aggiungi un viaggio» → page «Nuovo viaggio»: Da / A, «Giorni e orari», «Scegli i giorni», «Partenza · Scegli l'ora», «Cerca viaggi».
- T1-04 Tapped Da, typed "Sesto" → a dropdown arrow appeared in the field. The suggestion list didn't show in the screenshot (headless limit, not a product problem).
- T1-05 Typed the rest, "Sesto Marelli"; tapped A, typed "Garbagnate Milanese" → both fields filled.
- T1-06 Tapped «Scegli i giorni» → bottom sheet «Scegli i giorni del viaggio» with checkboxes lunedì–domenica, «Ripristina», «Conferma».
- T1-07 Ticked lunedì to venerdì → five boxes checked.
- T1-08 Tapped «Conferma» → the field reads "lunedì, martedì, mercoledì, giovedì, venerdì".
- T1-09 Tapped the hour field → sheet «Ora», tabs Partenza / Arrivo, wheels on 17 : 01. Scrolled the minutes wheel → 17 : 12.
- T1-10 Tapped «Conferma» → the field reads «Partenza · Alle 17:12». Tapped «Cerca viaggi» → page «Scegli il tuo viaggio» with two trips: 17:12 → 18:12 (M1 + S1 from Porta Venezia, badge «Viaggio più veloce») and 17:12 → 18:22 (M1 + S3 from Cadorna).
- T1-11 Tapped the fastest trip → panel from the bottom, «Dettagli viaggio»: days, departure 17:12, arrival 18:12, stops of each leg, «Cambio a Porta Venezia · 14 min», «Salva viaggio».
- T1-12 Tapped «Salva viaggio» → «I miei viaggi», the trip listed with «Impostato da te». **Problem:** no message says the trip was saved or that the app will now warn me about it. In Task 2, confirming a trip does show «Seguo questo viaggio…». Screenshot: `task1-12-no-save-confirmation.png`.
- T1-13 Tapped Home in the bottom bar → card «Il mio viaggio», badge «In programma», «Oggi», both legs, then «Parti prima o più tardi del solito?» and «Parto ora». **Problem:** "del solito" is confusing on a trip created one minute ago. Screenshot: `task1-13-del-solito-on-new-trip.png`.
- T1-14 Didn't see «Un viaggio più veloce», because I picked the fastest trip, which is what a real user is likely to do. That part of the script went untested.

**Task 1: PASS.** A trip Sesto Marelli → Garbagnate Milanese, Monday to Friday, leaving 17:12, is listed in I miei viaggi, and Home shows it as «In programma».

## Task 2 · Let the app learn a trip

- T2-00 *(moderator)* Picked «F29 · R1–R4 · Attivi la posizione». The 09:00 step had already run when the scenario loaded, so **one** Passo successivo reached 09:01, not two as the script says. **Script fix needed.**
- T2-01 Closed the test sheet → Home, the same invite card as in T1-02.
- T2-02 Tapped «Attiva la posizione» → the card changes to badge «Posizione attiva», «Sto imparando i tuoi viaggi», "quando noto un viaggio che fai spesso, te lo propongo qui. Per disattivarla, vai nel Profilo." **Problem:** location turns on with a single tap, and nothing says what gets recorded or kept (spec F29-R1 asks for this). Screenshot: `task2-02-location-on-no-privacy-info.png`.
- T2-03 *(moderator)* Pressed Passo successivo three times → 09:49, scenario concluso, red dot on the bell.
- T2-04 Closed the test sheet → Home: card «Il mio viaggio» with the badge «Un viaggio che fai spesso», Garbagnate Milanese → Milano Cadorna, sabato, domenica, S3 09:18–09:46, «Vedi dettagli». **Problem:** «Non vuoi aspettare? Aggiungi tu il viaggio da seguire.» is still shown, though the trip I was "waiting" for has just been proposed. Screenshot: `task2-04-non-vuoi-aspettare-after-proposal.png`.
- T2-05 Tapped «Vedi dettagli» → «I miei viaggi»: the proposal card "L'ho notato dai tuoi spostamenti. Vuoi che lo segua?" with «Conferma» and «No»; below it, «Non hai ancora un viaggio abituale.»
- T2-06 Tapped «Conferma» → message «Seguo questo viaggio: sabato, domenica · Treno S3 09:18 da Garbagnate Milanese · Milano Cadorna.»; the trip is listed with «Imparato dai tuoi spostamenti».

**Task 2: PASS.** A: location is on, after one tap on Home. B: the proposal was answered with «Conferma», and the meaning is clear from the confirmation message.

## Task 3 · The metro is late

- T3-00 *(moderator)* Picked the full demo scenario and pressed Passo successivo four times → 17:28. The sheet jumps back to the top as steps run, so two presses missed and had to be repeated. **A practical note for moderators:** check the clock after each press.
- T3-01 Closed the test sheet → Home, card badge «In corso»: M1 «In ritardo (+12 min)», S1 «Coincidenza a rischio», a coloured box "La Metro M1 delle 17:12 da Sesto Marelli è in ritardo di 12 min. La coincidenza con il Treno S1 delle 17:39 a Porta Venezia è a rischio.", «Verifica coincidenza»; red dot on the bell. **Problem:** «Parti prima o più tardi del solito? · Parto ora» is still offered while I'm already on the metro. Screenshot: `task3-01-parto-ora-while-on-metro.png`.
- T3-02 Tapped «Verifica coincidenza» → "Sulla M1 · ora a Loreto"; "Rischi di perdere il treno delle 17:39 a Porta Venezia. Ti conviene restare sulla metro fino a Cadorna: da lì il treno parte alle 18:00. Puoi deciderlo fino a Porta Venezia."; «Cosa scegli?» with two cards: Treno 17:39 S1 «Coincidenza a rischio» («Continua con questo viaggio») and Treno 18:00 S3 from Cadorna, «Consigliato», «In orario» («Conferma viaggio consigliato»). **Problem:** neither card says when I'd get home, which is what I'd compare. Screenshot: `task3-02-no-arrival-time-on-choices.png`.
- T3-03 Tapped «Conferma viaggio consigliato» → back to Home with no message. The card shows M1 Sesto Marelli → Cadorna 17:12–17:49 and S3 Cadorna → Garbagnate 18:00–18:28.
- T3-04 **Problem:** the M1, shown "+12 min" a moment earlier, now says «In orario». That's hard to believe while the train is still stuck at Loreto. Screenshot: `task3-04-metro-in-orario-after-delay.png`.

**Task 3: PASS.** I reached Verifica coincidenza, understood that the 17:39 would be missed and that the app advised staying on to Cadorna, and made a choice.

## Task 4 · The train is cancelled

- T4-00 *(moderator)* Pressed Passo successivo three times → 17:52. Same sheet-jumping problem as T3-00; I checked the clock after each press.
- T4-01 Closed the test sheet → Home: S3 18:00 «Soppresso», a box "Il treno delle 18:00 da Milano Cadorna è soppresso.", «Altri modi per tornare».
- T4-02 Tapped «Altri modi per tornare» → "Sei a Milano Cadorna", "Per arrivare a Garbagnate Milanese, dal più veloce". Four cards:
  - M2 + S1, «Consigliato», 18:08 → 18:52, 60 min
  - S3, «Il mio viaggio», 18:30 → 18:58, 66 min
  - M2 + S5 + Bus, 18:10 → 19:10
  - Malpensa Express + S1, 18:27 → 19:22

  The last two each say "Questa tratta richiede un biglietto aggiuntivo…". The "60 min" counts from now, not from departure; it isn't labelled, but it's understandable.
- T4-03 Tapped the «Consigliato» card → page «metro M2 + treno S1»: times, the stops of each leg, «Cambio a Milano Porta Garibaldi · 9 min», «Frequenza», «Biglietto: Biglietto integrato STIBM Mi1–Mi4, valido anche con l'abbonamento integrato», «Conferma viaggio». **Problem:** the line that answers my question, "Il tuo abbonamento copre tutta la tratta… non serve un altro biglietto", sits *below* the button. The «Biglietto» block above it names a ticket, which first suggests I need to buy one. Screenshot: `task4-03-coverage-below-confirm.png`.
- T4-04 Tapped «Conferma viaggio» → back to Home with no message. The card shows M1 → Cadorna, M2 Cadorna FN → Garibaldi FS 18:08–18:13, S1 Porta Garibaldi → Garbagnate 18:22–18:52, all «In orario».

**Task 4: PASS.** I confirmed M2 + S1, which the subscription covers, with «Conferma viaggio». The extra-ticket ways were understood from their cards without opening them.

---

## Summary

| Task | Result | Problems |
|---|---|---|
| 1 · Set up the trip home | PASS | no confirmation after saving; "del solito" on a brand-new trip; «Un viaggio più veloce» not reached |
| 2 · Let the app learn a trip | PASS | location turned on with no word on privacy; "Non vuoi aspettare?" after the proposal |
| 3 · The metro is late | PASS | «Parto ora» while on board; no arrival times on the two choices; the delayed metro turns «In orario» |
| 4 · The train is cancelled | PASS | coverage line below «Conferma viaggio» |

**Fixes to test/script.md that this run found:**
1. Task 2 setup: press Passo successivo **once**, not twice.
2. Tasks 3 and 4 setup: the test sheet scrolls back to the top after each step, so tell the moderator to check the clock after every press.
3. Task 1 rarely shows «Un viaggio più veloce», because testers pick the trip already marked fastest. Either accept that, or drop it from the observations.
