// Joins the F29 logic to the store. F29 itself sends no warning about the trip (F2 and F4 do, js/f2 and js/f4);
// here: a movement becomes a noted trip only while tracking is on and not paused (F29-R2, X1, X18), repeats become
// a proposal (F29-R3, R5), and the pause ends at its hour (F29-R14).
import { getState, subscribe, set, setMany, addNotification } from '../store.js';
import { fill } from '../f2/connection-check.js';
import { isPaused, findProposal, tripLine, tripsInUse } from './usual-trip.js';

export const tripsInUseNow = state =>
  tripsInUse(state.usualTrips, { day: state.day, time: state.time, stayedAt: state.tripLive.stayedAt });

// F29-R4 (confirmed or changed), R7, R8: adds the trip, or puts it in place of `replaces`. Returns its id.
export function saveTrip(trip, replaces = null) {
  const { trips } = getState().usualTrips;
  const id = replaces ?? `trip-${Date.now()}`;
  const saved = { ...trip, id };
  delete saved.key;
  delete saved.replaces;
  set('usualTrips.trips', replaces ? trips.map(t => (t.id === replaces ? saved : t)) : [...trips, saved]);
  return id;
}

subscribe(state => {
  const data = state.usualTrips;
  const texts = state.usualTripTexts;
  if (!data || !texts) return; // E2: a data file is missing.
  const { weekdays } = texts.labels;
  const paused = isPaused(data.settings.pause, state.day, state.time, weekdays);

  // F29-R14: the pause is over. Tracking and warnings were never changed by it, so they are as before (E16).
  if (data.settings.pause && !paused) {
    set('usualTrips.settings.pause', null);
    addNotification({ at: state.time, text: texts.messages.pauseOver, href: '#my-trips' });
    return;
  }

  // F29-R2: each movement is looked at once; it is noted only with tracking on, not paused, and on public transport.
  const movement = state.movement;
  if (movement && movement.id !== state.usualTripCheck.lastMovement) {
    const keep = data.settings.tracking && !paused && movement.legs?.length > 0;
    setMany({
      'usualTripCheck.lastMovement': movement.id,
      ...(keep ? { 'usualTrips.noted': [...data.noted, movement] } : {})
    });
    return;
  }

  // F29-R3, R5: one proposal at a time, only while tracking is on and not paused.
  if (!data.settings.tracking || paused || data.proposal) return;
  const proposal = findProposal(data, weekdays);
  if (!proposal) return;
  set('usualTrips.proposal', proposal);
  addNotification({ at: state.time, text: fill(texts.messages.proposal, { line: tripLine(proposal) }), href: '#my-trips' });
});
