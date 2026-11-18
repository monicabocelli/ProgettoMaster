// F2 · P2.3 — "La mia coincidenza": the change station, the usual train, the other way and the commuter's delay rule,
// saved with the trip (spec section 5). Saving changes the store; the connection is checked again at once.
import { AppElement } from '../../js/app-element.js';
import { getState, set } from '../../js/store.js';

// Form field = key of data/connection.json "trip"; true = a number.
const FIELDS = {
  changeStation: false, connectionTime: false, otherStation: false,
  otherTime: false, delayRuleMinutes: true, walkMinutes: true
};

class AppScreenConnectionSettings extends AppElement {
  static tag = 'app-screen-connection-settings';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#connection" aria-label="Torna a Verifica coincidenza">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title">La mia coincidenza</h1>
      </header>
      <form class="form">
        <fieldset>
          <legend>Il mio viaggio</legend>
          <label>Stazione dove cambio <input name="changeStation" required></label>
          <label>Treno che prendo lì <input name="connectionTime" type="time" required></label>
        </fieldset>
        <fieldset>
          <legend>L'altra strada</legend>
          <label>Altra stazione sulla stessa metro <input name="otherStation" required></label>
          <label>Treno che prendo da lì <input name="otherTime" type="time" required></label>
        </fieldset>
        <fieldset>
          <legend>La mia regola</legend>
          <label>Prendo l'altra strada se il treno ha almeno questi minuti di ritardo
            <input name="delayRuleMinutes" type="number" min="1" max="60" required></label>
          <label>Minuti a piedi dalla metro al binario
            <input name="walkMinutes" type="number" min="0" max="30" required></label>
        </fieldset>
        <button class="save" type="submit">Salva</button>
      </form>
      <app-bottom-nav current="journey"></app-bottom-nav>
    </div>`;

  connectedCallback() {
    const form = this.$('form');
    const { trip } = getState().connection ?? {};
    if (!trip) return; // E2: nothing to edit; the connection screen shows the error.
    for (const name of Object.keys(FIELDS)) form.elements[name].value = trip[name];

    form.onsubmit = event => {
      event.preventDefault();
      const next = { ...getState().connection.trip };
      for (const [name, isNumber] of Object.entries(FIELDS)) {
        const value = form.elements[name].value.trim();
        next[name] = isNumber ? Number(value) : value;
      }
      set('connection.trip', next);
      location.hash = '#connection';
    };
  }
}

AppScreenConnectionSettings.define();
