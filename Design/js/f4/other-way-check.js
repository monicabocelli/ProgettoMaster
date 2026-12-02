// F4 · Other way home during a disruption — Requirements (F4-R1 to F4-R11) and Edge cases (E1 to E12)
// of Research/Specifications/PromptSpec-F4-OtherWayHomeDuringADisruption.md. Pure: no DOM, no fetch.
import { toMinutes, toTime } from '../scenario-player.js';
import { fill } from '../f2/connection-check.js';

const USUAL_TRAIN_KINDS = ['cancelled', 'late', 'missed']; // F4-R2 to F4-R4; F4-R1 is a fault on the line.

// Fastest first by arrival (= duration from now, waiting included); ties by fewer changes (E11);
// unknown times last (E1); the usual trip not available today at the very bottom (E10).
const rank = trip => (trip.unavailable ? 2 : trip.arrival == null ? 1 : 0);
const byDuration = (a, b) => rank(a) - rank(b)
  || (rank(a) === 0 ? toMinutes(a.arrival) - toMinutes(b.arrival) : 0)
  || a.changes - b.changes;

// The rider's choice from the list: today's legs of the trip home, from the way's start on, become that way: one leg
// per mode of info.legs (its line, first and last stop, times moved to today's departure; the last arrives at today's
// arrival). legs: today's legs · way: an entry of view.list. Null when no leg leaves from the way's start
// or the way has no time today (the card then stays as it was).
export function runViaWay(legs, way, destination) {
  const index = legs.findIndex(leg => leg.from === way.from);
  if (index < 0 || !way.departure || !way.arrival) return null;
  return [...legs.slice(0, index), ...wayLegs(way, destination)];
}

function wayLegs(way, destination) {
  const parts = way.info?.legs;
  if (!parts?.length || parts.some(p => p.stops.some(s => !s.time))) {
    // shortcut: no stops with times in the data → one leg named after the whole way; add info.legs to split it.
    return [{ mode: capital(way.mode), line: way.line, from: way.from, to: destination, departs: way.departure, arrives: way.arrival, realTime: true }];
  }
  const shift = toMinutes(way.departure) - toMinutes(parts[0].stops[0].time);
  const moved = time => toTime(toMinutes(time) + shift);
  return parts.map((p, i) => ({
    mode: capital(p.mode),
    line: p.line === p.mode ? '' : p.line, // "bus" with no number: the mode says it all
    from: p.stops[0].name,
    to: p.stops.at(-1).name,
    departs: moved(p.stops[0].time),
    arrives: i === parts.length - 1 ? way.arrival : moved(p.stops.at(-1).time),
    realTime: true
  }));
}

const capital = text => text.charAt(0).toUpperCase() + text.slice(1);

// A way's modes and lines, paired in order: mode "metro + treno", line "M2 + S1" → metro M2, treno S1.
// A line that only repeats its mode ("bus") is dropped. Counts that differ: the two kept whole.
function wayParts({ mode, line }) {
  const modes = mode.split(' + ');
  const lines = line.split(' + ');
  if (modes.length !== lines.length) return [{ mode, line }];
  return modes.map((m, i) => ({ mode: m, line: lines[i] === m ? null : lines[i] }));
}

// The name of a way as said to the rider: "metro M2 + treno S1", "treno R", "metro M2 + treno S5 + bus".
export const wayName = way => wayParts(way).map(p => [p.mode, p.line].filter(Boolean).join(' ')).join(' + ');

const readKey = key => { try { return key ? JSON.parse(key) : null; } catch { return null; } };

