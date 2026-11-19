// F2 · Verifica coincidenza: where the commuter is on the metro, and the connection check.
// Reads state.connection (data/connection.json) and state.connectionLive (the scenario) from the store.
import { AppElement } from '../../js/app-element.js';
import { subscribe } from '../../js/store.js';
import { checkConnection, fill } from '../../js/f2/connection-check.js';

class AppScreenConnection extends AppElement {
  static tag = 'app-screen-connection';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#journey" aria-label="Torna a Infomobilità">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <p class="position"></p>
        <app-connection-check hidden></app-connection-check>
        <a class="settings" href="#connection-settings"></a>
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

  render({ connection, connectionLive, connectionCheck, errors }) {
    this.$('.error').hidden = Boolean(connection);
    if (!connection) {
      this.$('.error').text = errors.connection; // E2
      return;
    }
    const { labels, trip } = connection;
    this.$('.title').textContent = labels.screenTitle;
    this.$('.settings').textContent = labels.settingsLink;

    // The warning just sent is already the store's lastTold, so the screen shows the state, not "Aggiornamento".
    const result = checkConnection(connection, connectionLive, connectionCheck.lastTold);
    const position = this.$('.position');
    if (result.outcome === 'idle') position.textContent = labels.idle;
    else if (result.outcome === 'ended') position.textContent = labels.tripEnded;
    else if (result.outcome === 'not-usual') position.textContent = labels.notUsual; // E8
    else if (!connectionLive.metroStop) position.textContent = fill(labels.positionUnknown, { line: trip.metroLine }); // E2
    else position.textContent = fill(labels.onMetro, { line: trip.metroLine, stop: connectionLive.metroStop });

    const check = this.$('app-connection-check');
    check.hidden = !result.ways;
    if (result.ways) check.data = { result, labels, destination: trip.destination };
  }
}

AppScreenConnection.define();
