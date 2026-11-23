// F29-R8 · Modifica viaggio: the rider edits the saved trip itself — its name (e.g. "Torno a casa"), days and legs
// (mode, line, from, to, times). Hour, start and destination follow from the legs. The product checks that what is
// written is correct and plausible (validateTrip) and names every error next to its field; nothing is saved until
// it is right. Salva modifiche saves (as set by hand, R8); Annulla modifiche puts back what is saved. Attribute: item-id.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { getState, set } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { validateTrip, knownStations, EDIT_LIMITS, fasterAlternative, legText } from '../../js/f29/usual-trip.js';
import { toMinutes } from '../../js/scenario-player.js';

const LEG_FIELDS = ['mode', 'line', 'from', 'departs', 'to', 'arrives'];

class AppScreenEditTrip extends AppElement {
  static tag = 'app-screen-edit-trip';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" aria-label="Torna al viaggio">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <form class="form edit" novalidate>
          <p class="summary" role="alert" tabindex="-1"></p>
          <label><span class="name-label"></span> <input name="name" type="text" autocomplete="off"></label>
          <p class="field-error" data-for="name"></p>
          <fieldset class="weekdays"><legend class="days-legend"></legend></fieldset>
          <p class="field-error" data-for="days"></p>
          <h2 class="block-title legs-title"></h2>
          <ol class="legs" role="list"></ol>
          <p class="field-error" data-for="legs"></p>
          <button class="secondary add-leg" type="button"></button>
          <datalist id="stations"></datalist>
          <app-faster-way hidden></app-faster-way>
          <button class="primary save" type="submit" disabled></button>
          <button class="secondary reset" type="button" disabled></button>
        </form>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
    </div>`;

  connectedCallback() {
    const state = getState();
    const id = this.getAttribute('item-id');
    this.$('.back').href = `#my-trips/${id}`;
    const trip = state.usualTrips?.trips.find(t => t.id === id);
    const ok = Boolean(trip && state.usualTripTexts);
    this.$('.error').hidden = ok;
    this.$('.edit').hidden = !ok;
    if (!ok) {
      this.$('.error').text = state.errors.usualTrips ?? state.errors.usualTripTexts ?? 'Questo viaggio non esiste più.'; // E2
      return;
    }
    this.texts = state.usualTripTexts;
    const { labels } = this.texts;
    this.stations = knownStations(state.timetable ?? [], state.usualTrips.trips);
    this.$('#stations').append(...this.stations.map(s => Object.assign(el('option'), { value: s })));

    this.$('.title').textContent = labels.editTitle;
    this.$('.name-label').textContent = labels.name;
    this.$('[name="name"]').placeholder = labels.namePlaceholder;
    this.$('[name="name"]').maxLength = EDIT_LIMITS.nameMax + 10; // over the limit, the check says it
    this.$('.days-legend').textContent = labels.days;
    this.$('.weekdays').append(...labels.weekdays.map(day => {
      const label = el('label', 'check');
      label.append(Object.assign(el('input'), { type: 'checkbox', name: 'days', value: day }), ` ${day}`);
      return label;
    }));
    this.$('.legs-title').textContent = labels.legs;
    this.$('.add-leg').textContent = labels.addLeg;
    this.$('.save').textContent = labels.saveChanges;
    this.$('.reset').textContent = labels.resetChanges;

