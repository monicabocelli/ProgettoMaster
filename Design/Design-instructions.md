# Design — istruzioni di stile

Istruzioni per dare al prototipo l'aspetto dell'app Trenord, ricavate da **tutte** le reference della cartella [Moodboard/Trenord/](Moodboard/Trenord/): le schermate dell'app reale (`01-acquista.jpg` … `21-profilo-fondo.jpg`) e le immagini promozionali (`Trenord.webp` e le sottocartelle `Trenord1`…`Trenord6`). Valgono per tutte le schermate e i componenti in `Components/`, e si applicano cambiando i valori dei token in [styles/base.css](styles/base.css): i nomi dei token restano quelli di oggi, così i componenti non cambiano.

**Quale reference vince.** Le schermate dell'app (`Moodboard/Trenord/*.jpg`) sono catturate dal telefono, con colori e misure reali; le immagini promozionali sono compresse e in prospettiva. Quando non concordano valgono le schermate dell'app: per esempio lo sfondo delle pagine è bianco, non verde chiarissimo come nel Dettaglio di viaggio promozionale.


## Le reference

### Schermate dell'app (Android, versione 5.1.6)

Tutte in [Moodboard/Trenord/](Moodboard/Trenord/). Le schermate del profilo mostrano dati personali reali: non vanno copiati nei dati mock né nei testi.

| Immagine | Schermata | Cosa mostra |
|---|---|---|
| [01-acquista](Moodboard/Trenord/01-acquista.jpg) | Acquista | Griglia 2×2 di card di categoria con icona in un cerchio verde lime, card con link "Acquista →" a destra |
| [02-biglietti](Moodboard/Trenord/02-biglietti.jpg) | I tuoi biglietti | Card promozionale verde, card biglietto con barra laterale grigia, chip di tipo verde e chip di stato neutro "DA ATTIVARE", riga con icona e chevron |
| [03-home](Moodboard/Trenord/03-home.jpg) | Home | Header con saluto e "CERCA VIAGGIO", "Prossime partenze da" verde chiaro, avviso arancione a pillola "Sciopero nazionale", "Acquisti rapidi", "Info e news" con "Vedi altro ›" |
| [04-news-per-te](Moodboard/Trenord/04-news-per-te.jpg) | News per te | Campo di ricerca a pillola, card di notizia con icona di tipo in un cerchio (avviso arancione, informazione blu, ok verde), "Ultimo aggiornamento", titolo su 3 righe con puntini |
| [05-info-e-notizie](Moodboard/Trenord/05-info-e-notizie.jpg) | Info e notizie | Chip di categoria colorati per tipo: "Sciopero" arancione, "Modifiche alla circolazione" e "Treni storici" blu, "Novità" verde |
| [06-dettaglio-notizia](Moodboard/Trenord/06-dettaglio-notizia.jpg) | Dettaglio notizia | Titolo grande, data, testo lungo su bianco con le parti utili in grassetto, link verde sottolineato |
| [07-tabelloni-treni](Moodboard/Trenord/07-tabelloni-treni.jpg) | Tabellone | Titolo della stazione con stella, riga "Vedi info stazione", Partenze · Arrivi, tabella ORA · DESTINAZIONE · BIN con separatori tratteggiati, chip del ritardo "+6'", binario confermato (blu) o previsto (tratteggiato), pulsante tondo del carrello |
| [08-dettaglio-stazione](Moodboard/Trenord/08-dettaglio-stazione.jpg) | Dettaglio stazione | Indirizzo sottolineato, badge di zona "Mi4", link "Punti vendita vicini", Servizi · Notizie, servizi in cerchi (verde chiaro con bordo se presenti, grigi se no) |
| [09-infomobilita](Moodboard/Trenord/09-infomobilita.jpg) | Infomobilità | "I tuoi preferiti" con "Gestisci ›", chip di filtro Treni · Stazioni · Linee, card di suggerimento verde chiarissimo con link centrato, "Cerca per" in tre card, "News per te" |
| [10-cerca-linea](Moodboard/Trenord/10-cerca-linea.jpg) | Cerca linea | Campo di ricerca, selettore a tendina verde chiaro, link "Mappa linee", card di linea con barra blu a sinistra e "Vedi avvisi di circolazione" |
| [11-cerca-linea-tipologia](Moodboard/Trenord/11-cerca-linea-tipologia.jpg) | Pannello dal basso | Maniglia verde, titolo centrato, opzioni radio verdi, piede verde chiarissimo con Ripristina · Conferma |
| [12-cerca-stazione](Moodboard/Trenord/12-cerca-stazione.jpg), [13-cerca-treno](Moodboard/Trenord/13-cerca-treno.jpg) | Cerca stazione, Cerca treno | Campo di ricerca a pillola su pagina bianca; link sottolineato "Cerca per tratte da - a" |
| [14-cerca-viaggio-da-stazione](Moodboard/Trenord/14-cerca-viaggio-da-stazione.jpg), [16-cerca-viaggio](Moodboard/Trenord/16-cerca-viaggio.jpg) | Cerca viaggio | Header alto con card Da/A e pulsante di scambio lime, card della data con "+ Ritorno", pillola "Stazioni vicine", barra d'azione con "Ricerca" |
| [15-cerca-viaggio-filtri](Moodboard/Trenord/15-cerca-viaggio-filtri.jpg) | Filtri | Pannello dal basso con toggle spento (pomello grigio con ×) |
| [17-notifiche](Moodboard/Trenord/17-notifiche.jpg) | Notifiche | Infomobilità · Offerte, card con icona di avviso in un cerchio, pallino rosso "non letto", indicazione utile in grassetto, data e ora con orologio |
| [18-profilo](Moodboard/Trenord/18-profilo.jpg), [21-profilo-fondo](Moodboard/Trenord/21-profilo-fondo.jpg) | Profilo | Card account che esce dall'header con le iniziali in un cerchio verde, "Accesso rapido", accordion in card bianche con chevron verde, pulsante secondario "Esci", versione in fondo |
| [19-personalizza-widgets](Moodboard/Trenord/19-personalizza-widgets.jpg), [20-ordina-widgets](Moodboard/Trenord/20-ordina-widgets.jpg) | Widget | Righe in card bianche, pulsanti tondi a contorno (attivi verdi, disattivati grigi), barra d'azione con frase di stato e "Salva" disattivato grigio |

