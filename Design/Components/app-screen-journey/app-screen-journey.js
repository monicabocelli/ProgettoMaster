// Viaggio in corso (secondary page of Viaggi): the trip with its legs. Reads state.journey from the store (data/journey.json).
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';

class AppScreenJourney extends AppElement {
  static tag = 'app-screen-journey';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#my-trips" aria-label="Torna a I miei viaggi">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="bar-title">Viaggio in corso</h1>
      </header>
      <div class="content">
        <section class="card">
          <h2 class="title"></h2>
          <p class="muted">Arrivo previsto <span class="arrival"></span> · obiettivo <span class="target"></span></p>
          <ul class="legs" role="list"></ul>
          <app-state-message class="empty" kind="empty" hidden></app-state-message>
        </section>
        <app-state-message class="error" kind="error" hidden></app-state-message>
        <a class="connection-link" href="#connection">
          Verifica coincidenza
          <img class="icon" src="Assets/icons/chevron-right.svg" alt="">
        </a>
        <a class="connection-link" href="#other-ways">
          Altri modi per tornare
          <img class="icon" src="Assets/icons/chevron-right.svg" alt="">
        </a>
      </div>
    </div>`;

  connectedCallback() {
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render({ journey, errors }) {
    this.$('.card').hidden = !journey;
    this.$('.error').hidden = Boolean(journey);
    if (!journey) {
      this.$('.error').text = errors.journey; // E2
      return;
    }
    this.$('.title').textContent = journey.title;
    this.$('.arrival').textContent = journey.arrivalTime;
    this.$('.target').textContent = journey.targetArrival;

    this.$('.empty').hidden = journey.legs.length > 0; // E4
    this.$('.empty').text = 'Nessuna tratta per questo viaggio';
    this.$('.legs').replaceChildren(...journey.legs.map(leg => {
      const item = el('app-leg');
      item.setAttribute('role', 'listitem');
      item.data = leg;
      return item;
    }));
  }
}

AppScreenJourney.define();
