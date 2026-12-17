// F29 · My usual trip — Research/Specifications/PromptSpec-F29-SettingMyUsualTrip.md.
// F29 knows the trip; F2 and F4 speak. Pure: no DOM, no fetch. Times are "HH:MM", days are the names in
// usual-trip-texts.json "weekdays".
import { toMinutes, toTime } from '../scenario-player.js';
import { fill, checkConnection } from '../f2/connection-check.js';
import { checkOtherWays } from '../f4/other-way-check.js';

// F29-R9, R10, R13: F2 and F4 may speak only with warnings on and the trip in use not paused. A pause is per trip
// (`trip.pause`, { from: { day, time } }) and has no end: it lasts until the rider takes the trip back (R15).
// With no F29 data (E2 of P0), F2 and F4 are not held back.
export function canWarn(state) {
  const data = state.usualTrips;
  if (!data?.settings || !state.usualTripTexts) return true;
  const inUse = tripsFollowed(state)[0];
  return data.settings.warnings && !inUse?.pause;
}

// The trips in use now (F29-R9). When none is, a trip of today that has left stays in use while F4 still follows a
// way home to its destination (a disruption, the rider not arrived yet): its arrival time has passed, the rider has not
// (WorstUserJourney 4.0). Once the rider has arrived there, the trip is over, even before the arrival time of the way
// taken (a slower way chosen in F4): Home then shows the next trip, In programma. state: the store.
export function tripsFollowed(state) {
  const { day, time } = state;
  const live = state.disruptionLive;
  const destination = state.otherWays?.trip?.destination;
  // shortcut: "arrived" is the scenario's last state, so it ends every trip to that destination; per day if scenarios go on after it.
  const arrived = live?.where === 'arrived' && destination;
  const inUse = tripsInUse(state.usualTrips, { day, time, stayedAt: state.tripLive?.stayedAt })
    .filter(trip => !(arrived && trip.to === destination));
  if (inUse.length || !time || !destination || !live || ['idle', 'arrived'].includes(live.where)) return inUse;
  return state.usualTrips.trips.filter(isFollowed).map(trip => forToday(trip, day))
    .filter(trip => trip.to === destination && (trip.today?.day === day || trip.days.includes(day))
      && toMinutes(trip.legs[0].departs) <= toMinutes(time));
}

const isFollowed = trip => trip.status === 'learned' || trip.status === 'set-by-hand';

// F29-R9: the trips in use now — on their day, from `watchBeforeMinutes` before the first leg to the last arrival.
// E1: with tracking on, a rider still at the starting point after the departure is not travelling today.
// F29-R12, E14: a trip the rider said "I'm on board" for is in use that day; off its hours, until taken back.
// "Parto ora": today's run of a trip, retimed when the rider leaves (`trip.today` = { day, legs }), stands in for the
// timetable's run on that day only; the saved trip is not changed.
export const forToday = (trip, day) => (trip.today?.day === day ? { ...trip, legs: trip.today.legs } : trip);

export function tripsInUse({ trips, settings, onBoard }, { day, time, stayedAt }) {
  if (!time) return [];
  const now = toMinutes(time);
  return trips.filter(isFollowed).map(trip => forToday(trip, day)).filter(trip => {
    // Left now: in use from the moment the rider said so until today's last arrival, whatever the day or hour.
    if (trip.today?.day === day) return now <= toMinutes(trip.legs.at(-1).arrives);
    const start = toMinutes(trip.legs[0].departs);
    const end = toMinutes(trip.legs.at(-1).arrives);
    const aboard = onBoard?.tripId === trip.id && onBoard.day === day;
    if (aboard && (onBoard.offHours || now <= end)) return true;
    if (!trip.days.includes(day) || now < start - settings.watchBeforeMinutes || now > end) return false;
    // Just set by hand (`trip.added` = { day, time }) while today's run was already watched: not in use, from its next run on.
    if (trip.added?.day === day && trip.added.time && toMinutes(trip.added.time) >= start - settings.watchBeforeMinutes) return false;
    return !(settings.tracking && stayedAt === trip.from && now > start);
  });
}

// F29-R12: where the rider is, by the timetable: the leg running now, or the next one.
export const currentLeg = (trip, time) =>
  trip.legs.find(leg => toMinutes(time) <= toMinutes(leg.arrives)) ?? trip.legs.at(-1);

const sameLegs = (a, b) => a.length === b.length && a.every((leg, i) => leg.line === b[i].line && leg.departs === b[i].departs);
export const tripKey = trip => `${trip.from}|${trip.to}|${trip.legs.map(l => `${l.line}@${l.departs}`).join('+')}|${trip.days.join(',')}`;

