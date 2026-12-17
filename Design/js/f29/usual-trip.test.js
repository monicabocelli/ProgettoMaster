// Self-check of the F29 logic against PromptSpec-F29-SettingMyUsualTrip.md. Run from Design/: node js/f29/usual-trip.test.js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { canWarn, tripsInUse, findProposal, searchTrips, tripsNear, missingDay, currentLeg, tripKey, validateTrip, knownStations, tripName, applyTimetableChange, fasterAlternative, retimeTrip, tripAlerts, legsWithStatus, nextTrip, tripsFollowed } from './usual-trip.js';

const read = name => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url)));
const data = read('usual-trips');
const texts = read('usual-trip-texts');
const timetable = read('timetable');
const { weekdays } = texts.labels;
const settings = data.settings;

// F29-R10, R13 — F2 and F4 may speak only with warnings on and the trip in use not paused (the pause is per trip);
// with no F29 data they are not held back.
const eveningPause = { from: { day: 'lunedì', time: '17:00' } };
const state = (patch, pauses = {}) => ({
  usualTrips: { ...data, settings: { ...settings, ...patch }, trips: data.trips.map(t => ({ ...t, pause: pauses[t.id] ?? null })) },
  usualTripTexts: texts, day: 'lunedì', time: '17:20', tripLive: { stayedAt: null }
});
assert.equal(canWarn(state({})), true);
assert.equal(canWarn(state({ warnings: false })), false);
assert.equal(canWarn(state({}, { 'ufficio-casa': eveningPause })), false, 'the trip in use is paused');
assert.equal(canWarn(state({}, { 'casa-ufficio': eveningPause })), true, 'another trip paused does not silence this one');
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
// Set by hand during today's run (watched from 16:57): not in use today; set before it, in use.
const added = time => tripsInUse({ ...data, trips: data.trips.map(t => (t.id === 'ufficio-casa' ? { ...t, added: { day: 'lunedì', time } } : t)) }, { day: 'lunedì', time: '17:30' }).map(t => t.id);
assert.deepEqual(added('17:20'), []);
assert.deepEqual(added('16:57'), []);
assert.deepEqual(added('10:00'), ['ufficio-casa']);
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

// Nuovo viaggio in the prototype: a departure hour finds every metro from it on (every 5 minutes), each with the first
// train it catches (every 30); an arrival hour the nearest runs, moved to it; another pair of stations, nothing.
const near = q => tripsNear(timetable, { hourKind: 'departure', ...q }, settings.listSize);
const legTimes = o => [o.departs, o.arrives, ...o.legs.flatMap(leg => [leg.departs, leg.arrives])];
assert.deepEqual(near({ from: 'Sesto Marelli', to: 'Garbagnate Milanese', hour: '17:12' }).map(o => [o.id, o.departs, o.arrives]).slice(0, 3), [['sm-gm-1712', '17:12', '18:12'], ['sm-gm-1712-cadorna', '17:12', '18:22'], ['sm-gm-1712', '17:17', '18:42']]);
// B10 — an earlier departure hour finds every metro from that hour on, at its real time, not moved to it.
assert.deepEqual(near({ from: 'Sesto Marelli', to: 'Garbagnate Milanese', hour: '17:00' }).map(legTimes), [
  ['17:02', '18:12', '17:02', '17:15', '17:39', '18:12'], ['17:02', '18:22', '17:02', '17:28', '18:00', '18:22'],
  ['17:07', '18:12', '17:07', '17:20', '17:39', '18:12'], ['17:07', '18:22', '17:07', '17:33', '18:00', '18:22'],
  ['17:12', '18:12', '17:12', '17:25', '17:39', '18:12'], ['17:12', '18:22', '17:12', '17:38', '18:00', '18:22']]);
// The first leg a train or a bus: every 30 minutes.
assert.deepEqual(near({ from: 'Garbagnate, via Milano', to: 'Sesto Marelli', hour: '06:30' }).map(o => o.departs).slice(0, 2), ['06:30', '07:00']);
// Past midnight the times wrap.
assert.deepEqual(near({ from: 'Sesto Marelli', to: 'Garbagnate Milanese', hour: '23:50' }).map(o => o.departs).slice(0, 3), ['23:52', '23:52', '23:57']);
assert.deepEqual(near({ from: 'Garbagnate Milanese', to: 'Sesto Marelli', hourKind: 'arrival', hour: '08:00' }).map(o => [o.id, o.arrives]), [['gm-sm-0703', '08:00']]);
assert.deepEqual(near({ from: 'Sesto Marelli', to: 'Milano Cadorna', hour: '08:00' }), []);

