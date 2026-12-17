// F2 · Verifica coincidenza: where the commuter is on the metro, and the connection check.
// Reads state.connection (data/connection.json) and state.connectionLive (the scenario) from the store.
import { AppElement } from '../../js/app-element.js';
import { getState, set, subscribe } from '../../js/store.js';
import { checkConnection, fill } from '../../js/f2/connection-check.js';
import { chooseWay } from '../../js/f2/controller.js';

class AppScreenConnection extends AppElement {
  static tag = 'app-screen-connection';
  static template = `
    <div class="screen">
      <app-page-header back="#journey" back-label="Torna al viaggio in corso"></app-page-header>
      <div class="content">
        <p class="position"></p>
        <app-connection-check hidden></app-connection-check>
        <a class="settings" href="#connection-settings"></a>
        <app-state-message class="error" kind="error" hidden></app-state-message>
      </div>
    </div>`;

  connectedCallback() {
    // F2-R5: the rider's choice updates "Il mio viaggio" (js/f2/controller.js), then Home shows it.
    this.addEventListener('connection-choice', event => {
      // Home says the choice made, as this page does once chosen.
      const { labels, trip } = getState().connection;
      const { choice } = event.detail;
      set('notice', fill(choice === 'other' ? labels.chosenOther : labels.chosenUsual, { other: trip.otherStation, change: trip.changeStation }));
      chooseWay(choice);
      location.hash = '#home';
    });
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
    this.$('app-page-header').label = labels.screenTitle;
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
    if (result.ways) check.data = { result, labels, destination: trip.destination, choice: connectionCheck.choice };
    // While the rider has a choice to make (F2-R5, as in app-connection-check), no way out to the settings.
    this.$('.settings').hidden = Boolean(result.ways?.[1]?.suggested && !connectionCheck.choice);
  }
}

AppScreenConnection.define();
