# Heuristic evaluation · Home

- **Date:** 2026-12-14, on commit `3954eb1`
- **Method:** Nielsen's 10 heuristics, severity 0–4. One evaluator (Claude), with no real users involved.
- **Input:** the prototype served locally, in headless Edge at a 412 × 915 phone viewport, plus the code of `app-screen-home` and `app-today-trip`. Screenshots are in [screenshots/](screenshots/).
- **States checked:** default (`h0`), no trip yet (`h1`), position on (`h2b`), trip proposed (`h3b`), connection at risk (`h5`), train cancelled (`h6`), back home (`h7`).

**Read this first.** I'm the same agent that read the specs and the code, so this isn't a naive review. The severity ratings are my judgement. Check the 3s with a human reviewer or a participant before you act on them. Two findings (F-001, F-002) repeat problems the agent test run in [../agent/log.md](../agent/log.md) already found. I list them again because they show on Home.

## Summary

The «Il mio viaggio» card does its main job well. Something went wrong, it says so in plain words with times and lines, and there is one clear button for the next step (`h5`, `h6`). The problems are at the edges:

1. **«Parti prima o più tardi del solito? · Parto ora» shows up when it shouldn't**: while you're already on the metro, and on a trip created a minute ago. (Severity 3)
2. **Location turns on with a single tap**, with nothing about what gets recorded. (Severity 3)
3. **Half the Home screen does nothing when tapped**: CERCA VIAGGIO, the station selector, Acquista, Vedi altro and the news cards. In a test, participants will tap them. (Severity 2)
4. **On the proposal card, the button hierarchy points the wrong way**: the filled button is «Aggiungi un viaggio», not the proposal itself. (Severity 2)
5. **The badges don't match how important each state is**: «In corso» is the quietest badge, and the proposal looks the same as «In programma». (Severity 2)

## Findings, ranked

### F-001 · «Parto ora» offered while the trip is already running
- **Heuristic:** H5 Error prevention, H2 Match with the real world
- **Severity:** 3 (major)
- **Where:** card «Il mio viaggio», badge «In corso» (`h5`, 17:28, on the delayed M1). Also on a brand-new trip, where «del solito» makes no sense (log T1-13).
- **Evidence:** the M1 leg says «In ritardo (+12 min)» and the box says «Verifica coincidenza». Below them, the card still asks «Parti prima o più tardi del solito?», with «Parto ora». Tapping it recalculates the trip "da dove sei" while you're on the train. That's two competing actions at the most stressful moment. `leaveNow` in [app-screen-home.js](../../Design/Components/app-screen-home/app-screen-home.js) only checks whether a choice has been made in F2/F4 or today's run is already set. It doesn't check whether the first leg has already left.
- **Fix:** hide the block once the first leg's departure time has passed (or when `onBoard` is set). On a trip with no history, ask «Vuoi partire a un'altra ora?» instead of «del solito».
- **Effort:** Low

### F-002 · Location turns on with one tap, and nothing says what is recorded
- **Heuristic:** H3 User control and freedom, H1 Visibility of system status
- **Severity:** 3 (major)
- **Where:** invite card → «Attiva la posizione» (`h1` → `h2b`)
- **Evidence:** one tap and the badge reads «Posizione attiva». There's no confirmation step and no system permission step, and nothing says what gets stored or for how long. Spec F29-R1 asks for this. The way back is there («Per disattivarla, vai nel Profilo»), which helps, but the consent comes after the fact.
- **Fix:** add a bottom sheet before turning it on: what is recorded (start and end of trips on public transport), where it's kept, how to turn it off, then «Attiva» / «Annulla». In the prototype you can stand in for the OS permission dialog with a mock.
- **Effort:** Low–Medium

### F-003 · Controls that look tappable but do nothing
- **Heuristic:** H1 Visibility of system status
- **Severity:** 2 (minor), rising to 3 if participants get stuck on them during tests
- **Where:** CERCA VIAGGIO, «Prossime partenze da» (with its chevron), «Acquista →», «Vedi altro >», the news cards
- **Evidence:** these components fire `journey-search`, `station-select`, `purchase-select` and `news-more`, and nothing in [main.js](../../Design/js/main.js) listens for them. A tap gives no response at all, so the user can't tell "out of scope" apart from "broken".
- **Fix:** add one shared listener that shows a short message, e.g. «Non disponibile in questo prototipo». The other option is to tone the controls down visually. Taps getting a response matters more than how it looks.
- **Effort:** Low