// E7 — the bus Z112 does not run on Saturday.
const bus = timetable.find(o => o.id === 'via-milano-sm-0630');
assert.deepEqual(missingDay(bus, ['lunedì', 'sabato']), { leg: bus.legs[0], day: 'sabato' });
assert.equal(missingDay(bus, ['lunedì']), null);

// F29-R8 — Modifica viaggio: the saved evening trip, renamed, is valid; each wrong or implausible value is named.
const saved = data.trips.find(t => t.id === 'ufficio-casa');
const ctx = { timetable, stations: knownStations(timetable, data.trips), modes: texts.labels.modes, messages: texts.messages };
const draft = patch => ({ name: 'Torno a casa', days: saved.days, legs: saved.legs.map(l => ({ ...l })), ...patch });
const errs = d => validateTrip(d, ctx).map(e => e.field);
const withLeg = (i, patch) => draft({ legs: saved.legs.map((l, j) => (j === i ? { ...l, ...patch } : { ...l })) });
assert.deepEqual(errs(draft()), []);
assert.deepEqual(errs(draft({ name: '  ' })), ['name']);
assert.deepEqual(errs(draft({ name: 'x'.repeat(41) })), ['name']);
assert.deepEqual(errs(draft({ days: [] })), ['days']);
assert.deepEqual(errs(draft({ legs: [] })), ['legs']);
assert.deepEqual(errs(withLeg(0, { line: '' })), ['legs.0.line']);
assert.deepEqual(errs(withLeg(0, { line: '???' })), ['legs.0.line']);
assert.deepEqual(errs(withLeg(1, { to: 'Atlantide' })), ['legs.1.to']); // unknown stop
assert.deepEqual(errs(withLeg(0, { arrives: '17:00' })), ['legs.0.arrives']); // arrives before it leaves
assert.deepEqual(errs(withLeg(1, { from: 'Milano Cadorna' })), ['legs.1.from']); // not where leg 1 ends (no S1 from there in the timetable to check)
assert.deepEqual(errs(withLeg(1, { departs: '17:20', arrives: '17:50' })), ['legs.1.departs', 'legs.1.departs']); // before leg 1 arrives; not a run
assert.deepEqual(errs(withLeg(1, { departs: '17:50', arrives: '18:20' })), ['legs.1.departs']); // the S1 does not leave at 17:50
assert.deepEqual(errs(withLeg(0, { arrives: '21:00' })), ['legs.0.arrives', 'legs.1.departs']); // too long, then leg 2 before it
// E7 — a day on which a leg of the timetable does not run (the bus Z112 skips Saturday).
const bus7 = timetable.find(o => o.id === 'via-milano-sm-0630');
assert.deepEqual(errs({ name: 'Bus', days: ['sabato'], legs: [{ ...bus7.legs[0] }] }), ['days']);
assert.equal(tripName({ ...saved, name: 'Torno a casa' }), 'Torno a casa');
assert.equal(tripName(saved), 'Sesto Marelli → Garbagnate Milanese');

// E8 — the S1 of 06:48 from Garbagnate now leaves at 06:50: the morning trip and the timetable follow by themselves.
const change = { line: 'S1', from: 'Garbagnate Milanese', was: '06:48', departs: '06:50', arrives: '07:20' };
const moved = applyTimetableChange(timetable, data.trips, change);
assert.deepEqual(moved.updated.map(t => t.id), ['casa-ufficio']);
const morning = moved.trips.find(t => t.id === 'casa-ufficio');
assert.equal(morning.hour, '06:50');
assert.deepEqual([morning.legs[0].departs, morning.legs[0].arrives, morning.legs[0].changedFrom], ['06:50', '07:20', '06:48']);
assert.equal(morning.legs[1].changedFrom, undefined, 'the other leg is not touched');
assert.equal(moved.trips.find(t => t.id === 'ufficio-casa'), data.trips.find(t => t.id === 'ufficio-casa'));
assert.equal(moved.timetable.find(o => o.id === 'gm-sm-0648').departs, '06:50');
assert.deepEqual(validateTrip({ name: 'Vado al lavoro', days: morning.days, legs: morning.legs }, { ...ctx, timetable: moved.timetable }), []);

