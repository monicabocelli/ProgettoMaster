// Control/Journey search. Sends "journey-search" on tap.
import { AppElement } from '../../js/app-element.js';

class AppJourneySearch extends AppElement {
  static tag = 'app-journey-search';
  static template = `
    <button class="reset-button journey-search" type="button">
      <span class="label">CERCA VIAGGIO</span>
      <img class="icon" src="Assets/icons/search.svg" alt="">
    </button>`;

  connectedCallback() {
    this.$('button').onclick = () => this.emit('journey-search');
  }
}

AppJourneySearch.define();
