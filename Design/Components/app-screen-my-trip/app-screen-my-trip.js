// F29 · P29.1, P29.2, P29.5 — one usual trip: legs, days and hours, the usual train, the backup with its last point
// and the commuter's own rule; "only my trip". Attribute: item-id (from #my-trips/<id>).
// Editing changes the store: days, leaving time, the rule, and whether the backup is used.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { getState, subscribe, set } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';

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
        <section class="block">
          <h2 class="block-title legs-title"></h2>
          <ol class="legs"></ol>
        </section>
        <section class="block">
          <h2 class="block-title days-title"></h2>
          <p class="days"></p>
          <p class="leaves"></p>
          <p class="usual-train"></p>
        </section>
        <section class="block">
          <h2 class="block-title backup-title"></h2>
          <p class="backup-action"></p>
          <p class="last-point"></p>
          <p class="rule"></p>
        </section>
        <p class="only-my-trip"></p>

        <form class="form" hidden>
          <fieldset class="weekdays"><legend class="days-legend"></legend></fieldset>
          <label>Ora di uscita <input name="leaveTime" type="time" required></label>
          <label>Minuti di ritardo oltre i quali prendo l'alternativa
            <input name="delayRuleMinutes" type="number" min="1" max="60" required></label>
          <label class="check backup-check"><input name="backupEnabled" type="checkbox"> Usa l'alternativa</label>
          <button class="primary" type="submit"></button>
        </form>
        <button class="secondary edit" type="button"></button>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
      <app-bottom-nav current="my-trips"></app-bottom-nav>
    </div>`;

  connectedCallback() {
    this.$('.edit').onclick = () => this.openForm();
    this.$('.form').onsubmit = event => {
      event.preventDefault();
      this.save();
    };
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  trip(state = getState()) {
    const trips = state.usualTrips?.trips ?? [];
    const index = trips.findIndex(t => t.id === this.getAttribute('item-id'));
    return { trip: trips[index], index };
  }

  render(state) {
    const { trip } = this.trip(state);
    const texts = state.usualTripTexts;
    this.$('.error').hidden = Boolean(trip && texts);
    this.$('.content').querySelectorAll('section, .only-my-trip').forEach(node => { node.hidden = !(trip && texts); });
    this.$('.edit').hidden = !(trip && texts) || !this.$('.form').hidden; // Not while the form is open.
    if (!trip || !texts) {
      this.$('.error').text = state.errors.usualTrips ?? 'Questo viaggio non esiste più.';
      return;
    }

    const { labels } = texts;
    this.$('.title').textContent = trip.name;
    this.$('.legs-title').textContent = labels.legs;
    this.$('.legs').replaceChildren(...trip.legs.map(leg =>
      el('li', null, `${leg.mode} ${leg.line} · ${leg.from} → ${leg.to} · ${leg.time}`)));

    this.$('.days-title').textContent = labels.daysAndHours;
    this.$('.days').textContent = trip.days.join(', ');
    this.$('.leaves').textContent = fill(labels.leaves, { place: trip.leavePlace, time: trip.leaveTime });
    this.$('.usual-train').textContent = `${labels.usualTrain}: ${fill(labels.train, trip.usualTrain)}`;

    const backup = trip.backup?.enabled ? trip.backup : null;
    this.$('.backup-title').textContent = labels.backupTitle;
    this.$('.backup-action').textContent = backup ? backup.action : labels.noBackup;
    this.$('.last-point').hidden = !backup;
    this.$('.rule').hidden = !backup;
    if (backup) {
      this.$('.last-point').textContent = fill(labels.lastPoint, backup);
      this.$('.rule').textContent = fill(labels.rule, { train: trip.usualTrain.name, minutes: trip.delayRuleMinutes });
    }
    this.$('.only-my-trip').textContent = labels.onlyMyTrip;
    this.$('.edit').textContent = labels.edit;
    this.$('.primary').textContent = labels.save;
    this.$('.days-legend').textContent = labels.daysAndHours;
    this.$('.backup-check').hidden = !trip.backup; // A trip with no backup set has nothing to switch on.
  }

  openForm() {
    const { trip } = this.trip();
    const { weekdays } = getState().usualTripTexts.labels;
    const form = this.$('.form');
    const fieldset = this.$('.weekdays');
    fieldset.querySelectorAll('label').forEach(node => node.remove());
    weekdays.forEach(day => {
      const label = el('label', 'check');
      const box = el('input');
      Object.assign(box, { type: 'checkbox', name: 'days', value: day, checked: trip.days.includes(day) });
      label.append(box, ` ${day}`);
      fieldset.append(label);
    });
    form.elements.leaveTime.value = trip.leaveTime;
    form.elements.delayRuleMinutes.value = trip.delayRuleMinutes;
    form.elements.backupEnabled.checked = Boolean(trip.backup?.enabled);
    form.hidden = false;
    this.$('.edit').hidden = true;
  }

  save() {
    const { trip, index } = this.trip();
    const form = this.$('.form');
    const days = [...form.querySelectorAll('input[name="days"]:checked')].map(box => box.value);
    const next = {
      ...trip,
      days,
      leaveTime: form.elements.leaveTime.value,
      delayRuleMinutes: Number(form.elements.delayRuleMinutes.value),
      backup: trip.backup ? { ...trip.backup, enabled: form.elements.backupEnabled.checked } : null
    };
    set(`usualTrips.trips.${index}`, next);
    form.hidden = true;
    this.$('.edit').hidden = false;
  }
}

AppScreenMyTrip.define();
