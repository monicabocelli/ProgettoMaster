// One leg of a journey. Data: { mode, line, from, to, departure, status, delayMinutes }.
// The status is always written in words; colour only adds to it (P0-R10).
import { AppElement } from '../../js/app-element.js';

const STATUS_LABELS = {
  'on-time': 'In orario',
  delayed: 'In ritardo',
  'at-risk': 'Coincidenza a rischio',
  cancelled: 'Soppresso'
};

class AppLeg extends AppElement {
  static tag = 'app-leg';
  static template = `
    <div class="leg">
      <span class="mode"></span>
      <span class="route"></span>
      <span class="departure"></span>
      <span class="status"></span>
    </div>`;

  set data(leg) {
    this.$('.mode').textContent = leg.mode;
    this.$('.route').textContent = [leg.line, `${leg.from} → ${leg.to}`].filter(Boolean).join(' · '); // a bus with no number: no line
    this.$('.departure').textContent = leg.departure;
    const status = this.$('.status');
    status.hidden = !leg.status; // usual-trip legs carry the timetable only, no live status
    status.className = `status status--${leg.status}`;
    status.textContent = (STATUS_LABELS[leg.status] ?? leg.status ?? '') + (leg.delayMinutes ? ` (+${leg.delayMinutes} min)` : '');
  }
}

AppLeg.define();

// A usual-trip leg { mode, line, from, to, departs, arrives, delayMinutes? } as a list item holding an app-leg, for the
// lists of legs in app-today-trip and app-trip-row. status: the leg's status, or none (timetable only).
export function legItem({ mode, line, from, to, departs, arrives, delayMinutes }, status) {
  const leg = document.createElement('app-leg');
  leg.data = { mode, line, from, to, departure: `${departs}–${arrives}`, status, delayMinutes };
  const item = document.createElement('li');
  item.className = 'leg-item';
  item.append(leg);
  return item;
}
