// Header of a page (Design-instructions.md › Header; layout of Moodboard/Bolt1): on the white page, back arrow in a light
// circle on the left, title large and left-aligned, optional action on the right. Attributes: back — the address the arrow goes to (none: a main page, no arrow);
// back-label — what the arrow says to screen readers; label — the title. Property: label. Slot "action": the right-hand button.
import { AppElement } from '../../js/app-element.js';

class AppPageHeader extends AppElement {
  static tag = 'app-page-header';
  static template = `
    <header class="bar">
      <a class="back" aria-label="Indietro" hidden>
        <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
      </a>
      <h1 class="title"></h1>
      <span class="action"><slot name="action"></slot></span>
    </header>`;

  static observedAttributes = ['back', 'back-label', 'label'];

  attributeChangedCallback(name, _, value) {
    if (name === 'back') {
      this.$('.back').hidden = !value;
      this.$('.back').href = value ?? '';
    }
    if (name === 'back-label') this.$('.back').setAttribute('aria-label', value || 'Indietro');
    if (name === 'label') this.$('.title').textContent = value ?? '';
  }

  get label() { return this.$('.title').textContent; }
  set label(text) { this.$('.title').textContent = text; }
}

AppPageHeader.define();