// F29-R3, R5: noted trips that repeat (same start, destination and direction, hour within `hourSpreadMinutes`)
// at least `repeatsForProposal` times make a proposal. Not counted: incomplete trips (E2) and trips taken from
// an F4 list or on F2's Cadorna move (E4). No proposal for a trip already followed, or refused (F29-R4).
// A proposal for a start and destination already followed carries `replaces` (drift, F29-R5; E6).
export function findProposal({ noted, trips, refused, settings }, weekdays) {
  const groups = [];
  for (const trip of noted.filter(n => !n.incomplete && !n.viaAlternative && n.legs?.length)) {
    const group = groups.find(g => g.from === trip.from && g.to === trip.to
      && Math.abs(toMinutes(g.items[0].departs) - toMinutes(trip.departs)) <= settings.hourSpreadMinutes);
    if (group) group.items.push(trip);
    else groups.push({ from: trip.from, to: trip.to, items: [trip] });
  }
  for (const { from, to, items } of groups) {
    if (items.length < settings.repeatsForProposal) continue;
    const latest = items.at(-1);
    const days = weekdays.filter(day => items.some(item => item.day === day));
    const candidate = { from, to, days, hourKind: 'departure', hour: latest.departs, legs: latest.legs };
    const key = tripKey(candidate);
    if (refused.includes(key)) continue;
    const followed = trips.filter(isFollowed);
    if (followed.some(t => t.from === from && t.to === to && sameLegs(t.legs, candidate.legs) && t.days.join() === days.join())) continue;
    const replaces = followed.find(t => t.from === from && t.to === to)?.id ?? null;
    return { ...candidate, key, replaces };
  }
  return null;
}

// F29-R7: the trips that leave (or arrive) at exactly the hour given, with a leg running on at least one of the
// days (E7 then names the days a leg misses). At most `listSize` are shown. An empty list is E17.
export function searchTrips(timetable, { from, to, days, hourKind, hour }, listSize) {
  return timetable
    .filter(o => o.from === from && o.to === to && (hourKind === 'arrival' ? o.arrives : o.departs) === hour)
    .filter(o => o.legs.every(leg => days.some(day => leg.days.includes(day))))
    .slice(0, listSize);
}

// E7: the first leg that does not run on one of the days given, or null.
export function missingDay(option, days) {
  for (const leg of option.legs) {
    const day = days.find(d => !leg.days.includes(d));
    if (day) return { leg, day };
  }
  return null;
}

// Nuovo viaggio in the prototype: whatever the days and hour chosen, the rider goes on. The runs between the two
// stations, every leg moved by the same minutes. An arrival hour: the runs nearest to it, moved to it.
// A departure hour is a "from" hour (B10: riders set it early for a margin): the first leg repeats every `every` of its
// mode from the hour on, one trip each, and every next leg is its first repeat that keeps the run's own change time.
// shortcut: the mock timetable has a few runs only, so they stand in for any hour and day; with a real timetable, searchTrips (and E7, E17).
const every = leg => (leg.mode === 'Metro' ? 5 : 30); // shortcut: metro every 5 min, trains and buses every 30; a real timetable has the times.
export function tripsNear(timetable, { from, to, hourKind, hour }, listSize) {
  const at = option => toMinutes(hourKind === 'arrival' ? option.arrives : option.departs);
  const wanted = toMinutes(hour);
  const runs = timetable.filter(o => o.from === from && o.to === to);
  const move = (time, by) => toTime((toMinutes(time) + by + 1440) % 1440);
  const shiftLegs = (option, bys) => {
    const legs = option.legs.map((leg, i) => ({ ...leg, departs: move(leg.departs, bys[i]), arrives: move(leg.arrives, bys[i]) }));
    return { ...option, departs: legs[0].departs, arrives: legs.at(-1).arrives, legs };
  };
  if (hourKind !== 'arrival') {
    const trips = runs.flatMap(option => {
      const step = every(option.legs[0]);
      const first = Math.ceil((wanted - at(option)) / step) * step;
      return Array.from({ length: listSize }, (_, n) => {
        const bys = [first + n * step];
        option.legs.slice(1).forEach(leg => bys.push(Math.ceil(bys.at(-1) / every(leg)) * every(leg)));
        return { option, bys, leaves: at(option) + bys[0], reaches: toMinutes(option.arrives) + bys.at(-1) };
      });
    });
    return trips.sort((a, b) => a.leaves - b.leaves || a.reaches - b.reaches).slice(0, listSize).map(({ option, bys }) => shiftLegs(option, bys));
  }
  const gap = option => Math.abs(at(option) - wanted);
  const nearest = Math.min(...runs.map(gap));
  return runs.filter(o => gap(o) === nearest).slice(0, listSize).map(option => shiftLegs(option, option.legs.map(() => wanted - at(option))));
}

