// Header of a secondary page in the Trenord app: back arrow, centred title, optional action on the right.
// Attribute: back — the address the arrow goes to. Property: label — the title. Slot "action": the right-hand button.
import { AppElement } from '../../js/app-element.js';

class AppPageHeader extends AppElement {
  static tag = 'app-page-header';
  static template = `
    <header class="bar">
      <a class="back" aria-label="Indietro">
        <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
      </a>
      <h1 class="title"></h1>
      <span class="action"><slot name="action"></slot></span>
    </header>`;

  static observedAttributes = ['back'];

  attributeChangedCallback() {
    this.$('.back').href = this.getAttribute('back');
  }

  set label(text) {
    this.$('.title').textContent = text;
  }
}

AppPageHeader.define();
