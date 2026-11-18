// F2 · Connection check — section 7 (Logic) and section 9 (Exceptions) of Research/PromptSpecs/Spec-F2-ConnectionCheck.md.
// Pure: same connection data, live state and previous warning give the same result. No DOM, no fetch.
import { toMinutes } from '../scenario-player.js';

export const fill = (template, values) =>
  template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');

const MESSAGE_FOR = { lost: 'lost', 'too-late': 'tooLate', 'at-risk': 'atRisk', unknown: 'unknown' };

// connection: data/connection.json · live: where the commuter is and the trains' state · prevKey: what was last told.
export function checkConnection(connection, live, prevKey = null) {
  const { trip, messages } = connection;

  // Rule 9: the behaviour runs only while the commuter is on the metro, before the station where they change.
  if (!live || live.position !== 'on-metro') {
    return { outcome: !live || live.position === 'idle' ? 'idle' : 'ended', notify: false, key: prevKey, message: null, ways: null };
  }

  const values = {
    connection: trip.connectionName, time: trip.connectionTime, change: trip.changeStation,
    otherName: trip.otherName, other: trip.otherStation, otherTime: trip.otherTime, until: trip.changeStation
  };
  const otherState = live.otherRunsAsPlanned === true ? 'on-time'
    : live.otherRunsAsPlanned === false ? 'not-as-planned' : 'unknown';

  let outcome;
  let delay = 0;
  if (live.connectionDeparture == null) {
    outcome = 'unknown'; // Section 9: information missing.
  } else {
    const departure = toMinutes(live.connectionDeparture);
    const reach = toMinutes(live.metroArrivalAtChange) + trip.walkMinutes;
    delay = departure - toMinutes(trip.connectionTime);
    values.delay = delay;
    if (reach > departure) outcome = 'lost'; // Rule 2
    else if (delay >= trip.delayRuleMinutes) outcome = 'too-late'; // Rule 3
    else if ((live.slowerWalkMinutes ?? 0) > 0 && reach + live.slowerWalkMinutes > departure) outcome = 'at-risk'; // Rule 4
    else outcome = 'holds'; // Rule 1
  }

  const warned = prevKey !== null && prevKey !== 'holds';
  const usualState = outcome === 'holds' ? (delay > 0 ? 'delayed' : 'on-time') : outcome;

  if (outcome === 'holds') {
    // Rule 1: silent. Rule 7: after a warning, say once that the commuter can get off as usual.
    return {
      outcome, delay, notify: warned, key: warned ? 'holds' : prevKey,
      message: warned ? fill(messages.inTimeAgain, values) : null,
      ways: ways(trip, usualState, otherState, delay, false, true)
    };
  }

  // Rule 5: suggest the other station only if its train runs as planned. Rule 6: otherwise say both, suggest nothing.
  // Information missing (section 9): the other train is named as the known choice, not suggested.
  const suggested = outcome !== 'unknown' && otherState === 'on-time';
  const tail = otherState === 'on-time'
    ? fill(outcome === 'unknown' ? messages.otherKnown : messages.suggest, values)
    : fill(otherState === 'not-as-planned' ? messages.otherNotPlanned : messages.otherUnknown, values);

  // Section 6: silent when already told and nothing changed for the trip. Rule 8: a change of the other train is told once.
  const key = `${outcome}|${otherState}`;
  const notify = key !== prevKey;
  const message = (warned && notify ? messages.update : '') + fill(messages[MESSAGE_FOR[outcome]], values) + ' ' + tail;

  return { outcome, delay, notify, key, message, ways: ways(trip, usualState, otherState, delay, suggested, false) };
}

// P2.2: the two ways side by side, each with its state.
function ways(trip, usualState, otherState, delay, otherSuggested, usualSuggested) {
  return [
    { id: 'usual', name: trip.connectionName, time: trip.connectionTime, station: trip.changeStation, state: usualState, delay, suggested: usualSuggested },
    { id: 'other', name: trip.otherName, time: trip.otherTime, station: trip.otherStation, state: otherState, delay: 0, suggested: otherSuggested }
  ];
}
