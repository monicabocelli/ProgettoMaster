// Self-check of the F29 logic against the acceptance scenarios and rules of the spec.
// Run from Design/: node js/f29/usual-trip-check.test.js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkUsualTrip } from './usual-trip-check.js';

const read = name => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url)));
const trips = read('usual-trips');
const texts = read('usual-trip-texts');
const evening = trips.trips.find(t => t.id === 'ufficio-casa');
const morning = trips.trips.find(t => t.id === 'casa-ufficio');
const ctx = trip => ({ trip, texts, settings: trips.settings });
const onMetro = patch => ({
  tripId: 'ufficio-casa', travelDay: true, where: 'on-metro', passedLastPoint: false,
  usualTrain: { delay: 0 }, backup: { runs: true }, sourcesAgree: true, stateKnown: true, ...patch
});

// Scenario 1 — the 17:39 is 10 minutes late on the metro: usual way at risk, backup, until Porta Venezia.
let r = checkUsualTrip(ctx(evening), onMetro({ usualTrain: { delay: 10 } }), '17:28');
assert.equal(r.outcome, 'late');
assert.equal(r.notify, true);
assert.match(r.message, /in ritardo di 10 minuti/);
assert.match(r.message, /Resta sulla M1 fino a Cadorna/);
assert.match(r.message, /fino a Porta Venezia/);
assert.equal(r.card.take, 'backup');
const lateKey = r.key;

// 7.8 — 12 minutes instead of 10: the choice does not change, nothing more.
assert.equal(checkUsualTrip(ctx(evening), onMetro({ usualTrain: { delay: 12 } }), '17:29', lateKey).notify, false);

// Scenario 2 — 5 minutes late, below the rule: nothing.
r = checkUsualTrip(ctx(evening), onMetro({ usualTrain: { delay: 5 } }), '17:28');
assert.equal(r.outcome, 'fine');
assert.equal(r.notify, false);
assert.equal(r.card.take, 'usual');

// 7.7 / 9 — back under the rule before Porta Venezia: told once that the usual way works again.
r = checkUsualTrip(ctx(evening), onMetro({ usualTrain: { delay: 3 } }), '17:30', lateKey);
assert.equal(r.notify, true);
assert.match(r.message, /^Aggiornamento: il passante delle 17:39 ora è in orario\. Puoi scendere a Porta Venezia/);

// 7.3 — cancelled, backup runs.
r = checkUsualTrip(ctx(evening), onMetro({ usualTrain: { cancelled: true } }), '17:28');
assert.match(r.message, /soppresso\. Resta sulla M1/);

// 7.5 — backup also not running: say so and give the next way on.
r = checkUsualTrip(ctx(evening), onMetro({ usualTrain: { delay: 12 }, backup: { runs: false }, nextWayOn: { name: 'passante', time: '17:54', from: 'Porta Venezia' } }), '17:28');
assert.equal(r.card.take, 'next');
assert.match(r.message, /Anche il treno delle 18:00 da Cadorna non è in orario\. Il prossimo per Garbagnate è il passante delle 17:54/);

// 7.7 — after the warning the backup stops running: told once, as an update.
r = checkUsualTrip(ctx(evening), onMetro({ usualTrain: { delay: 10 }, backup: { runs: false } }), '17:30', lateKey);
assert.equal(r.notify, true);
assert.match(r.message, /^Aggiornamento: /);

// 7.9 — passing Porta Venezia while still late is not news; Scenario 3 — then the train stops at Bovisa.
r = checkUsualTrip(ctx(evening), onMetro({ where: 'on-train', passedLastPoint: true, usualTrain: { delay: 10 } }), '17:40', lateKey);
assert.equal(r.notify, false);
r = checkUsualTrip(ctx(evening), onMetro({ where: 'on-train', passedLastPoint: true, usualTrain: { stoppedShortAt: 'Bovisa' }, nextWayOn: { name: 'passante', time: '18:09', from: 'Bovisa' } }), '17:52', r.key);
assert.equal(r.notify, true);
assert.match(r.message, /si ferma a Bovisa: non ti porta a casa/);
assert.match(r.message, /passante delle 18:09 da Bovisa/);
assert.doesNotMatch(r.message, /Cadorna/);

// Scenario 4 — sources disagree: uncertain, with the backup that is on time.
r = checkUsualTrip(ctx(evening), onMetro({ sourcesAgree: false }), '17:28');
assert.equal(r.outcome, 'uncertain');
assert.match(r.message, /non concordano.*Il treno delle 18:00 da Cadorna risulta in orario/);

// 9 — information missing.
assert.equal(checkUsualTrip(ctx(evening), onMetro({ stateKnown: false }), '17:28').outcome, 'unknown');

// 6 — before leaving the office, only inside the warning window (17:00 − 15 min).
const atOffice = onMetro({ where: 'office', usualTrain: { cancelled: true } });
assert.equal(checkUsualTrip(ctx(evening), atOffice, '16:40').notify, false);
assert.equal(checkUsualTrip(ctx(evening), atOffice, '16:45').notify, true);

// 6, 9 — a day the commuter does not travel: silent.
assert.equal(checkUsualTrip(ctx(evening), onMetro({ travelDay: false, usualTrain: { cancelled: true } }), '17:28').notify, false);

// 7.1 — no trip set: nothing.
assert.equal(checkUsualTrip(ctx(null), onMetro({ usualTrain: { cancelled: true } }), '17:28').notify, false);

// Morning trip with no backup: cancelled → the next way on.
r = checkUsualTrip(ctx(morning), { tripId: 'casa-ufficio', travelDay: true, where: 'home', usualTrain: { cancelled: true }, nextWayOn: { name: 'passante', time: '07:03', from: 'Garbagnate Milanese' } }, '06:25');
assert.equal(r.notify, true);
assert.match(r.message, /^Il passante delle 06:48 è soppresso\. Il prossimo per Sesto Marelli è il passante delle 07:03/);
assert.equal(r.card.backup, null);

// 7.10 — arrived: nothing.
assert.equal(checkUsualTrip(ctx(evening), onMetro({ where: 'arrived' }), '18:20', lateKey).outcome, 'ended');

console.log('F29 usual trip: all checks passed');