// "Il mio viaggio" with no trip in use: the next followed trip to leave, today after `time` or on the next days of
// the week. Returns { trip, day, today } or null when no trip is followed.
export function nextTrip(trips, { day, time }, weekdays) {
  const followed = trips.filter(isFollowed);
  const start = weekdays.indexOf(day);
  for (let offset = 0; offset < 8; offset++) {
    const d = weekdays[(start + offset) % 7];
    const leaving = followed
      .filter(t => t.days.includes(d) && (offset > 0 || !time || toMinutes(t.legs[0].departs) > toMinutes(time)))
      .sort((a, b) => toMinutes(a.legs[0].departs) - toMinutes(b.legs[0].departs));
    if (leaving.length) return { trip: leaving[0], day: d, today: offset === 0 };
  }
  return null;
}

// "Il mio viaggio": what is wrong with the trip in use, as lines to show, and the page where other ways can be
// weighed. F2 (connection lost or at risk) and F4 (disruption) speak only for a trip going to their destination;
// then each leg changed by the scenario or the timetable (cancelled, late, connection at risk, new time).
// state: the store. Returns { lines: [text], targets: ["#connection"?, "#other-ways"?] } — the pages to open, one CTA each.
export function tripAlerts(trip, state) {
  const m = state.usualTripTexts.messages;
  const lines = [];
  const targets = new Set();
  const risk = connectionRisk(trip, state);
  const chosen = Boolean(state.connectionCheck?.choice);
  // The legs first (e.g. the metro late), then the connection at risk.
  for (const leg of trip.legs) {
    // With F2 at risk, its line below says the at-risk leg: not said twice. Once chosen, not said at all.
    const key = { cancelled: 'legCancelled', delayed: 'legDelayed', 'at-risk': risk || chosen ? null : 'legAtRisk' }[leg.status] ?? (leg.changedFrom ? 'legRetimed' : null);
    if (key) lines.push(fill(m[key], { ...leg, article: m.articles?.[leg.mode] ?? '', delay: leg.delayMinutes ?? 0, was: leg.changedFrom }).trim());
  }
  if (risk) {
    // Only the risk, on the leg leaving the change station: F2's full message, with its advice, is on #connection.
    const leg = trip.legs.find(l => l.from === state.connection.trip.changeStation);
    lines.push(leg ? fill(m.legAtRisk, leg) : risk.message);
    targets.add('#connection');
  }
  const view = disruption(trip, state);
  if (view) {
    const o = state.otherWays;
    const u = o.trip.usual;
    lines.push(fill(state.otherWaysTexts.messages[view.kind], { mode: u.mode, time: u.departure, from: u.from, delay: view.delay, line: o.trip.line, destination: o.trip.destination }));
    targets.add('#other-ways');
  }
  // A leg changed with no F2 or F4 page about it: the other ways home are still the place to look.
  if (lines.length && !targets.size) targets.add('#other-ways');
  return { lines, targets: [...targets] };
}

// F4 on a trip going to its destination: the disruption view, or null. Once a way home is chosen
// (js/f4/controller.js), the card shows that way, no longer the disruption.
function disruption(trip, state) {
  const o = state.otherWays;
  const ot = state.otherWaysTexts;
  if (!o || !ot || o.trip.destination !== trip.to || state.disruptionCheck?.choice) return null;
  return checkOtherWays({ data: o, texts: ot }, state.disruptionLive, state.time, state.disruptionCheck?.lastTold).view ?? null;
}

// F2 on a trip going to its destination: the connection lost or at risk, with its message; or null.
// Once the rider has chosen in Verifica coincidenza (F2-R5), the risk is answered: null, as F4 after its choice.
function connectionRisk(trip, state) {
  const c = state.connection;
  if (!c || c.trip.destination !== trip.to || state.connectionCheck?.choice) return null;
  const r = checkConnection(c, state.connectionLive, state.connectionCheck?.lastTold);
  return ['lost', 'tight', 'walk', 'crowding'].includes(r.outcome) && r.message ? r : null;
}

