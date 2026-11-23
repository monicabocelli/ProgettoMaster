// F29 · one usual trip — and, while it is in use, the trip in progress (F29-R9: leg states, F2 and F4 links): how it came to be known, days and hour, every saved leg (F29-R7; E8 a time changed by the timetable, updated by itself; E18 no
// real time), whether it is paused (set in Profilo, R13), "Parto ora" (left later than usual: today's run retimed from now, same legs), Modifica viaggio (R8 → #trip-edit/<id>) and delete (R8).
// Attribute: item-id (from #my-trips/<id>).
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { getState, subscribe, set } from '../../js/store.js';
import { fill, checkConnection } from '../../js/f2/connection-check.js';
import { tripName, legText, canWarn, forToday, retimeTrip } from '../../js/f29/usual-trip.js';
import { tripsInUseNow } from '../../js/f29/controller.js';

class AppScreenMyTrip extends AppElement {
  static tag = 'app-screen-my-trip';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#my-trips" aria-label="Torna a I miei viaggi">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <div class="trip">
          <section class="block in-use" hidden>
            <span class="badge in-use-label"></span>
            <h2 class="block-title in-use-title">Viaggio in corso</h2>
            <p class="arrival muted"></p>
            <ul class="live-legs" role="list"></ul>
            <p class="advice" role="status" hidden></p>
            <a class="go-link" href="#connection">Verifica coincidenza <img class="icon" src="Assets/icons/chevron-right.svg" alt=""></a>
            <a class="go-link" href="#other-ways">Altri modi per tornare <img class="icon" src="Assets/icons/chevron-right.svg" alt=""></a>
          </section>
          <section class="block leave-now" hidden>
            <h2 class="block-title leave-title"></h2>
            <p class="leave-text"></p>
            <button class="primary leave-button" type="button"></button>
            <button class="secondary back-to-usual" type="button"></button>
          </section>
          <section class="block">
            <h2 class="block-title days-title"></h2>
            <p class="days"></p>
            <p class="hour"></p>
            <p class="status muted"></p>
          </section>
          <section class="block">
            <h2 class="block-title legs-title"></h2>
            <ol class="legs"></ol>
          </section>
          <a class="secondary change"></a>
          <button class="secondary delete" type="button"></button>
        </div>
        <p class="note" role="status"></p>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
    </div>`;

  connectedCallback() {
    this.$('.leave-button').onclick = () => this.leaveNow();
    this.$('.back-to-usual').onclick = () => this.setToday(null, getState().usualTripTexts.messages.backToUsualDone);
    this.$('.delete').onclick = () => this.remove();
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  trip(state = getState()) {
    return state.usualTrips?.trips.find(t => t.id === this.getAttribute('item-id'));
  }

  say(text) {
    this.note = text;
    this.$('.note').textContent = text;
  }

  // "Parto ora": the rider leaves now, from where they are. Today's run keeps the same legs on the first runs from now;
  // the system follows those runs (in use, F2 and F4) until they arrive. The saved trip does not change.
  leaveNow() {
    const state = getState();
    const trip = this.trip(state);
    const legs = retimeTrip(trip, state.time, { headways: state.usualTrips.settings.headwayMinutes });
    this.setToday({ day: state.day, legs }, fill(state.usualTripTexts.messages.leavingNow, { from: legs[0].from, arrives: legs.at(-1).arrives }));
  }

  setToday(today, text) {
    const id = this.getAttribute('item-id');
    set('usualTrips.trips', getState().usualTrips.trips.map(t => (t.id === id ? { ...t, today } : t)));
    this.say(text);
  }

  // F29-R8: deleted → no longer followed, its legs no longer watched.
  remove() {
    const { usualTrips, usualTripTexts } = getState();
    const id = this.getAttribute('item-id');
    this.say(usualTripTexts.messages.deleted);
    set('usualTrips.trips', usualTrips.trips.filter(t => t.id !== id));
  }

  render(state) {
    const trip = this.trip(state);
    const texts = state.usualTripTexts;
    this.$('.trip').hidden = !(trip && texts);
    this.$('.note').textContent = this.note ?? '';
    this.$('.error').hidden = Boolean(trip && texts) || Boolean(this.note);
    if (!trip || !texts) {
      this.$('.title').textContent = '';
      this.$('.error').text = state.errors.usualTrips ?? 'Questo viaggio non esiste più.';
      return;
    }

    const { labels } = texts;
    this.$('.title').textContent = tripName(trip);
    // F29-R9: while this trip is in use, the page is also the trip in progress: live state of each leg,
    // expected arrival, and the ways into F2 and F4.
    const inUse = tripsInUseNow(state).some(t => t.id === trip.id);
    const run = forToday(trip, state.day); // today's legs: retimed after "Parto ora", or as saved
    this.$('.in-use').hidden = !inUse;
    this.$('.in-use-label').textContent = labels.inUse;
    // F2: what the connection check says now (e.g. connection lost → "Resta sulla metro fino a Cadorna…"),
    // only when it has something to tell and warnings may speak (F29-R10, R13).
    const f2 = inUse && state.connection && canWarn(state)
      ? checkConnection(state.connection, state.connectionLive, state.connectionCheck.lastTold) : null;
    const advice = f2?.outcome !== 'holds' ? f2?.message : null;
    this.$('.advice').hidden = !advice;
    this.$('.advice').textContent = advice ?? '';

    // Each leg with its live state, in words (P0-R10), as the scenario sets it.
    this.$('.live-legs').replaceChildren(...(inUse ? run.legs : []).map(({ departs, arrives, ...leg }) => {
      const item = el('app-leg');
      item.setAttribute('role', 'listitem');
      item.data = { ...leg, departure: `${departs}–${arrives}` };
      return item;
    }));
    this.$('.arrival').textContent = `Arrivo previsto ${run.legs.at(-1).arrives}`;
    this.$('.days-title').textContent = labels.daysAndHour;
    this.$('.days').textContent = trip.days.join(', ');
    this.$('.hour').textContent = fill(trip.hourKind === 'arrival' ? labels.arrives : labels.leaves, trip);
    this.$('.status').textContent = labels.status[trip.status];

    this.$('.legs-title').textContent = labels.legs;
    this.$('.legs').replaceChildren(...trip.legs.map(leg => {
      const item = el('li', null, legText(leg));
      if (!leg.realTime) item.append(el('span', 'muted', ` · ${labels.noRealTime}`)); // E18
      if (leg.changedFrom) item.append(el('strong', 'updated', ` · ${fill(labels.legUpdated, { was: leg.changedFrom })}`)); // E8
      return item;
    }));

    if (trip.pause) this.$('.status').textContent += ` · ${labels.pausedState}`; // set in Profilo

    // "Parto ora": on the trip's days (or once used today), with the simulated time known.
    const leftToday = trip.today?.day === state.day;
    this.$('.leave-now').hidden = !state.time || !(leftToday || trip.days.includes(state.day));
    this.$('.leave-title').textContent = labels.leaveNowTitle;
    this.$('.leave-text').textContent = leftToday
      ? fill(labels.leftNow, { from: run.legs[0].from, departs: run.legs[0].departs, arrives: run.legs.at(-1).arrives })
      : labels.leaveNowHint;
    this.$('.leave-button').textContent = labels.leaveNow;
    this.$('.leave-button').hidden = leftToday;
    this.$('.back-to-usual').textContent = labels.backToUsual;
    this.$('.back-to-usual').hidden = !leftToday;

    this.$('.change').textContent = labels.edit;
    this.$('.change').href = `#trip-edit/${trip.id}`;
    this.$('.delete').textContent = labels.delete;
  }
}

AppScreenMyTrip.define();
