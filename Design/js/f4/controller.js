// Joins the F4 logic to the store: whenever the disruption, where the commuter is or the simulated time changes,
// the list of trips is worked out again; a new warning becomes a notification, "without the rider having to look" (F4-R1 to F4-R6).
// F4-R11 (one voice with F2) needs no check here: the F4 trip of data/other-ways.json (Garibaldi → Lissone) never uses the
// passante at Porta Venezia, and the full demos (F29 + F2 + F4) bring their own F4 trip from Cadorna, reached only once F2 is over.
import { subscribe, set, addNotification } from '../store.js';
import { checkOtherWays } from './other-way-check.js';
import { canWarn } from '../f29/usual-trip.js';

export function checkDisruption(state) {
  return checkOtherWays(
    { data: state.otherWays, texts: state.otherWaysTexts },
    state.disruptionLive, state.time, state.disruptionCheck.lastTold
  );
}

subscribe(state => {
  if (!state.otherWays || !state.otherWaysTexts) return; // E2: a data file is missing.
  if (!canWarn(state)) return; // F29-R10, R13: silent; lastTold stays, so it speaks at once when warnings come back (E11, E15).
  const result = checkDisruption(state);
  if (result.key === state.disruptionCheck.lastTold) return; // Nothing new: also ends the loop after the writes below.
  set('disruptionCheck.lastTold', result.key);
  if (result.notify) addNotification({ at: state.time, text: result.message, href: '#other-ways' });
});
