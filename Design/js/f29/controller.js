// Joins the F29 logic to the store. F29 itself sends no warning about the trip (F2 and F4 do, js/f2 and js/f4);
// here: a movement becomes a noted trip only while tracking is on (F29-R2, X1), repeats become
// a proposal (F29-R3, R5), and the timetable's own changes reach the saved trips (E8).
import { getState, subscribe, set, setMany, addNotification } from '../store.js';
import { fill } from '../f2/connection-check.js';
import { findProposal, tripLine, tripName, tripsFollowed, applyTimetableChange, retimeTrip } from './usual-trip.js';

export const tripsInUseNow = state => tripsFollowed(state);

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

  // Each trip stands alone, even two on the same day: the choices made in F2 and F4 belong to the trip in use
  // when they were made. A new day, or another trip in use, starts again as the trip is set; the rider may choose
  // otherwise this time. (Today's legs those choices changed already belong to that trip and day: forToday.)
  // A choice made before any trip was in use that day is kept for the first one.
  const check = state.usualTripCheck;
  const inUse = tripsInUseNow(state)[0]?.id ?? null;
  const newDay = check.day !== state.day;
  if (newDay || (inUse && inUse !== check.trip)) {
    setMany({
      'usualTripCheck.day': state.day,
      'usualTripCheck.trip': inUse,
      ...(newDay || check.trip ? { 'connectionCheck.choice': null, 'disruptionCheck.choice': null } : {})
    });
    return;
  }
  const { weekdays } = texts.labels;

  // "Parto ora" (state.leaveNow = { tripId }), from the trip page or a scenario step: today's run of that trip is
  // worked out again from now, on the same legs (retimeTrip); the saved trip does not change.
  const leave = state.leaveNow;
  if (leave) {
    const trip = data.trips.find(t => t.id === leave.tripId);
    const today = trip && { day: state.day, legs: retimeTrip(trip, state.time, { headways: data.settings.headwayMinutes }) };
    setMany({ leaveNow: null, ...(trip ? { 'usualTrips.trips': data.trips.map(t => (t === trip ? { ...t, today } : t)) } : {}) });
    return;
  }

  // E8: the timetable changed by itself (state.timetableChange, set by the scenario): the saved trips follow it,
  // and the rider is told the new time of each trip changed.
  const change = state.timetableChange;
  if (change) {
    const { timetable, trips, updated } = applyTimetableChange(state.timetable ?? [], data.trips, change);
    setMany({ timetableChange: null, timetable, 'usualTrips.trips': trips });
    updated.forEach(trip => {
      const leg = trip.legs.find(l => l.changedFrom === change.was && l.line === change.line);
      addNotification({ at: state.time, text: fill(texts.messages.timetableChanged, { ...leg, was: change.was, trip: tripName(trip) }), href: `#my-trips/${trip.id}` });
    });
    return;
  }

  // F29-R2: each movement is looked at once; it is noted only with tracking on and on public transport.
  const movement = state.movement;
  if (movement && movement.id !== state.usualTripCheck.lastMovement) {
    const keep = data.settings.tracking && movement.legs?.length > 0;
    setMany({
      'usualTripCheck.lastMovement': movement.id,
      ...(keep ? { 'usualTrips.noted': [...data.noted, movement] } : {})
    });
    return;
  }

  // F29-R3, R5: one proposal at a time, only while tracking is on.
  if (!data.settings.tracking || data.proposal) return;
  const proposal = findProposal(data, weekdays);
  if (!proposal) return;
  set('usualTrips.proposal', proposal);
  addNotification({ at: state.time, text: fill(texts.messages.proposal, { line: tripLine(proposal) }), href: '#my-trips' });
});