// F29-R7, R8 — a faster way: via Cadorna (arrives 18:22) the S1 from Porta Venezia is suggested (18:12); not the reverse.
const viaCadorna = { days: ['lunedì'], legs: timetable.find(o => o.id === 'sm-gm-1712-cadorna').legs };
assert.equal(fasterAlternative(timetable, viaCadorna)?.id, 'sm-gm-1712');
assert.equal(fasterAlternative(timetable, { days: ['lunedì'], legs: timetable.find(o => o.id === 'sm-gm-1712').legs }), null);
// Leaving earlier is not "faster": the 06:30 bus trip arrives as early, but is not offered for the 06:48 train.
assert.equal(fasterAlternative(timetable, { days: ['lunedì'], legs: timetable.find(o => o.id === 'gm-sm-0648-cadorna').legs })?.id, 'gm-sm-0648');
// Only a run on every day of the trip (E7): the bus Z112 skips Saturday.
const z112 = timetable.find(o => o.id === 'via-milano-sm-0630');
assert.equal(fasterAlternative([z112], { days: ['sabato'], legs: [{ ...z112.legs[0], to: 'Sesto Marelli', arrives: '08:00' }] }), null);

// "Parto ora" — leaving at 17:41 instead of 17:12: the M1 every 4 minutes (17:44–17:57), then the S1 every 30 (18:09–18:42).
const homeTrip = data.trips.find(t => t.id === 'ufficio-casa');
const late = retimeTrip(homeTrip, '17:41', { headways: settings.headwayMinutes });
assert.deepEqual(late.map(l => `${l.line} ${l.departs}–${l.arrives}`), ['M1 17:44–17:57', 'S1 18:09–18:42']);
// Leaving earlier (F4 · E9): at 16:36 the M1 of 16:36, then the S1 of 17:09 — not the usual 17:39.
assert.deepEqual(retimeTrip(homeTrip, '16:36', { headways: settings.headwayMinutes }).map(l => `${l.line} ${l.departs}–${l.arrives}`), ['M1 16:36–16:49', 'S1 17:09–17:42']);
assert.deepEqual(retimeTrip(homeTrip, '17:12', { headways: settings.headwayMinutes }).map(l => l.departs), ['17:12', '17:39'], 'on time: as saved');
// Today's run is the trip in use until it arrives, on any day; the saved legs are not touched.
const withToday = { ...data, trips: data.trips.map(t => (t.id === 'ufficio-casa' ? { ...t, today: { day: 'martedì', legs: late } } : t)) };
assert.deepEqual(tripsInUse(withToday, { day: 'martedì', time: '18:30' }).map(t => t.legs[1].departs), ['18:09']);
assert.deepEqual(tripsInUse(withToday, { day: 'martedì', time: '18:43' }), []);
assert.equal(withToday.trips.find(t => t.id === 'ufficio-casa').legs[1].departs, '17:39');

// Il mio viaggio — what is wrong with the trip in use, and where to weigh other ways.
const alertState = patch => ({ usualTripTexts: texts, connection: read('connection'), connectionCheck: { lastTold: null },
  connectionLive: { position: 'idle' }, otherWays: read('other-ways'), otherWaysTexts: read('other-ways-texts'),
  disruptionLive: { where: 'idle' }, disruptionCheck: { lastTold: null }, time: '17:28', ...patch });
