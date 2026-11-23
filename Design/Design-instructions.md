# Design — istruzioni di stile

Istruzioni per dare al prototipo l'aspetto dell'app Trenord. Lo **stile** (colori, tipografia, componenti) viene dalle reference della cartella [Moodboard](Moodboard/) il cui nome contiene "Trenord"; il **layout** delle pagine viene dal mockup di [Bolt1](Moodboard/Bolt1/Bolt1.webp) (vedi *Layout*). Valgono per tutte le schermate e i componenti in `Components/`, e si applicano cambiando i valori dei token in [styles/base.css](styles/base.css): i nomi dei token restano quelli di oggi, così i componenti non cambiano.

> **Valori stimati.** Il verde primario `#006338` viene dal Figma; gli altri colori, le misure e i raggi sono letti a occhio da screenshot promozionali (immagini compresse, telefono in prospettiva). Prima di considerarli definitivi vanno verificati sul Figma o sul brand book Trenord.

## Le reference

| Immagine | Schermata | Cosa mostra |
|---|---|---|
| [Trenord](Moodboard/Trenord/Trenord.webp) | Viaggio di andata (risultati di ricerca) | Header verde con card di ricerca sovrapposta, selettore di data, card delle soluzioni con orari grandi, chip del binario, badge di linea colorati, separatore tratteggiato, link "Dettagli ›" e prezzo |
| [Trenord1](Moodboard/Trenord1/Trenord1.webp) | Acquista | Griglia 2×2 di card con icona in un cerchio verde chiaro, titolo e descrizione centrati; titoli di sezione; bottom bar con voce selezionata |
| [Trenord2](Moodboard/Trenord2/Trenord2.webp) | Phone Pass e Tessere | Controllo segmentato a pillola, card con barra colorata a sinistra, elenco con spunte e croci, pulsante primario pieno e secondario a contorno in una barra fissa in basso |
| [Trenord3](Moodboard/Trenord3/Trenord3.webp) | I tuoi biglietti | Card promozionale verde con foto, indicatore del carosello, card biglietto con chip in maiuscolo e chip di stato "ATTIVO" |
| [Trenord4](Moodboard/Trenord4/Trenord4.webp) | Dettaglio di viaggio | Sfondo pagina verde chiarissimo, card con orari, banner a contorno "punti verdi", toggle, card del treno con affollamento e servizi, timeline delle fermate |
| [Trenord5](Moodboard/Trenord5/Trenord5.webp) | Notifiche | Card di avviso con icona di pericolo in un cerchio, pallino rosso "non letto", testo con parte in grassetto, data e ora con icona orologio |
| [Bolt1](Moodboard/Bolt1/Bolt1.webp) | Home di Bolt (solo il mockup nel riquadro) | **Riferimento di layout:** pagina bianca senza fascia colorata, avviso chiudibile in cima, titolo grande a sinistra, tre riquadri di servizio, campo "Where to?" con la pillola "Later", elenco di luoghi con icona in un quadrato chiaro, bottom bar |
| [Trenord6](Moodboard/Trenord6/Trenord6.webp) | Home (copertina dello store) | Pulsante "CERCA VIAGGIO" bianco a pillola nell'header, banner "Prossime partenze", avviso arancione "Cantieri infrastrutturali", carosello "Acquisti rapidi", "Info e news" |

## Principi

1. **Pagina bianca, verde per le azioni.** Le pagine sono bianche, senza fascia colorata in alto (layout di Bolt1); il verde sta nei pulsanti primari, nei link, nelle icone, nella bottom bar e nei piccoli accenti. Non riempire di verde le aree di lettura.
2. **Gli orari sono l'informazione più grande.** Nelle card di viaggio l'ora è il testo più evidente della card; stazioni e dettagli sono secondari.
3. **Card morbide e ariose.** Angoli molto arrotondati, un bordo sottile chiaro invece dell'ombra, molto spazio bianco; una card = un oggetto (un viaggio, un biglietto, un avviso).
4. **Lo stato si legge in parole.** Chip, etichette e avvisi dicono lo stato a parole ("ATTIVO", "DA ATTIVARE", "BIN. 17"); il colore lo rafforza soltanto. Vale anche per le etichette già presenti nel prototipo ("In corso", "In pausa", "In ritardo").
5. **Un'azione principale per schermata**, piena e verde; le altre a contorno o come link verdi.

## Colori

