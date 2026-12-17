// F29-R7 · setting a usual trip by hand: days, starting station, destination, hour of departure or of arrival →
// the trips between the two stations from that hour on (an arrival hour: moved to it) (tripsNear; E17 only with none) → one picked → shown back
// (E18 legs with no real time; E9 already on it) → saved as a favourite with all its legs.
// The trips found open in a page of their own, #trip-new/options (the one arriving first marked "Viaggio più veloce"); its
// back arrow returns to the form, filled in. A trip found opens in a card from the bottom: its legs, and Salva viaggio.
// Only for adding a trip: a saved trip is changed in Modifica viaggio (#trip-edit/<id>), never swapped from here.
import { AppElement } from '../../js/app-element.js';
import { el, sentences } from '../../js/dom.js';
import { getState, set, setMany } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { tripsNear, legText, fasterAlternative, tripName } from '../../js/f29/usual-trip.js';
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
          <button class="reset-button selector hour-selector" type="button" aria-haspopup="dialog">
            <span class="hour-text"><span class="hour-kind"></span><span class="hour-chosen"></span></span>
            <img class="icon" src="Assets/icons/chevron-down.svg" alt="">
          </button>
          <app-button class="search-button" type="submit"></app-button>
        </form>

        <p class="message" role="status"></p>
        <ul class="options" role="list" hidden></ul>

        <!-- Dettagli viaggio: a card from the bottom, laid out as a way of F4 (app-screen-way), Salva viaggio at the bottom. -->
        <dialog class="picked" aria-labelledby="picked-title">
          <span class="handle" aria-hidden="true"></span>
          <h2 class="picked-title" id="picked-title"></h2>
          <section class="block summary">
            <app-badge class="fastest" hidden></app-badge>
            <p class="route-text"></p>
            <p class="times"></p>
            <p class="days-text"></p>
          </section>
          <section class="block">
            <app-way-stops class="stops"></app-way-stops>
          </section>
          <app-faster-way hidden></app-faster-way>
          <app-button class="save"></app-button>
        </dialog>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
    </div>
    <app-bottom-sheet class="sheet"></app-bottom-sheet>
    <app-time-sheet class="time-sheet"></app-time-sheet>`;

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
    const sheet = this.$('.picked');
    sheet.onclick = event => { // a tap on the backdrop closes the card without choosing
      if (event.target === sheet) sheet.close();
    };
    // The days are chosen in a bottom sheet with check boxes, as the kind of lines in Cerca linea.
    this.$('.selector').onclick = () => this.$('.sheet').open();
    this.$('.sheet').addEventListener('sheet-confirm', event => this.setDays(event.detail.value));
    // The hour, of departure or of arrival, in a bottom sheet with two wheels (Moodboard/Trenord/SelezioneOrario.jpg).
    this.$('.hour-selector').onclick = () => this.$('.time-sheet').open();
    this.$('.time-sheet').addEventListener('time-confirm', event => this.setHour(event.detail.kind, event.detail.hour));
    const box = this.$('app-faster-way');
    box.addEventListener('faster-decline', () => { box.hidden = true; });
    box.addEventListener('faster-accept', () => {
      const { query, faster } = this.suggestion;
      // The hour follows the faster way: its departure, or its arrival for a trip set by arrival.
      this.pick(faster, { ...query, hour: query.hourKind === 'arrival' ? faster.arrives : faster.departs });
    });
    if (this.getAttribute('item-id')) this.showOptions(state);
  }

  fillForm(state) {
    const { labels } = this.texts;
    this.$('app-page-header').label = labels.newTitle;
    this.$('.days-legend').textContent = labels.daysAndHours;
    const last = state.newTripQuery;
    this.setDays(last?.days ?? []);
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
    if (last) {
      for (const name of ['from', 'to']) form.elements[name].value = last[name];
    }
    this.setHour(last?.hourKind ?? 'departure', last?.hour ?? null);
    // Da · A as in Cerca viaggio (Moodboard/Trenord/14): the round button swaps the two stations.
    this.$('.swap').setAttribute('aria-label', labels.swapStations);
    this.$('.swap').onclick = () => {
      [form.elements.from.value, form.elements.to.value] = [form.elements.to.value, form.elements.from.value];
    };
    this.$('.search-button').textContent = labels.search;
    this.$('.save').textContent = labels.confirmTrip;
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

  // hour: "HH:MM", or null before one is chosen. The sheet opens on it, or on the time now.
  setHour(kind, hour) {
    const { labels } = this.texts;
    this.hourKind = kind;
    this.hour = hour;
    this.$('.hour-kind').textContent = labels[kind];
    this.$('.hour-chosen').textContent = hour ? fill(labels.hourAt, { hour }) : labels.hourPlaceholder;
    this.$('.time-sheet').data = {
      title: labels.hourSheetTitle, kinds: ['departure', 'arrival'].map(id => ({ id, label: labels[`${id}Tab`] })),
      kind, hour: hour ?? getState().time ?? '08:00', hoursLabel: labels.hours, minutesLabel: labels.minutes,
      cancelLabel: labels.cancel, confirmLabel: labels.confirm
    };
  }

  query() {
    const form = this.$('.search');
    return {
      days: this.days,
      from: form.elements.from.value,
      to: form.elements.to.value,
      hourKind: this.hourKind,
      hour: this.hour
    };
  }

  // The form: a search with trips opens them in #trip-new/options; one without (E17) says so here.
  search() {
    const { messages, labels } = this.texts;
    const query = this.query();
    if (![query.from, query.to].every(name => this.stations.includes(name))) return this.show(messages.pickStation);
    if (query.days.length === 0) return this.show(messages.pickDays);
    if (!query.hour) return this.show(messages.pickHour);
    const { timetable, usualTrips } = getState();
    const options = tripsNear(timetable, query, usualTrips.settings.listSize);
    if (options.length === 0) return this.show(fill(messages.noMatch, { kind: labels[query.hourKind], hour: query.hour })); // E17
    set('newTripQuery', query);
    location.hash = '#trip-new/options';
  }

  // The trips found for the last search, each as a card: its hours and duration (B2), its legs and, for the one shorter than all
  // the others (several can arrive together), "Viaggio più veloce".
  found(state) {
    const query = state.newTripQuery;
    if (!query) return null;
    const options = tripsNear(state.timetable, query, state.usualTrips.settings.listSize);
    const duration = option => (toMinutes(option.arrives) - toMinutes(option.departs) + 1440) % 1440;
    const cards = options.map(option => ({
      option,
      card: {
        name: fill(this.texts.labels.tripOption, { departs: option.departs, arrives: option.arrives, minutes: duration(option) }), legs: option.legs,
        badges: options.every(o => o === option || duration(option) < duration(o)) && options.length > 1
          ? [{ label: this.texts.labels.fastest }] : []
      }
    }));
    return { query, cards };
  }

  // Another page than the form: its title and where its back arrow goes.
  page(title, back, backLabel) {
    this.$('.search').hidden = true;
    const header = this.$('app-page-header');
    header.label = title;
    header.setAttribute('back', back);
    header.setAttribute('back-label', backLabel);
  }

  // #trip-new/options: the trips found, to open one. With no search made, the form.
  showOptions(state) {
    const found = this.found(state);
    if (!found) return location.replace('#trip-new');
    const { labels } = this.texts;
    this.page(labels.pickOne, '#trip-new', labels.newTitle);
    this.$('.options').hidden = false;
    this.$('.options').replaceChildren(...found.cards.map(({ card, option }) => {
      const row = el('app-trip-row');
      // A link, to reach and open with the keyboard too; it opens the card from the bottom, not another page.
      row.data = { ...card, href: '#trip-new/options' };
      row.onclick = event => {
        event.preventDefault();
        this.pick(option, found.query, card.badges);
      };
      const item = el('li');
      item.append(row);
      return item;
    }));
  }

  // The trip found, in the card from the bottom. In the prototype any day goes (tripsNear): no E7 here.
  pick(option, query, badges = []) {
    this.show('');
    const legs = option.legs.map(({ days, ...leg }) => leg); // The saved legs are watched on the trip's days.
    this.picked = { days: query.days, from: option.from, to: option.to, hourKind: query.hourKind, hour: query.hourKind === 'arrival' ? option.arrives : option.departs, legs };
    const { labels } = this.texts;
    this.$('.picked-title').textContent = labels.checkTitle;
    this.$('.fastest').hidden = !badges.length;
    this.$('.fastest').textContent = badges[0]?.label ?? '';
    this.$('.route-text').textContent = `${option.from} → ${option.to}`;
    this.$('.times').textContent = `${fill(labels.leaves, { hour: legs[0].departs })} · ${fill(labels.arrives, { hour: legs.at(-1).arrives })}`;
    this.$('.days-text').textContent = query.days.join(', ');
    // As in the page of a saved trip: where each leg starts and ends, with its times, and the change between.
    this.$('.stops').data = {
      labels,
      legs: legs.map(leg => ({
        mode: leg.mode, line: leg.line,
        stops: [{ name: leg.from, time: leg.departs }, { name: leg.to, time: leg.arrives }],
        notes: leg.realTime ? [] : [{ text: labels.noRealTime }] // E18
      }))
    };
    if (!this.$('.picked').open) this.$('.picked').showModal();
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
    const { day, time } = getState();
    // When it was added: a trip saved while its run of today is on is not "In corso" (js/f29/usual-trip.js tripsInUse).
    // Home shows it, In programma, the day it is added.
    saveTrip({ ...this.picked, status: 'set-by-hand', added: { day, time } });
    // A new trip starts from an empty form. I miei viaggi says it was saved, and what saving it gives (F29-R9).
    setMany({ newTripQuery: null, notice: fill(this.texts.messages.saved, { trip: tripName(this.picked) }) });
    location.hash = '#my-trips'; // I miei viaggi, with the trip just added
  }

  show(text) {
    sentences(this.$('.message'), text);
  }
}

AppScreenNewTrip.define();
