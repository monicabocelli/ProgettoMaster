// F29-R7 · setting a usual trip by hand: days, starting station, destination, hour of departure or of arrival →
// the trips at exactly that hour (E17 if none) → one picked (E7 if a leg misses a day) → shown back as one line
// (E18 legs with no real time; E9 already on it) → saved as a favourite with all its legs.
// Attribute item-id: "<trip id>" changes that trip (R8, E8); "proposal" changes the proposal (R4); none adds one.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { getState, set } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { searchTrips, missingDay, tripLine, legText } from '../../js/f29/usual-trip.js';
import { saveTrip, tripsInUseNow } from '../../js/f29/controller.js';

class AppScreenNewTrip extends AppElement {
  static tag = 'app-screen-new-trip';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#my-trips" aria-label="Torna a I miei viaggi">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <form class="form search">
          <fieldset class="weekdays"><legend class="days-legend"></legend></fieldset>
          <label><span class="from-label"></span> <select name="from" required></select></label>
          <label><span class="to-label"></span> <select name="to" required></select></label>
          <fieldset class="kind">
            <legend class="kind-legend"></legend>
            <label class="check"><input type="radio" name="hourKind" value="departure" checked> <span class="departure"></span></label>
            <label class="check"><input type="radio" name="hourKind" value="arrival"> <span class="arrival"></span></label>
          </fieldset>
          <label><span class="hour-label"></span> <input name="hour" type="time" required></label>
          <button class="primary search-button" type="submit"></button>
        </form>

        <p class="message" role="status"></p>
        <section class="options-block" hidden>
          <h2 class="block-title options-title"></h2>
          <ul class="options" role="list"></ul>
        </section>

        <section class="block check" hidden>
          <h2 class="block-title check-title"></h2>
          <p class="line"></p>
          <ul class="warnings" role="list"></ul>
          <button class="primary save" type="button"></button>
        </section>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
    </div>`;

  connectedCallback() {
    const state = getState();
    const ok = state.usualTrips && state.usualTripTexts && state.timetable;
    this.$('.error').hidden = Boolean(ok);
    this.$('.search').hidden = !ok;
    if (!ok) {
      this.$('.error').text = state.errors.timetable ?? state.errors.usualTrips ?? state.errors.usualTripTexts; // E2
      return;
    }
    this.texts = state.usualTripTexts;
    this.fillForm(state);
    this.$('.search').onsubmit = event => {
      event.preventDefault();
      this.search();
    };
    this.$('.save').onclick = () => this.save();
  }

  // The trip to change, or the proposal, fills the form (F29-R4, R8).
  source(state) {
    const id = this.getAttribute('item-id');
    if (id === 'proposal') return state.usualTrips.proposal;
    return state.usualTrips.trips.find(t => t.id === id) ?? null;
  }

  fillForm(state) {
    const { labels } = this.texts;
    const start = this.source(state);
    this.$('.title').textContent = start ? labels.changeTitle : labels.newTitle;
    this.$('.days-legend').textContent = labels.days;
    this.$('.weekdays').append(...labels.weekdays.map(day => {
      const label = el('label', 'check');
      const box = Object.assign(el('input'), { type: 'checkbox', name: 'days', value: day, checked: Boolean(start?.days.includes(day)) });
      label.append(box, ` ${day}`);
      return label;
    }));
    const stations = [...new Set(state.timetable.flatMap(o => [o.from, o.to]))].sort();
    const form = this.$('.search');
    for (const name of ['from', 'to']) {
      form.elements[name].append(...stations.map(s => Object.assign(el('option', null, s), { value: s })));
      this.$(`.${name}-label`).textContent = labels[name];
    }
    this.$('.kind-legend').textContent = labels.hourKind;
    this.$('.departure').textContent = labels.departure;
    this.$('.arrival').textContent = labels.arrival;
    this.$('.hour-label').textContent = labels.hour;
    this.$('.search-button').textContent = labels.search;
    this.$('.options-title').textContent = labels.pickOne;
    this.$('.check-title').textContent = labels.checkTitle;
    this.$('.save').textContent = labels.save;
    if (start) {
      form.elements.from.value = start.from;
      form.elements.to.value = start.to;
      form.elements.hourKind.value = start.hourKind;
      form.elements.hour.value = start.hour;
    } else {
      form.elements.to.value = stations.find(s => s !== form.elements.from.value);
    }
  }

  query() {
    const form = this.$('.search');
    return {
      days: [...form.querySelectorAll('input[name="days"]:checked')].map(box => box.value),
      from: form.elements.from.value,
      to: form.elements.to.value,
      hourKind: form.elements.hourKind.value,
      hour: form.elements.hour.value
    };
  }

  search() {
    const { messages, labels } = this.texts;
    const query = this.query();
    this.$('.check').hidden = true;
    this.$('.options-block').hidden = true;
    if (query.days.length === 0) return this.show(messages.pickDays);
    const { timetable, usualTrips } = getState();
    const options = searchTrips(timetable, query, usualTrips.settings.listSize);
    if (options.length === 0) return this.show(fill(messages.noMatch, { kind: labels[query.hourKind], hour: query.hour })); // E17
    this.show('');
    this.$('.options-block').hidden = false;
    this.$('.options').replaceChildren(...options.map(option => {
      const button = el('button', 'option reset-button');
      button.type = 'button';
      button.append(el('strong', null, `${option.departs} → ${option.arrives}`), ...option.legs.map(leg => el('span', null, legText(leg))));
      button.onclick = () => this.pick(option, query);
      const item = el('li');
      item.append(button);
      return item;
    }));
  }

  // E7: a leg that misses one of the days is named, and the trip is not kept until corrected.
  pick(option, query) {
    const { messages } = this.texts;
    const missing = missingDay(option, query.days);
    if (missing) {
      this.$('.check').hidden = true;
      return this.show(fill(messages.notRunning, { ...missing.leg, day: missing.day }));
    }
    this.show('');
    const legs = option.legs.map(({ days, ...leg }) => leg); // The saved legs are watched on the trip's days.
    this.picked = { days: query.days, from: option.from, to: option.to, hourKind: query.hourKind, hour: query.hour, legs };
    this.$('.line').textContent = tripLine(this.picked);
    const notes = legs.filter(leg => !leg.realTime).map(leg => fill(messages.noRealTime, leg)); // E18
    const id = this.getAttribute('item-id');
    if (id && tripsInUseNow(getState()).some(t => t.id === id)) notes.push(messages.fromNext); // E9
    this.$('.warnings').replaceChildren(...notes.map(text => el('li', null, text)));
    this.$('.check').hidden = false;
  }

  save() {
    const state = getState();
    const id = this.getAttribute('item-id');
    const replaces = id === 'proposal' ? state.usualTrips.proposal?.replaces ?? null : this.source(state)?.id ?? null;
    const saved = saveTrip({ ...this.picked, status: 'set-by-hand' }, replaces);
    if (id === 'proposal') set('usualTrips.proposal', null);
    location.hash = `#my-trips/${saved}`;
  }

  show(text) {
    this.$('.message').textContent = text;
  }
}

AppScreenNewTrip.define();
