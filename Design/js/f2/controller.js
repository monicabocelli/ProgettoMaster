// Joins the F2 logic to the store: whenever the connection data or the live state changes,
// the connection is checked again; a new warning becomes a notification (P2.1, P2.4).
import { subscribe, set, addNotification } from '../store.js';
import { checkConnection } from './connection-check.js';
import { canWarn } from '../f29/usual-trip.js';

subscribe(state => {
  if (!state.connection) return; // E2: data/connection.json missing.
  if (!canWarn(state)) return; // F29-R10, R13: silent; lastTold stays, so it speaks at once when warnings come back (E11, E15).
  const { lastTold } = state.connectionCheck;
  const result = checkConnection(state.connection, state.connectionLive, lastTold);
  if (result.key === lastTold) return; // Nothing new for the trip: this also ends the loop after the writes below.
  set('connectionCheck.lastTold', result.key);
  if (result.notify) addNotification({ at: state.time, text: result.message, href: '#connection' });
});
