// Joins the F4 logic to the store: whenever the disruption, where the commuter is or the simulated time changes,
// the other ways home are checked again; a new message becomes a notification (P4.1, P4.2).
import { subscribe, set, addNotification } from '../store.js';
import { checkOtherWays } from './other-way-check.js';

export function checkDisruption(state) {
  return checkOtherWays(
    { data: state.otherWays, texts: state.otherWaysTexts },
    state.disruptionLive, state.time, state.disruptionCheck.lastTold
  );
}

subscribe(state => {
  if (!state.otherWays || !state.otherWaysTexts) return; // E2: a data file is missing.
  const result = checkDisruption(state);
  if (result.key === state.disruptionCheck.lastTold) return; // Nothing new: also ends the loop after the writes below.
  set('disruptionCheck.lastTold', result.key);
  if (result.notify) addNotification({ at: state.time, text: result.message, href: '#other-ways' });
});
