# Project Foundations

Regole di base per costruire il prototipo. Valgono per ogni file e ogni modifica.

## 1. Scopo: prototipo solo front-end

- Il prototipo serve **solo a simulare e testare la UI**.
- **Nessun backend**: niente server, database, API reali, autenticazione o chiamate di rete verso servizi esterni.
- Ogni comportamento "dinamico" (login, salvataggi, risposte del sistema) è **simulato lato client** con JavaScript e dati mock.
- Il prototipo deve aprirsi direttamente nel browser (doppio clic su `index.html` o un semplice server statico locale).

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
│   └── components.css    # Stili dei componenti
├── js/                   # File JavaScript
│   ├── main.js           # Avvio e routing tra le schermate
│   └── data-loader.js    # Lettura dei dati mock da /data
├── Components/           # Frammenti HTML / componenti riutilizzabili
├── Assets/               # Immagini, icone, font
├── data/                 # Dati mock (JSON)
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