### Immagini promozionali

| Immagine | Schermata | Cosa mostra |
|---|---|---|
| [Trenord](Moodboard/Trenord/Trenord.webp) | Viaggio di andata (risultati di ricerca) | Header verde con card di ricerca sovrapposta, selettore di data, card delle soluzioni con orari grandi, chip del binario, badge di linea colorati, separatore tratteggiato, link "Dettagli ›" e prezzo |
| [Trenord1](Moodboard/Trenord/Trenord1/Trenord1.webp) | Acquista | Griglia 2×2 di card con icona in un cerchio verde chiaro, titolo e descrizione centrati; titoli di sezione; bottom bar con voce selezionata |
| [Trenord2](Moodboard/Trenord/Trenord2/Trenord2.webp) | Phone Pass e Tessere | Controllo segmentato a pillola, card con barra colorata a sinistra, elenco con spunte e croci, pulsante primario pieno e secondario a contorno in una barra fissa in basso |
| [Trenord3](Moodboard/Trenord/Trenord3/Trenord3.webp) | I tuoi biglietti | Card promozionale verde con foto, indicatore del carosello, card biglietto con chip in maiuscolo e chip di stato "ATTIVO" |
| [Trenord4](Moodboard/Trenord/Trenord4/Trenord4.webp) | Dettaglio di viaggio | Card con orari, banner a contorno "punti verdi", toggle, card del treno con affollamento e servizi, timeline delle fermate |
| [Trenord5](Moodboard/Trenord/Trenord5/Trenord5.webp) | Notifiche | Card di avviso con icona di pericolo in un cerchio, pallino rosso "non letto", testo con parte in grassetto, data e ora con icona orologio |
| [Trenord6](Moodboard/Trenord/Trenord6/Trenord6.webp) | Home (copertina dello store) | Pulsante "CERCA VIAGGIO" bianco a pillola nell'header, banner "Prossime partenze", avviso arancione "Cantieri infrastrutturali", carosello "Acquisti rapidi", "Info e news" |

## Principi

