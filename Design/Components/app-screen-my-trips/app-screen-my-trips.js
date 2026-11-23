// F29 · "I miei viaggi" (tracking R1, R6 and warnings R10, R11 are in Profilo): the proposal to answer, Conferma or No
// (R3, R4; once confirmed it is changed with Modifica viaggio), the usual trips (no limit) and setting one by hand (R7, E3). Reads state.usualTrips and state.usualTripTexts.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { getState, subscribe, set, setMany } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { tripName, tripLine } from '../../js/f29/usual-trip.js';
import { saveTrip, tripsInUseNow } from '../../js/f29/controller.js';

class AppScreenMyTrips extends AppElement {
  static tag = 'app-screen-my-trips';
  static template = `
    <div class="screen">
      <header class="bar">
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <p class="note" role="status"></p>

        <section class="block proposal" hidden>
          <h2 class="block-title proposal-title"></h2>
          <p class="proposal-line"></p>
          <div class="actions">
            <button class="primary confirm" type="button"></button>
            <button class="secondary refuse" type="button"></button>
          </div>
        </section>

        <ul class="trips" role="list"></ul>
        <app-state-message class="empty" kind="empty" hidden></app-state-message>
        <p class="hand-hint muted"></p>
        <a class="primary add" href="#trip-new"></a>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
      <app-bottom-nav current="my-trips"></app-bottom-nav>
    </div>`;

  connectedCallback() {
    this.$('.confirm').onclick = () => this.confirm();
    this.$('.refuse').onclick = () => this.refuse();
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  // Answers of the product to what the rider just did; kept until the next one.
  say(text) {
    this.note = text;
    this.$('.note').textContent = text;
  }

  // F29-R4: confirmed → learned, in place of the trip it drifts from (R5).
  confirm() {
    const { proposal } = getState().usualTrips;
    saveTrip({ ...proposal, status: 'learned' }, proposal.replaces);
    set('usualTrips.proposal', null);
    this.say(fill(getState().usualTripTexts.messages.confirmed, { line: tripLine(proposal) }));
  }

  // F29-R4: refused → never proposed again.
  refuse() {
    const { proposal, refused } = getState().usualTrips;
    setMany({ 'usualTrips.refused': [...refused, proposal.key], 'usualTrips.proposal': null });
    this.say(getState().usualTripTexts.messages.refused);
  }

  render(state) {
    const { usualTrips, usualTripTexts, errors } = state;
    const ok = usualTrips && usualTripTexts;
    this.$('.error').hidden = Boolean(ok);
    this.$('.content').querySelectorAll(':scope > :not(.error)').forEach(node => { node.hidden = !ok; });
    if (!ok) {
      this.$('.error').text = errors.usualTrips ?? errors.usualTripTexts; // E2
      return;
    }
    const { labels } = usualTripTexts;
    const { settings, trips, proposal } = usualTrips;

    this.$('.title').textContent = labels.listTitle;
    this.$('.note').textContent = this.note ?? '';

    this.$('.proposal').hidden = !proposal;
    if (proposal) {
      this.$('.proposal-title').textContent = labels.proposalTitle;
      this.$('.proposal-line').textContent = tripLine(proposal);
      this.$('.confirm').textContent = labels.confirm;
      this.$('.refuse').textContent = labels.refuse;
    }

    // F29-R9: the trip in use is marked "In corso" and comes first; its page leads to Viaggio in corso.
    const inUse = tripsInUseNow(state)[0];
    const followed = trips.filter(t => t.status === 'learned' || t.status === 'set-by-hand')
      .sort((a, b) => (b.id === inUse?.id) - (a.id === inUse?.id));
    this.$('.empty').hidden = followed.length > 0;
    this.$('.empty').text = labels.listEmpty;
    this.$('.trips').replaceChildren(...followed.map(trip => {
      const link = el('a', 'trip');
      link.href = `#my-trips/${trip.id}`;
      // Labels on the card: In corso (F29-R9) and In pausa (R13), side by side when both.
      const badges = el('span', 'badges');
      if (trip.id === inUse?.id) badges.append(el('span', 'badge', labels.inUse));
      if (trip.pause) badges.append(el('span', 'badge badge--paused', labels.pausedState));
      if (badges.children.length) link.append(badges);
      link.append(
        el('span', 'trip-name', tripName(trip)),
        el('span', 'trip-line', tripLine(trip)),
        el('span', 'trip-status', labels.status[trip.status])
      );
      const item = el('li');
      item.append(link);
      return item;
    }));
    this.$('.hand-hint').hidden = settings.tracking; // E3
    this.$('.hand-hint').textContent = labels.setByHandHint;
    this.$('.add').textContent = labels.addTrip;
  }
}

AppScreenMyTrips.define();
