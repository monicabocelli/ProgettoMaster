// Self-check of the F4 logic against Research/Specifications/PromptSpec-F4-OtherWayHomeDuringADisruption.md.
// Run from Design/: node js/f4/other-way-check.test.js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkOtherWays, runViaWay, wayName } from './other-way-check.js';

const read = name => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url)));
const data = read('other-ways');
const texts = read('other-ways-texts');
const FAULT = { kind: 'fault' };
const live = patch => ({ where: 'station', stop: 'Milano Porta Garibaldi', disruption: FAULT, ...patch });
const check = (patch, now, prev, d = data) => checkOtherWays({ data: d, texts }, live(patch), now, prev);
const ids = r => r.view.list.map(t => t.id);

// F4-R10 — no disruption, or a delay under the threshold: nothing.
assert.equal(check({ disruption: null }, '18:00').notify, false);
assert.equal(check({ disruption: { kind: 'late', delay: 6 } }, '18:00').notify, false);

// F4-R1 + F4-R5 + F4-R8 — fault at Garibaldi: warned without looking; usual trip + 3 others, fastest first;
// the train on the faulted line is left out; the usual trip, waiting for the line, goes last.
let r = check({}, '18:02');
assert.equal(r.notify, true);
assert.match(r.message, /^Guasto sulla linea Milano – Monza/);
assert.deepEqual(ids(r), ['z221-1825', 'm2-m1-z221-1808', 'm5-z222-1812', 'usual']);
assert.ok(!ids(r).includes('train-z228-1818'));
assert.equal(r.view.list[0].minutes, 63); // duration from now, waiting included (X18)
assert.match(r.message, /più veloce ora: bus Z221 da Sesto San Giovanni, arrivo alle 19:05 \(63 min\)/);
const faultKey = r.key;

// F4-R2 — the usual train is cancelled: the next run is the usual trip, ranked by duration; the S9 is allowed now.
r = check({ disruption: { kind: 'cancelled' } }, '18:02');
assert.match(r.message, /^Il treno delle 18:10 da Milano Porta Garibaldi è soppresso/);
assert.equal(ids(r)[0], 'train-z228-1818');
assert.equal(r.view.list.find(t => t.usual).arrival, '19:08');

// F4-R3 — late by 15: the usual trip arrives 15 min later and keeps its place, here the fastest.
r = check({ disruption: { kind: 'late', delay: 15 } }, '18:02');
assert.match(r.message, /ha 15 minuti di ritardo/);
assert.equal(ids(r)[0], 'usual');
assert.match(r.message, /resta il tuo: arrivo alle 18:53/);
// X15, E12 — the delay changes within the margin: no new warning; beyond it (E6): an update.
assert.equal(check({ disruption: { kind: 'late', delay: 18 } }, '18:03', r.key).notify, false);
const later = check({ disruption: { kind: 'late', delay: 25 } }, '18:04', r.key);
assert.equal(later.notify, true);
assert.match(later.message, /^Aggiornamento: .*25 minuti/);

// F4-R4 — missed connection.
assert.match(check({ disruption: { kind: 'missed' } }, '18:11').message, /^Non riesci più a prendere il treno delle 18:10/);

// E9 — already on another train: nothing about the usual train.
assert.equal(check({ disruption: { kind: 'late', delay: 20 }, onAnotherTrain: true }, '18:02').notify, false);

// F4-R7 + E4 — on the train after Garibaldi: only the Sesto buses are ahead (2 others, said so); no push for moving on.
r = check({ where: 'on-train' }, '18:05', faultKey);
assert.equal(r.notify, false);
assert.deepEqual(ids(r), ['z221-1825', 'z221-1855', 'usual']);
assert.equal(r.view.lastStop.stop, 'Sesto San Giovanni'); // F4-R9: shown while still ahead

// F4-R6 — after Greco Pirelli, Sesto is next: the last stop for the bus is told, once.
r = check({ where: 'on-train', stop: 'Milano Greco Pirelli' }, '18:09', faultKey);
assert.equal(r.notify, true);
assert.match(r.message, /^Scendi a Sesto San Giovanni: è l'ultima fermata da cui c'è un bus per Lissone, il Z221 delle 18:25/);
assert.equal(check({ where: 'on-train', stop: 'Milano Greco Pirelli' }, '18:10', r.key).notify, false);
const lastKey = r.key;
// The 18:25 bus leaves while the train is held: the next bus, told once.
r = check({ where: 'on-train', stop: 'Milano Greco Pirelli' }, '18:26', lastKey);
assert.equal(r.notify, true);
assert.match(r.message, /il Z221 delle 18:55/);

// E7 + E4 — stays on past Sesto: nothing more about it; no other trip, usual trip only.
r = check({ where: 'on-train', stop: 'Sesto San Giovanni' }, '18:15', lastKey);
assert.equal(r.notify, false);
assert.equal(r.outcome, 'usual-only');
assert.deepEqual(ids(r), ['usual']);
assert.equal(r.view.lastStop, null);
// E4 told on a first warning.
assert.match(check({ where: 'on-train', stop: 'Sesto San Giovanni' }, '18:15').message, /Non ci sono altri viaggi/);

// E8 — gets off at Sesto: the list from that stop.
assert.deepEqual(ids(check({ stop: 'Sesto San Giovanni' }, '18:14', lastKey)), ['z221-1825', 'z221-1855', 'usual']);

