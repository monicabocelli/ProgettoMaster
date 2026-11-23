// Profilo (secondary page, from the profile icon on Home). Reads state.profile (data/profile.json).
// Simulated: the I miei viaggi widget (→ Viaggi tab) and, in "Per i tuoi viaggi", the F29 tracking and warnings switches
// and the pause of the trips chosen (state.usualTrips); every other item says "Non disponibile" (E10).
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { getState, subscribe, set, setMany } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { tripName } from '../../js/f29/usual-trip.js';
import { tripsInUseNow } from '../../js/f29/controller.js';

class AppScreenProfile extends AppElement {
  static tag = 'app-screen-profile';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#home" aria-label="Torna alla Home">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <section class="block account">
          <span class="initials" aria-hidden="true"></span>
          <span class="name"></span>
          <span class="email"></span>
          <button class="reset-button link not-simulated account-action" type="button"></button>
        </section>

        <section class="section" aria-labelledby="profile-quick">
          <div class="section-head">
            <h2 class="section-title" id="profile-quick"></h2>
            <button class="reset-button link not-simulated customize" type="button"></button>
          </div>
          <ul class="widgets" role="list"></ul>
          <button class="reset-button block add not-simulated" type="button"></button>
        </section>

        <section class="section" aria-labelledby="profile-trips">
          <h2 class="section-title" id="profile-trips"></h2>
          <div class="block tracking" hidden>
            <label class="switch"><input name="tracking" type="checkbox" role="switch"> <span class="tracking-label"></span></label>
            <label class="switch"><input name="warnings" type="checkbox" role="switch"> <span class="warnings-label"></span></label>
            <p class="note" role="status"></p>
          </div>
          <div class="block pause" hidden>
            <h3 class="block-title pause-title"></h3>
            <ul class="paused" role="list"></ul>
            <form class="pause-form">
              <details class="dropdown">
                <summary class="pick-summary"></summary>
                <fieldset class="pick"><legend class="pick-legend"></legend></fieldset>
              </details>
              <div class="pause-when">
                <label><span class="pause-day-label"></span> <select name="day"></select></label>
                <label><span class="pause-time-label"></span> <input name="time" type="time" required></label>
              </div>
              <button class="secondary pause-button" type="submit"></button>
            </form>
            <p class="pause-note note" role="status"></p>
          </div>
          <ul class="cards" role="list"></ul>
        </section>

