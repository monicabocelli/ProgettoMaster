// Control/Journey search, as a search field (layout: Moodboard/Bolt1 "Where to?"): a search icon, the prompt,
// and on the right the "when" chip. Sends "journey-search" on tap of either.
import { AppElement } from '../../js/app-element.js';

class AppJourneySearch extends AppElement {
  static tag = 'app-journey-search';
  static template = `
    <button class="reset-button journey-search" type="button">
      <img class="icon" src="Assets/icons/search.svg" alt="">
      <span class="label">Dove vai?</span>
      <span class="when">Ora</span>
    </button>`;

  connectedCallback() {
    this.$('button').onclick = () => this.emit('journey-search');
  }
}

AppJourneySearch.define();