// E2 — position unknown: the timetable stop is said, no last stop for the bus.
r = check({ where: 'on-train', stop: 'Milano Greco Pirelli', positionKnown: false }, '18:09');
assert.match(r.message, /Secondo l'orario sei a Milano Greco Pirelli/);
assert.equal(r.view.lastStop, null);

// E1 — a bus time unknown: it is shown last among the others, and the times may not be up to date.
const unknown = structuredClone(data);
unknown.trips.find(t => t.id === 'z221-1825').departure = null;
unknown.trips.find(t => t.id === 'z221-1825').arrival = null;
r = check({ where: 'on-train' }, '18:05', null, unknown);
assert.equal(ids(r)[0], 'z221-1855'); // the known one first
assert.ok(ids(r).includes('z221-1825')); // the unknown one still shown, after it
assert.ok(r.view.timesUnknown);
assert.match(r.message, /potrebbero non essere aggiornati/);

// E6 — a trip in the list stops running: an update saying so, with the list again.
r = check({ notRunning: ['z221-1825'] }, '18:03', faultKey);
assert.equal(r.notify, true);
assert.match(r.message, /^Aggiornamento: .*Il bus Z221 delle 18:25 non circola più/);
assert.ok(!ids(r).includes('z221-1825'));

// E10 — the usual train cancelled with no other run today: at the bottom, not available.
const noRun = structuredClone(data);
noRun.trip.usual.nextRun = null;
r = check({ disruption: { kind: 'cancelled' } }, '18:02', null, noRun);
assert.equal(r.view.list.at(-1).unavailable, true);

// E11 — same arrival: fewer changes first.
const tie = structuredClone(data);
tie.trips.find(t => t.id === 'm2-m1-z221-1808').arrival = '19:20';
assert.deepEqual(ids(check({}, '18:02', null, tie)).slice(1, 3), ['m5-z222-1812', 'm2-m1-z221-1808']);

// E5 — the disruption ends after a warning: told once that the trip runs again.
r = check({ disruption: null }, '18:20', faultKey);
assert.equal(r.notify, true);
assert.match(r.message, /di nuovo regolare/);
assert.equal(check({ disruption: null }, '18:21', r.key).notify, false);

// Closed at the destination.
assert.equal(check({ where: 'arrived' }, '19:05', faultKey).outcome, 'ended');

// The rider's choice — full demo at 17:52: today's legs after F2 (M1 to Cadorna, S3 at 18:00) end with the way chosen,
// at today's times; the usual way is its 18:30 run. A way from a stop not on the trip changes nothing.
const demo = JSON.parse(readFileSync(new URL('../../data/scenarios/demo-full-cancelled.json', import.meta.url))).steps[0].set;
const demoData = { ...data, trip: demo['otherWays.trip'], trips: demo['otherWays.trips'] };
const chosenList = checkOtherWays({ data: demoData, texts }, { where: 'station', stop: 'Milano Cadorna', disruption: { kind: 'cancelled' } }, '17:52').view.list;
const todayLegs = [
  { mode: 'Metro', line: 'M1', from: 'Sesto Marelli', to: 'Cadorna', departs: '17:12', arrives: '17:47' },
  { mode: 'Treno', line: 'S3', from: 'Milano Cadorna', to: 'Garbagnate Milanese', departs: '18:00', arrives: '18:28' }
];
const via = id => runViaWay(todayLegs, chosenList.find(w => w.id === id), 'Garbagnate Milanese');
assert.deepEqual(via('m2-s1-1808').map(l => [l.mode, l.line, l.from, l.to, l.departs, l.arrives]), [
  ['Metro', 'M1', 'Sesto Marelli', 'Cadorna', '17:12', '17:47'],
  ['Metro', 'M2', 'Cadorna FN', 'Garibaldi FS', '18:08', '18:13'],
  ['Treno', 'S1', 'Milano Porta Garibaldi', 'Garbagnate Milanese', '18:22', '18:52']
]);
// One leg per mode, each with its stations and times; a bus with no number has no line.
assert.deepEqual(via('m2-s5-bus-1810').map(l => [l.mode, l.line]), [['Metro', 'M1'], ['Metro', 'M2'], ['Treno', 'S5'], ['Bus', '']]);
assert.deepEqual(via('usual').at(-1).departs + '–' + via('usual').at(-1).arrives, '18:30–18:58');
assert.equal(runViaWay(todayLegs, { ...chosenList[0], from: 'Saronno' }, 'Garbagnate Milanese'), null);

// Each mode with its own line: never "metro + treno M2 + S1".
assert.equal(wayName({ mode: 'metro + treno', line: 'M2 + S1' }), 'metro M2 + treno S1');
assert.equal(wayName({ mode: 'metro + treno + bus', line: 'M2 + S5 + bus' }), 'metro M2 + treno S5 + bus');
assert.equal(wayName({ mode: 'treno', line: 'R' }), 'treno R');

// The stops of each way, leg by leg (app-way-stops): from its departure to its arrival, as in the timetable.
for (const way of [data.trip.usual, ...data.trips, demo['otherWays.trip'].usual, ...demo['otherWays.trips']]) {
  const { legs } = way.info;
  assert.deepEqual([legs[0].stops[0].time, legs.at(-1).stops.at(-1).time], [way.departure, way.arrival], way.id);
}

console.log('F4 other way home: all checks passed');
