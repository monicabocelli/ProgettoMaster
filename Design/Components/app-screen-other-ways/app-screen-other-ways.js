// F4 — "Altri modi per tornare": during a disruption, the list of trips from where the rider is (the usual trip and
// 3 others, fastest first, F4-R5), and the last stop for the bus (F4-R6). Reads state.otherWays, otherWaysTexts, disruptionLive.
import { AppElement } from '../../js/app-element.js';
import { el, sentences } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { checkDisruption } from '../../js/f4/controller.js';

class AppScreenOtherWays extends AppElement {
  static tag = 'app-screen-other-ways';
  static template = `
    <div class="screen">
      <app-page-header back="#journey" back-label="Torna al viaggio in corso"></app-page-header>
      <div class="content">
        <p class="alert" hidden></p>
        <p class="position"></p>
        <app-get-off-here hidden></app-get-off-here>
        <section class="group" hidden>
          <h2 class="group-title"></h2>
          <ol class="ways" role="list"></ol>
          <p class="note"></p>
        </section>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
    </div>`;

  connectedCallback() {
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render(state) {
    const ok = state.otherWays && state.otherWaysTexts;
    this.$('.error').hidden = Boolean(ok);
    if (!ok) {
      this.$('.error').text = state.errors.otherWays ?? state.errors.otherWaysTexts; // E2
      return;
    }
    const { labels, messages } = state.otherWaysTexts;
    const { trip } = state.otherWays;
    const { usual, destination } = trip;
    const result = checkDisruption(state);
    const view = result.view;

    this.$('app-page-header').label = labels.screenTitle;
    // F4-R9: what the warning said, then the list from where the rider is now.
    this.$('.alert').hidden = !view;
    if (view) {
      const values = { mode: usual.mode, time: usual.departure, from: usual.from, delay: view.delay, line: trip.line, destination };
      sentences(this.$('.alert'), fill(messages[view.kind], values));
    }

    const position = this.$('.position');
    if (result.outcome === 'idle') position.textContent = labels.idle;
    else if (result.outcome === 'ended') position.textContent = labels.ended;
    else if (result.outcome === 'in-use') position.textContent = fill(labels.inUse, { destination });
    else if (!view.positionKnown) position.textContent = fill(labels.positionUnknown, { stop: view.stop }); // E2
    else {
      const label = view.onTrain ? labels.onTrain : view.where === 'before-leaving' ? labels.beforeLeaving : labels.atStation;
      position.textContent = fill(label, { stop: view.stop });
    }

    const getOff = this.$('app-get-off-here');
    getOff.hidden = !view?.lastStop;
    if (view?.lastStop) getOff.data = { lastStop: view.lastStop, home: destination, labels };

    this.$('.group').hidden = !view;
    if (!view) return;
    this.$('.group-title').textContent = fill(labels.listTitle, { destination });
    this.$('.ways').replaceChildren(...view.list.map((way, i) => {
      const card = el('app-way-card');
      card.setAttribute('role', 'listitem');
      // The fastest, first in the list, is suggested, when its arrival is known and it runs today (as m.fastest).
      card.data = { way, labels, suggested: i === 0 && way.arrival != null && !way.unavailable };
      return card;
    }));
    // E4: fewer than 3 other trips, or none. E1: times that may not be up to date.
    const notes = [];
    if (view.others === 0) notes.push(labels.noOthers);
    else if (view.others < state.otherWays.settings.otherTrips) notes.push(fill(labels.fewOthers, { count: view.others }));
    if (view.timesUnknown) notes.push(labels.timesMayBeOld);
    this.$('.note').textContent = notes.join(' ');
  }
}

AppScreenOtherWays.define();