    this.reset();
    this.$('.edit').oninput = () => this.changed();
    this.$('.edit').onchange = () => this.changed();
    this.$('.reset').onclick = () => this.reset();
    this.$('.add-leg').onclick = () => this.addLeg();
    this.$('.legs').onclick = event => {
      const i = event.target.closest('[data-remove]')?.dataset.remove;
      if (i === undefined) return;
      const legs = this.draft().legs;
      legs.splice(Number(i), 1);
      this.renderLegs(legs);
      this.changed();
    };
    const box = this.$('app-faster-way');
    box.addEventListener('faster-accept', () => {
      const { draft, faster } = this.suggestion;
      this.commit({ ...draft, legs: faster.legs.map(({ days, ...leg }) => leg) });
    });
    box.addEventListener('faster-decline', () => {
      this.declined = JSON.stringify(this.suggestion.draft);
      box.hidden = true;
      this.commit(this.suggestion.draft);
    });
    this.$('.edit').onsubmit = event => {
      event.preventDefault();
      this.save();
    };
  }

  trip() {
    return getState().usualTrips.trips.find(t => t.id === this.getAttribute('item-id'));
  }

  // What the form says now.
  draft() {
    const form = this.$('.edit');
    return {
      name: form.elements.name.value,
      days: [...this.$('.weekdays').querySelectorAll('input:checked')].map(box => box.value),
      legs: [...this.$('.legs').children].map(item =>
        Object.fromEntries(LEG_FIELDS.map(key => [key, item.querySelector(`[data-key="${key}"]`).value.trim()])))
    };
  }

  renderLegs(legs) {
    const { labels } = this.texts;
    this.$('.legs').replaceChildren(...legs.map((leg, i) => {
      const n = i + 1;
      const item = el('li', 'leg');
      const head = el('div', 'leg-head');
      head.append(el('h3', 'leg-title', fill(labels.leg, { n })));
      if (legs.length > 1) {
        const remove = el('button', 'reset-button link remove', fill(labels.removeLeg, { n }));
        remove.type = 'button';
        remove.dataset.remove = i;
        head.append(remove);
      }
      item.append(head);
      const field = (key, label, input) => {
        input.dataset.key = key;
        input.name = `legs.${i}.${key}`;
        input.value = leg[key] ?? '';
        const wrap = el('label', `leg-field leg-${key}`);
        wrap.append(el('span', null, label), input);
        item.append(wrap);
      };
      const mode = el('select');
      mode.append(...labels.modes.map(m => Object.assign(el('option', null, m), { value: m })));
      field('mode', labels.mode, mode);
      field('line', labels.line, Object.assign(el('input'), { type: 'text', autocomplete: 'off' }));
      field('from', labels.from, Object.assign(el('input'), { type: 'text', autocomplete: 'off' }));
      field('departs', labels.legDeparts, Object.assign(el('input'), { type: 'time' }));
      field('to', labels.to, Object.assign(el('input'), { type: 'text', autocomplete: 'off' }));
      field('arrives', labels.legArrives, Object.assign(el('input'), { type: 'time' }));
      item.querySelectorAll('[data-key="from"], [data-key="to"]').forEach(input => input.setAttribute('list', 'stations'));
      item.append(el('p', 'field-error leg-error'));
      return item;
    }));
    this.$('.add-leg').hidden = legs.length >= EDIT_LIMITS.legsMax;
  }

  // A new leg starts where the last one ends.
  addLeg() {
    const legs = this.draft().legs;
    const last = legs.at(-1);
    legs.push({ mode: last?.mode ?? this.texts.labels.modes[0], line: '', from: last?.to ?? '', departs: '', to: '', arrives: '' });
    this.renderLegs(legs);
    this.changed();
    this.$('.legs').lastElementChild.querySelector('[data-key="line"]').focus();
  }

  // Back to what is saved.
  reset() {
    const trip = this.trip();
    this.$('[name="name"]').value = trip.name ?? '';
    this.$('.weekdays').querySelectorAll('input').forEach(box => { box.checked = trip.days.includes(box.value); });
    this.renderLegs(trip.legs);
    this.showErrors([]);
    this.changed();
  }

  saved() {
    const trip = this.trip();
    return { name: trip.name ?? '', days: trip.days, legs: trip.legs.map(leg => Object.fromEntries(LEG_FIELDS.map(k => [k, leg[k]]))) };
  }

  // Salva and Annulla work only when something differs from what is saved.
  changed() {
    const dirty = JSON.stringify(this.draft()) !== JSON.stringify(this.saved());
    this.$('app-faster-way').hidden = true; // a suggestion is for what was written when Salva was pressed
    this.$('.save').disabled = !dirty;
    this.$('.reset').disabled = !dirty;
  }

  // Every error under its field, the field marked; a summary on top, read out at once.
  showErrors(errors) {
    const form = this.$('.edit');
    form.querySelectorAll('[aria-invalid]').forEach(input => input.removeAttribute('aria-invalid'));
    form.querySelectorAll('.field-error').forEach(p => { p.textContent = ''; });
    for (const { field, text } of errors) {
      const [group, i, key] = field.split('.');
      const target = key ? this.$('.legs').children[i]?.querySelector('.leg-error') : this.$(`.field-error[data-for="${group}"]`);
      if (target) target.textContent += (target.textContent ? ' ' : '') + text;
      const input = key ? form.elements[field] : form.elements[group];
      if (input instanceof HTMLElement) input.setAttribute('aria-invalid', 'true');
    }
    this.$('.summary').textContent = errors.length ? fill(this.texts.messages.fixErrors, { count: errors.length }) : '';
    if (errors.length) this.$('.summary').focus();
  }

  save() {
    const state = getState();
    const draft = this.draft();
    const errors = validateTrip(draft, {
      timetable: state.timetable ?? [], stations: this.stations, modes: this.texts.labels.modes, messages: this.texts.messages
    });
    this.showErrors(errors);
    if (errors.length) return;

    // F29-R8: a faster way is offered once for what was written; taken, it replaces the legs and is saved.
    const faster = JSON.stringify(draft) !== this.declined && fasterAlternative(state.timetable ?? [], draft);
    const box = this.$('app-faster-way');
    box.hidden = !faster;
    if (faster) {
      const { labels, messages } = this.texts;
      const minutes = toMinutes(draft.legs.at(-1).arrives) - toMinutes(faster.arrives);
      box.data = { labels, text: fill(messages.faster, { arrives: faster.arrives, minutes, line: faster.legs.map(legText).join(' · ') }) };
      this.suggestion = { draft, faster };
      box.scrollIntoView?.({ block: 'center' });
      return;
    }
    this.commit(draft);
  }

  commit(draft) {
    const state = getState();
    const trip = this.trip();
    // A leg kept as it was keeps what is known of it (real time); a changed one takes it from the timetable, if there.
    const timetableLegs = (state.timetable ?? []).flatMap(o => o.legs);
    const legs = draft.legs.map(leg => {
      const before = trip.legs.find(l => LEG_FIELDS.every(k => l[k] === leg[k]));
      if (before) return before;
      const run = timetableLegs.find(t => t.line === leg.line && t.from === leg.from && t.departs === leg.departs);
      return { ...leg, realTime: run?.realTime ?? false };
    });
    const first = legs[0];
    const last = legs.at(-1);
    const edited = {
      ...trip, name: draft.name.trim(), days: draft.days, legs, from: first.from, to: last.to,
      hour: trip.hourKind === 'arrival' ? last.arrives : first.departs, status: 'set-by-hand'
    };
    set('usualTrips.trips', state.usualTrips.trips.map(t => (t.id === trip.id ? edited : t)));
    location.hash = `#my-trips/${trip.id}`;
  }
}

AppScreenEditTrip.define();
