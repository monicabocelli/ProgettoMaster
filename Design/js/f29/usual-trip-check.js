// F29 · My usual trip, with its backups — sections 6 (When it acts), 7 (Logic) and 9 (Exceptions)
// of Research/PromptSpecs/Spec-F29-MyUsualTripWithItsBackups.md. Pure: no DOM, no fetch.
import { toMinutes } from '../scenario-player.js';
import { fill } from '../f2/connection-check.js';

const BEFORE_LEAVING = ['home', 'office'];
const PROBLEM_MESSAGE = { late: 'late', cancelled: 'cancelled', 'stopped-short': 'stoppedShort', 'connection-lost': 'connectionLost' };

// trip: one trip of data/usual-trips.json (or null) · texts: data/usual-trip-texts.json · settings: usual-trips "settings"
// live: the scenario state of the trip · now: simulated time "HH:MM" · prevKey: what the commuter was last told.
export function checkUsualTrip({ trip, texts, settings }, live, now, prevKey = null) {
  const quiet = outcome => ({ outcome, notify: false, key: prevKey, message: null, card: null });

  if (!trip) return quiet('no-trip'); // 7.1
  if (!live || live.where === 'idle') return quiet('idle');
  if (!live.travelDay) return quiet('day-off'); // 6, 9: a day the commuter does not travel
  if (live.where === 'arrived') return quiet('ended'); // 7.10

  const backup = trip.backup?.enabled ? trip.backup : null;
  const usual = live.usualTrain ?? {};
  const backupRuns = Boolean(backup) && live.backup?.runs === true;
  const backupAvailable = backupRuns && !live.passedLastPoint; // 7.9: not past its last point
  const next = live.nextWayOn ?? null;
  const values = {
    train: trip.usualTrain.name, time: trip.usualTrain.time, from: trip.usualTrain.from, destination: trip.destination,
    delay: usual.delay ?? 0, stoppedAt: usual.stoppedShortAt,
    backupAction: backup?.action, lastPoint: backup?.lastPoint,
    backupTrain: backup?.train.name, backupTime: backup?.train.time, backupFrom: backup?.train.from,
    nextName: next?.name, nextTime: next?.time, nextFrom: next?.from
  };

  let outcome;
  if (live.stateKnown === false) outcome = 'unknown'; // 9: information missing
  else if (live.sourcesAgree === false) outcome = 'uncertain'; // 9: sources disagree
  else if (usual.cancelled) outcome = 'cancelled'; // 7.3
  else if (usual.stoppedShortAt) outcome = 'stopped-short'; // 7.3
  else if (live.connectionLost) outcome = 'connection-lost'; // 7.4
  else if ((usual.delay ?? 0) >= trip.delayRuleMinutes) outcome = 'late'; // 7.2
  else outcome = 'fine'; // 7.6: on time, or late below the commuter's own rule

  const card = makeCard({ trip, texts, backup, live, outcome, values, backupAvailable, next });

  // 6: before leaving, it acts only inside the warning window.
  if (BEFORE_LEAVING.includes(live.where) && now
    && toMinutes(now) < toMinutes(trip.leaveTime) - settings.warningWindowMinutes) {
    return { outcome: 'outside-window', notify: false, key: prevKey, message: null, card };
  }

  const m = texts.messages;
  const warned = prevKey !== null && prevKey !== 'fine';

  if (outcome === 'fine') {
    // 9 "The disruption ends": told once, and only before the last point of the backup.
    const notify = warned && !live.passedLastPoint;
    const message = notify ? m.update + fill(backup ? m.backToNormalLastPoint : m.backToNormal, values) : null;
    return { outcome, notify, key: warned ? 'fine' : prevKey, message, card };
  }

  // 7.7–7.8: a new warning only when the choice changes; 7.9: passing the last point is not news by itself.
  const key = `${outcome}|${backupAvailable}`;
  const notify = key !== prevKey && !(live.passedLastPoint && prevKey?.split('|')[0] === outcome);

  let message;
  if (outcome === 'unknown') {
    message = fill(m.unknown, values);
  } else if (outcome === 'uncertain') {
    message = fill(m.uncertain, values) + (backupRuns ? ` ${fill(m.backupOnTime, values)}` : '');
  } else if (backupAvailable) {
    message = `${fill(m[PROBLEM_MESSAGE[outcome]], values)} ${fill(m.takeBackup, values)}`; // 7.2–7.4
  } else {
    // 7.4–7.5: no backup to take — say why, then the next way on.
    const parts = [fill(m[PROBLEM_MESSAGE[outcome]], values)];
    if (backup && live.backup?.runs === false && !live.passedLastPoint) parts.push(fill(m.backupNotRunning, values));
    if (next) parts.push(fill(m.nextWayOn, values));
    message = parts.join(' ');
  }
  if (warned && notify) message = m.update + message;

  return { outcome, notify, key, message, card };
}

// P29.4: today's state of the trip — usual way, backup, and which one to take now.
function makeCard({ trip, texts, backup, live, outcome, values, backupAvailable, next }) {
  const { labels } = texts;
  const usualState = outcome === 'fine' ? (values.delay > 0 ? 'delayed' : 'on-time') : outcome;
  const backupState = !backup ? null
    : live.passedLastPoint ? 'passed'
      : live.backup?.runs === true ? 'on-time'
        : live.backup?.runs === false ? 'not-as-planned' : 'unknown';

  let take = null;
  if (outcome === 'fine') take = 'usual';
  else if (outcome === 'unknown') take = null;
  else if (backupAvailable) take = 'backup';
  else if (outcome === 'uncertain') take = 'usual';
  else if (next) take = 'next';

  const takeText = take === 'usual' ? labels.take.usual
    : take === 'backup' ? backup.action
      : take === 'next' ? fill(labels.take.next, values) : null;

  return {
    tripId: trip.id,
    tripName: trip.name,
    usual: { text: fill(labels.train, trip.usualTrain), state: usualState, label: fill(labels.states[usualState], values) },
    backup: backup ? { text: fill(labels.train, backup.train), state: backupState, label: fill(labels.states[backupState], values) } : null,
    take,
    takeText
  };
}
