// F29 on Home · "Il mio viaggio di oggi". Data, one of:
// { labels, invite: true } — no usual trip yet (E3);
// { labels, silenced: { title }, sent: [{ at, text }] } — warnings off or paused: what was sent stays, with its time,
//   marked as no longer updated (F29-R16);
// { labels, trip: { id, name, legs: [text], onBoard: text | null } } — the trip in use today (F29-R9, R12).
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

class AppTodayTrip extends AppElement {
  static tag = 'app-today-trip';
  static template = `
    <a class="card">
      <span class="eyebrow"></span>
      <span class="name"></span>
      <span class="text"></span>
      <ul class="list" role="list"></ul>
    </a>`;

  set data({ labels, invite, silenced, sent, trip }) {
    const card = this.$('.card');
    this.$('.eyebrow').textContent = labels.todayTitle;
    if (invite) {
      card.href = '#my-trips';
      this.$('.name').textContent = '';
      this.$('.text').textContent = labels.setTripInvite;
      this.$('.list').replaceChildren();
    } else if (silenced) {
      card.href = '#my-trips';
      this.$('.name').textContent = silenced.title;
      this.$('.text').textContent = sent.length ? labels.notUpdated : labels.noMessages;
      this.$('.list').replaceChildren(...sent.map(({ at, text }) => el('li', 'sent', `${at ?? ''} · ${text}`)));
    } else {
      card.href = `#my-trips/${trip.id}`;
      this.$('.name').textContent = `${trip.name} · ${labels.inUse}`;
      this.$('.text').textContent = trip.onBoard ?? '';
      this.$('.list').replaceChildren(...trip.legs.map(text => el('li', null, text)));
    }
  }
}

AppTodayTrip.define();
