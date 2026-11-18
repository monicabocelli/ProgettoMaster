// F29 · P29.1 — "I miei viaggi": the commuter's usual trips, set once. Reads state.usualTrips (data/usual-trips.json).
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';

class AppScreenMyTrips extends AppElement {
  static tag = 'app-screen-my-trips';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#home" aria-label="Torna alla Home">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <ul class="trips" role="list"></ul>
        <app-state-message class="empty" kind="empty" hidden></app-state-message>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
      <app-bottom-nav current="my-trips"></app-bottom-nav>
    </div>`;

  connectedCallback() {
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render({ usualTrips, usualTripTexts, errors }) {
    const ok = usualTrips && usualTripTexts;
    this.$('.error').hidden = Boolean(ok);
    if (!ok) {
      this.$('.error').text = errors.usualTrips ?? errors.usualTripTexts; // E2
      return;
    }
    const { labels } = usualTripTexts;
    this.$('.title').textContent = labels.listTitle;
    this.$('.empty').hidden = usualTrips.trips.length > 0; // 7.1: no trip set
    this.$('.empty').text = labels.listEmpty;
    this.$('.trips').replaceChildren(...usualTrips.trips.map(trip => {
      const link = el('a', 'trip');
      link.href = `#my-trips/${trip.id}`;
      link.append(
        el('span', 'trip-name', trip.name),
        el('span', 'trip-train', fill(labels.train, trip.usualTrain)),
        el('span', 'trip-days', trip.days.join(', ')),
        el('span', 'trip-backup', trip.backup?.enabled ? trip.backup.action : labels.noBackup)
      );
      const item = el('li');
      item.append(link);
      return item;
    }));
  }
}

AppScreenMyTrips.define();
