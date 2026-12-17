// F29 · "I miei viaggi" (tracking R1, R6 and warnings R10, R11 are in Profilo): the proposal to answer, Conferma or No
// (R3, R4; once confirmed it is changed with Modifica viaggio), the usual trips (no limit) and setting one by hand (R7, E3). Reads state.usualTrips and state.usualTripTexts.
import { AppElement } from '../../js/app-element.js';
import { el, textWithLink } from '../../js/dom.js';
import { getState, subscribe, set, setMany, takeNotice } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { tripName, tripLine, proposalCard } from '../../js/f29/usual-trip.js';
import { saveTrip, tripsInUseNow } from '../../js/f29/controller.js';

class AppScreenMyTrips extends AppElement {
  static tag = 'app-screen-my-trips';
  static template = `
    <div class="screen">
      <app-page-header></app-page-header>
      <div class="content">
        <p class="note" role="status"></p>

        <section class="learning" hidden>
          <app-badge class="learning-badge"></app-badge>
          <h2 class="learning-title"></h2>
          <p class="learning-text"></p>
        </section>

        <app-trip-row class="proposal" hidden>
          <div class="actions">
            <app-button class="confirm"></app-button>
            <app-button variant="secondary" class="refuse"></app-button>
          </div>
        </app-trip-row>

        <ul class="trips" role="list"></ul>
        <app-state-message class="empty" kind="empty" hidden></app-state-message>
        <p class="hand-hint muted"></p>
        <app-button class="add" href="#trip-new"></app-button>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
      <app-bottom-nav current="my-trips"></app-bottom-nav>
    </div>`;

  connectedCallback() {
    this.$('.confirm').onclick = () => this.confirm();
    this.$('.refuse').onclick = () => this.refuse();
    this.note = takeNotice() ?? undefined; // a trip just saved in Nuovo viaggio: what saving it gives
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

    this.$('app-page-header').label = labels.listTitle;
    this.$('.note').textContent = this.note ?? '';

    // F29-R1: position on — what it does and where to turn it off (Profilo), as Home says before a trip is proposed.
    this.$('.learning').hidden = !settings.tracking;
    if (settings.tracking) {
      this.$('.learning-badge').textContent = labels.trackingOnBadge;
      this.$('.learning-title').textContent = labels.trackingOnTitle;
      this.$('.learning-text').replaceChildren(labels.trackingOnInvite, el('br'), ...textWithLink(labels.trackingOffHint, labels.profileLink, '#profile'));
    }

    this.$('.proposal').hidden = !proposal;
    if (proposal) {
      this.$('.proposal').data = proposalCard(proposal, labels);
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
      const row = el('app-trip-row');
      // Labels on the card: In corso (F29-R9) and In pausa (R13), side by side when both.
      const badges = [];
      if (trip.id === inUse?.id) badges.push({ label: labels.inUse, variant: 'in-use' });
      if (trip.pause) badges.push({ label: labels.pausedState, variant: 'quiet' });
      row.data = { href: `#my-trips/${trip.id}`, name: tripName(trip), days: trip.days, legs: trip.legs, status: labels.status[trip.status], badges };
      const item = el('li');
      item.append(row);
      return item;
    }));
    this.$('.hand-hint').hidden = settings.tracking; // E3
    this.$('.hand-hint').replaceChildren(...textWithLink(labels.setByHandHint, labels.profileLink, '#profile')); // "Profilo" opens the page where the position is turned on
    this.$('.add').textContent = labels.addTrip;
  }
}

AppScreenMyTrips.define();
