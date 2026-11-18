// F29 · P29.4 — "Il mio viaggio di oggi" on Home: the usual way, the backup, and which one to take now.
// Data: { card, labels } (card from js/f29/usual-trip-check.js) or { invite, labels } when no trip is set (7.1).
import { AppElement } from '../../js/app-element.js';

class AppTodayTrip extends AppElement {
  static tag = 'app-today-trip';
  static template = `
    <a class="card">
      <span class="eyebrow"></span>
      <span class="name"></span>
      <span class="invite" hidden></span>
      <dl class="ways">
        <div class="way usual">
          <dt class="way-title"></dt>
          <dd class="way-train"></dd>
          <dd class="way-state"></dd>
        </div>
        <div class="way backup">
          <dt class="way-title"></dt>
          <dd class="way-train"></dd>
          <dd class="way-state"></dd>
        </div>
      </dl>
      <p class="take" hidden><span class="take-label"></span> <strong class="take-text"></strong></p>
    </a>`;

  set data({ card, labels, invite }) {
    this.$('.eyebrow').textContent = labels.todayTitle;
    this.$('.invite').hidden = !invite;
    this.$('.ways').hidden = Boolean(invite);
    this.$('.name').hidden = Boolean(invite);
    this.$('.take').hidden = true;

    if (invite) {
      this.$('.invite').textContent = labels.setTripInvite;
      this.$('.card').href = '#my-trips';
      return;
    }

    this.$('.card').href = `#my-trips/${card.tripId}`;
    this.$('.name').textContent = card.tripName;
    this.fillWay('.usual', labels.usual, card.usual);
    if (card.backup) this.fillWay('.backup', labels.backup, card.backup);
    else this.fillWay('.backup', labels.backup, { text: labels.noBackup, state: 'none', label: '' });

    this.$('.take').hidden = !card.take;
    this.$('.take-label').textContent = labels.takeNow;
    this.$('.take-text').textContent = card.takeText ?? '';
  }

  fillWay(selector, title, way) {
    const box = this.$(selector);
    box.className = `way ${selector.slice(1)} way--${way.state}`;
    box.querySelector('.way-title').textContent = title;
    box.querySelector('.way-train').textContent = way.text;
    box.querySelector('.way-state').textContent = way.label;
  }
}

AppTodayTrip.define();
