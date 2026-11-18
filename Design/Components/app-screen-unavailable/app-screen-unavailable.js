// A screen that exists in the navigation but is not simulated (E10). Attribute: current — the screen asked for.
import { AppElement } from '../../js/app-element.js';

class AppScreenUnavailable extends AppElement {
  static tag = 'app-screen-unavailable';
  static template = `
    <div class="screen">
      <div class="content">
        <app-state-message kind="unavailable"></app-state-message>
      </div>
    </div>`;

  connectedCallback() {
    this.$('app-state-message').text = 'Questa sezione non è disponibile in questo prototipo.';
    const nav = document.createElement('app-bottom-nav');
    nav.setAttribute('current', this.getAttribute('current'));
    this.$('.screen').append(nav);
  }
}

AppScreenUnavailable.define();