// data: data/other-ways.json · texts: data/other-ways-texts.json · live: the scenario · now: "HH:MM" · prevKey: last told.
export function checkOtherWays({ data, texts }, live, now, prevKey = null) {
  const prev = readKey(prevKey);
  const quiet = (outcome, key = prevKey) => ({ outcome, notify: false, key, message: null, view: null });
  if (!live || live.where === 'idle') return quiet('idle');
  if (live.where === 'arrived') return quiet('ended'); // *closed*

  const { trip, trips, settings } = data;
  const { usual } = trip;
  const m = texts.messages;
  const d = live.disruption ?? null;
  // F4-R3, F4-R10, E5: a delay under the threshold is no disruption. E9: on another train, nothing about the usual train.
  const disrupted = d && !(d.kind === 'late' && d.delay < settings.delayThresholdMinutes)
    && !(live.onAnotherTrain && USUAL_TRAIN_KINDS.includes(d.kind));

  const usualValues = { mode: usual.mode, line: usual.line, time: usual.departure, from: usual.from, destination: trip.destination };
  if (!disrupted) {
    // F4-R10: nothing while the usual trip runs. E5: after a warning, it is told once that the trip runs again.
    const warned = Boolean(prev);
    return { outcome: 'in-use', notify: warned, key: null, message: warned ? fill(m.runsAgain, usualValues) : null, view: null };
  }

  // Where the rider is (E2: with the position unknown, the stop of the timetable, said as such).
  const index = Math.max(0, trip.stops.indexOf(live.stop));
  const onTrain = live.where === 'on-train';
  const positionKnown = live.positionKnown !== false;
  const reachable = stop => {
    const i = trip.stops.indexOf(stop);
    return onTrain ? i > index : i >= index; // F4-R7: the trips from the stop just left are dropped.
  };
  const stillLeaves = t => t.departure == null || !now || toMinutes(t.departure) >= toMinutes(now);
  const disruptedService = d.kind === 'fault' ? trip.lineService : usual.service;
  const notRunning = live.notRunning ?? [];

  // F4-R8: no other trip uses the disrupted service. E6: a trip that stops running is left out.
  const others = trips
    .filter(t => reachable(t.from) && stillLeaves(t) && !notRunning.includes(t.id) && !t.uses.includes(disruptedService))
    .map(t => ({ ...t, usual: false }))
    .sort(byDuration)
    .slice(0, settings.otherTrips);

  // F4-R5: the usual trip is always in the list — waiting for the line, late, or its next run.
  const usualEntry = { ...usual, usual: true, state: d.kind };
  if (d.kind === 'fault') Object.assign(usualEntry, { arrival: null, state: 'waiting' });
  else if (d.kind === 'late') Object.assign(usualEntry, {
    departure: toTime(toMinutes(usual.departure) + d.delay), arrival: toTime(toMinutes(usual.arrival) + d.delay)
  });
  else if (usual.nextRun) Object.assign(usualEntry, usual.nextRun);
  else Object.assign(usualEntry, { arrival: null, unavailable: true }); // E10

  const list = [...others, usualEntry].sort(byDuration)
    .map(t => ({ ...t, minutes: t.arrival && now ? toMinutes(t.arrival) - toMinutes(now) : null }));
  const timesUnknown = list.some(t => t.arrival == null && !t.unavailable && t.state !== 'waiting') || list.some(t => t.uncertain);

  // F4-R6: the last stop ahead from which a trip of the list starts with a bus. Given when it is the next stop.
  const busStops = onTrain && positionKnown ? list.filter(t => t.startsWithBus && reachable(t.from)) : [];
  const lastBus = busStops.sort((a, b) => trip.stops.indexOf(b.from) - trip.stops.indexOf(a.from))[0] ?? null;
  const lastStop = lastBus ? { stop: lastBus.from, way: lastBus } : null;
  const lastStopGiven = lastStop && trip.stops.indexOf(lastStop.stop) === index + 1 ? lastStop : null;

  // What to say, and whether it is new (X15: the same warning once; E6: a new one when the delay changes by the margin).
  const toldDelay = prev?.kind === 'late' && d.kind === 'late'
    && Math.abs(d.delay - prev.delay) <= settings.newWarningMarginMinutes ? prev.delay : d.delay ?? null;
  const gone = notRunning.filter(id => !(prev?.gone ?? []).includes(id));
  const key = JSON.stringify({
    kind: d.kind, delay: toldDelay, gone: notRunning,
    last: lastStopGiven ? `${lastStopGiven.stop}|${lastStopGiven.way.id}` : ''
  });
  const next = JSON.parse(key);
  const warningIsNew = !prev || prev.kind !== d.kind || prev.delay !== next.delay || gone.length > 0;
  const lastStopIsNew = next.last !== '' && next.last !== prev?.last; // E7: passing the stop is not news.

  const parts = [];
  if (warningIsNew) {
    parts.push(fill(m[d.kind], { ...usualValues, delay: d.delay, ...(d.kind === 'fault' && { line: trip.line }) }));
    for (const id of gone) {
      const t = trips.find(x => x.id === id);
      if (t) parts.push(fill(t.departure ? m.gone : m.goneTimeUnknown, { name: wayName(t), time: t.departure })); // E1: a way with no known time
    }
    if (!positionKnown) parts.push(fill(m.positionUnknown, { stop: live.stop }));
    const first = list[0];
    if (first.usual && rank(first) === 0) parts.push(fill(m.fastestUsual, first));
    else if (rank(first) === 0) parts.push(fill(m.fastest, { ...first, name: wayName(first) }));
    if (others.length === 0) parts.push(m.noOthers); // E4
    else if (others.length < settings.otherTrips) parts.push(others.length === 1 ? m.oneOther : fill(m.fewOthers, { count: others.length }));
    if (timesUnknown) parts.push(m.timesMayBeOld); // E1
  }
  if (lastStopIsNew) {
    const { stop, way } = lastStopGiven;
    parts.push(fill(way.departure ? m.getOff : m.getOffTimeUnknown, { stop, home: trip.destination, line: way.line, time: way.departure }));
  }
  const notify = parts.length > 0;
  const message = notify ? (prev && warningIsNew ? m.update : '') + parts.join(' ') : null;

  return {
    outcome: others.length === 0 ? 'usual-only' : 'warned',
    notify, key, message,
    view: { onTrain, where: live.where, stop: live.stop, positionKnown, kind: d.kind, delay: d.delay, list, others: others.length, timesUnknown, lastStop }
  };
}
