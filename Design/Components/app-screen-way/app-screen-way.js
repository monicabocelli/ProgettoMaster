// F4 — one trip of the list (the usual trip or another): its stops leg by leg with their times (app-way-stops), frequency and ticket, choosing it, and whether the
// subscription covers it all or an extra ticket is needed, with Acquista. Times shown are the timetable's; the list screen shows today's.
// Attribute: item-id (from #other-ways/<id>).
import { AppElement } from '../../js/app-element.js';
import { set, subscribe } from '../../js/store.js';
import { chooseOtherWay } from '../../js/f4/controller.js';
import { fill } from '../../js/f2/connection-check.js';
import { wayName } from '../../js/f4/other-way-check.js';

class AppScreenWay extends AppElement {
  static tag = 'app-screen-way';
  static template = `
    <div class="screen">
      <app-page-header back="#other-ways"></app-page-header>
      <div class="content">
        <section class="block summary">
          <p class="from"></p>
          <p class="times"></p>
          <p class="ends"></p>
        </section>
        <section class="block">
          <h2 class="block-title stops-title"></h2>
          <app-way-stops class="stops"></app-way-stops>
        </section>
        <section class="block">
          <h2 class="block-title frequency-title"></h2>
          <p class="frequency"></p>
          <h2 class="block-title ticket-title"></h2>
          <p class="ticket"></p>
        </section>
        <p class="covered"></p>
        <a class="buy" href="#buy"></a>
        <app-button class="choose"></app-button>
        <p class="chosen" role="status"></p>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
    </div>`;

  connectedCallback() {
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render({ otherWays, otherWaysTexts, errors, disruptionCheck }) {
    const id = this.getAttribute('item-id');
    const way = [otherWays?.trip.usual, ...(otherWays?.trips ?? [])].find(w => w?.id === id);
    const ok = way && otherWaysTexts;
    this.$('.error').hidden = Boolean(ok);
    this.$('.content').querySelectorAll('section, .choose, .chosen, .covered, .buy').forEach(node => { node.hidden = !ok; });
    if (!ok) {
      this.$('.error').text = errors.otherWays ?? 'Questo modo per tornare non è più disponibile.';
      return;
    }
    const { labels } = otherWaysTexts;
    this.$('app-page-header').setAttribute('back-label', labels.back);
    this.$('app-page-header').label = wayName(way);
    this.$('.from').textContent = way.from;
    this.$('.times').textContent = way.departure
      ? `${fill(labels.departure, { time: way.departure })} · ${fill(labels.arrival, { time: way.arrival })}`
      : labels.timeUnknown;
    this.$('.ends').textContent = fill(labels.endsNear, { place: way.endsNear });
    this.$('.stops-title').textContent = labels.stops;
    this.$('.stops').data = { legs: way.info.legs, labels };
    this.$('.frequency-title').textContent = labels.frequency;
    this.$('.frequency').textContent = way.info.frequency;
    this.$('.ticket-title').textContent = labels.ticket;
    this.$('.ticket').textContent = way.info.ticket;
    // The rider's choice among the ways: it updates "Il mio viaggio" (js/f4/controller.js); the full demo waits for it.
    const chosen = disruptionCheck.choice === way.id;
    // An extra ticket needed: only "Acquista il biglietto", no "Conferma viaggio".
    this.$('.choose').hidden = chosen || Boolean(way.extraTicket);
    this.$('.choose').textContent = labels.choose;
    // As the choice of F2: the store first, then Home, where Il mio viaggio shows the way chosen.
    this.$('.choose').onclick = () => {
      set('notice', fill(labels.chosen, { name: wayName(way) })); // said on Home, above Il mio viaggio
      chooseOtherWay(way.id);
      location.hash = '#home';
    };
    this.$('.chosen').hidden = !chosen;
    this.$('.chosen').textContent = fill(labels.chosen, { name: wayName(way) });
    // An extra-urban bus (way.extraTicket): the subscription does not cover it all, so a ticket to buy (not simulated: Acquista, E10).
    this.$('.covered').textContent = way.extraTicket ? labels.extraTicket : labels.covered;
    this.$('.covered').classList.toggle('warning', Boolean(way.extraTicket));
    this.$('.buy').hidden = !way.extraTicket;
    this.$('.buy').textContent = labels.buyTicket;
  }
}

AppScreenWay.define();
