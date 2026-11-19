// F29 · My usual trip — Research/Specifications/PromptSpec-F29-SettingMyUsualTrip.md.
// F29 knows the trip; F2 and F4 speak. Pure: no DOM, no fetch. Times are "HH:MM", days are the names in
// usual-trip-texts.json "weekdays".
import { toMinutes } from '../scenario-player.js';

const WEEK = 7 * 1440;
const weekMinutes = (weekdays, day, time) => weekdays.indexOf(day) * 1440 + toMinutes(time ?? '00:00');

// F29-R13: paused from `pause.from` until `pause.until` ({ day, time }); it may run over the end of the week.
export function isPaused(pause, day, time, weekdays) {
  if (!pause) return false;
  const from = weekMinutes(weekdays, pause.from.day, pause.from.time);
  const length = (weekMinutes(weekdays, pause.until.day, pause.until.time) - from + WEEK) % WEEK;
  return (weekMinutes(weekdays, day, time) - from + WEEK) % WEEK < length;
}

// F29-R9, R10, R13: F2 and F4 may speak only with warnings on and the product not paused.
// With no F29 data (E2 of P0), F2 and F4 are not held back.
export function canWarn(state) {
  const settings = state.usualTrips?.settings;
  if (!settings || !state.usualTripTexts) return true;
  return settings.warnings && !isPaused(settings.pause, state.day, state.time, state.usualTripTexts.labels.weekdays);
}

const isFollowed = trip => trip.status === 'learned' || trip.status === 'set-by-hand';

// F29-R9: the trips in use now — on their day, from `watchBeforeMinutes` before the first leg to the last arrival.
// E1: with tracking on, a rider still at the starting point after the departure is not travelling today.
// F29-R12, E14: a trip the rider said "I'm on board" for is in use that day; off its hours, until taken back.
export function tripsInUse({ trips, settings, onBoard }, { day, time, stayedAt }) {
  if (!time) return [];
  const now = toMinutes(time);
  return trips.filter(isFollowed).filter(trip => {
    const start = toMinutes(trip.legs[0].departs);
    const end = toMinutes(trip.legs.at(-1).arrives);
    const aboard = onBoard?.tripId === trip.id && onBoard.day === day;
    if (aboard && (onBoard.offHours || now <= end)) return true;
    if (!trip.days.includes(day) || now < start - settings.watchBeforeMinutes || now > end) return false;
    return !(settings.tracking && stayedAt === trip.from && now > start);
  });
}

// F29-R12: where the rider is, by the timetable: the leg running now, or the next one.
export const currentLeg = (trip, time) =>
  trip.legs.find(leg => toMinutes(time) <= toMinutes(leg.arrives)) ?? trip.legs.at(-1);

const sameLegs = (a, b) => a.length === b.length && a.every((leg, i) => leg.line === b[i].line && leg.departs === b[i].departs);
export const tripKey = trip => `${trip.from}|${trip.to}|${trip.legs.map(l => `${l.line}@${l.departs}`).join('+')}|${trip.days.join(',')}`;

// F29-R3, R5: noted trips that repeat (same start, destination and direction, hour within `hourSpreadMinutes`)
// at least `repeatsForProposal` times make a proposal. Not counted: incomplete trips (E2) and trips taken from
// an F4 list or on F2's Cadorna move (E4). No proposal for a trip already followed, or refused (F29-R4).
// A proposal for a start and destination already followed carries `replaces` (drift, F29-R5; E6).
export function findProposal({ noted, trips, refused, settings }, weekdays) {
  const groups = [];
  for (const trip of noted.filter(n => !n.incomplete && !n.viaAlternative && n.legs?.length)) {
    const group = groups.find(g => g.from === trip.from && g.to === trip.to
      && Math.abs(toMinutes(g.items[0].departs) - toMinutes(trip.departs)) <= settings.hourSpreadMinutes);
    if (group) group.items.push(trip);
    else groups.push({ from: trip.from, to: trip.to, items: [trip] });
  }
  for (const { from, to, items } of groups) {
    if (items.length < settings.repeatsForProposal) continue;
    const latest = items.at(-1);
    const days = weekdays.filter(day => items.some(item => item.day === day));
    const candidate = { from, to, days, hourKind: 'departure', hour: latest.departs, legs: latest.legs };
    const key = tripKey(candidate);
    if (refused.includes(key)) continue;
    const followed = trips.filter(isFollowed);
    if (followed.some(t => t.from === from && t.to === to && sameLegs(t.legs, candidate.legs) && t.days.join() === days.join())) continue;
    const replaces = followed.find(t => t.from === from && t.to === to)?.id ?? null;
    return { ...candidate, key, replaces };
  }
  return null;
}

// F29-R7: the trips that leave (or arrive) at exactly the hour given, with a leg running on at least one of the
// days (E7 then names the days a leg misses). At most `listSize` are shown. An empty list is E17.
export function searchTrips(timetable, { from, to, days, hourKind, hour }, listSize) {
  return timetable
    .filter(o => o.from === from && o.to === to && (hourKind === 'arrival' ? o.arrives : o.departs) === hour)
    .filter(o => o.legs.every(leg => days.some(day => leg.days.includes(day))))
    .slice(0, listSize);
}

// E7: the first leg that does not run on one of the days given, or null.
export function missingDay(option, days) {
  for (const leg of option.legs) {
    const day = days.find(d => !leg.days.includes(d));
    if (day) return { leg, day };
  }
  return null;
}

// One line to show the trip back (F29-R4, R7): days · each leg with its mode and time · destination.
export function tripLine(trip) {
  const legs = trip.legs.map(l => `${l.mode} ${l.line} ${l.departs} da ${l.from}`).join(', ');
  return `${trip.days.join(', ')} · ${legs} · ${trip.to}`;
}

export const tripName = trip => `${trip.from} → ${trip.to}`;
export const legText = leg => `${leg.mode} ${leg.line} · ${leg.from} → ${leg.to} · ${leg.departs}–${leg.arrives}`;