const home = data.trips.find(t => t.id === 'ufficio-casa');
const lostLive = { position: 'on-metro', onUsualTrip: true, metroStop: 'Loreto', metroArrivalAtChange: '17:37', connectionDeparture: '17:39', sourcesAgree: true, otherRunsAsPlanned: true, passanteOvercrowded: false, slowerWalkMinutes: 0, walkProblem: null };
assert.deepEqual(tripAlerts(home, alertState()), { lines: [], targets: [] }, 'nothing wrong: no message, no button');
const lost = tripAlerts(home, alertState({ connectionLive: lostLive }));
assert.deepEqual(lost.targets, ['#connection']);
assert.deepEqual(lost.lines, ['La coincidenza con il Treno S1 delle 17:39 a Porta Venezia è a rischio.']);
// Demo completa · Il ritorno a casa, 17:28: the metro late first, then the risk, said once.
const lateMetro = { ...home, legs: [{ ...home.legs[0], status: 'delayed', delayMinutes: 12 }, { ...home.legs[1], status: 'at-risk' }] };
assert.deepEqual(tripAlerts(lateMetro, alertState({ connectionLive: lostLive })).lines, [
  'La Metro M1 delle 17:12 da Sesto Marelli è in ritardo di 12 min.',
  'La coincidenza con il Treno S1 delle 17:39 a Porta Venezia è a rischio.'
]);
// The leg from the change station follows F2; with nothing wrong, the legs stay as they are.
assert.deepEqual(legsWithStatus(home, alertState({ connectionLive: lostLive })).map(l => l.status), [undefined, 'at-risk']);
assert.equal(legsWithStatus(home, alertState()), home.legs);
assert.equal(legsWithStatus({ ...home, legs: [home.legs[0], { ...home.legs[1], status: 'cancelled' }] }, alertState({ connectionLive: lostLive }))[1].status, 'cancelled');
assert.deepEqual(tripAlerts(data.trips.find(t => t.id === 'casa-ufficio'), alertState({ connectionLive: lostLive })).lines, [], 'F2 speaks only for the trip going to its destination');
const cancelled = { ...home, legs: [home.legs[0], { ...home.legs[1], status: 'cancelled' }] };
assert.deepEqual(tripAlerts(cancelled, alertState()), { lines: ['Treno S1 delle 17:39 da Porta Venezia è soppresso.'], targets: ['#other-ways'] });
// The F4 trip of other-ways.json goes to Lissone: its disruption is not this trip's.
assert.deepEqual(tripAlerts(home, alertState({ disruptionLive: { where: 'station', stop: 'Milano Porta Garibaldi', disruption: { kind: 'fault' } } })).lines, []);
// F4 on a trip going to Lissone: the disruption is told, with Altri modi per tornare, until a way home is chosen.
const lissone = { ...home, to: 'Lissone' };
const fault = { disruptionLive: { where: 'station', stop: 'Milano Porta Garibaldi', disruption: { kind: 'fault' } } };
assert.deepEqual(tripAlerts(lissone, alertState(fault)).targets, ['#other-ways']);
assert.deepEqual(tripAlerts(lissone, alertState({ ...fault, disruptionCheck: { lastTold: null, choice: 'usual' } })), { lines: [], targets: [] });
// F4: the usual train cancelled → its leg on the card is "Soppresso"; once a way is chosen, no longer.
const lissoneTrain = { ...lissone, legs: [home.legs[0], { ...home.legs[1], from: 'Milano Porta Garibaldi', departs: '18:10' }] };
const cancelledLive = { disruptionLive: { where: 'station', stop: 'Milano Porta Garibaldi', disruption: { kind: 'cancelled' } } };
assert.deepEqual(legsWithStatus(lissoneTrain, alertState(cancelledLive)).map(l => l.status), [undefined, 'cancelled']);
assert.deepEqual(legsWithStatus(lissoneTrain, alertState({ ...cancelledLive, disruptionCheck: { lastTold: null, choice: 'usual' } })).map(l => l.status), [undefined, undefined]);

// Il mio viaggio with no trip in use: the next one to leave (casa-ufficio 06:48, ufficio-casa 17:12, on lun/mer/gio).
const next = (day, time) => { const n = nextTrip(data.trips, { day, time }, weekdays); return n && [n.trip.id, n.day, n.today]; };
assert.deepEqual(next('lunedì', '05:00'), ['casa-ufficio', 'lunedì', true]);
assert.deepEqual(next('lunedì', '12:00'), ['ufficio-casa', 'lunedì', true]);
assert.deepEqual(next('lunedì', '20:00'), ['casa-ufficio', 'mercoledì', false]);
assert.deepEqual(next('venerdì', '08:00'), ['casa-ufficio', 'lunedì', false], 'over the weekend');
assert.equal(nextTrip([], { day: 'lunedì', time: '08:00' }, weekdays), null);

// WorstUserJourney 4.0 — past the arrival time (18:12) the trip stays in use while F4 follows the way home to its destination.
const way = (where, destination = 'Garbagnate Milanese') => ({ usualTrips: data, usualTripTexts: texts, day: 'lunedì', time: '18:30',
  tripLive: { stayedAt: null }, otherWays: { trip: { destination } }, disruptionLive: { where } });
assert.deepEqual(tripsFollowed(way('on-train')).map(t => t.id), ['ufficio-casa']);
assert.deepEqual(tripsFollowed(way('arrived')), [], 'arrived: no more');
// Arrived before the arrival time of a slower way chosen in F4 (today's legs end at 19:22): over all the same.
const slower = { ...data, trips: data.trips.map(t => (t.id === 'ufficio-casa'
  ? { ...t, today: { day: 'lunedì', legs: [...t.legs.slice(0, -1), { ...t.legs.at(-1), arrives: '19:22' }] } } : t)) };
assert.deepEqual(tripsFollowed({ ...way('on-train'), usualTrips: slower }).map(t => t.id), ['ufficio-casa']);
assert.deepEqual(tripsFollowed({ ...way('arrived'), usualTrips: slower }), [], 'arrived: over before the way\'s arrival time');
assert.deepEqual(tripsFollowed(way('idle')), [], 'no disruption followed: as the timetable says');
assert.deepEqual(tripsFollowed(way('on-train', 'Lissone')), [], 'another destination: not this trip');
assert.deepEqual(tripsFollowed({ ...way('on-train'), day: 'martedì' }), [], 'not a day of the trip');

console.log('F29 usual trip: all checks passed');
