// F2 · Connection check — Requirements (F2-R1 to F2-R10) and Edge cases (E1 to E8)
// of Research/Specifications/PromptSpec-F2-ConnectionCheck.md.
// Pure: same connection data, live state and previous state give the same result. No DOM, no fetch.
import { toMinutes, toTime } from '../scenario-player.js';

export const fill = (template, values) =>
  template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');

// What the rider was last told, kept in the store: 'followed' (nothing), 'unknown' (E1),
// 'move' (stay on to Cadorna, F2-R5 to F2-R8) or 'no-move' (no alternative, E4).
const WARNED = ['move', 'no-move'];
const RISK_MESSAGE = { lost: 'lost', tight: 'tight', crowding: 'crowding', walk: 'walk' };

// connection: data/connection.json · live: where the rider is and the trains' state · prevKey: what was last told.
export function checkConnection(connection, live, prevKey = null) {
  const { trip, messages } = connection;
  const quiet = outcome => ({ outcome, notify: false, key: prevKey, message: null, ways: null, waysHome: null });

  if (!live || live.position === 'idle') return quiet('idle');
  if (live.onUsualTrip === false) return quiet('not-usual'); // F2-R1, E8: not the usual trip home
  // F2-R9, E3, E7: past the decision point nothing is sent, and a suggestion not yet sent is dropped.
  if (live.position !== 'on-metro') return quiet('ended');

  const values = {
    connection: trip.connectionName, time: trip.connectionTime, change: trip.changeStation,
    otherName: trip.otherName, other: trip.otherStation, otherTime: trip.otherTime,
    destination: trip.destination, problem: live.walkProblem
  };
  // F2-R5: the move is given unless the train from Cadorna is announced as not running (E4).
  const otherState = live.otherRunsAsPlanned === false ? 'not-as-planned'
    : live.otherRunsAsPlanned === true ? 'on-time' : 'unknown';
  const hasMove = otherState !== 'not-as-planned';

  let outcome;
  let delay = 0;
  if (live.connectionDeparture == null || live.sourcesAgree === false) {
    outcome = 'unknown'; // E1: the passante's time is missing or disagrees with the board.
  } else {
    const departure = toMinutes(live.connectionDeparture);
    // E2: with the position unknown, the metro's scheduled time at the change is used.
    const metro = toMinutes(live.metroArrivalAtChange ?? trip.metroTimeAtChange);
    const margin = departure - (metro + trip.walkMinutes);
    const marginWithProblem = margin - (live.slowerWalkMinutes ?? 0);
    delay = departure - toMinutes(trip.connectionTime);
    if (margin < 0) outcome = 'lost'; // F2-R2, F2-R3
    else if (live.slowerWalkMinutes > 0 && marginWithProblem < trip.tightMarginMinutes) outcome = 'walk'; // F2-R8
    else if (margin < trip.tightMarginMinutes) outcome = 'tight'; // F2-R6
    else if (live.passanteOvercrowded) outcome = 'crowding'; // F2-R7
    else outcome = 'holds'; // F2-R4
  }
  values.delay = delay;

  const usualState = outcome === 'holds' ? (delay > 0 ? 'delayed' : 'on-time') : outcome;
  const warned = WARNED.includes(prevKey);
  const view = suggested => ({
    ways: ways(trip, usualState, otherState, delay, suggested),
    waysHome: null
  });

  if (outcome === 'holds') {
    // F2-R4: nothing. E5: after a warning, the rider is told once that the 17:39 can be caught again.
    return { outcome, delay, notify: warned, key: 'followed', message: warned ? fill(messages.inTimeAgain, values) : null, ...view(false) };
  }

  if (outcome === 'unknown') {
    // E1 → *unknown*, with no move. Once a move is suggested it stands: no new message.
    if (warned) return { outcome, delay, notify: false, key: prevKey, message: null, ...view(prevKey === 'move') };
    return { outcome, delay, notify: prevKey !== 'unknown', key: 'unknown', message: fill(messages.unknown, values), ...view(false) };
  }

  // F2-R2 to F2-R8: the warning and the move. E4: no alternative, the list of trips instead.
  // E6: a worse delay does not change the key, so no new message; a change of the Cadorna train does (X4).
  const key = hasMove ? 'move' : 'no-move';
  const notify = key !== prevKey;
  const tail = hasMove ? fill(messages.move, values) : fill(messages.noMove, values);
  const message = (warned && notify ? messages.update : '') + fill(messages[RISK_MESSAGE[outcome]], values) + ' ' + tail;
  const waysHome = hasMove ? null : [...trip.waysHome].sort((a, b) => toMinutes(a.arrival) - toMinutes(b.arrival));

  return { outcome, delay, notify, key, message, ways: ways(trip, usualState, otherState, delay, hasMove), waysHome };
}

// F2-R5 · the rider stays on the metro to the other station: today's legs of the trip home become the metro to there
// (it reaches it `metroMinutesToOther` after the change), then the other train. The legs before the metro stay.
// legs: the trip's own legs · live: the metro's arrival at the change, when known. Null when no leg ends at the change.
export function runViaOther(legs, { trip }, live) {
  const index = legs.findIndex(leg => leg.to === trip.changeStation);
  if (index < 0) return null;
  const { status, delayMinutes, ...metro } = legs[index]; // the change it was at risk for is no longer taken
  const atChange = toMinutes(live?.metroArrivalAtChange ?? trip.metroTimeAtChange);
  return [
    ...legs.slice(0, index),
    { ...metro, to: trip.otherStation, arrives: toTime(atChange + trip.metroMinutesToOther) },
    { mode: 'Treno', line: trip.otherLine, from: trip.otherFrom, to: trip.destination, departs: trip.otherTime, arrives: trip.otherArrival, realTime: true }
  ];
}

// The two ways side by side, each with its state and its arrival at the destination (null when not known). The usual
// connection lost: the arrival with the next one (`next`, its departure).
function ways(trip, usualState, otherState, delay, otherSuggested) {
  return [
    { id: 'usual', name: trip.connectionName, line: trip.connectionLine, time: trip.connectionTime, station: trip.changeStation, state: usualState, delay, suggested: false,
      ...usualArrival(trip, usualState, delay) },
    { id: 'other', name: trip.otherName, line: trip.otherLine, time: trip.otherTime, station: trip.otherStation, state: otherState, delay: 0, suggested: otherSuggested,
      arrival: otherState === 'not-as-planned' ? null : trip.otherArrival }
  ];
}

function usualArrival(trip, state, delay) {
  if (state === 'unknown') return { arrival: null };
  if (state === 'lost') return { arrival: trip.nextConnectionArrival, next: trip.nextConnectionTime };
  return { arrival: toTime(toMinutes(trip.connectionArrival) + delay) };
}
