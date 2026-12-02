// Self-check of the store and the scenario player (no DOM). Run from Design/: node js/foundations.test.js
import assert from 'node:assert/strict';
import { initStore, getState, set, addNotification, subscribe } from './store.js';
import { createPlayer, toMinutes, toTime, expectMet } from './scenario-player.js';

// Store: deep set, refused unknown path, notifications newest first, reset to the starting state.
const initial = { journey: { legs: [{ delayMinutes: 0 }] }, notifications: [] };
initStore(initial);
let calls = 0;
subscribe(() => { calls += 1; });
set('journey.legs.0.delayMinutes', 9);
assert.equal(getState().journey.legs[0].delayMinutes, 9);
assert.equal(initial.journey.legs[0].delayMinutes, 0, 'the starting state is never changed');
assert.throws(() => set('journey.nope.x', 1), /Percorso sconosciuto/);
addNotification({ text: 'a' });
addNotification({ text: 'b' });
assert.deepEqual(getState().notifications.map(n => n.text), ['b', 'a']);
initStore(initial);
assert.equal(getState().journey.legs[0].delayMinutes, 0);
assert.ok(calls >= 4, 'listeners are told of every change');

// Clock helpers.
assert.equal(toMinutes('07:48'), 468);
assert.equal(toTime(468), '07:48');

// Player: steps applied in order when their time comes; next() jumps; ends when all are applied.
const applied = [];
const times = [];
const player = createPlayer({ onStep: s => applied.push(s.id), onTime: t => times.push(t) });
player.load({ start: '07:30', steps: [{ id: 'a', at: '07:40' }, { id: 'b', at: '07:40' }, { id: 'c', at: '07:50' }] });
assert.equal(player.time, '07:30');
assert.deepEqual(applied, []);
player.setTime('07:45');
assert.deepEqual(applied, ['a', 'b'], 'two steps at the same time are applied in file order (E7)');
player.next();
assert.deepEqual(applied, ['a', 'b', 'c']);
assert.equal(player.time, '07:50');
assert.equal(player.done, true);
player.next();
assert.deepEqual(applied, ['a', 'b', 'c'], 'nothing more after the end');

// What a step asks the tester to do, checked on the store.
const sample = { connectionCheck: { choice: null }, usualTrips: { trips: [{ today: null }, { today: { day: 'lunedì' } }], proposal: null } };
assert.equal(expectMet(undefined, sample), true, 'a step that asks nothing');
assert.equal(expectMet({ when: { path: 'connectionCheck.choice' } }, sample), false);
assert.equal(expectMet({ when: { path: 'connectionCheck.choice' } }, { ...sample, connectionCheck: { choice: 'usual' } }), true);
assert.equal(expectMet({ when: { path: 'usualTrips.trips.1.today' } }, sample), true);
assert.equal(expectMet({ when: { path: 'usualTrips.trips.length', min: 3 } }, sample), false);
assert.equal(expectMet({ when: { path: 'usualTrips.proposal', equals: null } }, sample), true);
assert.equal(expectMet({ when: { path: 'missing.path' } }, sample), false);

console.log('Foundations: all checks passed');

// Messages: one line per sentence, abbreviations and times stay whole.
const { splitSentences } = await import('./dom.js');
assert.deepEqual(splitSentences('Linea interrotta dopo Bovisa. Ripresa alle 20:00.'), ['Linea interrotta dopo Bovisa.', 'Ripresa alle 20:00.']);
assert.deepEqual(splitSentences('Sesto S. Giovanni alle 17.39. Ok'), ['Sesto S. Giovanni alle 17.39.', 'Ok']);
assert.deepEqual(splitSentences(null), []);
