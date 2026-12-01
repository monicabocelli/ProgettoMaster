# Project Foundations

Regole di base per costruire il prototipo. Valgono per ogni file e ogni modifica.

## 1. Scopo: prototipo solo front-end

- Il prototipo serve **solo a simulare e testare la UI**.
- **Nessun backend**: niente server, database, API reali, autenticazione o chiamate di rete verso servizi esterni.
- Ogni comportamento "dinamico" (login, salvataggi, risposte del sistema) è **simulato lato client** con JavaScript e dati mock.
- Il prototipo deve aprirsi direttamente nel browser (doppio clic su `index.html` o un semplice server statico locale).

## 1bis. Riferimento: l'app Trenord

- Il prototipo simula funzioni nuove **dentro l'app Trenord** (Android, versione 5.1.6). L'app reale è il riferimento per **struttura, pagine, navigazione e componenti**.
- Le schermate di riferimento sono in [`Moodboard/Trenord/`](Moodboard/Trenord/), una per pagina (`03-home.jpg`, `09-infomobilita.jpg`, `17-notifiche.jpg`, …). La mappa delle pagine che ne deriva è in [information-architecture.md](information-architecture.md).
- Ogni pagina nuova si inserisce nell'architettura esistente: stessa barra in basso (Home · Acquista · Biglietti · Infomobilità, più la scheda nuova **Viaggi** per i viaggi abituali), stesso header (Profilo a sinistra, Notifiche a destra), stesse pagine di dettaglio con freccia indietro e senza barra in basso.
- Riusa i componenti che l'app ha già (card, carousel, schede a due opzioni, bottom sheet con Ripristina/Conferma, barra d'azione in fondo, accordion) prima di inventarne di nuovi.
- Le schermate sono anche il riferimento per **lo stile visivo** (colori, font, ombre, componenti): le regole che ne derivano sono in [Design-instructions.md](Design-instructions.md) e si applicano tramite i token in `styles/`.
- Le schermate del profilo mostrano dati personali reali: non vanno copiate nei dati mock.

## 2. Stack tecnologico: HTML, CSS, JS vanilla

- Usa solo **HTML5, CSS3 e JavaScript vanilla (ES6+)**.
- **Non usare** framework o librerie (React, Vue, Angular, jQuery, Tailwind, Bootstrap, ecc.).
- **Non usare** build tool, bundler o package manager (npm, Webpack, Vite, Sass, TypeScript).
- Per organizzare il codice JS usa i moduli nativi (`<script type="module">`, `import`/`export`) se servono.
- Preferisci le funzionalità native della piattaforma (CSS custom properties, `fetch` su file locali, `<dialog>`, `<template>`).

## 3. Struttura delle cartelle

Ogni tipo di file sta nella sua cartella dedicata:

```
Design/
├── index.html            # Punto di ingresso del prototipo
├── Project-foundations.md
├── Agent.md
├── styles/               # File CSS
│   ├── base.css          # Reset, variabili (colori, font, spaziature)
│   └── shadow-base.css   # Base comune dentro ogni web component (gli stili di ogni componente stanno in Components/<tag>/<tag>.css)
├── js/                   # File JavaScript
│   ├── main.js           # Avvio e routing tra le schermate
│   └── data-loader.js    # Lettura dei dati mock da /data
├── Components/           # Frammenti HTML / componenti riutilizzabili
├── Assets/               # Immagini, icone, font
├── data/                 # Dati mock (JSON)
├── Moodboard/            # Materiale di riferimento, non usato dal prototipo
│   └── Trenord/          # Schermate dell'app Trenord reale
└── Instructions/         # Istruzioni e documentazione di progetto
```

Best practice:

- **Nomi file** in minuscolo con trattini (`user-profile.js`, `card.css`).
- **Niente CSS o JS inline** nell'HTML: tutto nei file dedicati in `styles/` e `js/`.
- Un file per responsabilità: non mischiare logica di dati, logica di UI e stili.
- Riusa variabili CSS e componenti esistenti prima di crearne di nuovi.
- Gli asset vanno ottimizzati (SVG per le icone, immagini compresse).

## 4. Contenuti: solo da dati mock nella cartella `data`

- **Ogni contenuto mostrato nel prototipo** (testi, liste, utenti, card, numeri, etichette dinamiche) deve provenire da **file di dati mock nella cartella `data/`**.
- **Nessun contenuto hard-coded** nell'HTML o nel JS, a parte la struttura della pagina e le etichette fisse dell'interfaccia.
- Formato consigliato: **JSON**, un file per entità (es. `data/users.json`, `data/products.json`).
- I dati devono essere **realistici** e coprire anche i casi limite (liste vuote, testi lunghi, errori) per testare la UI.
- Per cambiare un contenuto si modifica il file in `data/`, mai il codice.
- I dati vengono caricati in JS (es. con `fetch('data/users.json')`) e resi nella pagina dal codice in `js/`.

> Nota: `fetch` su file locali richiede un server statico (es. l'estensione *Live Server* di VS Code). In alternativa, i dati possono essere esportati come modulo JS (`data/users.js` con `export default [...]`).
