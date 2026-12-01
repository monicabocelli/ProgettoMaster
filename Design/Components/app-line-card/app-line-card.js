// Card di linea (reference 10-cerca-linea): the line's name, cut with an ellipsis, its notices in blue and a chevron;
// a blue bar on the left. Data: { name, notices } — notices: the text to show, or null. The page listens to "click".
import { AppElement } from '../../js/app-element.js';

class AppLineCard extends AppElement {
  static tag = 'app-line-card';
  static template = `
    <button class="reset-button line" type="button">
      <span class="name"></span>
      <span class="notices"></span>
      <img class="icon chevron" src="Assets/icons/chevron-right.svg" alt="">
    </button>`;

  set data({ name, notices }) {
    this.$('.name').textContent = name;
    this.$('.notices').textContent = notices ?? '';
    this.$('.notices').hidden = !notices;
  }
}

AppLineCard.define();
