// Control/Information banner. Data: label. Sends "banner-open" on tap.
import { AppElement } from '../../js/app-element.js';

class AppInfoBanner extends AppElement {
  static tag = 'app-info-banner';
  static template = `
    <button class="reset-button info-banner" type="button">
      <img class="icon info-icon" src="Assets/icons/warning-information.svg" alt="">
      <span class="label"></span>
      <img class="icon open" src="Assets/icons/chevron-right-information.svg" alt="">
    </button>`;

  connectedCallback() {
    this.$('button').onclick = () => this.emit('banner-open');
  }

  set label(text) {
    this.$('.label').textContent = text;
  }
}

AppInfoBanner.define();
