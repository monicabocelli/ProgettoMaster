// Self-check: each usual trip stands alone, even two on the same day — the choices made in F2 and F4 last for the trip
// in use when they were made. Run from Design/: node js/f29/controller.test.js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initStore, getState, set, setMany } from '../store.js';

const read = name => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url)));
initStore({ ...read('store-initial').state, errors: {}, usualTrips: read('usual-trips'), usualTripTexts: read('usual-trip-texts') });
await import('./controller.js');
const choice = () => getState().connectionCheck.choice;

// Monday: casa-ufficio 06:48–07:33, ufficio-casa 17:12–18:12.
set('time', '06:50');
set('connectionCheck.choice', 'other');
set('time', '07:10');
assert.equal(choice(), 'other', 'kept during the same trip');
set('time', '12:00');
assert.equal(choice(), 'other', 'kept while no other trip is in use');
set('time', '17:05');
assert.equal(choice(), null, 'another trip the same day starts as it is set');
set('connectionCheck.choice', 'usual');
set('time', '17:40');
assert.equal(choice(), 'usual', 'the evening choice is kept during the evening trip');
setMany({ day: 'mercoledì', time: '17:05' });
assert.equal(choice(), null, 'the same trip on another day starts as it is set');

console.log('F29 controller: all checks passed');