// "Il mio viaggio": the legs with their status; when F2 says the connection is at risk, the leg leaving from the
// change station is "at-risk" too (a status of its own, e.g. cancelled, stays).
export function legsWithStatus(trip, state) {
  // F4: the usual train cancelled → its leg is "Soppresso".
  const u = disruption(trip, state)?.kind === 'cancelled' && state.otherWays.trip.usual;
  if (u) trip = { ...trip, legs: trip.legs.map(leg => (leg.from === u.from && leg.departs === u.departure ? { ...leg, status: 'cancelled' } : leg)) };
  // Chosen: the "at-risk" a scenario set is answered too.
  if (state.connectionCheck?.choice) return trip.legs.map(leg => (leg.status === 'at-risk' ? { ...leg, status: undefined } : leg));
  if (!connectionRisk(trip, state)) return trip.legs;
  const change = state.connection.trip.changeStation;
  return trip.legs.map(leg => (leg.from === change && !leg.status ? { ...leg, status: 'at-risk' } : leg));
}

// "Parto ora": the same legs, on the first runs from `time` on. A line runs every `headways[line]` minutes
// (default `fallback`) from its saved time; a change keeps at most `changeMax` minutes, as in the saved trip.
export function retimeTrip(trip, time, { headways = {}, fallback = 30, changeMax = 5 } = {}) {
  let earliest = toMinutes(time);
  return trip.legs.map((leg, i) => {
    const departs = toMinutes(leg.departs);
    const length = toMinutes(leg.arrives) - departs;
    const every = headways[leg.line] ?? fallback;
    // The first run from `earliest`, earlier or later than the saved one (leaving earlier than usual is allowed).
    const next = departs + Math.ceil((earliest - departs) / every) * every;
    const gap = i + 1 < trip.legs.length ? toMinutes(trip.legs[i + 1].departs) - toMinutes(leg.arrives) : 0;
    earliest = next + length + Math.min(Math.max(gap, 0), changeMax);
    return { ...leg, departs: toTime(next), arrives: toTime(next + length) };
  });
}

// F29-R7, R8 · a faster way for a trip set or edited by hand: a run of the timetable with the same start and
// destination, leaving no earlier, arriving earlier, running on every day of the trip. The fastest, or null.
export function fasterAlternative(timetable, trip) {
  if (!trip.legs.length) return null;
  const first = trip.legs[0];
  const last = trip.legs.at(-1);
  const same = o => o.legs.length === trip.legs.length && o.legs.every((l, i) => l.line === trip.legs[i].line && l.departs === trip.legs[i].departs);
  return timetable
    .filter(o => o.from === first.from && o.to === last.to && !same(o)
      && toMinutes(o.departs) >= toMinutes(first.departs) && toMinutes(o.arrives) < toMinutes(last.arrives)
      && !missingDay(o, trip.days))
    .sort((a, b) => toMinutes(a.arrives) - toMinutes(b.arrives))[0] ?? null;
}

// E8 · a change of the timetable the rider did not make: the run `change.line` from `change.from` that left at
// `change.was` now leaves at `change.departs` and arrives at `change.arrives`. The timetable and every saved trip
// with that leg follow it by themselves (the leg keeps `changedFrom`, the old time, to say it); the trip's hour
// follows its legs. Returns { timetable, trips, updated: the trips changed }.
export function applyTimetableChange(timetable, trips, change) {
  const same = leg => leg.line === change.line && leg.from === change.from && leg.departs === change.was;
  const move = (leg, mark) => (same(leg) ? { ...leg, departs: change.departs, arrives: change.arrives, ...(mark ? { changedFrom: change.was } : {}) } : leg);
  const withLegs = (item, legs) => ({ ...item, legs, departs: legs[0].departs, arrives: legs.at(-1).arrives });
  const updated = [];
  const nextTrips = trips.map(trip => {
    if (!trip.legs.some(same)) return trip;
    const legs = trip.legs.map(leg => move(leg, true));
    const next = { ...trip, legs, hour: trip.hourKind === 'arrival' ? legs.at(-1).arrives : legs[0].departs };
    updated.push(next);
    return next;
  });
  const nextTimetable = timetable.map(option => (option.legs.some(same) ? withLegs(option, option.legs.map(leg => move(leg, false))) : option));
  return { timetable: nextTimetable, trips: nextTrips, updated };
}

// One line to show the trip back (F29-R4, R7): days · each leg with its mode and time · destination.
export function tripLine(trip) {
  const legs = trip.legs.map(l => `${l.mode} ${l.line} ${l.departs} da ${l.from}`).join(', ');
  return `${trip.days.join(', ')} · ${legs} · ${trip.to}`;
}

// The rider's own name for the trip (e.g. "Torno a casa"), or start → destination.
export const tripName = trip => trip.name || `${trip.from} → ${trip.to}`;

