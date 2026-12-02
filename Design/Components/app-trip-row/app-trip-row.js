// F29 · one usual trip in "I miei viaggi": a card that opens the trip, with its labels in words (In corso, In pausa),
// its name, its days (with the calendar icon), its legs as in app-today-trip (app-leg: mode, line · from → to, times; no status) and how it
// came to be known.
// Data: { href, name, days, legs: [{ mode, line, from, to, departs, arrives }], status, badges: [{ label, variant }] }.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { legItem } from '../app-leg/app-leg.js';

class AppTripRow extends AppElement {
  static tag = 'app-trip-row';
  static template = `
    <a class="trip">
      <span class="badges"></span>
      <span class="name"></span>
      <span class="days"><img class="icon" src="Assets/icons/calendar-month.svg" alt=""><span class="days-text"></span></span>
      <ul class="legs" role="list"></ul>
      <span class="status"></span>
    </a>`;

  set data({ href, name, days = [], legs = [], status, badges = [] }) {
    this.$('.trip').href = href;
    this.$('.badges').hidden = !badges.length;
    this.$('.badges').replaceChildren(...badges.map(({ label, variant }) => {
      const badge = el('app-badge', null, label);
      if (variant) badge.setAttribute('variant', variant);
      return badge;
    }));
    this.$('.name').textContent = name;
    this.$('.days-text').textContent = days.join(', ');
    this.$('.days').hidden = !days.length;
    this.$('.legs').replaceChildren(...legs.map(leg => legItem(leg)));
    this.$('.status').textContent = status;
  }
}

AppTripRow.define();
