// F29-R7 · setting a usual trip by hand: days, starting station, destination, hour of departure or of arrival →
// the trips at exactly that hour (E17 if none) → one picked (E7 if a leg misses a day) → shown back as one line
// (E18 legs with no real time; E9 already on it) → saved as a favourite with all its legs.
// Only for adding a trip: a saved trip is changed in Modifica viaggio (#trip-edit/<id>), never swapped from here.
import { AppElement } from '../../js/app-element.js';
import { el, sentences } from '../../js/dom.js';
import { getState } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { searchTrips, missingDay, tripLine, legText, fasterAlternative } from '../../js/f29/usual-trip.js';
import { toMinutes } from '../../js/scenario-player.js';
import { saveTrip } from '../../js/f29/controller.js';

class AppScreenNewTrip extends AppElement {
  static tag = 'app-screen-new-trip';
  static template = `
    <div class="screen">
      <app-page-header back="#my-trips" back-label="Torna a I miei viaggi"></app-page-header>
      <div class="content">
        <form class="form search">
          <div class="route">
            <label class="stop"><span class="from-label"></span><input name="from" list="from-list" autocomplete="off" required></label>
            <label class="stop"><span class="to-label"></span><input name="to" list="to-list" autocomplete="off" required></label>
            <datalist id="from-list"></datalist>
            <datalist id="to-list"></datalist>
            <button class="reset-button swap" type="button"><img class="icon" src="Assets/icons/swap-vertical.svg" alt=""></button>
          </div>
          <div class="field">
            <span class="days-legend" id="days-legend"></span>
            <button class="reset-button selector" type="button" aria-haspopup="dialog" aria-labelledby="days-legend days-chosen">
              <span class="days-chosen" id="days-chosen"></span>
              <img class="icon" src="Assets/icons/chevron-down.svg" alt="">
            </button>
          </div>
          <fieldset class="kind">
            <legend class="kind-legend"></legend>
            <label class="check"><input type="radio" name="hourKind" value="departure" checked> <span class="departure"></span></label>
            <label class="check"><input type="radio" name="hourKind" value="arrival"> <span class="arrival"></span></label>
          </fieldset>
          <label><span class="hour-label"></span> <input name="hour" type="time" required></label>
          <app-button class="search-button" type="submit"></app-button>
        </form>

        <p class="message" role="status"></p>
        <section class="options-block" hidden>
          <h2 class="block-title options-title"></h2>
          <ul class="options" role="list"></ul>
        </section>

        <section class="block check" hidden>
          <h2 class="block-title check-title"></h2>
          <p class="line"></p>
          <app-faster-way hidden></app-faster-way>
          <ul class="warnings" role="list"></ul>
          <app-button class="save"></app-button>
        </section>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
    </div>
    <app-bottom-sheet class="sheet"></app-bottom-sheet>`;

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
    // The days are chosen in a bottom sheet with check boxes, as the kind of lines in Cerca linea.
    this.$('.selector').onclick = () => this.$('.sheet').open();
    this.$('.sheet').addEventListener('sheet-confirm', event => this.setDays(event.detail.value));
    const box = this.$('app-faster-way');
    box.addEventListener('faster-decline', () => { box.hidden = true; });
    box.addEventListener('faster-accept', () => {
      const { query, faster } = this.suggestion;
      // The hour follows the faster way: its departure, or its arrival for a trip set by arrival.
      this.pick(faster, { ...query, hour: query.hourKind === 'arrival' ? faster.arrives : faster.departs });
    });
  }

  fillForm(state) {
    const { labels } = this.texts;
    this.$('app-page-header').label = labels.newTitle;
    this.$('.days-legend').textContent = labels.days;
    this.setDays([]);
    // Free fields: from the 3rd character, the stations and metro stops of the timetable that contain the text.
    this.stations = [...new Set(state.timetable.flatMap(o => [o.from, o.to, ...o.legs.flatMap(leg => [leg.from, leg.to])]))].sort();
    const form = this.$('.search');
    for (const name of ['from', 'to']) {
      const field = form.elements[name];
      field.placeholder = labels[`${name}Placeholder`];
      field.oninput = () => {
        const text = field.value.trim().toLowerCase();
        const found = text.length < 3 ? [] : this.stations.filter(s => s.toLowerCase().includes(text));
        this.$(`#${name}-list`).replaceChildren(...found.map(s => Object.assign(el('option'), { value: s })));
      };
      this.$(`.${name}-label`).textContent = `${labels[name]}:`;
    }
    // Da · A as in Cerca viaggio (Moodboard/Trenord/14): the round button swaps the two stations.
    this.$('.swap').setAttribute('aria-label', labels.swapStations);
    this.$('.swap').onclick = () => {
      [form.elements.from.value, form.elements.to.value] = [form.elements.to.value, form.elements.from.value];
    };
    this.$('.kind-legend').textContent = labels.hourKind;
    this.$('.departure').textContent = labels.departure;
    this.$('.arrival').textContent = labels.arrival;
    this.$('.hour-label').textContent = labels.hour;
    this.$('.search-button').textContent = labels.search;
    this.$('.options-title').textContent = labels.pickOne;
    this.$('.check-title').textContent = labels.checkTitle;
    this.$('.save').textContent = labels.save;
  }

  setDays(days) {
    const { labels } = this.texts;
    this.days = days;
    this.$('.days-chosen').textContent = days.length ? days.join(', ') : labels.pickDaysPlaceholder;
    this.$('.sheet').data = {
      title: labels.daysSheetTitle, options: labels.weekdays, selected: days, resetTo: [],
      resetLabel: labels.reset, confirmLabel: labels.confirm, multiple: true
    };
  }

  query() {
    const form = this.$('.search');
    return {
      days: this.days,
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
    if (![query.from, query.to].every(name => this.stations.includes(name))) return this.show(messages.pickStation);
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
    this.$('.warnings').replaceChildren(...notes.map(text => el('li', null, text)));
    this.$('.check').hidden = false;
    this.suggestFaster(query);
  }

  // F29-R7: a faster way for the trip picked, to take or not; taken, it becomes the trip picked.
  suggestFaster(query) {
    const box = this.$('app-faster-way');
    const faster = fasterAlternative(getState().timetable, this.picked);
    box.hidden = !faster;
    if (!faster) return;
    const { labels, messages } = this.texts;
    const minutes = toMinutes(this.picked.legs.at(-1).arrives) - toMinutes(faster.arrives);
    box.data = { labels, text: fill(messages.faster, { arrives: faster.arrives, minutes, line: faster.legs.map(legText).join(' · ') }) };
    this.suggestion = { query, faster };
  }

  save() {
    const saved = saveTrip({ ...this.picked, status: 'set-by-hand' });
    location.hash = `#my-trips/${saved}`;
  }

  show(text) {
    sentences(this.$('.message'), text);
  }
}

AppScreenNewTrip.define();
