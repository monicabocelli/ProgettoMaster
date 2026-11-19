// Self-check of the F29 logic against PromptSpec-F29-SettingMyUsualTrip.md. Run from Design/: node js/f29/usual-trip.test.js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isPaused, canWarn, tripsInUse, findProposal, searchTrips, missingDay, currentLeg, tripKey } from './usual-trip.js';

const read = name => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url)));
const data = read('usual-trips');
const texts = read('usual-trip-texts');
const timetable = read('timetable');
const { weekdays } = texts.labels;
const settings = data.settings;

// F29-R13, R14 — a pause from Friday 18:00 to Monday 07:00 runs over the end of the week.
const pause = { from: { day: 'venerdì', time: '18:00' }, until: { day: 'lunedì', time: '07:00' } };
assert.equal(isPaused(pause, 'sabato', '12:00', weekdays), true);
assert.equal(isPaused(pause, 'lunedì', '06:59', weekdays), true);
assert.equal(isPaused(pause, 'lunedì', '07:00', weekdays), false);
assert.equal(isPaused(null, 'lunedì', '07:00', weekdays), false);

// F29-R10, R13 — F2 and F4 may speak only with warnings on and no pause; with no F29 data they are not held back.
const state = patch => ({ usualTrips: { ...data, settings: { ...settings, ...patch } }, usualTripTexts: texts, day: 'sabato', time: '12:00' });
assert.equal(canWarn(state({})), true);
assert.equal(canWarn(state({ warnings: false })), false);
assert.equal(canWarn(state({ pause })), false);
assert.equal(canWarn({ usualTrips: null }), true);

// F29-R9 — the evening trip (17:12) is in use on Monday from 16:57 to 18:12; not on Tuesday.
const at = (day, time, stayedAt = null) => tripsInUse(data, { day, time, stayedAt }).map(t => t.id);
assert.deepEqual(at('lunedì', '16:56'), []);
assert.deepEqual(at('lunedì', '16:57'), ['ufficio-casa']);
assert.deepEqual(at('lunedì', '18:12'), ['ufficio-casa']);
assert.deepEqual(at('lunedì', '18:13'), []);
assert.deepEqual(at('martedì', '17:20'), []);

// E1 — tracking on, still at the starting point after the departure: not in use. Tracking off: still in use.
const tracking = { ...data, settings: { ...settings, tracking: true } };
assert.deepEqual(tripsInUse(tracking, { day: 'lunedì', time: '17:13', stayedAt: 'Sesto Marelli' }), []);
assert.deepEqual(at('lunedì', '17:13', 'Sesto Marelli'), ['ufficio-casa']);

// F29-R12, E14 — "I'm on board" off the trip's day: in use until taken back; on its day it ends at arrival.
const aboard = onBoard => tripsInUse({ ...data, onBoard }, { day: 'martedì', time: '20:00' }).map(t => t.id);
assert.deepEqual(aboard({ tripId: 'ufficio-casa', day: 'martedì', offHours: true }), ['ufficio-casa']);
assert.deepEqual(aboard({ tripId: 'ufficio-casa', day: 'martedì' }), []);
assert.equal(currentLeg(data.trips[1], '17:30').line, 'S1');

// F29-R3 — three noted trips at about the same hour make a proposal; fewer do not.
const evening = timetable.find(o => o.id === 'sm-gm-1712');
const noted = (day, extra = {}) => ({ day, from: evening.from, to: evening.to, departs: evening.departs, legs: evening.legs, ...extra });
const empty = { trips: [], refused: [], settings };
assert.equal(findProposal({ ...empty, noted: [noted('lunedì'), noted('mercoledì')] }, weekdays), null);
const proposal = findProposal({ ...empty, noted: [noted('giovedì'), noted('lunedì'), noted('mercoledì')] }, weekdays);
assert.deepEqual(proposal.days, ['lunedì', 'mercoledì', 'giovedì']);
assert.equal(proposal.hour, '17:12');
assert.equal(proposal.replaces, null);

// F29-R4 — a refused proposal does not come back (X9).
assert.equal(findProposal({ ...empty, refused: [proposal.key], noted: [noted('lunedì'), noted('mercoledì'), noted('giovedì')] }, weekdays), null);

// E2, E4 — incomplete trips and trips from an F4 list or F2's Cadorna move are not counted.
assert.equal(findProposal({ ...empty, noted: [noted('lunedì'), noted('mercoledì', { viaAlternative: true }), noted('giovedì', { incomplete: true })] }, weekdays), null);

// Already followed: no proposal. F29-R5, E6 — a different train for the same trip: proposed, replacing it.
const sameDays = ['lunedì', 'mercoledì', 'giovedì'];
assert.equal(findProposal({ ...data, noted: sameDays.map(d => noted(d)) }, weekdays), null);
const later = timetable.find(o => o.id === 'gm-sm-0703');
const drift = findProposal({ ...data, noted: sameDays.map(day => ({ day, from: later.from, to: later.to, departs: later.departs, legs: later.legs })) }, weekdays);
assert.equal(drift.replaces, 'casa-ufficio');
assert.equal(drift.hour, '07:03');
assert.equal(tripKey(drift), drift.key);

// F29-R7 — only trips at exactly the hour given (X27); E17 — none.
const search = q => searchTrips(timetable, { days: ['lunedì'], hourKind: 'departure', ...q }, settings.listSize).map(o => o.id);
assert.deepEqual(search({ from: 'Sesto Marelli', to: 'Garbagnate Milanese', hour: '17:12' }), ['sm-gm-1712', 'sm-gm-1712-cadorna']);
assert.deepEqual(search({ from: 'Sesto Marelli', to: 'Garbagnate Milanese', hour: '17:13' }), []);
assert.deepEqual(search({ from: 'Garbagnate Milanese', to: 'Sesto Marelli', hourKind: 'arrival', hour: '07:33' }), ['gm-sm-0648']);
// Every leg must run on at least one of the days: a weekday bus is not offered for Sunday only.
assert.deepEqual(search({ from: 'Garbagnate, via Milano', to: 'Sesto Marelli', hour: '06:30', days: ['domenica'] }), []);

// E7 — the bus Z112 does not run on Saturday.
const bus = timetable.find(o => o.id === 'via-milano-sm-0630');
assert.deepEqual(missingDay(bus, ['lunedì', 'sabato']), { leg: bus.legs[0], day: 'sabato' });
assert.equal(missingDay(bus, ['lunedì']), null);

console.log('F29 usual trip: all checks passed');