| Ruolo | Valore stimato | Token in `base.css` | Dove |
|---|---|---|---|
| Verde primario | `#006338` (dal Figma: è il colore delle icone in `Assets/icons`) | `--brand-primary` | Pulsante primario, cerchio dell'icona dell'avviso, segmento selezionato, link, titoli di blocco |
| Verde scuro | `#00502D` | `--surface-navigation` | Bottom bar |
| Verde dei pulsanti-icona | `#00502D` | `--surface-icon-button` | Cerchi dei pulsanti Notifiche e Profilo in Home |
| Bianco | `#FFFFFF` | `--surface-default` | **Sfondo di tutte le pagine**, card, testo su verde |
| Verde chiarissimo | `#EEF5EF` | `--color-bg` | Riquadri di servizio, campo di ricerca, quadrati delle icone, cerchio della freccia indietro (non più lo sfondo delle pagine) |
| Verde chiaro (superficie) | `#D7EEDB` | `--surface-departure` | Banner "Prossime partenze", cerchi delle icone, chip di stato positivo |
| Verde accento | `#C5DB8D` | `--accent` | Solo illustrazioni e titoli promozionali; non per il testo dell'interfaccia |
| Testo primario | `#1F1F1F` | `--content-primary` | Titoli, orari, testo |
| Testo secondario | `#5C5C5C` | `--content-secondary` | Descrizioni, date, metadati |
| Bordi e separatori | `#C9C9C9` | `--color-border` | Separatori tratteggiati, contorni dei chip neutri |
| Positivo | `#1E7B34` | `--color-ok` | Spunte, "ATTIVO", "In orario" |
| Avviso | `#B4501F` (testo e bordo; più scuro dell'arancione delle reference per il contrasto sul bianco), `#FDF1EA` (sfondo) | `--color-warning` | Banner "Cantieri", icona di pericolo, "In ritardo" |
| Errore | `#C62828` | `--color-danger` | Croci, "Soppresso", pallino "non letto" (`--status-unread`) |
| Informazione | `#3A5A8C` (testo), `#E8EEF7` (sfondo) | `--content-information`, `--surface-information` | Chip del binario, barra laterale blu delle card Phone Pass / IVOL |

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
| Titolo della pagina | "I miei viaggi", "Viaggio di andata" | Montserrat 600, ~22px, testo primario, **allineato a sinistra** (layout di Bolt1) | `--type-heading-section` a 22px in `app-page-header` |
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
- **Raggi:** card ~12px (`--radius-24`); pulsanti e controlli segmentati a pillola (`--radius-49`); chip a pillola; bottom bar con gli angoli in alto arrotondati.
- **Card:** un bordo sottile chiaro (`--elevation-card` = `0 0 0 1px rgba(0,0,0,.1)`), nessuna ombra, come l'avviso in cima al mockup di Bolt1. L'ombra (`--elevation-departure`) resta solo per ciò che sta sopra il contenuto: notifiche push, pannelli.
- **Separatori interni alle card:** linea **tratteggiata** sottile grigia tra intestazione, orari e piè di card.

## Componenti

### Header (`app-page-header`)
- **Nessuna barra colorata** (layout di Bolt1): sullo sfondo bianco, la freccia indietro scura in un **cerchio verde chiarissimo** (~38px) a sinistra, il titolo grande e scuro allineato a sinistra, un'azione facoltativa a destra.
- Pagina principale (I miei viaggi, Infomobilità): niente freccia, la pagina comincia dal titolo.
- La Home non ha header: comincia con la barra di stato scura e l'avviso (vedi *Layout*).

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
- Una barra d'azione fissa in fondo alla pagina, su sfondo verde chiarissimo, quando la pagina ha un'azione principale.

### Controlli
- **Controllo segmentato:** pillola con bordo verde; segmento selezionato pieno verde con testo bianco, gli altri bianchi con testo verde ("Phone Pass | Tessere", "Infomobilità | Offerte").
- **Toggle:** pillola con pomello grigio e simbolo "×" quando spento; verde quando acceso. Etichetta a sinistra ("Salva viaggio in Home").
- **Selettore di data:** card bianca con frecce ‹ › ai lati e la data al centro.

### Chip ed etichette
- **Chip di tipo:** pillola con bordo grigio e testo maiuscolo ("BIGLIETTO", "BIGLIETTO IVOL").
- **Chip di stato positivo:** sfondo verde chiaro, bordo verde, icona di spunta in un cerchio, testo maiuscolo ("ATTIVO").
- **Chip di stato neutro:** bordo grigio, testo grigio ("DA ATTIVARE").
- **Chip del binario:** sfondo azzurro chiaro, bordo e testo blu ("BIN. 17").
- **Badge di linea:** piccolo rettangolo arrotondato con il colore della linea e la sigla bianca ("S8").

### Avvisi e notifiche
- **Banner di avviso:** pillola o card con bordo arancione, sfondo arancione chiarissimo, icona di pericolo e testo arancione ("Cantieri infrastrutturali").
- **Banner informativo:** card con bordo verde e sfondo verde chiarissimo, icona a sinistra, testo con parte in grassetto verde, chevron a destra ("Guadagna fino a 2189 punti verdi…").
- **Card di notifica:** icona di pericolo in un cerchio con bordo arancione, pallino rosso "non letto" in alto a destra, testo con l'indicazione utile in **grassetto**, data e ora in basso con icona dell'orologio.

### Liste, timeline, indicatori
- **Lista di requisiti:** spunta verde o croce rossa, poi il testo.
- **Timeline delle fermate:** linea verticale verde con cerchi vuoti; nome della fermata in grassetto, orario programmato sotto, chip del binario a destra; "13 fermate — Vedi tutte ⌄" per espandere.
- **Indicatore di carosello:** pillola scura per la pagina attiva, pallini grigi per le altre.
- **Metadati con icona:** icone a linea piccole prima del testo (calendario, orologio, affollamento, accessibilità, bici).

## Layout (reference Bolt1)

Il mockup di [Bolt1](Moodboard/Bolt1/Bolt1.webp) dà la struttura delle pagine; colori e tipografia restano quelli Trenord descritti sopra. L'immagine è piccola (300×650 px): distanze e misure sono approssimate.

**Tutte le pagine**
- Sfondo bianco, una colonna di contenuto con margini laterali di ~16px.
- In alto l'header senza barra colorata (vedi *Header*); niente logo.
- Card con bordo sottile chiaro; riquadri e campi su verde chiarissimo, senza bordo.
- Bottom bar fissa in fondo (resta verde scura con le 5 voci Trenord: nel mockup è bianca con 3 voci).

**Home** (`app-screen-home`), dall'alto in basso, come nel mockup:

| Bolt1 | Home Trenord | Componente |
|---|---|---|
| Barra di stato | Barra di stato scura su bianco | `app-status-bar tone="dark"` |
| "Verify your identity" (icona in un cerchio, titolo, riga, ✕) | Avviso chiudibile "Novità APP" | `app-info-banner` |
| — | Il mio viaggio di oggi, quando c'è | `app-today-trip` |
| "Let's go places." | "Ciao Monica, dove andiamo?" + Notifiche e Profilo a destra | — |
| Rides · eBikes · Schedule | Acquista · I miei viaggi · Partenze: icona in alto, titolo, riga, su verde chiarissimo, tre colonne uguali | `app-service-tile` |
| "Where to?" + "Later" | Campo "Dove vai?" con la lente e la pillola "Ora" | `app-journey-search` |
| Elenco dei luoghi recenti | Stazione di partenza e viaggi abituali: icona in un quadrato chiaro, titolo, riga; nessun divisore | `app-place-row` |
| (spazio vuoto) | Acquisti rapidi, Info e news | `app-carousel` |

## Icone

- Icone **a linea**, tratto sottile e uniforme (~1,5px), angoli arrotondati; nessuna icona piena tranne il pallino "non letto".
- Bianche su verde (bottom bar, cerchi verdi), verdi o grigio scuro su bianco; la freccia indietro è scura.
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

Applicato in [styles/base.css](styles/base.css) e [styles/shadow-base.css](styles/shadow-base.css) (prima il prototipo era un wireframe in scala di grigi con un font di sistema). Le misure restano ÷ 2 rispetto al Figma. I passi seguiti:

1. Sostituire i valori dei token colore con quelli della tabella *Colori*.
2. Caricare Montserrat e Open Sans da `Assets/fonts/` e assegnarli a `--font-heading` e `--font-body`.
3. `--elevation-departure` con un'ombra morbida; `--elevation-card` con un bordo sottile chiaro (layout di Bolt1).
4. Togliere il filtro in grigio sulle immagini (`img { filter: grayscale(1); }` in `base.css` e `shadow-base.css`).
5. Aggiungere i token nuovi solo dove servono, con lo stesso schema di nomi (aggiunto `--accent`).
6. Layout di Bolt1: sfondo bianco in tutte le schermate (`:host` di ogni `app-screen-*`), header senza barra colorata in `app-page-header.css`, Home ricostruita con `app-service-tile` e `app-place-row`.

In `Assets/fonts` ci sono solo Montserrat 600 e Open Sans 400: gli altri pesi sono simulati dal browser. Per una resa fedele vanno aggiunti Montserrat 500 e Open Sans 600.
