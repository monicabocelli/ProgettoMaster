// F29 · one usual trip in "I miei viaggi": a card that opens the trip, with its labels in words (In corso, In pausa),
// its name, its line (days · legs · destination) and how it came to be known.
// Data: { href, name, line, status, badges: [{ label, variant }] }.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

class AppTripRow extends AppElement {
  static tag = 'app-trip-row';
  static template = `
    <a class="trip">
      <span class="badges"></span>
      <span class="name"></span>
      <span class="line"></span>
      <span class="status"></span>
    </a>`;

  set data({ href, name, line, status, badges = [] }) {
    this.$('.trip').href = href;
    this.$('.badges').hidden = !badges.length;
    this.$('.badges').replaceChildren(...badges.map(({ label, variant }) => {
      const badge = el('app-badge', null, label);
      if (variant) badge.setAttribute('variant', variant);
      return badge;
    }));
    this.$('.name').textContent = name;
    this.$('.line').textContent = line;
    this.$('.status').textContent = status;
  }
}

AppTripRow.define();
