# Test report · the "Viaggi" section

**Inputs:** [insights.md](insights.md) (designer's note, read first), [human/transcript.txt](human/transcript.txt), [agent/log.md](agent/log.md), [script.md](script.md), the specs in [Research/Specifications/](../Research/Specifications/) (F29, F2, F4, P0), and the repo.

**How the evidence is used.**
- **Human:** direct quotes from [human/transcript.txt](human/transcript.txt), kept as transcribed (it is an automatic transcription, with its errors). **The transcript has no timestamps**, so each quote is placed by task ("— Task 2") instead of by minute.
- **Agent:** lines of [agent/log.md](agent/log.md), cited by step (T1-12 …). The agent wrote the script and read the code before the run (log, line 8): its PASSes mean "the path works", not "a user found it".
- **Designer's note:** [insights.md](insights.md) sets what to look at and the order. It is not used as evidence.

**Validity of the human session.** The script was not followed in three ways (#16):
- The tester ran the test controls and started scenarios with **Avvia**, which the script forbids.
- The moderator answered questions during tasks.
- The follow-up questions were not asked: the session ends at "Monica, direi che finito come è andata?".

**Order.** First the designer's top priority, *"Aggiungere la durata del viaggio complessivamente"*. Then the second one, *"La CTA dovrebbe essere più generica"*. Then the rest of the note, then findings that are not in the note. Within each group, rows go by severity.

**Where the note files things.** The note puts the CTA idea and the "meno cambi" idea under Task 3, but in the transcript both happen in **Task 4**.

---

## Findings

| # | what happened | evidence | where | severity | kind | source | designer's note |
|---|---|---|---|---|---|---|---|
| 1 | On the connection check, neither choice says when the rider gets home. The human chose Cadorna without knowing. | Human: "Ma a che ora arrivo a casa, per scegliere uno dei due mi manca sapere quello da Cadorna" · "in questo momento mi mancano dei pezzi per poter fare questa scelta" · "scelgo comunque Cadorna, al netto del fatto che non so quanto tempo ci metterò" — Task 3. Agent: T3-02 "**Problem:** neither card says when I'd get home, which is what I'd compare." | `app-screen-connection` / `app-connection-check` · Spec F2-R5 (gives only "the next train from Cadorna") | SLOWS it (the choice was made without the information) | STRUCTURAL | BOTH | **Confirms** T3·1 and the top priority, total duration |
| 2 | On «Scegli il tuo viaggio», no trip shows its duration. The human worked it out from the times and said it would be a chore with less round times. | Human: "Ah, si, devo è un'ora. Presumo perché dal 17 a 18" · "se mi dicesse anche quanto dura, non mi dispiacerebbe" · "se partisse tipo 50 9 e arrivassi 1822, sarebbe uno sbattimento calcolato. Da solo" — Task 1. Agent: T1-10 saw "17:12 → 18:12" and "17:12 → 18:22" and raised nothing. | `app-trip-row` on `#trip-new/options` · Spec F29-R7 (legs, modes, lines, stops and times; no duration) | SLOWS it (mental calculation) | STRUCTURAL | HUMAN only | **Confirms** T1·1 and the top priority |
| 3 | In the «Altri modi per tornare» list, the duration ("60 min") counts from now, not from departure, and nothing says so. | Agent: T4-02 "The "60 min" counts from now, not from departure; it isn't labelled, but it's understandable." | `app-screen-other-ways` / `app-way-card` · Spec F4-R5, definition of *duration* | DETAIL | SURFACE | AGENT only | **Adds to** the top priority: in F4 a duration exists, unlabelled. The human compared these durations without trouble ("questo ci mette 6 minuti in più" — Task 4) |
| 4 | The human tapped «Altri modi per tornare» assuming the app knows they're going home, then pointed out that a trip may lead elsewhere. | Human: "clicco altri modi per tornare per tornare a casa, perché presumo che lui sappia che io dando a casa." · "magari non è casa, magari io faccio il viaggio per andare a un'altra parte." — Task 4 | `app-today-trip` CTA, `other-ways-texts.json` · Spec F4 (title "Other way home", destination = home) | DETAIL (the tester tapped it at once) | SURFACE | HUMAN only | **Confirms** T3·2 and the second priority. Happened in Task 4, not Task 3 |
| 5 | Location tracking turns on with one tap, and nothing says what is tracked, when, or what is kept. The human says they probably wouldn't turn it on for real. | Human: "non so quanto mi traccia, quando mi traccia, in che modo mi traccia anche quando sono in giro in macchina" · "mi fido un po' poco, cioè mi da pochi dettagli e quindi probabilmente non lo farei" · "ho troppe poche informazioni per dirgli sì" — Task 2. Agent: T2-02 "**Problem:** location turns on with a single tap, and nothing says what gets recorded or kept (spec F29-R1 asks for this)." | `app-today-trip` («Attiva la posizione») · Spec F29-R1 Response | SLOWS it (the task was done, but the tester stopped on it and would not do it for real) | STRUCTURAL (a step the spec requires is missing) | BOTH | **Confirms** T2·1 |
| 6 | After «Salva viaggio», nothing says what saving gives. The human asked what happens now and couldn't find a reason to save. | Human: "Ok, però ora che l'ho salvato cosa, cosa succede? Cosa vuol dire? Cosa? Cosa ottengo?" · "mi aspetto che mi dica qual è il vantaggio perché dovrei salvarlo? Perché non l'ho trovato" — Task 1. Agent: T1-12 "**Problem:** no message says the trip was saved or that the app will now warn me about it." | `app-screen-new-trip` → `app-screen-my-trips` · Spec F29-R7 (a check *before* saving, nothing after), F29-R9 | SLOWS it | STRUCTURAL (the value doesn't get across) | BOTH | **Confirms** T1·2 |
| 7 | After a choice on the connection check and after «Conferma viaggio», the app goes back to Home with no message. | Agent: T3-03 "Tapped «Conferma viaggio consigliato» → back to Home with no message." · T4-04 "Tapped «Conferma viaggio» → back to Home with no message." | `app-screen-connection`, `app-screen-way` · Spec F2-R5, F4 (neither says what follows a choice) | DETAIL (neither tester raised it) | SURFACE | AGENT only | **Adds to** T1·2, same pattern as #6 |
| 8 | The proposal says "Vuoi che lo segua?", while the app had always said "aggiungere". The human doubted it would add the trip and confirmed on a guess. | Human: "Vuoi che lo segua vuol dire che lo aggiungo? O che lo seguo, perché non abbiamo mai parlato di seguire un viaggio" · "se scommettere 2 euro li mettere sul fatto che non aggiunge" · "seguo questo viaggio, che immagino voglio dire che è raggiunto" — Task 2. Agent: T2-06 confirmed; "the meaning is clear from the confirmation message" (Task 2 result). | `app-trip-row` proposal in `app-screen-my-trips`, `usual-trip-texts.json` vs «Aggiungi un viaggio» · Spec F29-R3, F29-R4 | SLOWS it | SURFACE | HUMAN only | **Confirms** T2·2; the agent contradicts it |
| 9 | The way cards name the modes but not where the changes happen. To compare, the human would have to open each card. The human chose the usual trip, 6 minutes slower, to avoid a change. | Human: "prendo M2 fino a dove S 1 da dove?" · "se voglio averli tutti, devo entrare in ognuno. Tornare indietro ricordarmi quella roba e confrontarla con quell'altro" · "quando le durate sono così vicine, preferisco metterci 6 minuti in più, ma sono già Cadorna" — Task 4. Agent: T4-02 picked «Consigliato» with no remark; the change shows only on the way page ("Cambio a Milano Porta Garibaldi · 9 min", T4-03). | `app-way-card` in `app-screen-other-ways` · Spec F4-R5 (fastest first; card content not set), F4 E11 (fewer changes only on ties) | SLOWS it | STRUCTURAL (the list is ranked by speed only; changes are hidden) | HUMAN only | **Confirms** T3·3. Happened in Task 4, not Task 3 |
| 10 | The human set 17:00 instead of 17:12, to keep a margin, and expected every trip from 17:00 on. The app gave only trips at exactly 17:00, so the trip saved is not the 17:12. | Human: "imposteri tipo dalle 5. Perché così sono sicuro che la prendo" · "Scelgo sempre un orario un po' prima." · "Io ero convinto che mi avrebbe dato tutte le combinazioni dalle 5 in poi, per cui avrei trovato anche 512, invece è stato preciso proprio alle 5" · "se alle 5 non c'era nessuna metro che passava ... cosa succedeva" — Task 1 | `app-screen-new-trip`, `app-time-sheet`, results on `#trip-new/options` · Spec F29-R7 (exact hour only), E17 | BLOCKS the task (success criterion: a trip leaving 17:12) | STRUCTURAL (exact-hour matching vs the tester's habit of a margin) | HUMAN only | — **not in the designer's note** |
| 11 | After the app proposes a trip, the same card still says «Non vuoi aspettare? Aggiungi tu il viaggio da seguire.», and it puzzled both testers. | Human: "non capisco cosa vuol dire non vuoi aspettare. Non voglio aspettare cosa?" · "non è ben chiaro cosa non voglio aspettare" — Task 2. Agent: T2-04 "**Problem:** «Non vuoi aspettare? Aggiungi tu il viaggio da seguire.» is still shown, though the trip I was "waiting" for has just been proposed." | `app-today-trip` · Spec F29-R3 | SLOWS it | SURFACE | BOTH | — **not in the designer's note** |
| 12 | On the way page, the line saying the subscription covers the trip is below «Conferma viaggio». The «Biglietto» block above it names a ticket, which first suggests buying one. | Agent: T4-03 "**Problem:** the line that answers my question, "Il tuo abbonamento copre tutta la tratta… non serve un altro biglietto", sits *below* the button." | `app-screen-way` · Spec F4-R5, X16 | SLOWS it | SURFACE | AGENT only | — *not in the designer's note* |
| 13 | After the choice to stay on to Cadorna, the metro that was "+12 min" shows «In orario» while it is still stuck at Loreto. | Agent: T3-04 "**Problem:** the M1, shown "+12 min" a moment earlier, now says «In orario»." | `app-today-trip` / `app-leg` · Spec F2 (E5, E6 don't cover the metro after the move) | DETAIL (after the task) | STRUCTURAL (the state shown is wrong) | AGENT only | — *not in the designer's note* |
| 14 | During the delay, Home still offers «Parti prima o più tardi del solito? · Parto ora» while the rider is on the metro. | Agent: T3-01 "**Problem:** «Parti prima o più tardi del solito? · Parto ora» is still offered while I'm already on the metro." | `app-today-trip` (`.leave-now`) · not in any spec | DETAIL | STRUCTURAL (an action offered in a state where it makes no sense) | AGENT only | — *not in the designer's note* |
| 15 | Home asks "del solito" about a trip created one minute earlier. | Agent: T1-13 "**Problem:** "del solito" is confusing on a trip created one minute ago." | `app-today-trip`, `usual-trip-texts.json` `leaveNowTitle` · not in any spec | DETAIL | SURFACE | AGENT only | — *not in the designer's note* |
| 16 | In the human session the tester ran the test controls and started scenarios with Avvia, mixed the test bar up with the app, and got answers from the moderator. | Human: "ora cosa devo fare" · "questa parte fa parte della app" · "come faccio a vedere l'app" · "devi schiacciare su A Via, ok, mi mancava questo pezzo" — Task 1; "Monica, non devi mai rispondere" — Task 2; "Considera che tenzialmente i treni passano ogni mezz'ora" (moderator) — Task 3 | `app-test-controls` · `test/script.md` setup and moderator note · Spec P0-R9 | SLOWS it (Task 1 start) | SURFACE | HUMAN only | — *not in the designer's note* (test setup; it weakens #1 and #8) |
| 17 | The script's Task 2 setup is wrong: one press of Passo successivo reaches 09:01, not two. | Agent: T2-00 "one Passo successivo reached 09:01, not two as the script says. **Script fix needed.**" | `test/script.md` Task 2 · Spec P0-R9 | SLOWS it (moderator) | SURFACE | AGENT only | — *not in the designer's note* (test setup) |
| 18 | The test sheet jumps back to the top as steps run, so moderator presses miss. | Agent: T3-00 "The sheet jumps back to the top as steps run, so two presses missed and had to be repeated." · T4-00 "Same sheet-jumping problem as T3-00" | `app-test-controls` · Spec P0-R9 | SLOWS it (moderator) | SURFACE | AGENT only | — *not in the designer's note* (test setup) |

---

## 0. The designer's ideas

| Idea (designer's words) | Verdict | Findings |
|---|---|---|
| T1·1 "L'utente vorrebbe avere maggiori informazioni, come la durata del viaggio,per valutare quale viaggio aggiungere tra quelli suggeriti." | **CONFIRMED** by the transcript. The agent didn't raise it. | #2 |
| T1·2 "L'utente non comprende il valore del servizio: avere un viaggio salvato per monitorare il viaggio specifico." | **CONFIRMED by both.** "Cosa ottengo?" | #6; #7 adds to it |
| T2·1 "L'utente vorrebbe avere maggiori informazioni e dettagli su come viene tracciata la posizione una volta attivata e come funziona in modo specifico" | **CONFIRMED by both, and stronger than the note says.** The tester would "probabilmente non lo farei". The spec requires the missing text (F29-R1). | #5 |
| T2·2 "L'utente è rimasto confuso dal testo "seguire questo viaggio" in quanto prima si è sempre parlato di aggiungere il viaggio" | **CONFIRMED by the human, CONTRADICTED by the agent.** The agent knew the code, so its reading is weak counter-evidence. | #8 |
| T3·1 "L'utente vorrebbe sapere a che ora arriverebbe a casa con le alternative proposte senza fare un calcolo mentale con gli orari di partenza e arrivo dei diersi mezzi" | **CONFIRMED by both.** The human chose without knowing. The moderator's answer on train frequency (#16) helped that choice. | #1 |
| T3·2 "La CTA "Altri modi per tornare" non è corretta in quanto l'utente potrebbe non dover tornare ma andare in un posto." | **CONFIRMED as a remark, case NOT TESTED.** The tester said it, in **Task 4**, but tapped the CTA at once on a trip that does go home. No task had a disruption on a trip that ends elsewhere. | #4 |
| T3·3 "L'utente per scegliere l'alternativa migliore per continuare il viaggio vorrebbe edere quella più comoda e con meno cambi possibili" | **CONFIRMED**, in **Task 4**. The tester chose the usual trip, 6 minutes slower, because "sono già Cadorna", and wanted to see the change stations on the cards. | #9 |
| Matters most: "Aggiungere la durata del viaggio complessivamente" | **CONFIRMED, at two moments:** saving a trip (#2) and the connection choice, where arrival at home is missing (#1). Where a duration *is* shown (F4 list), the human used it to choose (#3). | #1, #2, #3 |
| Matters most: "La CTA dovrebbe essere più generica senza indicazione che si tratti di un viaggio di andata o ritorno" | As T3·2: **said by the tester, case NOT TESTED.** | #4 |

**Not in the designer's note, and strong:**
- **#10:** exact-hour matching. It is the only finding that fails a task.
- **#11:** «Non vuoi aspettare?». Both testers stopped on it.

## 1. Tasks passed and failed

| Task | Agent | Human |
|---|---|---|
| 1 · Set up the trip home | **PASS.** 17:12 trip listed, «In programma» on Home. | **FAIL against the criterion.** A trip Sesto Marelli → Garbagnate, Mon–Fri, was saved, but leaving 17:00, not 17:12 (#10). The tester needed help to start (#16), and didn't see what saving gives (#6). «Un viaggio più veloce» was not reached by either tester: both picked the fastest. «In programma» on Home is not mentioned. |
| 2 · Let the app learn a trip | **PASS.** | **PASS, with doubt.** A: "attivo la posizione". B: confirmed the proposal, but explained its meaning as a guess: "che immagino voglio dire che è raggiunto" (#8). The moderator answered a question (#16). |
| 3 · The metro is late | **PASS.** | **PASS.** Reached Verifica coincidenza ("Mi sembra il posto in cui posso vedere se la perdo oppure no"), restated the advice ("stare sulla metro fino a Cadorna"), and chose Cadorna, though without the arrival time (#1). |
| 4 · The train is cancelled | **PASS.** Confirmed M2 + S1 («Consigliato»). | **PASS.** Confirmed the usual trip from Cadorna (66 min, covered by the subscription): "confermo". The extra-ticket ways were not discussed. |

## 2. Where the human and the agent disagree

- **Hour of the trip (#10):** the agent set 17:12 exactly; the human set 17:00 for a margin and expected trips "dalle 5 in poi".
- **"Vuoi che lo segua?" (#8):** the agent found it clear; the human would have bet it doesn't add the trip.
- **Which way in Task 4 (#9):** the agent took the fastest, «Consigliato» M2 + S1; the human took the usual trip, 6 minutes slower, to avoid a change.
- **Duration when choosing a trip (#2):** the human wanted it; the agent didn't raise it.
- **The CTA «Altri modi per tornare» (#4):** the human questioned "tornare"; the agent used it without remark.
- **Problems only the agent logged** (#7, #12–#15): the human didn't mention them. On #12, the human never opened a way page, so it wasn't tested with the human.
- **They agree** on the arrival time at the connection choice (#1), on tracking (#5), on the value of saving (#6), and on «Non vuoi aspettare?» (#11).

## 3. Spec missing or unclear

- **F29-R7 / E17 (exact hour):** the spec shows only trips at exactly the hour given, by design request. The tester sets an earlier hour on purpose and expects every trip from that hour on (#10). With no trip at the hour, E17 asks for another hour, where the tester expected "la prima dopo".
- **F29-R7** lists legs, modes, lines, stops and times for each trip to pick, but no total duration. F4 defines a duration; F29 doesn't (#2).
- **F2-R5** gives "the next train from Cadorna" but not the arrival at the destination for either choice. It also offers no later passante from Porta Venezia, which the tester raised ("se aspetto quello dopo") (#1).
- **F4 is "Other way home":** its destination is home. F29 learns trips that don't end at home (Task 2: Garbagnate → Cadorna). The spec doesn't say what the CTA and list say then (#4).
- **F4-R5** doesn't say what a way card shows beyond duration: not where the changes are, not how many. E11 uses fewer changes only on ties, but the tester traded 6 minutes for no change (#9).
- **F29-R1** says what to tell when tracking starts, but not where. The Home one-tap path skips it (#5). Open question 3 is still open.
- **F29** uses two verbs for one result, add (F29-R7) and follow (F29-R3, R4, R9). The spec doesn't say which word the rider sees (#8).
- **F29-R7** asks for a check *before* the trip is kept, but says nothing about what the rider is told *after*, including what saving gives (#6). Neither F2 nor F4 says what follows a confirmed choice (#7).
- **F29-R3** doesn't say whether the invitation to add a trip by hand stays after a proposal is made (#11).
- **F2** doesn't say what status the late metro shows after the rider accepts the move (#13).
- **"Parti prima o più tardi del solito? · Parto ora"** appears in no spec: not when it shows, nor when it should hide (#14, #15).
- **F4-R5** defines the duration as "from now" but not its label (#3). The order of the coverage line against the confirm button is not set (#12).
