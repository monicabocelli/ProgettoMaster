# Spec P0 · Prototype foundations

Specification written in the format of [PromptSpec_Instructions.md](PromptSpec_Instructions.md) (five fields per requirement, edge cases, error cases with [fatal] / [fixable] / [note], states, open questions). **[untraced]** marks a choice made here that nothing else fixes (R8.3); every such mark is in [Open questions](#open-questions) (R8.4).

**Not from the research, at your request (2026-11-18).** This specification lays the foundations of the front-end prototype in [Design/](../../Design/). It derives from no story, touchpoint or concept, so these rules do **not** apply: R1.1–R1.3 (feature and concepts), R1.5 (no technology — this specification *is* about the technology), R2 (sources from the research), R3.2 (rider types) and R8.1 (the name `Spec-F<number>`: it is `Spec-P0`, P for prototype). Its source is your request and [Design/Project-foundations.md](../../Design/Project-foundations.md), whose rules it takes over and extends.

## Header

| Field | Value |
|---|---|
| Subject | The front-end prototype: how it is built, where its files go, how it gets its content, how it simulates the product |
| Approach | Web components (custom elements, Shadow DOM, `<template>`), HTML, CSS and vanilla JavaScript ES modules |
| Data | Mock data only, from [Design/data/](../../Design/data/) |
| Back end | None: the prototype runs only in the browser |
| Purpose | To test the interface and the interaction of the behaviours in [Spec-F2](Spec-F2-ConnectionCheck.md), [Spec-F4](Spec-F4-OtherWayHomeDuringADisruption.md) and [Spec-F29](Spec-F29-SettingMyUsualTrip.md) |
| Used by | Every screen and component of the prototype |

### Starting point in Design/

| Folder or file | What is there today |
|---|---|
| [index.html](../../Design/index.html) | App shell `<main id="app">`, three `<template>`s (home, ticket card, news card) |
| [js/](../../Design/js/) | `main.js` (hash routing, two screens), `home.js` (`renderHome`), `data-loader.js` (`loadData(name)`), `dom.js` (`el`, `cloneTemplate`, `fillSlots`) |
| [styles/](../../Design/styles/) | `base.css`: fonts, design tokens from the Figma "Trenord · Design system" (values ÷ 2, 360 px wide); `components.css`, `screens.css` |
| [data/](../../Design/data/) | `journey.json` (one trip with three legs and their status); `home.json` (the home screen) |
| [Assets/](../../Design/Assets/) | Fonts, SVG icons, Trenord logo, network map |
| [Components/](../../Design/Components/) | Empty — the place for the web components |
| [Project-foundations.md](../../Design/Project-foundations.md) | Front-end only, vanilla stack, folders, content only from mock data |

### Sources (R2.2)

Your request of 2026-11-18 · [Design/Project-foundations.md](../../Design/Project-foundations.md) · the files of [Design/](../../Design/) listed above · [Spec-F2](Spec-F2-ConnectionCheck.md), [Spec-F4](Spec-F4-OtherWayHomeDuringADisruption.md), [Spec-F29](Spec-F29-SettingMyUsualTrip.md) (what the prototype must let a tester try).

## Requirements

Terms used below:
- **the tester**: the person who opens the prototype to try the interface and the interaction (you, or the people in a usability test).
- **the builder**: whoever writes the prototype's files (you, or an agent).
- **a component**: a custom element — a JavaScript class registered with `customElements.define`, with a name that has a hyphen and the prefix `app-` **[untraced]** (e.g. `<app-trip-card>`), its markup in a `<template>` and its styles inside its Shadow DOM.
- **a screen**: a component that fills the app shell and stands for one screen of the product (e.g. `<app-screen-home>`).
- **mock data**: JSON files in [Design/data/](../../Design/data/), one per entity or screen.
- **a scenario**: a mock data file that lists, on a time line, what the simulated "real world" does during a test (a train late, a leg cancelled, the clock reaching the usual hour), so that the warnings of F2, F4 and F29 can be shown without any real data.
- **the store**: the one place, in JavaScript, that holds the simulated state of the product (saved trips, tracking and warnings switches, pause, "I'm on board", the warnings already sent).

### Running the prototype

#### P0-R1 · The tester opens the prototype

- **Actor:** Tester.
- **Action:** The tester opens `index.html` from a static local server (e.g. Live Server in VS Code).
- **Response:** The app shell loads, the components are registered, the store is set to its starting state from mock data, and the start screen is shown.
- **Conditions:** Nothing is requested outside [Design/](../../Design/): no server code, no external API, no login, no analytics, no CDN. Fonts, icons and images come from [Design/Assets/](../../Design/Assets/).
- **State change:** The prototype is *ready*. Lasts until the page is reloaded.
- **Source:** Project-foundations §1, §2; your request ("solo front end").

#### P0-R2 · The tester moves between screens

- **Actor:** Tester.
- **Action:** The tester taps a navigation item, a link or a button that leads to another screen.
- **Response:** The address changes to `#<screen>` (and `#<screen>/<id>` for a detail, e.g. `#trip/home-work` **[untraced]**); the shell replaces the screen component with the one for that address. The browser's back button goes back one screen.
- **Conditions:** Routing by hash, as in today's `main.js`. An unknown address shows the start screen (E3).
- **State change:** The *current screen* changes. The store is not touched by navigation.
- **Source:** [js/main.js](../../Design/js/main.js).

### Building the interface with web components

#### P0-R3 · Every piece of interface is a component

- **Actor:** Builder.
- **Action:** The builder adds a piece of interface: a screen, a card, a list, a banner, a switch, a sheet.
- **Response:** It is written as a component in its own folder, `Components/<name>/`, with `<name>.js` (the class, its `<template>` and its registration) and `<name>.css` (its styles). The page uses it as a tag: `<app-trip-card>`.
- **Conditions:** One component per responsibility; a screen is made of components, never of loose markup. Today's `<template>`s in `index.html` (home, ticket card, news card) move into components **[untraced]** (E9). File and folder names in lowercase with hyphens (Project-foundations §3).
- **State change:** The component is registered once, at start (P0-R1).
- **Source:** Your request ("approccio web component"); Project-foundations §3.

#### P0-R4 · Components keep their styles in their Shadow DOM and share the design tokens

- **Actor:** Builder.
- **Action:** The builder styles a component.
- **Response:** The component's styles live in its Shadow DOM, loaded from its own `<name>.css`. Colours, type, spacing, radii and elevations come only from the custom properties of [styles/base.css](../../Design/styles/base.css) (e.g. `var(--brand-primary)`, `var(--space-16)`), which reach inside the Shadow DOM.
- **Conditions:** No hard-coded colour, size or font in a component. A value missing from the tokens is added to `base.css` first, with its Figma name. The layout stays mobile-first, 360 px wide, as in `base.css`.
- **State change:** No change.
- **Source:** [styles/base.css](../../Design/styles/base.css) (tokens from the Figma design system); your request.

#### P0-R5 · Components get their content from data, never write it

- **Actor:** System (a screen component, when it is shown).
- **Action:** A screen is shown, or the store changes what it shows.
- **Response:** The screen reads its mock data through `loadData(name)` or from the store, and hands each child component its data as a JavaScript property (e.g. `card.trip = {…}`). Components write text with `textContent`, never `innerHTML` with data (as in [js/dom.js](../../Design/js/dom.js)).
- **Conditions:** Only screens read data files; child components never fetch. Every text, number, list and label that changes comes from mock data; only fixed interface labels may be in a component's template (Project-foundations §4).
- **State change:** No change.
- **Source:** Project-foundations §4; [js/data-loader.js](../../Design/js/data-loader.js); [js/dom.js](../../Design/js/dom.js).

#### P0-R6 · Components tell what the tester did through events

- **Actor:** Tester.
- **Action:** The tester acts inside a component: taps a trip, a switch, "I'm on board", a pause period.
- **Response:** The component sends a `CustomEvent` with a verb-noun name (e.g. `trip-select`, `warnings-toggle`, `board-confirm`), carrying the data needed, set to `bubbles` and `composed` so that it leaves the Shadow DOM. The screen, or the store, handles it; the component does not change shared state itself.
- **Conditions:** Every interactive element is a real `<button>`, `<a>`, `<input>` or `<dialog>`, reachable with the keyboard, with a visible focus and an accessible name (P0-R10).
- **State change:** Only what the handler changes in the store (P0-R7).
- **Source:** Your request ("testare l'interazione").

### Simulating the product

#### P0-R7 · The store holds the simulated state

- **Actor:** System.
- **Action:** An event of P0-R6 or a scenario step of P0-R8 asks to change the state (save a trip, switch off warnings, pause until a time, say "I'm on board", add a warning).
- **Response:** The store changes the state and tells the screens that show it, which redraw.
- **Conditions:** The store starts from mock data (`data/store-initial.json` **[untraced]**). It keeps the state in memory; it may also keep it in the browser's local storage so that a reload keeps it **[untraced]** (Open question 2). The tester can always reset it to the starting state (P0-R9).
- **State change:** The *simulated state* changes. Lasts until reset or, without local storage, until reload.
- **Source:** [Spec-F29](Spec-F29-SettingMyUsualTrip.md) (switches, pause, saved trips, "I'm on board", what stays visible).

#### P0-R8 · A scenario plays the real world

- **Actor:** Third party (the scenario, standing in for the operators and the clock).
- **Action:** The tester starts a scenario; its steps come at their simulated times (e.g. "17:30 — the 17:39 passante is 12 minutes late"; "17:34 — the rider's metro reaches the station before Porta Venezia").
- **Response:** Each step changes the store (a leg late, a leg cancelled, a line fault, the rider's position) and the prototype reacts as F2, F4 and F29 specify: a warning shown as a simulated notification inside the prototype, with its list of trips, its move, or nothing.
- **Conditions:** Scenarios are JSON files in `data/scenarios/` **[untraced]**, each with a title, a starting simulated time and its steps. The simulated clock can run faster than real time, be paused, or jump to the next step **[untraced]**. No warning is a real push notification: it is drawn by a component inside the 360 px frame.
- **State change:** The scenario is *playing*, then *ended*. The simulated time moves with it.
- **Source:** Your request ("solo dati mock", "testare l'interfaccia e l'interazione"); [Spec-F2](Spec-F2-ConnectionCheck.md), [Spec-F4](Spec-F4-OtherWayHomeDuringADisruption.md), [Spec-F29](Spec-F29-SettingMyUsualTrip.md).

#### P0-R9 · The tester controls the test

- **Actor:** Tester.
- **Action:** The tester opens the test controls.
- **Response:** A panel outside the phone frame, or hidden behind a gesture **[untraced]**, lets the tester: pick and start a scenario, pause it, jump to its next step, set the simulated time, reset the store. The panel is not part of the product and looks different from it.
- **Conditions:** The controls never appear inside the screens being tested, so that they do not get in the way of a usability test. The panel is also a component (`<app-test-controls>`).
- **State change:** The scenario and the store change as chosen; a reset brings both back to their starting state.
- **Source:** Your request.

### Quality of the prototype

#### P0-R10 · The interface can be used with the keyboard and a screen reader

- **Actor:** Tester.
- **Action:** The tester uses the prototype with the keyboard only, or with a screen reader.
- **Response:** Every action can be reached and done; headings, lists and landmarks are real elements; icons that carry meaning have a text alternative, decorative ones have `alt=""`; a new warning is announced through a live region (as `aria-live` on `#app` today).
- **Conditions:** Always. Colour is never the only sign of a status (late, cancelled, at risk): it comes with a word.
- **State change:** No change.
- **Source:** [index.html](../../Design/index.html) (`aria-live`, `aria-label`, `alt=""`); Project-foundations §3.

#### P0-R11 · Mock data covers the cases worth testing

- **Actor:** Builder.
- **Action:** The builder writes mock data for a screen or a scenario.
- **Response:** The data is realistic (real lines, stations and times of the Milan area, as in `journey.json`) and includes the cases the specifications name: no other trip (F4 E4), a leg with no real-time data (F29 E18), a long station name, an empty list of saved trips, a trip shared by two saved trips (F29 E19).
- **Conditions:** To change what the prototype shows, the builder changes a file in `data/`, never the code (Project-foundations §4).
- **State change:** No change.
- **Source:** Project-foundations §4; the edge cases of F2, F4 and F29.

## Edge cases

| # | Case (R6.3) | Response | State change | Mark |
|---|---|---|---|---|
| E1 | The prototype is opened by double-clicking `index.html` (no server), so `fetch` on local files fails | The shell shows a message saying to open the prototype with a local server (as today's `main.js`) | *error* | [note] — Project-foundations §4 offers JS modules as data instead (Open question 3) |
| E2 | A mock data file is missing or is not valid JSON | The screen shows an error state component naming the file; the rest of the prototype keeps working | That screen *error* | [fixable] |
| E3 | The address names a screen that does not exist | The start screen is shown | *current screen*: start | [note] |
| E4 | A list in the mock data is empty (no saved trips, no trips in the list) | The component shows its empty state, with a fixed label | No change | [note] |
| E5 | A text in the mock data is very long (station, line, notice) | It wraps or is cut with an ellipsis, without breaking the 360 px layout | No change | [note] |
| E6 | The tester reloads in the middle of a scenario | The scenario starts again from its beginning; the store keeps its state only if local storage is used (P0-R7) | Scenario *idle* | [note] |
| E7 | Two scenario steps change the same leg at the same simulated time | They are applied in the order written in the file | No change | [note] |
| E8 | The browser does not support custom elements or Shadow DOM | Not handled: the prototype targets current Chrome, Edge, Safari and Firefox **[untraced]** | — | [note] |
| E9 | A screen still uses the old `<template>` in `index.html` while others are components | Allowed only while moving to components (P0-R3); the old `dom.js` helpers keep working | No change | [note] |
| E10 | The tester tries an action the prototype does not simulate (e.g. buying a ticket) | The button is visibly inactive, or shows a short "not in this prototype" message **[untraced]** | No change | [note] |

## Error cases

The ways the prototype can break this specification (R6.5).

| # | Error | Breaks | Mark |
|---|---|---|---|
| X1 | The prototype calls a server, an external API or a CDN | P0-R1 | [fatal] — it is no longer front-end only, and a test can fail offline |
| X2 | A framework, library, bundler or package manager is added | P0-R1, Project-foundations §2 | [fatal] |
| X3 | Folder names in the code do not match those on disk (it happened with `Styles/`, `JS/`, `Data/` while the code asked for `styles/`, `js/`, `data/`; renamed to lowercase on 2026-11-18) | P0-R1, P0-R3 | [fatal] on a case-sensitive server (Linux, macOS, most hosting); hidden on Windows |
| X4 | `index.html` or the code asks for a file that does not exist (it happened with `components.css`, `screens.css`, `home.js`, `home.json` and `system-status-indicators.png`, restored from git on 2026-11-18) | P0-R1 | [fatal] — `main.js` stops at a missing import and no screen is shown |
| X5 | Content is written in a component or in `index.html` instead of mock data | P0-R5 | [fixable] |
| X6 | A component uses `innerHTML` with data | P0-R5 | [fixable] — a text with `<` breaks the layout |
| X7 | A component hard-codes a colour, size or font instead of a token | P0-R4 | [fixable] |
| X8 | A child component fetches its own data, or changes the store directly | P0-R5, P0-R6 | [fixable] |
| X9 | An event does not leave the Shadow DOM (`composed` missing), so the tap does nothing | P0-R6 | [fixable] |
| X10 | A simulated warning is drawn as a real browser notification | P0-R8 | [fixable] |
| X11 | The test controls appear inside the screens being tested | P0-R9 | [fixable] |
| X12 | An action cannot be done with the keyboard, or a status is shown only by colour | P0-R10 | [fixable] |
| X13 | The reset does not bring the store back to its starting state | P0-R9 | [fixable] — the next test starts from a wrong state |

## States

| Thing | States | Moved by |
|---|---|---|
| The prototype | *loading* → *ready*, or *error* (E1) | P0-R1 |
| The current screen | the start screen → any screen → … | P0-R2, E3 |
| The simulated state (store) | *starting state* → *changed* → *starting state* | P0-R7, P0-R9 (reset) |
| A scenario | *idle* → *playing* ⇄ *paused* → *ended*; any → *idle* (reset, E6) | P0-R8, P0-R9 |
| A screen's data | *loading* → *shown*, *empty* (E4) or *error* (E2) | P0-R5 |

## Built on 2026-11-18

The foundations are in [Design/](../../Design/). Choices made in the build, for the open questions below:

| Open question | Choice in the build |
|---|---|
| 2 · State across reloads | Memory only: a reload starts again ([js/store.js](../../Design/js/store.js)) |
| 3 · JSON or JS modules | JSON with a local server, as before (E1 shows a message) |
| 4 · Prefix and detail address | `app-`; `#<screen>/<id>` reaches the screen as the attribute `item-id` |
| 5 · Starting state and scenarios | [data/store-initial.json](../../Design/data/store-initial.json) names the data files of the state; scenarios in [data/scenarios/](../../Design/data/scenarios/), listed in `index.json` |
| 6 · Simulated clock | 1×, 10×, 60×, 300× (one simulated minute every real minute ÷ speed), pause, next step, set the time ([js/scenario-player.js](../../Design/js/scenario-player.js)) |
| 7 · Test controls | A dashed panel below the phone frame (`<app-test-controls>`) |
| 8 · Templates to components | All at once: Home and the journey screen are components; `js/home.js` and the `<template>`s are gone |

Also built: a base class for every component ([js/app-element.js](../../Design/js/app-element.js)), a reset shared by every Shadow DOM ([styles/shadow-base.css](../../Design/styles/shadow-base.css)), a self-check of the store and the player ([js/foundations.test.js](../../Design/js/foundations.test.js)), and two scenarios: a journey delay and the edge cases E4 and E5.

## Open questions

1. **`Components/` and `Assets/`** (X3). `styles/`, `js/` and `data/` are now lowercase, as Project-foundations §3 asks. `Components/` and `Assets/` still start with a capital, as Project-foundations §3 and git also have them: should they become `components/` and `assets/` too? All files of X4, and `Components/design-system.html` with `styles/design-system.css`, are restored.
2. **[untraced] Keeping the state across reloads** (P0-R7): memory only, or also the browser's local storage?
3. **Data as JSON or as JS modules** (E1): JSON with a local server, as today; or `data/*.js` modules, so that a double click works.
4. **[untraced] The component prefix** `app-` (Terms), and the address for a detail `#<screen>/<id>` (P0-R2).
5. **[untraced] The initial state file** `data/store-initial.json` and **the scenarios folder** `data/scenarios/` (P0-R7, P0-R8).
6. **[untraced] The simulated clock** (P0-R8): its speeds, pause, jump to the next step.
7. **[untraced] Where the test controls live** (P0-R9): beside the phone frame, or behind a gesture.
8. **[untraced] Moving today's `<template>`s into components** (P0-R3, E9): all at once, or screen by screen.
9. **[untraced] Supported browsers** (E8) and **actions not simulated** (E10).
10. **The first screens and scenarios.** Which behaviours of F2, F4 and F29 to build first — e.g. setting a trip by hand (F29-R7), a late usual train with the list of trips (F4-R3, F4-R5), the connection check before Porta Venezia (F2-R2, F2-R5), the switches and the pause (F29-R10 to F29-R16)?
11. **Language of the interface.** The prototype is in Italian (`lang="it"`, labels in Italian); the specifications are in English. The mock data should be in Italian, as the product.
12. **`Design/Agent.md` is empty.** Should it point to Project-foundations.md and this specification, for agents that build the prototype?