1. **Verde come struttura, bianco come contenuto.** Il verde scuro sta nelle "cornici" (header, bottom bar, pulsanti primari); il contenuto vive su card bianche. Non riempire di verde le aree di lettura.
2. **Gli orari sono l'informazione più grande.** Nelle card di viaggio l'ora è il testo più evidente della card; stazioni e dettagli sono secondari.
3. **Card morbide e ariose su pagina bianca.** Angoli molto arrotondati, ombra leggera, molto spazio bianco; una card = un oggetto (un viaggio, un biglietto, un avviso). Lo sfondo delle pagine è bianco: le card si staccano solo con l'ombra.
4. **Lo stato si legge in parole.** Chip, etichette e avvisi dicono lo stato a parole ("ATTIVO", "DA ATTIVARE", "BIN. 17"); il colore lo rafforza soltanto. Vale anche per le etichette già presenti nel prototipo ("In corso", "In pausa", "In ritardo").
5. **Un'azione principale per schermata**, piena e verde; le altre a contorno o come link verdi.

## Colori

| Ruolo | Valore stimato | Token in `base.css` | Dove |
|---|---|---|---|
| Verde primario | `#006338` (è il colore delle icone in `Assets/icons`) | `--brand-primary` | Header, pulsante primario, segmento selezionato, link, titoli di blocco |
| Verde scuro | `#00502D` | `--surface-navigation` | Bottom bar |
| Verde dei pulsanti-icona | `#00502D` | `--surface-icon-button` | Cerchi dei pulsanti indietro e azione nell'header |
| Bianco | `#FFFFFF` | `--surface-default` | Card, pagine, testo su verde |
| Sfondo pagina | `#FFFFFF` | `--color-bg` | Sfondo di tutte le pagine (le schermate dell'app sono bianche) |
| Verde chiaro (superficie) | `#D1E7DA` | `--surface-departure` | "Prossime partenze", selettori a tendina, chip di filtro non selezionati, servizi presenti, chip di stato positivo |
| Verde chiarissimo | `#E8F3EC` | `--surface-action-bar` | Barra d'azione in fondo, piede dei pannelli dal basso, card di suggerimento ("Personalizza la tua esperienza!") |
| Verde lime | `#CCEFB8` | nuovo token, da aggiungere quando serve | Cerchi delle icone di categoria (Acquista, Cerca per, Accesso rapido), pulsante di scambio Da/A |
| Grigio chiaro | `#F2F2F2` | `--surface-neutral` | Cerchi dei servizi assenti, etichette neutre |
| Disattivato | `#E0E0E0` (sfondo), `#5C5C5C` (testo) | `--surface-disabled` | Pulsante disattivato ("Salva" senza modifiche) |
| Verde accento | `#C5DB8D` | `--accent` | Solo illustrazioni e titoli promozionali; non per il testo dell'interfaccia |
| Testo primario | `#1F1F1F` | `--content-primary` | Titoli, orari, testo |
| Testo secondario | `#5C5C5C` | `--content-secondary` | Descrizioni, date, metadati |
| Bordi e separatori | `#C9C9C9` | `--color-border` | Separatori tratteggiati, contorni dei chip neutri |
| Positivo | `#1E7B34` | `--color-ok` | Spunte, "ATTIVO", "In orario" |
| Avviso | `#B4501F` (testo e bordo; più scuro dell'arancione delle reference per il contrasto sul bianco), `#FDF1EA` (sfondo) | `--color-warning` | Banner "Cantieri", icona di pericolo, "In ritardo" |
| Errore | `#C62828` (testo), `#FDE8E8` (sfondo) | `--color-danger`, `--surface-danger` | Croci, "Soppresso", chip del ritardo "+6'", pallino "non letto" (`--status-unread`) |
| Informazione | `#1564C0` (testo e bordo; campionato dalla barra delle card di linea in 10-cerca-linea), `#E4F2FD` (sfondo dei chip in 05 e 07) | `--content-information`, `--surface-information` | Chip del binario confermato, categorie informative, barra laterale blu delle card di linea e Phone Pass / IVOL |

Regole:
- Testo bianco solo su verde primario o verde scuro; mai testo bianco su verde chiaro o verde accento.
- I colori delle linee (badge S7 rosso, S8 rosa, S11 viola…) sono dati del servizio: si mostrano solo nel badge della linea, mai come colori dell'interfaccia.
- Verificare sempre il contrasto: testo normale almeno 4,5:1 sullo sfondo; il verde accento `#C5DB8D` non lo raggiunge con il bianco.

## Tipografia

L'interfaccia usa due famiglie, già presenti in [Assets/fonts](Assets/fonts/):

- **Montserrat** (600, e 500 dove serve) per titoli, orari, etichette dei pulsanti, voci della bottom bar.
- **Open Sans** (400, 600) per il testo corrente, le descrizioni, il testo delle notifiche.

I titoli condensati in maiuscolo delle immagini dello store ("È ARRIVATA LA NUOVA APP") sono materiale promozionale: **non** usarli nell'interfaccia.

| Uso | Esempio nelle reference | Stile | Token |
|---|---|---|---|
| Titolo dell'header | "Viaggio di andata", "Notifiche" | Montserrat 600, ~19px, bianco, centrato | `--type-heading-greeting` |
| Titolo di sezione | "Acquista per titolo di viaggio", "I tuoi biglietti" | Montserrat 500–600, ~19–20px, testo primario, allineato a sinistra | `--type-heading-section` |
| Orario nella card | "16:52", "17:43" | Montserrat 600, ~24–28px nelle reference | nuovo token, da aggiungere quando serve |
| Titolo di card | "Biglietti", "IVOL 2 Giorni" | Montserrat 600, ~16px | `--type-title-card` |
| Stazione | "Milano Cadorna" | Montserrat 500, ~15–16px | `--type-title-station` |
| Etichetta di pulsante | "Vai ai tuoi abbonamenti" | Montserrat 600, ~15px | `--type-label-search` |
| Testo | descrizioni, notifiche | Open Sans 400, ~14px | `--type-body-default` |
| Metadati | "03/07 - 17:29", "Validità: …" | Open Sans 400, ~12px, testo secondario | `--type-caption-date` |
| Chip | "BIGLIETTO", "ATTIVO" | Open Sans 400–600, ~11–12px, **maiuscolo** | `--type-label-category` |
| Bottom bar | "Home", "Acquista" | Montserrat ~12,5px; selezionata 600 | `--type-navigation-*` |

Maiuscole: solo nei chip e nelle etichette di categoria ("PHONE PASS"). Titoli e testi in minuscolo con iniziale maiuscola.

## Spazi, raggi, ombre

- **Margine laterale della pagina:** ~16px; **spazio tra card:** ~16px; **padding interno delle card:** ~16–20px.
- **Raggi:** card ~16–20px (`--radius-33`/`--radius-38` sul valore pieno); pulsanti e controlli segmentati a pillola (`--radius-49`); chip a pillola; header e bottom bar con gli angoli interni arrotondati ~24px (header: angoli in basso; bottom bar: angoli in alto).
- **Ombre:** morbide e diffuse, appena percepibili (`--elevation-card` ≈ `0 2px 12px rgba(0,0,0,.06)`); niente bordi netti attorno alle card.
- **Separatori interni alle card:** linea **tratteggiata** sottile grigia tra intestazione, orari e piè di card.

## Componenti

### Header
- Barra verde primario, angoli in basso arrotondati.
- Titolo bianco centrato; a sinistra un pulsante indietro e a destra un'azione facoltativa (filtri, impostazioni), entrambi icone bianche in un **cerchio verde più scuro** (~38px).
- Può contenere una card bianca che "esce" dall'header (riepilogo della ricerca), o il pulsante bianco a pillola "CERCA VIAGGIO" in Home.

### Bottom bar
- Verde scuro, angoli in alto arrotondati; 4 voci con icona a linea e etichetta, bianche.
- Voce selezionata: etichetta in grassetto e **sottolineatura bianca** sotto la voce.

### Card
- **Card di viaggio:** riga in alto con badge della linea + numero del treno a sinistra, durata e "diretto" a destra; poi orari grandi con stazioni accanto (chip del binario sulla prima); separatore tratteggiato; piè di card con link verde "Dettagli ›" e valore in grassetto a destra.
- **Card con barra laterale:** una barra colorata di ~6px sul bordo sinistro indica il tipo (verde: biglietto attivo; blu: Phone Pass / IVOL).
- **Card di categoria:** icona in un cerchio verde chiaro, titolo e descrizione centrati, in griglia di due colonne.
- **Card promozionale:** sfondo verde primario, testo bianco, chip verde chiaro in alto, foto a destra, link "Scopri di più →".

### Pulsanti e link
- **Primario:** pillola piena verde primario, testo bianco Montserrat 600, larghezza piena nelle barre d'azione.
- **Secondario:** pillola bianca con bordo verde da 1–2px e testo verde.
- **Link:** testo verde, spesso seguito da una freccia "→" o da un chevron "›" ("Dettagli ›", "Acquista →", "Vedi tutte ⌄").
- **Disattivato:** pillola grigio chiaro con testo grigio (non un verde sbiadito); sopra, nella barra d'azione, una frase che dice perché ("Non ci sono nuove modifiche da salvare.").
- **Link sottolineato:** testo verde Montserrat 600 sottolineato, per i link isolati nella pagina ("Mappa linee", "Punti vendita vicini", "Cerca per tratte da - a").
- **Pulsante tondo:** cerchio verde pieno con icona bianca per l'azione di una riga (carrello nel tabellone); a contorno verde per spostare un elemento, grigio quando non si può.
- Una barra d'azione fissa in fondo alla pagina, su sfondo verde chiarissimo e con gli angoli in alto arrotondati, quando la pagina ha un'azione principale.

### Controlli
- **Controllo segmentato:** pillola con bordo verde; segmento selezionato pieno verde con testo bianco, gli altri bianchi con testo verde ("Phone Pass | Tessere", "Infomobilità | Offerte").
- **Toggle:** pillola con pomello grigio e simbolo "×" quando spento; verde quando acceso. Etichetta a sinistra ("Salva viaggio in Home").
- **Selettore di data:** card bianca con frecce ‹ › ai lati e la data al centro.
- **Campo di ricerca:** pillola bianca con bordo grigio sottile, lente verde a sinistra, segnaposto in testo primario ("Cerca linea", "Cerca N° treno").
- **Selettore a tendina:** pillola verde chiaro con bordo verde, testo verde e chevron ⌄; apre un pannello dal basso.
- **Chip di filtro:** pillole con bordo verde; quella selezionata piena verde con testo bianco, le altre verde chiaro con testo verde ("Treni · Stazioni · Linee").
- **Pannello dal basso:** bianco, angoli in alto arrotondati, maniglia verde, titolo centrato, opzioni radio verdi; in fondo un piede verde chiarissimo con il secondario "Ripristina" e il primario "Conferma" affiancati. Lo sfondo dietro si scurisce.
- **Accordion:** card bianca con il titolo a sinistra e il chevron verde ⌄ a destra ("Gestione profilo").

### Chip ed etichette
- **Chip di tipo:** pillola con bordo grigio e testo maiuscolo ("BIGLIETTO", "BIGLIETTO IVOL").
- **Chip di stato positivo:** sfondo verde chiaro, bordo verde, icona di spunta in un cerchio, testo maiuscolo ("ATTIVO").
- **Chip di stato neutro:** bordo grigio, testo grigio ("DA ATTIVARE").
- **Chip del binario:** sfondo azzurro chiaro, bordo e testo blu ("Bin. 2") quando è confermato; bordo grigio **tratteggiato** e testo grigio quando è solo previsto.
- **Chip del ritardo:** piccola pillola rosa chiaro con testo rosso, sotto l'orario ("+6'").
- **Chip di categoria:** pillola con icona e testo, colorata per tipo: arancione per scioperi e avvisi, blu per modifiche alla circolazione e informazioni, verde per novità. Sfondo chiaro, bordo e testo del colore del tipo.
- **Badge di zona:** piccola pillola grigio scuro con testo bianco ("Mi4").
- **Badge di linea:** piccolo rettangolo arrotondato con il colore della linea e la sigla bianca ("S8").

### Avvisi e notifiche
- **Banner di avviso:** pillola o card con bordo arancione, sfondo arancione chiarissimo, icona di pericolo e testo arancione ("Cantieri infrastrutturali").
- **Banner informativo:** card con bordo verde e sfondo verde chiarissimo, icona a sinistra, testo con parte in grassetto verde, chevron a destra ("Guadagna fino a 2189 punti verdi…").
- **Card di notizia:** icona del tipo in un cerchio (avviso arancione, informazione blu, ok verde), "Ultimo aggiornamento: …" in grigio, titolo Montserrat su al massimo 3 righe con puntini.
- **Card di notifica:** icona di pericolo in un cerchio con bordo arancione, pallino rosso "non letto" in alto a destra, testo con l'indicazione utile in **grassetto**, data e ora in basso con icona dell'orologio.

### Liste, timeline, indicatori
- **Lista di requisiti:** spunta verde o croce rossa, poi il testo.
- **Timeline delle fermate:** linea verticale verde con cerchi vuoti; nome della fermata in grassetto, orario programmato sotto, chip del binario a destra; "13 fermate — Vedi tutte ⌄" per espandere.
- **Indicatore di carosello:** pillola scura per la pagina attiva, pallini grigi per le altre.
- **Tabellone:** intestazione ORA · DESTINAZIONE · BIN in maiuscolo con una riga piena sotto; righe separate da linee tratteggiate; orario grande in grassetto con il chip del ritardo sotto, destinazione e numero del treno, binario, pulsante tondo a destra; una nota con icona ⓘ sotto la riga quando serve ("Titolo non acquistabile.").
- **Servizi della stazione:** icona in un cerchio con l'etichetta sotto, in griglia di tre; cerchio verde chiaro con bordo verde se il servizio c'è, grigio senza bordo se no.
- **Iniziali dell'account:** cerchio verde primario con le iniziali bianche.
- **Metadati con icona:** icone a linea piccole prima del testo (calendario, orologio, affollamento, accessibilità, bici).

## Icone

- Icone **a linea**, tratto sottile e uniforme (~1,5px), angoli arrotondati; nessuna icona piena tranne il pallino "non letto".
- Bianche su verde (header, bottom bar), verdi o grigio scuro su bianco.
- Quando un'icona rappresenta una categoria, sta in un cerchio verde chiaro.

## Illustrazioni

Le illustrazioni delle reference (persone e treni in linea bianca su verde, campiture verde accento) appartengono alla comunicazione promozionale, non all'interfaccia. Nel prototipo possono servire al massimo negli stati vuoti, in piccolo; non vanno usate come sfondo delle schermate.

## Tono dei testi

- Italiano, frasi brevi, si dà del **tu** ("I tuoi biglietti", "Vai ai tuoi abbonamenti").
- Etichette dei pulsanti come azioni: verbo all'infinito o all'imperativo ("Acquista", "Vedi storico acquisti", "Scopri di più").
- Negli avvisi, l'indicazione utile in grassetto e alla fine.

## Cosa non fare

- Non usare il verde accento `#C5DB8D` per testi o pulsanti dell'interfaccia.
- Non affidare uno stato solo al colore: ogni stato ha la sua parola.
- Non mettere testo lungo su sfondo verde: il verde è per titoli brevi, pulsanti e navigazione.
- Non introdurre ombre forti, bordi neri o angoli vivi sulle card.
- Non usare il logo Trenord o i titoli promozionali nelle schermate del prototipo.

## Applicazione nel prototipo

Applicato in [styles/base.css](styles/base.css) e [styles/shadow-base.css](styles/shadow-base.css) (prima il prototipo era un wireframe in scala di grigi con un font di sistema). I passi seguiti:

1. Sostituire i valori dei token colore con quelli della tabella *Colori*. Aggiornati sulle schermate dell'app: sfondo pagina bianco, blu informativo più saturo, verde chiaro più freddo, nuovi `--surface-action-bar`, `--surface-neutral`, `--surface-disabled` e `--surface-danger`.
2. Caricare Montserrat e Open Sans da `Assets/fonts/` e assegnarli a `--font-heading` e `--font-body`.
3. Sostituire `--elevation-card` e `--elevation-departure` con ombre morbide.
4. Togliere il filtro in grigio sulle immagini (`img { filter: grayscale(1); }` in `base.css` e `shadow-base.css`).
5. Aggiungere i token nuovi solo dove servono, con lo stesso schema di nomi (aggiunti `--accent` e quelli del punto 1).
6. Con lo sfondo bianco, ogni card o modulo bianco ha l'ombra `--elevation-card`: prima si staccava dal verde chiarissimo.

In `Assets/fonts` ci sono solo Montserrat 600 e Open Sans 400: gli altri pesi sono simulati dal browser. Per una resa fedele vanno aggiunti Montserrat 500 e Open Sans 600.