### F-004 · Proposal card: the secondary action looks primary
- **Heuristic:** H8 Aesthetic and minimalist design, H4 Consistency
- **Severity:** 2 (minor)
- **Where:** card with the badge «Un viaggio che fai spesso» (`h3b`)
- **Evidence:** the proposal (Garbagnate → Cadorna, sabato, domenica) leads to an outlined «Vedi dettagli». Below it sits a filled «Aggiungi un viaggio» with «Non vuoi aspettare? Aggiungi tu il viaggio da seguire.» That hint answers a wait that's already over (log T2-04). The decision itself (Conferma / No) is one page away.
- **Fix:** while a proposal is showing, hide the add-trip hint and button. Either make «Vedi dettagli» the filled button, or put «Segui questo viaggio» / «No» right on the card.
- **Effort:** Low

### F-005 · Badge styles don't match how important each state is
- **Heuristic:** H4 Consistency and standards, H1 Visibility of system status
- **Severity:** 2 (minor)
- **Where:** card head (`h0`, `h3b`, `h5`)
- **Evidence:** «In programma» and «Un viaggio che fai spesso» share the same blue outlined style, although one is a planned trip and the other is a question for you. «In corso» is a light grey chip, the weakest of the four, even though it marks the state where alerts arrive. «Posizione attiva» is solid green, the strongest, but it's only a setting.
- **Fix:** give the strongest style to «In corso», give the proposal its own style, and make «Posizione attiva» quieter.
- **Effort:** Low

### F-006 · Finished legs still say «In orario», and nothing shows where you are
- **Heuristic:** H1 Visibility of system status
- **Severity:** 2 (minor)
- **Where:** card «In corso» (`h6`, 17:52, at Cadorna)
- **Evidence:** the M1 Sesto Marelli → Cadorna leg (17:12–17:49) has finished, but it still shows a green «In orario», with the same weight as the cancelled S3 below it. There's no marker for which leg you're on or which legs are done. In `legsWithStatus`, a leg with no status counts as on time.
- **Fix:** grey out legs that have ended («Arrivato 17:49», or no status at all). Optionally, mark the current leg.
- **Effort:** Low–Medium

### F-007 · Empty placeholder cards and pagination for one card
- **Heuristic:** H8 Aesthetic and minimalist design
- **Severity:** 1 (cosmetic)
- **Where:** Acquisti rapidi, Info e news (every state)
- **Evidence:** in Acquisti rapidi, the only real card (Biglietto STIBM) is followed by blank white cards, and the pagination shows 3 dots. Info e news also has a blank card at the edge. They come from `{ "placeholder": true }` in [home.json](../../Design/data/home.json), probably to keep the real app's layout.
- **Fix:** fill in plausible content, or take the placeholders out. If they stay, make the pagination count only the real cards.
- **Effort:** Low

### F-008 · Small inconsistencies in the text
- **Heuristic:** H4 Consistency and standards
- **Severity:** 1 (cosmetic)
- **Evidence:** «Mercoledì» is capitalised (`h7`), while the proposal has «sabato, domenica» in lower case (`h3b`). The greeting reads «Ciao, MONICA!» because the data is in capitals.
- **Fix:** pick one casing for day names. Write the name in title case in `home.json`, or format it in code.
- **Effort:** Low

### F-009 · The whole card opens the trip, but nothing shows it
- **Heuristic:** H6 Recognition rather than recall
- **Severity:** 1 (cosmetic)
- **Evidence:** since `3954eb1`, the whole card is a link (`.name[href]::after`), but there's no chevron and no "open" sign. Only the green title hints at it. Users who discover it will like it, and those who don't lose nothing, because I miei viaggi gets there too.
- **Fix:** add a chevron next to the title.
- **Effort:** Low

## Heuristics with no problems found

- **H2:** the alert text is very good: «La coincidenza con il Treno S1 delle 17:39 a Porta Venezia è a rischio» names the consequence, not just the train number (insight C2).
- **H7:** no shortcuts are expected on Home. The card is already the shortcut.
- **H9:** each alert comes with one action that helps you recover («Verifica coincidenza», «Altri modi per tornare»).
- **H10:** help is built into the text («Ricalcolo il viaggio da dove sei…», «Per disattivarla, vai nel Profilo»). No separate help is needed.

## Suggested order

1. F-001 and F-003 first. Both are small changes, and both would confuse participants in the next test.
2. Then F-004 and F-005, since they're about the same card.
3. F-002 if the test covers learning trips from location.
4. F-006 to F-009 when there's time.

## Limits

- I only checked the states the three menu scenarios reach. I didn't check the paused or silenced card, the error state E2, or two trips in use at once (Home only shows the first, `tripsInUseNow(state)[0]`).
- Accessibility (contrast, screen reader, focus order) is out of scope here.
- The fixed bottom bar covers content in the full-page screenshots. That comes from the screenshot method, not the product.
