// F4 — one trip of the list (the usual trip or another): its stops, frequency and ticket, and buying its ticket.
// Times shown are the timetable's; the list screen shows today's.
// Attribute: item-id (from #other-ways/<id>). Buying is not simulated: it leads to Acquista (E10).
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';

class AppScreenWay extends AppElement {
  static tag = 'app-screen-way';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#other-ways">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <section class="block summary">
          <p class="from"></p>
          <p class="times"></p>
          <p class="ends"></p>
        </section>
        <section class="block">
          <h2 class="block-title stops-title"></h2>
          <ol class="stops"></ol>
        </section>
        <section class="block">
          <h2 class="block-title frequency-title"></h2>
          <p class="frequency"></p>
          <h2 class="block-title ticket-title"></h2>
          <p class="ticket"></p>
        </section>
        <a class="buy" href="#buy"></a>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
      <app-bottom-nav current="journey"></app-bottom-nav>
    </div>`;

  connectedCallback() {
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render({ otherWays, otherWaysTexts, errors }) {
    const id = this.getAttribute('item-id');
    const way = [otherWays?.trip.usual, ...(otherWays?.trips ?? [])].find(w => w?.id === id);
    const ok = way && otherWaysTexts;
    this.$('.error').hidden = Boolean(ok);
    this.$('.content').querySelectorAll('section, .buy').forEach(node => { node.hidden = !ok; });
    if (!ok) {
      this.$('.error').text = errors.otherWays ?? 'Questo modo per tornare non è più disponibile.';
      return;
    }
    const { labels } = otherWaysTexts;
    this.$('.back').setAttribute('aria-label', labels.back);
    this.$('.title').textContent = `${way.mode} ${way.line}`;
    this.$('.from').textContent = way.from;
    this.$('.times').textContent = way.departure
      ? `${fill(labels.departure, { time: way.departure })} · ${fill(labels.arrival, { time: way.arrival })}`
      : labels.timeUnknown;
    this.$('.ends').textContent = fill(labels.endsNear, { place: way.endsNear });
    this.$('.stops-title').textContent = labels.stops;
    this.$('.stops').replaceChildren(...way.info.stops.map(stop => el('li', null, stop)));
    this.$('.frequency-title').textContent = labels.frequency;
    this.$('.frequency').textContent = way.info.frequency;
    this.$('.ticket-title').textContent = labels.ticket;
    this.$('.ticket').textContent = way.info.ticket;
    this.$('.buy').textContent = labels.buyTicket;
  }
}

AppScreenWay.define();