// F29-R3: the proposal as app-trip-row data, labelled "Un viaggio che fai spesso"; href only where it opens I miei viaggi (Home).
export const proposalCard = (proposal, labels, href) => ({
  href, name: tripName(proposal), days: proposal.days, legs: proposal.legs,
  status: labels.proposalAsk, badges: [{ label: labels.proposalTitle, variant: 'scheduled' }]
});

// F29-R8 · Modifica viaggio: limits of a plausible trip.
export const EDIT_LIMITS = { nameMax: 40, legMax: 180, waitMax: 60, legsMax: 6 };
const LINE = /^[\p{L}\d][\p{L}\d -]{0,19}$/u;

// The stops the product knows: those of the timetable and of the saved trips.
export const knownStations = (timetable, trips) =>
  [...new Set([...timetable, ...trips].flatMap(t => t.legs.flatMap(leg => [leg.from, leg.to])))].sort();

// F29-R8: checks an edited trip — { name, days, legs: [{ mode, line, from, to, departs, arrives }] } — and returns
// the errors, each { field, text }, in the order of the form; [] when it can be saved. Correct: known stops, legs that
// follow one another in place and time, and, for a leg the timetable knows (same line from the same stop), its time
// and its days (E7). Plausible: a name, at least one day, a line that looks like one, no leg or wait too long.
export function validateTrip(draft, { timetable, stations, modes, messages }) {
  const errors = [];
  const add = (field, key, values = {}) => errors.push({ field, text: fill(messages[key], values) });
  const name = draft.name.trim();
  if (!name) add('name', 'nameEmpty');
  else if (name.length > EDIT_LIMITS.nameMax) add('name', 'nameLong', { max: EDIT_LIMITS.nameMax });
  if (!draft.days.length) add('days', 'pickDays');
  if (!draft.legs.length) add('legs', 'legsEmpty');

  const timetableLegs = timetable.flatMap(o => o.legs);
  draft.legs.forEach((leg, i) => {
    const n = i + 1;
    const f = key => `legs.${i}.${key}`;
    const v = { n, ...leg };
    if (!modes.includes(leg.mode)) add(f('mode'), 'modeUnknown', v);
    if (!leg.line.trim()) add(f('line'), 'lineEmpty', v);
    else if (!LINE.test(leg.line.trim())) add(f('line'), 'lineFormat', v);
    for (const key of ['from', 'to']) {
      if (!leg[key].trim()) add(f(key), 'stationEmpty', v);
      else if (!stations.includes(leg[key])) add(f(key), 'stationUnknown', { n, station: leg[key] });
    }
    if (leg.from && leg.from === leg.to) add(f('to'), 'sameStations', v);
    if (!leg.departs || !leg.arrives) {
      add(f(leg.departs ? 'arrives' : 'departs'), 'timeMissing', v);
      return;
    }
    const length = toMinutes(leg.arrives) - toMinutes(leg.departs);
    if (length <= 0) add(f('arrives'), 'timeOrder', v);
    else if (length > EDIT_LIMITS.legMax) add(f('arrives'), 'legTooLong', { n, minutes: length, max: EDIT_LIMITS.legMax });

    const prev = draft.legs[i - 1];
    if (prev?.to && leg.from && prev.to !== leg.from) add(f('from'), 'notConnected', { n, from: leg.from, prev: prev.to });
    if (prev?.arrives) {
      const wait = toMinutes(leg.departs) - toMinutes(prev.arrives);
      if (wait < 0) add(f('departs'), 'changeTooEarly', { n, departs: leg.departs, prevArrives: prev.arrives });
      else if (wait > EDIT_LIMITS.waitMax) add(f('departs'), 'waitTooLong', { n, minutes: wait, max: EDIT_LIMITS.waitMax });
    }

    // The timetable knows this line from this stop: the time must be one of its runs, on every day chosen.
    const sameLine = timetableLegs.filter(t => t.line === leg.line.trim() && t.from === leg.from);
    if (!sameLine.length) return;
    const run = sameLine.find(t => t.departs === leg.departs);
    if (!run) {
      add(f('departs'), 'notInTimetable', { ...v, times: [...new Set(sameLine.map(t => t.departs))].sort().join(', ') });
      return;
    }
    const day = draft.days.find(d => !run.days.includes(d));
    if (day) add('days', 'notRunning', { ...leg, day });
  });
  return errors;
}
export const legText = leg => `${leg.mode} ${leg.line} · ${leg.from} → ${leg.to} · ${leg.departs}–${leg.arrives}`;
