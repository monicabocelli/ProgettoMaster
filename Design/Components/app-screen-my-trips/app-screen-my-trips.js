// F29 · "I miei viaggi": tracking (F29-R1, R6), warnings (R10, R11), pause (R13, R15), the proposal to answer
// (R3, R4), the usual trips (no limit) and setting one by hand (R7, E3). Reads state.usualTrips and state.usualTripTexts.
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
        <a class="trip in-progress" href="#journey" hidden>
          <span class="eyebrow in-progress-title"></span>
          <span class="trip-name in-progress-name"></span>
        </a>
        <section class="block switches">
          <label class="switch"><input name="tracking" type="checkbox" role="switch"> <span class="tracking-label"></span></label>
          <label class="switch"><input name="warnings" type="checkbox" role="switch"> <span class="warnings-label"></span></label>
          <p class="note" role="status"></p>
        </section>

        <section class="block pause">
          <h2 class="block-title pause-title"></h2>
          <p class="pause-state"></p>
          <form class="pause-form">
            <label><span class="pause-day-label"></span> <select name="day"></select></label>
            <label><span class="pause-time-label"></span> <input name="time" type="time" required></label>
            <button class="secondary pause-button" type="submit"></button>
          </form>
          <button class="secondary resume" type="button"></button>
        </section>

        <section class="block proposal" hidden>
          <h2 class="block-title proposal-title"></h2>
          <p class="proposal-line"></p>
          <div class="actions">
            <button class="primary confirm" type="button"></button>
            <a class="secondary change"></a>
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
    const content = this.$('.content');
    content.querySelector('[name="tracking"]').onchange = event => this.setTracking(event.target.checked);
    content.querySelector('[name="warnings"]').onchange = event => this.setWarnings(event.target.checked);
    this.$('.pause-form').onsubmit = event => {
      event.preventDefault();
      this.pause();
    };
    this.$('.resume').onclick = () => set('usualTrips.settings.pause', null); // F29-R15; the controller says it (R14).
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

  // F29-R1 / R6: tracking alone; warnings are not touched (X11).
  setTracking(on) {
    const { messages } = getState().usualTripTexts;
    if (on) set('usualTrips.settings.tracking', true);
    else setMany({ 'usualTrips.settings.tracking': false, 'usualTrips.noted': [], 'usualTrips.proposal': null });
    this.say(on ? messages.trackingOn : messages.trackingOff);
  }

  // F29-R10 / R11: warnings alone; tracking is not touched (X12).
  setWarnings(on) {
    const state = getState();
    const { messages } = state.usualTripTexts;
    set('usualTrips.settings.warnings', on);
    const inUse = tripsInUseNow(state)[0];
    this.say(!on ? messages.warningsOff
      : inUse ? fill(messages.warningsOnNow, { trip: tripName(inUse) }) : messages.warningsOnNext);
  }

  // F29-R13: from now until the day and hour chosen. Tracking and warnings stay as they are.
  pause() {
    const state = getState();
    const form = this.$('.pause-form');
    const until = { day: form.elements.day.value, time: form.elements.time.value };
    set('usualTrips.settings.pause', { from: { day: state.day, time: state.time ?? '00:00' }, until });
    this.say(fill(state.usualTripTexts.messages.paused, until));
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
    const { usualTrips, usualTripTexts, errors, day } = state;
    const ok = usualTrips && usualTripTexts;
    this.$('.error').hidden = Boolean(ok);
    this.$('.content').querySelectorAll(':scope > :not(.error)').forEach(node => { node.hidden = !ok; });
    if (!ok) {
      this.$('.error').text = errors.usualTrips ?? errors.usualTripTexts; // E2
      return;
    }
    const { labels } = usualTripTexts;
    const { settings, trips, proposal } = usualTrips;
    const content = this.$('.content');

    this.$('.title').textContent = labels.listTitle;
    this.$('.tracking-label').textContent = labels.tracking;
    this.$('.warnings-label').textContent = labels.warnings;
    content.querySelector('[name="tracking"]').checked = settings.tracking;
    content.querySelector('[name="warnings"]').checked = settings.warnings;
    this.$('.note').textContent = this.note ?? '';

    this.$('.pause-title').textContent = labels.pauseTitle;
    this.$('.pause-state').textContent = settings.pause ? fill(labels.pausedUntil, settings.pause.until) : labels.notPaused;
    this.$('.pause-form').hidden = Boolean(settings.pause);
    this.$('.resume').hidden = !settings.pause;
    this.$('.resume').textContent = labels.resumeButton;
    this.$('.pause-day-label').textContent = labels.pauseDay;
    this.$('.pause-time-label').textContent = labels.pauseTime;
    this.$('.pause-button').textContent = labels.pauseButton;
    const daySelect = this.$('.pause-form').elements.day;
    if (!daySelect.options.length) {
      daySelect.append(...labels.weekdays.map(d => Object.assign(el('option', null, d), { value: d })));
      daySelect.value = day;
    }

    this.$('.proposal').hidden = !proposal;
    if (proposal) {
      this.$('.proposal-title').textContent = labels.proposalTitle;
      this.$('.proposal-line').textContent = tripLine(proposal);
      this.$('.confirm').textContent = labels.confirm;
      this.$('.change').textContent = labels.change;
      this.$('.change').href = '#trip-new/proposal'; // F29-R4: changed → set by hand
      this.$('.refuse').textContent = labels.refuse;
    }

    // F29-R9: the trip in use opens Viaggio in corso, where F2 and F4 speak.
    const inUse = tripsInUseNow(state)[0];
    this.$('.in-progress').hidden = !inUse;
    if (inUse) {
      this.$('.in-progress-title').textContent = labels.inProgressTitle;
      this.$('.in-progress-name').textContent = `${tripName(inUse)} · ${labels.inUse}`;
    }

    const followed = trips.filter(t => t.status === 'learned' || t.status === 'set-by-hand');
    this.$('.empty').hidden = followed.length > 0;
    this.$('.empty').text = labels.listEmpty;
    this.$('.trips').replaceChildren(...followed.map(trip => {
      const link = el('a', 'trip');
      link.href = `#my-trips/${trip.id}`;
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