        <ul class="sections" role="list"></ul>
        <button class="reset-button logout not-simulated" type="button"></button>
        <p class="version"></p>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
    </div>`;

  connectedCallback() {
    // One listener for every item the prototype does not simulate.
    this.shadowRoot.addEventListener('click', event => {
      if (event.target.closest('.not-simulated')) this.emit('profile-item');
    });
    this.$('[name="tracking"]').onchange = event => this.setTracking(event.target.checked);
    this.$('[name="warnings"]').onchange = event => this.setWarnings(event.target.checked);
    this.$('.pause-form').onsubmit = event => {
      event.preventDefault();
      this.pause();
    };
    this.$('.pick').onchange = () => this.renderPickSummary();
    // F29-R15: "Riprendi ora" on one paused trip; the controller says it (R14) only when the hour comes.
    this.$('.paused').onclick = event => {
      const id = event.target.closest('[data-resume]')?.dataset.resume;
      if (id) this.setPause([id], null);
    };
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  // F29-R1 / R6: tracking alone; warnings are not touched (X11). Off: what was noted is erased.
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

  say(text) {
    this.note = text;
    this.$('.note').textContent = text;
  }

  // F29-R13: the trips chosen, from now until the day and hour chosen. Tracking, warnings and the other trips stay as they are.
  pause() {
    const state = getState();
    const { labels, messages } = state.usualTripTexts;
    const ids = [...this.$('.pick').querySelectorAll('input:checked')].map(input => input.value);
    if (!ids.length) {
      this.$('.pause-note').textContent = labels.pickTripsFirst;
      return;
    }
    const form = this.$('.pause-form');
    const until = { day: form.elements.day.value, time: form.elements.time.value };
    this.setPause(ids, { from: { day: state.day, time: state.time ?? '00:00' }, until });
    const names = state.usualTrips.trips.filter(t => ids.includes(t.id)).map(tripName).join(', ');
    this.$('.pause-note').textContent = fill(messages.paused, { ...until, trips: names });
    this.$('.dropdown').open = false;
  }

  setPause(ids, pause) {
    set('usualTrips.trips', getState().usualTrips.trips.map(t => (ids.includes(t.id) ? { ...t, pause } : t)));
  }

  renderPickSummary() {
    const { labels } = getState().usualTripTexts;
    const n = this.$('.pick').querySelectorAll('input:checked').length;
    this.$('.pick-summary').textContent = n ? fill(labels.pickedCount, { n }) : labels.pickTrips;
  }

  // The followed trips not paused, as checkboxes. Rebuilt only when that set changes, so the
  // simulated clock ticking does not undo what the rider is choosing.
  renderPause({ usualTrips, usualTripTexts, day }) {
    const { labels } = usualTripTexts;
    const followed = usualTrips.trips.filter(t => t.status === 'learned' || t.status === 'set-by-hand');
    this.$('.pause').hidden = !followed.length;
    this.$('.pause-title').textContent = labels.pauseTitle;

    this.$('.paused').replaceChildren(...followed.filter(t => t.pause).map(trip => {
      const resume = el('button', 'reset-button link', labels.resumeButton);
      resume.type = 'button';
      resume.dataset.resume = trip.id;
      const item = el('li', 'paused-trip');
      item.append(el('span', null, `${tripName(trip)} · ${fill(labels.pausedUntil, trip.pause.until)}`), resume);
      return item;
    }));

    const free = followed.filter(t => !t.pause);
    this.$('.pause-form').hidden = !free.length;
    const key = free.map(t => t.id).join();
    if (key !== this.pickKey) {
      const checked = new Set([...this.$('.pick').querySelectorAll('input:checked')].map(input => input.value));
      this.$('.pick').querySelectorAll('label').forEach(label => label.remove());
      this.$('.pick').append(...free.map(trip => {
        const label = el('label', 'check');
        const input = Object.assign(el('input'), { type: 'checkbox', name: 'trip', value: trip.id, checked: checked.has(trip.id) });
        label.append(input, ` ${tripName(trip)}`);
        return label;
      }));
      this.pickKey = key;
    }
    this.$('.pick-legend').textContent = labels.pickTrips;
    this.renderPickSummary();

    this.$('.pause-day-label').textContent = labels.pauseDay;
    this.$('.pause-time-label').textContent = labels.pauseTime;
    this.$('.pause-button').textContent = labels.pauseButton;
    const daySelect = this.$('.pause-form').elements.day;
    if (!daySelect.options.length) {
      daySelect.append(...labels.weekdays.map(d => Object.assign(el('option', null, d), { value: d })));
      daySelect.value = day;
    }
  }

  render(state) {
    const { profile, errors, usualTrips, usualTripTexts } = state;
    // F29 settings, under "Per i tuoi viaggi"; hidden when their data is missing (E2).
    this.$('.tracking').hidden = !(usualTrips && usualTripTexts);
    if (!(usualTrips && usualTripTexts)) this.$('.pause').hidden = true;
    if (usualTrips && usualTripTexts) {
      this.renderPause(state);
      this.$('.tracking-label').textContent = usualTripTexts.labels.tracking;
      this.$('[name="tracking"]').checked = usualTrips.settings.tracking;
      this.$('.warnings-label').textContent = usualTripTexts.labels.warnings;
      this.$('[name="warnings"]').checked = usualTrips.settings.warnings;
      this.$('.note').textContent = this.note ?? '';
    }

    this.$('.content').hidden = !profile;
    this.$('.error').hidden = Boolean(profile);
    if (!profile) {
      this.$('.error').text = errors.profile; // E2
      return;
    }
    const { account, quickAccess, forYourTrips } = profile;
    this.$('.title').textContent = profile.title;
    this.$('.initials').textContent = account.initials;
    this.$('.name').textContent = account.name;
    this.$('.email').textContent = account.email;
    this.$('.account-action').textContent = account.action;

    this.$('#profile-quick').textContent = quickAccess.title;
    this.$('.customize').textContent = quickAccess.customize;
    this.$('.widgets').replaceChildren(...quickAccess.widgets.map(widget => {
      // A widget with an address opens it; the others are not simulated.
      const tile = widget.href ? el('a', 'block widget') : el('button', 'reset-button block widget not-simulated');
      if (widget.href) tile.href = widget.href;
      else tile.type = 'button';
      tile.append(el('span', 'widget-label', widget.label));
      if (widget.action) tile.append(el('span', 'link', widget.action));
      const item = el('li');
      item.append(tile);
      return item;
    }));
    this.$('.add').textContent = `+ ${quickAccess.add}`;

    this.$('#profile-trips').textContent = forYourTrips.title;
    this.$('.cards').replaceChildren(...forYourTrips.cards.map(card => {
      const button = el('button', 'reset-button block not-simulated');
      button.type = 'button';
      button.append(el('span', 'card-title', card.title), el('span', 'link', card.action));
      const item = el('li');
      item.append(button);
      return item;
    }));

    this.$('.sections').replaceChildren(...profile.sections.map(name => {
      const button = el('button', 'reset-button block row not-simulated', name);
      button.type = 'button';
      const item = el('li');
      item.append(button);
      return item;
    }));
    this.$('.logout').textContent = profile.logout;
    this.$('.version').textContent = profile.version;
  }
}

AppScreenProfile.define();
