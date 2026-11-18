// Control/Station selector. Data: station name. Sends "station-select" on tap.
import { AppElement } from '../../js/app-element.js';

class AppStationSelector extends AppElement {
  static tag = 'app-station-selector';
  static template = `
    <button class="reset-button station-selector" type="button">
      <span class="copy">
        <span class="eyebrow">Prossime partenze da:</span>
        <span class="station"></span>
      </span>
      <span class="expand">
        <img class="icon icon--inverse" src="Assets/icons/chevron-down.svg" alt="">
      </span>
    </button>`;

  connectedCallback() {
    this.$('button').onclick = () => this.emit('station-select');
  }

  set station(name) {
    this.$('.station').textContent = name;
  }
}

AppStationSelector.define();
