# Scenari e demo dei Controlli di test

Tutti gli scenari che si possono scegliere dal menu dei **Controlli di test** (47 visibili, 1 già nascosto), raggruppati per funzione.

**Come scegliere:** lascia `[x]` sugli scenari da tenere nel prototipo e metti `[ ]` su quelli da nascondere. Poi chiedimi di applicare la scelta.

**Cosa succede a uno scenario nascosto:** non compare più nel menu, ma il suo file resta in [data/scenarios/](data/scenarios/). Il menu mostra solo gli scenari elencati in [data/scenarios/index.json](data/scenarios/index.json), nell'ordine in cui ci sono: nascondere uno scenario vuol dire toglierlo da quell'elenco, e rimetterlo vuol dire riaggiungerlo.

## Demo complete (F29 + F2 + F4)
- [x] **Demo completa · La giornata peggiore (Worst user journey)**  
  `demo-worst-evening` · 28 passi · 06:15–21:25  
  Il commuter di Garbagnate nella sua giornata peggiore, dalla mattina alle 21:25 (Research/PromptSpecs/WorstUserJourney.md). Il prototipo calcola F29 (il viaggio abituale: «Parto ora» al mattino per il 7:48, la card «Il mio viaggio» con avvisi e CTA, il viaggio seguito anche oltre l'ora di arrivo durante il guasto, Notifiche › Viaggi), F2 (coincidenza a Porta Venezia, consiglio di andare a Cadorna) e F4 (treno da Cadorna in ritardo, guasto, Scendi a Bovisa, bus senza orario, nessun altro modo per tornare, linea di nuovo regolare). Le specifiche non costruite (F27, F28, F14, F1, F9, F5, F13, F3, F26) arrivano come notifiche con i messaggi della journey.

- [x] **Demo completa · Il ritorno a casa: coincidenza persa, poi treno soppresso (F29 + F2 + F4)**  
  `demo-full-cancelled` · 8 passi · 16:55–18:52  
  Un lunedì sera sul viaggio abituale Sesto Marelli → Garbagnate Milanese. F29 lo riconosce e lo segue; sulla metro F2 capisce che il passante non si prende più e consiglia di andare a Cadorna; a Cadorna il treno delle 18:00 è soppresso e F4 propone gli altri modi per tornare, dal più veloce.

- [ ] **Demo completa · Viaggio in pausa, ripreso, poi guasto sulla linea (F29 + F2 + F4)**  
  `demo-full-paused` · 10 passi · 16:55–18:28  
  Un lunedì sera il commuter mette in pausa dal Profilo il viaggio di ritorno: la coincidenza salta e non arriva nulla. Quando lo riprende, F2 consiglia subito di andare a Cadorna; lì un guasto ferma la linea per Saronno e F4 propone gli altri modi per tornare, finché il guasto non è risolto.


## F29 · Il mio viaggio abituale

- [ ] **F29 · R1–R4 · Il viaggio di sempre imparato dalla posizione**  
  `f29-learn` · 3 passi · 17:10–17:13  
  Con la posizione attiva, il prodotto nota lo stesso viaggio per tre giorni senza dire nulla; alla terza volta propone di seguirlo come viaggio abituale.

- [x] **F29 · R1–R4 · Attivi la posizione: il prodotto ti propone un nuovo viaggio**  
  `f29-suggest-new` · 4 passi · 09:00–09:49  
  Il commuter attiva dal Profilo "Impara i miei viaggi dalla mia posizione". Nei weekend va spesso da Garbagnate Milanese a Milano Cadorna con l'S3 delle 09:18: dopo tre volte il prodotto propone di aggiungerlo a I miei viaggi, e il commuter decide se confermarlo o no.

- [ ] **F29 · X1 · Posizione spenta: nessun viaggio notato**  
  `f29-tracking-off` · 3 passi · 17:10–17:13  
  Con la posizione spenta, tre viaggi uguali non vengono notati: nessuna proposta, e Home invita a impostare il viaggio a mano.

- [  ] **F29 · E2 + E4 · Viaggi incompleti o presi da un'alternativa non contano**  
  `f29-not-counted` · 3 passi · 17:10–17:13  
  Un viaggio incompleto (posizione persa in galleria) e uno preso da un'alternativa suggerita non contano: nessuna proposta.

- [x] **F29 · R5 + E6 · Il viaggio di sempre cambia: il passante delle 07:03**  
  `f29-drift` · 3 passi · 07:00–07:05  
  Il commuter inizia a prendere un passante più tardi del solito: dopo tre volte il prodotto propone il nuovo orario al posto di quello imparato.

- [ ] **F29 · R7 + R8 · Un viaggio più veloce di quello che imposti**  
  `f29-faster-way` · 2 passi · 10:00–10:02  
  Quando l'utente aggiunge o modifica un viaggio a mano, il prodotto controlla l'orario: se c'è un modo per arrivare prima, partendo non prima, lo suggerisce. L'utente lo accetta (il viaggio cambia di conseguenza) o tiene il suo.

- [x] **F29 · E3 · Nessun viaggio abituale: impostalo a mano**  
  `f29-no-trip` · 1 passo · 17:00–17:01  
  Nessun viaggio abituale e posizione spenta: Home invita a impostarlo, da I miei viaggi → Aggiungi un viaggio.

- [ ] **F29 · R9 · Il viaggio è seguito nei suoi giorni e nelle sue ore**  
  `f29-in-use` · 3 passi · 16:50–18:13  
  Il viaggio abituale è seguito solo nei suoi giorni e ore: entra in uso 15 minuti prima della partenza ed esce all'arrivo.

- [ ] **F29 · E1 · Giorno senza viaggio, con la posizione attiva**  
  `f29-day-off` · 2 passi · 17:00–17:13  
  Un giorno di lavoro da casa, con la posizione attiva: il commuter non si muove, e passata l'ora di partenza il viaggio non è più in uso.

- [x] **F29 · Esci più tardi: "Parto ora" ricalcola il viaggio**  
  `f29-leave-later` · 3 passi · 17:38–18:43  
  Un lunedì il commuter esce dal lavoro mezz'ora più tardi del solito e perde il viaggio delle 17:12. Dalla pagina del viaggio preme "Parto ora": il prodotto ricalcola il viaggio di oggi da dove si trova, con le stesse tratte (M1 e passante S1) e le prime corse utili, e lo segue fino all'arrivo. Il viaggio salvato non cambia.

- [ ] **F29 · R10 + R11 + E11 · Avvisi spenti, poi riaccesi durante un problema**  
  `f29-warnings-off` · 4 passi · 17:25–17:37  
  Il commuter spegne gli avvisi; la coincidenza salta e non arriva nulla. Quando li riaccende, F2 parla subito del problema in corso e consiglia Cadorna.

- [ ] **F29 · R13 + R15 + E15 · Pausa di un viaggio, poi ripresa**  
  `f29-pause` · 4 passi · 17:20–17:37  
  Dal Profilo il commuter mette in pausa il viaggio di ritorno: la coincidenza salta in silenzio. Quando preme "Riprendi ora", F2 parla subito del problema in corso e consiglia Cadorna.

- [ ] **F29 · E8 · L'orario cambia: il viaggio si aggiorna da solo**  
  `f29-timetable-change` · 1 passo · 06:00–06:01  
  L'orario ufficiale sposta il passante delle 06:48 alle 06:50: il viaggio salvato si aggiorna da solo, senza che il commuter faccia nulla, e una notifica dice il nuovo orario.

- [ ] **F29 · R12 · "Sono a bordo" sul viaggio impostato a mano** · *oggi nascosto*  
  `f29-on-board` · 3 passi · 17:14–18:13  
  Sul viaggio impostato a mano il commuter dice "Sono a bordo": il prodotto lo segue tratta per tratta secondo l'orario, fino all'arrivo.

## F2 · Verifica coincidenza

- [ ] **F2 · R4 · "RIT 10" ma il passante si prende comunque**  
  `f2-rit-10` · 3 passi · 17:25–17:33  
  Il tabellone segna "RIT 10" per il passante, ma la metro è in orario: il commuter arriva al binario in tempo e non riceve nessun avviso.

- [ ] **F2 · R4 · La coincidenza regge**  
  `f2-holds` · 3 passi · 17:27–17:33  
  Il passante ha un piccolo ritardo ma la coincidenza regge: nessun avviso fino a Porta Venezia.

- [x] **F2 · R3 + R5 · La metro si ferma: il passante non si prende più**  
  `f2-metro-late` · 3 passi · 17:27–17:38  
  La metro si ferma a Loreto e arriverà a Porta Venezia troppo tardi per il passante: avviso e consiglio di restare sulla metro fino a Cadorna.

- [ ] **F2 · E6 · Dopo il consiglio la metro rallenta ancora**  
  `f2-delay-grows` · 3 passi · 17:27–17:41  
  Dopo il consiglio di andare a Cadorna, la metro rallenta ancora: il consiglio resta valido e non arriva un nuovo messaggio.

- [x] **F2 · R6 · Il passante si prende solo di corsa**  
  `f2-tight` · 3 passi · 17:27–17:35  
  Il passante si prenderebbe solo correndo al binario: il prodotto consiglia di restare sulla metro fino a Cadorna.

- [x] **F2 · R7 · Passante molto affollato**  
  `f2-crowding` · 3 passi · 17:27–17:34  
  Il passante è molto affollato e si rischia di non salire: il prodotto consiglia di restare sulla metro fino a Cadorna.

- [x] **F2 · R8 · Scale mobili ferme a Porta Venezia**  
  `f2-slower-walk` · 3 passi · 17:27–17:34  
  Le scale mobili sono ferme a Porta Venezia e il cambio richiede più tempo: il prodotto consiglia di restare sulla metro fino a Cadorna.

- [ ] **F2 · E5 · Il passante torna a prendersi**  
  `f2-in-time-again` · 3 passi · 17:26–17:37  
  Dopo il consiglio di andare a Cadorna, anche il passante va in ritardo e torna a prendersi: un solo messaggio ritira il consiglio.

- [ ] **F2 · E4 · Nessuna alternativa da Cadorna**  
  `f2-both-fail` · 2 passi · 17:26–17:37  
  La coincidenza salta e anche il treno da Cadorna è soppresso: l'avviso non dà consigli e mostra gli altri modi per tornare, dal più veloce.

- [x] **F2 · X4 · Dopo il consiglio, il treno da Cadorna viene soppresso**  
  `f2-other-late-after` · 3 passi · 17:26–17:37  
  Dopo il consiglio di andare a Cadorna, il treno da Cadorna viene soppresso: un aggiornamento sostituisce il consiglio con l'elenco dei viaggi.

- [ ] **F2 · E1 · Orario del passante mancante o in disaccordo col tabellone**  
  `f2-missing-info` · 4 passi · 17:27–17:33  
  L'orario del passante manca, poi non concorda con il tabellone: il prodotto dice "non so dirti" senza consigliare, finché i dati tornano affidabili.

- [ ] **F2 · E2 · Posizione sulla metro non disponibile**  
  `f2-position-unknown` · 3 passi · 17:27–17:34  
  In metro non c'è segnale: il prodotto usa l'orario previsto della metro e, con un ascensore guasto al cambio, avvisa e consiglia Cadorna.

- [x] **F2 · E7 · Scende comunque a Porta Venezia**  
  `f2-gets-off-anyway` · 3 passi · 17:26–17:38  
  Il commuter riceve il consiglio di andare a Cadorna ma scende comunque a Porta Venezia: da lì in poi non arriva più nulla.

- [ ] **F2 · E8 · Sulla metro, ma non è il viaggio verso casa**  
  `f2-not-going-home` · 2 passi · 12:10–12:30  
  A pranzo il commuter è sulla M1, ma non è il viaggio verso casa: nessun avviso, anche se il passante non si prenderebbe.

## F4 · Altri modi per tornare

- [x] **F4 · R1 + R6 · Guasto a Garibaldi, treno per Monza, bus da Sesto**  
  `f4-garibaldi-sesto` · 6 passi · 17:59–19:05  
  Sulla strada di casa un guasto ferma la linea a Garibaldi. Il prodotto avvisa con il viaggio abituale e gli altri modi per tornare, segue il commuter sul treno per Monza e gli dice di scendere a Sesto, ultima fermata per prendere il bus.

- [ ] **F4 · R10 · Il viaggio abituale è regolare**  
  `f4-no-disruption` · 3 passi · 17:59–18:44  
  Il viaggio abituale verso casa è regolare; anche un piccolo ritardo, sotto la soglia, non fa partire nessun avviso.

- [x] **F4 · R2 · Il treno delle 18:10 è soppresso, prima di partire**  
  `f4-cancelled` · 3 passi · 17:49–19:00  
  Ancora in ufficio, il treno delle 18:10 viene soppresso: arriva un avviso con gli altri modi per tornare, e il viaggio abituale diventa la corsa successiva.

- [x] **F4 · R3 + E6 · Il treno è in ritardo, poi di più**  
  `f4-late` · 4 passi · 18:00–19:05  
  Il treno accumula ritardo: il primo ritardo importante porta un avviso con la lista, un piccolo aumento no, un aumento grande sì, con la lista riordinata.

- [x] **F4 · R4 · Coincidenza persa a Garibaldi**  
  `f4-missed` · 3 passi · 18:09–19:08  
  Il commuter arriva a Garibaldi quando il treno delle 18:10 è già partito: avviso con gli altri modi per tornare.

- [ ] **F4 · E7 + E4 · Resta sul treno oltre Sesto**  
  `f4-passes-sesto` · 3 passi · 18:03–18:40  
  Durante un guasto il commuter è sul treno per Monza ma non scende a Sesto: dopo Sesto il bus non c'è più e resta solo il viaggio abituale.

- [ ] **F4 · E3 · Il guasto si sa quando Sesto è già passata**  
  `f4-last-stop-passed` · 2 passi · 18:13–18:40  
  Il guasto si scopre quando Sesto è già alle spalle: non c'è più un'ultima fermata per il bus, né altri viaggi da Monza.

- [ ] **F4 · R6 · Il bus delle 18:25 parte mentre il treno è fermo**  
  `f4-bus-leaves` · 4 passi · 18:15–19:35  
  Il treno è fermo e il bus consigliato da Sesto parte prima che il commuter ci arrivi: un nuovo avviso propone il bus successivo.

- [ ] **F4 · E1 · Orario del bus da Sesto non noto**  
  `f4-bus-time-unknown` · 2 passi · 18:03–19:35  
  Durante un guasto l'orario di un bus da Sesto non è noto: il bus resta in lista, dopo quelli con l'orario, con un avvertimento.

- [ ] **F4 · E1 · App e tabellone non concordano sui bus**  
  `f4-bus-uncertain` · 2 passi · 18:03–19:35  
  App e tabellone non concordano sull'orario dei bus da Sesto: il prodotto lo dice, e la lista resta.

- [ ] **F4 · E6 · Un viaggio della lista non circola più**  
  `f4-trip-stops` · 3 passi · 18:01–19:20  
  Dopo l'avviso per un guasto, uno dei viaggi proposti (un bus) non circola più: arriva un aggiornamento con la lista nuova.

- [ ] **F4 · E4 · Nessun altro viaggio con i mezzi pubblici**  
  `f4-no-way` · 2 passi · 18:03–19:30  
  Durante un guasto non esiste nessun altro modo per tornare con i mezzi pubblici: l'avviso lo dice, con il solo viaggio abituale.

- [ ] **F4 · E10 · Soppresso, e nessun'altra corsa oggi**  
  `f4-no-run-today` · 2 passi · 18:01–19:12  
  Il treno abituale è soppresso e non ci sono altre corse oggi: il viaggio abituale va in fondo alla lista, segnato come non disponibile.

- [ ] **F4 · E2 · Posizione non disponibile sul treno**  
  `f4-position-unknown` · 2 passi · 18:08–19:05  
  Sul treno la posizione non è disponibile: la lista parte dalla fermata prevista dall'orario, detta come tale, senza ultima fermata per il bus.

- [x] **F4 · E9 · Già su un altro treno**  
  `f4-on-another-train` · 3 passi · 17:49–18:20  
  Il commuter ha preso un treno prima del solito: quando il suo treno abituale viene soppresso, non riceve nessun avviso.

- [ ] **F4 · E5 · Il guasto finisce**  
  `f4-disruption-ends` · 3 passi · 18:01–18:40  
  Un guasto fa partire l'avviso; quando finisce, un secondo avviso dice che il viaggio è di nuovo regolare e la lista sparisce.

## Altre demo e casi limite

- [ ] **Demo · L'S1 accumula ritardo**  
  `demo-journey-delay` · 4 passi · 06:35–07:10  
  Sul viaggio del mattino l'S1 accumula ritardo: la coincidenza con la M1 diventa a rischio e poi la M1 viene soppressa. Si vede tutto nella pagina del viaggio in corso.

- [ ] **Casi limite · testi lunghi e lista vuota**  
  `edge-cases` · 2 passi · 17:00–17:06  
  Prova la tenuta grafica: nomi molto lunghi di stazioni e di viaggio, e la sezione degli acquisti rapidi vuota.
