// F4 · Other way home during a disruption — sections 6 (When it acts), 7 (Logic) and 9 (Exceptions)
// of Research/PromptSpecs/Spec-F4-OtherWayHomeDuringADisruption.md. Pure: no DOM, no fetch.
// Not built, as marked ❌ in section 13: P4.3 (leaving out services that do not run) and P4.4 ("the usual way works again").
import { toMinutes } from '../scenario-player.js';
import { fill } from '../f2/connection-check.js';

// A way can still be taken if its departure is unknown (section 9: shown anyway) or not yet passed (7.5: its bus left).
const stillLeaves = (way, now) => way.departure == null || !now || toMinutes(way.departure) >= toMinutes(now);
// Section 9 "Sources disagree": the ways whose state is known come first.
const knownFirst = (a, b) => Number(Boolean(a.uncertain)) - Number(Boolean(b.uncertain));

// data: data/other-ways.json · texts: data/other-ways-texts.json · live: the scenario · now: "HH:MM" · prevKey: last told.
export function checkOtherWays({ data, texts }, live, now, prevKey = null) {
  const quiet = outcome => ({ outcome, notify: false, key: prevKey, message: null, view: null });
  if (!live || live.where === 'idle') return quiet('idle');
  if (['arrived', 'on-way-home'].includes(live.where)) return quiet('ended'); // 7.8
  // 6: silent with no disruption. P4.4 ❌: when the disruption ends nothing is said.
  if (!live.disrupted) return { ...quiet('no-disruption'), key: null };

  const { trip, waysHome } = data;
  const index = trip.stops.indexOf(live.stop);
  const onTrain = live.where === 'on-train';
  // 7.1 at a station: the ways from here. 7.2 on a train: the ways from each stop ahead.
  const places = onTrain ? trip.stops.slice(index + 1) : [live.stop];
  const groups = places
    .map(stop => ({ stop, ways: (waysHome[stop] ?? []).filter(w => stillLeaves(w, now)).sort(knownFirst) }))
    .filter(group => group.ways.length > 0);

  // 7.2–7.3: the last stop ahead where getting off still leads to a bus near home.
  const lastBusGroup = onTrain ? [...groups].reverse().find(g => g.ways.some(w => w.isBus)) : null;
  const lastStop = lastBusGroup ? { stop: lastBusGroup.stop, way: lastBusGroup.ways.find(w => w.isBus) } : null;
  const first = lastStop?.way ?? groups[0]?.ways[0] ?? null;

  const m = texts.messages;
  const values = way => ({
    home: trip.home, stop: lastStop?.stop, mode: way?.mode, line: way?.line, from: way?.from, time: way?.departure
  });

  const outcome = groups.length === 0 ? 'no-way' : lastStop ? 'get-off' : 'ways';
  const key = `${outcome}|${lastStop?.stop ?? ''}|${first?.id ?? ''}`;
  const notify = key !== prevKey;

  // The first message of a disruption says what happened; the later ones are updates.
  const told = prevKey !== null;
  const prevStop = prevKey?.split('|')[1];
  const parts = [];
  if (!told) parts.push(fill(m.disrupted, values(first)));
  // 7.6: the train has passed the stop told before — say so, then what is left ahead.
  else if (onTrain && prevStop && prevStop !== (lastStop?.stop ?? '') && trip.stops.indexOf(prevStop) <= index) {
    parts.push(fill(m.passed, { passed: prevStop }));
  }
  if (outcome === 'no-way') parts.push(fill(m.noWay, values(first))); // 7.4
  else if (lastStop) parts.push(fill(first.departure ? m.getOff : m.getOffTimeUnknown, values(first)));
  else parts.push(fill(first.departure ? m.fromHere : m.fromHereTimeUnknown, values(first)));
  if (first?.uncertain && first.departure) parts.push(fill(m.uncertain, values(first))); // 8 "not sure", 9

  const message = (told && notify ? m.update : '') + parts.join(' ');

  return { outcome, notify, key, message, view: { onTrain, stop: live.stop, groups, lastStop } };
}
