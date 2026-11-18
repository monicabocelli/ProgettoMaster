// F4 · P4.1, P4.2 — "Altri modi per tornare": during a disruption, the other ways home from where the commuter is,
// buses included, and the last stop for the bus home. Reads state.otherWays, state.otherWaysTexts, state.disruptionLive.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { checkDisruption } from '../../js/f4/controller.js';

class AppScreenOtherWays extends AppElement {
  static tag = 'app-screen-other-ways';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#journey" aria-label="Torna a Infomobilità">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <p class="alert" hidden></p>
        <p class="position"></p>
        <app-get-off-here hidden></app-get-off-here>
        <div class="groups"></div>
        <app-state-message class="no-way" kind="empty" hidden></app-state-message>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
      <app-bottom-nav current="journey"></app-bottom-nav>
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
    const { labels } = state.otherWaysTexts;
    const { home } = state.otherWays.trip;
    const live = state.disruptionLive;
    const result = checkDisruption(state);
    const view = result.view;

    this.$('.title').textContent = labels.screenTitle;
    this.$('.alert').hidden = !view;
    this.$('.alert').textContent = fill(labels.disrupted, { home });

    const position = this.$('.position');
    if (result.outcome === 'idle') position.textContent = labels.idle;
    else if (result.outcome === 'ended') position.textContent = labels.ended;
    else if (result.outcome === 'no-disruption') position.textContent = fill(labels.noDisruption, { home });
    else position.textContent = fill(view.onTrain ? labels.onTrain : labels.atStation, { stop: live.stop });

    const getOff = this.$('app-get-off-here');
    getOff.hidden = !view?.lastStop;
    if (view?.lastStop) getOff.data = { lastStop: view.lastStop, home, labels };

    this.$('.no-way').hidden = result.outcome !== 'no-way';
    this.$('.no-way').text = labels.noWay;
    this.$('.groups').replaceChildren(...(view?.groups ?? []).map(group => this.group(group, labels)));
  }

  group({ stop, ways }, labels) {
    const section = el('section', 'group');
    const list = el('ul', 'ways');
    list.setAttribute('role', 'list');
    list.append(...ways.map(way => {
      const card = el('app-way-card');
      card.setAttribute('role', 'listitem');
      card.data = { way, labels };
      return card;
    }));
    section.append(el('h2', 'group-title', fill(labels.waysFrom, { stop })), list);
    return section;
  }
}

AppScreenOtherWays.define();
