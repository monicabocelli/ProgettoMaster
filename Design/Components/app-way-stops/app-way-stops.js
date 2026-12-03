// F4 · the stops of a way, leg by leg (like app-stop-list, with more detail): each leg with its mode and line
// ("Metro M2"), its stops on the green line with their timetable time, and between two legs the change and the wait.
// Data: { legs: [{ mode, line, stops: [{ name, time | null }], notes?: [{ text, strong? }] }], labels: { change, changeAt } }
// (data/other-ways-texts.json). notes: said under the leg's title, e.g. "senza tempo reale" (F29 E18).
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { fill } from '../../js/f2/connection-check.js';
import { toMinutes } from '../../js/scenario-player.js';

const capital = text => text.charAt(0).toUpperCase() + text.slice(1);

class AppWayStops extends AppElement {
  static tag = 'app-way-stops';
  static template = `<ol class="legs" role="list"></ol>`;

  set data({ legs, labels }) {
    const items = [];
    legs.forEach((leg, i) => {
      if (i > 0) {
        // The change: from the last stop of the leg before to the first of this one.
        const arrived = legs[i - 1].stops.at(-1);
        const leaves = leg.stops[0];
        const wait = arrived.time && leaves.time ? toMinutes(leaves.time) - toMinutes(arrived.time) : null;
        items.push(el('li', 'change', wait == null ? fill(labels.changeAt, { stop: leaves.name }) : fill(labels.change, { stop: leaves.name, minutes: wait })));
      }
      const item = el('li', `leg leg--${leg.mode}`);
      // A line that only repeats its mode ("bus") is not said twice.
      item.append(el('span', 'leg-title', leg.line && leg.line !== leg.mode ? `${capital(leg.mode)} ${leg.line}` : capital(leg.mode)));
      (leg.notes ?? []).forEach(({ text, strong }) => item.append(el(strong ? 'strong' : 'span', strong ? 'note note--strong' : 'note', text)));
      const stops = el('ol', 'stops');
      stops.append(...leg.stops.map(stop => {
        const row = el('li', 'stop');
        row.append(el('span', 'time', stop.time ?? '–'), el('span', 'name', stop.name));
        return row;
      }));
      item.append(stops);
      items.push(item);
    });
    this.$('.legs').replaceChildren(...items);
  }
}

AppWayStops.define();
