// Self-check of the F2 logic against Research/Specifications/PromptSpec-F2-ConnectionCheck.md.
// Run from Design/: node js/f2/connection-check.test.js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkConnection } from './connection-check.js';

const connection = JSON.parse(readFileSync(new URL('../../data/connection.json', import.meta.url)));
const onMetro = patch => ({
  position: 'on-metro', onUsualTrip: true, metroStop: 'Loreto', metroArrivalAtChange: '17:33',
  connectionDeparture: '17:39', sourcesAgree: true, otherRunsAsPlanned: true,
  passanteOvercrowded: false, slowerWalkMinutes: 0, ...patch
});
const check = (patch, prev) => checkConnection(connection, onMetro(patch), prev);

// F2-R4 — on time, or late but still caught ("RIT 10" with the metro on time): nothing.
let r = check({});
assert.equal(r.outcome, 'holds');
assert.equal(r.notify, false);
assert.equal(r.message, null);
r = check({ connectionDeparture: '17:49' });
assert.equal(r.outcome, 'holds');
assert.equal(r.notify, false);

// F2-R3 + F2-R5 — the metro is late: warning and the move to Cadorna, with its train.
r = check({ metroArrivalAtChange: '17:37' });
assert.equal(r.outcome, 'lost');
assert.equal(r.notify, true);
assert.equal(r.key, 'move');
assert.match(r.message, /^Non riesci a prendere il passante delle 17:39 a Porta Venezia/);
assert.match(r.message, /fino a Cadorna.*18:00/);
assert.equal(r.ways[1].suggested, true);
const moved = r.key;

// X5, E6 — the delay grows after the move: no second message.
assert.equal(check({ metroArrivalAtChange: '17:38', connectionDeparture: '17:40' }, moved).notify, false);

// F2-R6 — tight: caught only by running (margin under 2 minutes).
assert.equal(check({ metroArrivalAtChange: '17:34' }).outcome, 'tight');

// F2-R7 — overcrowded passante.
r = check({ passanteOvercrowded: true });
assert.equal(r.outcome, 'crowding');
assert.equal(r.key, 'move');

// F2-R8 — a problem on the way to the platform makes it tight or lost.
r = check({ slowerWalkMinutes: 3, walkProblem: 'le scale mobili sono ferme' });
assert.equal(r.outcome, 'walk');
assert.match(r.message, /le scale mobili sono ferme/);
assert.equal(check({ connectionDeparture: '17:45', slowerWalkMinutes: 3 }).outcome, 'holds'); // a small problem that leaves the margin: nothing

// E4 — no alternative: warning without the move, with the list of trips, fastest first, usual one included.
r = check({ metroArrivalAtChange: '17:37', otherRunsAsPlanned: false });
assert.equal(r.key, 'no-move');
assert.equal(r.ways[1].suggested, false);
assert.match(r.message, /non è disponibile/);
assert.deepEqual(r.waysHome.map(w => w.arrival), ['18:41', '18:58', '19:10', '19:22']);
assert.ok(r.waysHome.some(w => w.usual));
// X4 — the Cadorna train stops running after the move: told once, as an update.
r = check({ metroArrivalAtChange: '17:37', otherRunsAsPlanned: false }, moved);
assert.equal(r.notify, true);
assert.match(r.message, /^Aggiornamento: /);

// E5 — the connection holds again after a warning: told once, then silent.
r = check({}, moved);
assert.equal(r.notify, true);
assert.match(r.message, /si prende di nuovo/);
assert.equal(check({}, r.key).notify, false);

// E1 — time missing or disagreeing with the board: cannot say, no move; then back to *followed* in silence.
for (const patch of [{ connectionDeparture: null }, { sourcesAgree: false }]) {
  r = check(patch);
  assert.equal(r.outcome, 'unknown');
  assert.equal(r.notify, true);
  assert.equal(r.ways[1].suggested, false);
  assert.match(r.message, /Non so dirti/);
}
assert.equal(check({}, 'unknown').notify, false);
assert.equal(check({ connectionDeparture: null }, moved).notify, false); // a move already given stands

// E2 — position unknown: the metro's scheduled time at Porta Venezia is used.
assert.equal(check({ metroStop: null, metroArrivalAtChange: null }).outcome, 'holds');
assert.equal(check({ metroStop: null, metroArrivalAtChange: null, connectionDeparture: '17:36' }).outcome, 'lost');

// F2-R9, E3, E7 — past the decision point: nothing.
for (const position of ['got-off', 'past-change']) {
  r = checkConnection(connection, { position }, moved);
  assert.equal(r.outcome, 'ended');
  assert.equal(r.notify, false);
}

// E8 — not the usual trip home: nothing.
r = check({ onUsualTrip: false, metroArrivalAtChange: '17:37' });
assert.equal(r.outcome, 'not-usual');
assert.equal(r.notify, false);

console.log('F2 connection check: all checks passed');
