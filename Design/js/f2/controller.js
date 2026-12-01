// Joins the F2 logic to the store: whenever the connection data or the live state changes,
// the connection is checked again; a new warning becomes a notification (P2.1, P2.4).
import { getState, subscribe, set, setMany, addNotification } from '../store.js';
import { checkConnection, runViaOther } from './connection-check.js';
import { canWarn, tripsFollowed } from '../f29/usual-trip.js';

// F2-R5 · the rider's choice after the move, from Verifica coincidenza: 'other' (stay on the metro to Cadorna) or
// 'usual' (get off at the change, as always). The trip in use going home follows it today (F29 "Il mio viaggio"):
// via the other station, or back to its own legs. The saved trip does not change.
export function chooseWay(choice) {
  const state = getState();
  const changes = { 'connectionCheck.choice': choice };
  const inUse = state.connection && tripsFollowed(state).find(t => t.to === state.connection.trip.destination);
  const trips = state.usualTrips?.trips;
  const saved = inUse && trips?.find(t => t.id === inUse.id);
  if (saved) {
    const legs = choice === 'other' ? runViaOther(saved.legs, state.connection, state.connectionLive) : null;
    // Only today's run set here is taken back: one from "Parto ora" stays.
    const { today, ...withoutToday } = saved;
    const next = legs ? { ...saved, today: { day: state.day, legs, via: 'other' } } : today?.via ? withoutToday : saved;
    if (next !== saved) changes['usualTrips.trips'] = trips.map(t => (t === saved ? next : t));
  }
  setMany(changes);
}

subscribe(state => {
  if (!state.connection) return; // E2: data/connection.json missing.
  if (!canWarn(state)) return; // F29-R10, R13: silent; lastTold stays, so it speaks at once when warnings come back (E11, E15).
  const { lastTold, choice } = state.connectionCheck;
  // After the move, with no choice made, where the rider is makes it: past the change, on to Cadorna; got off there,
  // the usual way. A choice the rider made stays.
  const settled = lastTold === 'move' && { 'past-change': 'other', 'got-off': 'usual' }[state.connectionLive?.position];
  if (settled && !choice) {
    chooseWay(settled);
    return;
  }
  const result = checkConnection(state.connection, state.connectionLive, lastTold);
  if (result.key === lastTold) return; // Nothing new for the trip: this also ends the loop after the writes below.
  set('connectionCheck.lastTold', result.key);
  if (result.notify) addNotification({ at: state.time, text: result.message, href: '#connection' });
});
