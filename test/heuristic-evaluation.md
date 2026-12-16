# Heuristic evaluation results · Home

Nielsen's 10 heuristics, severity 0–4, one evaluator (Claude), prototype at commit `3954eb1`, phone viewport 412 × 915.
Full write-up and screenshots: [ux/heuristic-eval-home.md](ux/heuristic-eval-home.md).

| # | What happens | Heuristic | Where | Severity | Effort | Screenshot |
|---|---|---|---|---|---|---|
| F-001 | «Parti prima o più tardi del solito? · Parto ora» is offered while the rider is already on the delayed metro; "del solito" also shows on a trip created a minute ago | H5, H2 | `app-screen-home.js` (`leaveNow`), card «Il mio viaggio» | 3 | Low | [h5](ux/screenshots/h5-connection-risk.png) |
| F-002 | «Attiva la posizione» turns location on in one tap, with no word on what is recorded (spec F29-R1) | H3, H1 | `app-today-trip.js`, invite card | 3 | Low–Medium | [h1](ux/screenshots/h1-invite.png) → [h2b](ux/screenshots/h2b-tracking-on.png) |
| F-003 | CERCA VIAGGIO, the station selector, «Acquista», «Vedi altro» and the news cards do nothing when tapped | H1 | `main.js` (no listener for their events) | 2 | Low | [h0](ux/screenshots/h0-default.png) |
| F-004 | On a proposed trip the filled button is «Aggiungi un viaggio» and «Vedi dettagli» is only outlined; «Non vuoi aspettare?» stays after the proposal | H8, H4 | `app-today-trip.js`, proposal | 2 | Low | [h3b](ux/screenshots/h3b-proposal.png) |
| F-005 | «In corso» is the quietest badge; the proposal badge looks the same as «In programma»; «Posizione attiva» is the strongest | H4, H1 | card head, badges | 2 | Low | [h0](ux/screenshots/h0-default.png), [h3b](ux/screenshots/h3b-proposal.png), [h5](ux/screenshots/h5-connection-risk.png) |
| F-006 | A leg already travelled still says «In orario»; nothing shows which leg the rider is on | H1 | `legsWithStatus` in `js/f29/usual-trip.js` | 2 | Low–Medium | [h6](ux/screenshots/h6-cancelled.png) |
| F-007 | Blank placeholder cards in Acquisti rapidi and Info e news; 3 page dots for one card | H8 | `data/home.json` | 1 | Low | [h0](ux/screenshots/h0-default.png) |
| F-008 | «Mercoledì» capitalised, «sabato, domenica» not; «Ciao, MONICA!» in capitals | H4 | trip texts, `home.json` | 1 | Low | [h7](ux/screenshots/h7-arrived.png) |
| F-009 | The whole card opens the trip, but there is no chevron or other sign | H6 | `app-today-trip.css` | 1 | Low | [h0](ux/screenshots/h0-default.png) |

Severity: 4 catastrophe · 3 major · 2 minor · 1 cosmetic.

## No problems found

- **H2:** alerts name the consequence, not just the train («La coincidenza con il Treno S1 delle 17:39 a Porta Venezia è a rischio»).
- **H7:** the card itself is the shortcut.
- **H9:** each alert has one action that helps the rider recover.
- **H10:** help is built into the text.

## Limits

- Same agent that read the specs and code: these are expert judgements, not user evidence. Confirm the severity 3s with a person.
- F-001 and F-002 were also found in [agent/log.md](agent/log.md) (T3-01, T1-13, T2-02).
- Not checked: the paused or silenced card, the error state, two trips in use at once, accessibility.
