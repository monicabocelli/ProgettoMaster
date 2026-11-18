// Joins the F29 logic to the store: whenever the trip in use, its live state or the simulated time changes,
// the usual trip is checked again; a new warning that names the backup becomes a notification (P29.3).
import { subscribe, set, addNotification } from '../store.js';
import { checkUsualTrip } from './usual-trip-check.js';

export function tripInUse(state) {
  return state.usualTrips?.trips.find(trip => trip.id === state.tripLive.tripId) ?? null;
}

export function checkTripInUse(state) {
  return checkUsualTrip(
    { trip: tripInUse(state), texts: state.usualTripTexts, settings: state.usualTrips.settings },
    state.tripLive, state.time, state.usualTripCheck.lastTold
  );
}

subscribe(state => {
  if (!state.usualTrips || !state.usualTripTexts) return; // E2: a data file is missing.
  const result = checkTripInUse(state);
  if (result.key === state.usualTripCheck.lastTold) return; // Nothing new: also ends the loop after the writes below.
  set('usualTripCheck.lastTold', result.key);
  if (result.notify) addNotification({ at: state.time, text: result.message, href: '#home' });
});
