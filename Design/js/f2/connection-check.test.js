// Self-check of the F2 logic against the acceptance scenarios and rules of the spec.
// Run from Design/: node js/f2/connection-check.test.js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkConnection } from './connection-check.js';

const connection = JSON.parse(readFileSync(new URL('../../data/connection.json', import.meta.url)));
const onMetro = patch => ({
  position: 'on-metro', metroStop: 'Loreto', metroArrivalAtChange: '17:33',
  connectionDeparture: '17:39', otherRunsAsPlanned: true, slowerWalkMinutes: 0, ...patch
});

// Scenario 1 — "RIT 10": too late, suggest Cadorna, until Porta Venezia.
let r = checkConnection(connection, onMetro({ connectionDeparture: '17:49' }));
assert.equal(r.outcome, 'too-late');
assert.equal(r.notify, true);
assert.match(r.message, /10 minuti di ritardo/);
assert.match(r.message, /fino a Cadorna/);
assert.match(r.message, /fino a Porta Venezia/);
assert.equal(r.ways[1].suggested, true);

// Already told and nothing changed for the trip → silent (section 6).
assert.equal(checkConnection(connection, onMetro({ connectionDeparture: '17:51' }), r.key).notify, false);

// Scenario 2 — 3 minutes late, platform reached in time: nothing.
r = checkConnection(connection, onMetro({ connectionDeparture: '17:42' }));
assert.equal(r.outcome, 'holds');
assert.equal(r.notify, false);
assert.equal(r.message, null);

// Rule 2 — the metro is late: the platform is reached after the passante leaves.
r = checkConnection(connection, onMetro({ metroArrivalAtChange: '17:37' }));
assert.equal(r.outcome, 'lost');
assert.match(r.message, /^Non riesci a prendere il passante delle 17:39/);

// Rule 4 — a slower walk makes it unreachable.
assert.equal(checkConnection(connection, onMetro({ connectionDeparture: '17:42', slowerWalkMinutes: 6 })).outcome, 'at-risk');

// Rule 6 — the other train is not as planned either: say both, suggest nothing.
r = checkConnection(connection, onMetro({ connectionDeparture: '17:51', otherRunsAsPlanned: false }));
assert.equal(r.ways[1].suggested, false);
assert.match(r.message, /Anche il treno delle 18:00 da Cadorna non è in orario/);

// Rule 7 — after a warning the passante is in time again: told once, then silent.
const warned = checkConnection(connection, onMetro({ connectionDeparture: '17:49' }));
r = checkConnection(connection, onMetro({ connectionDeparture: '17:41' }), warned.key);
assert.equal(r.notify, true);
assert.match(r.message, /di nuovo in tempo/);
assert.equal(checkConnection(connection, onMetro({ connectionDeparture: '17:41' }), r.key).notify, false);

// Rule 8 — after a warning the other train becomes late: told once, as an update.
r = checkConnection(connection, onMetro({ connectionDeparture: '17:49', otherRunsAsPlanned: false }), warned.key);
assert.equal(r.notify, true);
assert.match(r.message, /^Aggiornamento: /);

// Section 9 — information missing: cannot tell, names Cadorna as the known choice, suggests nothing.
r = checkConnection(connection, onMetro({ connectionDeparture: null }));
assert.equal(r.outcome, 'unknown');
assert.equal(r.ways[1].suggested, false);
assert.match(r.message, /manca l'orario aggiornato/);

// Rule 9 — off the metro: nothing more.
r = checkConnection(connection, { position: 'got-off' }, warned.key);
assert.equal(r.outcome, 'ended');
assert.equal(r.notify, false);

console.log('F2 connection check: all checks passed');
