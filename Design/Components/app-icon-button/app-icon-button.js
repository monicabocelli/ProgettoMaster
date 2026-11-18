// Control/Icon button. Attributes: icon (file name in Assets/icons), label (accessible name), event (sent on tap).
// Property: unread (red dot, Figma "toggle unread").
import { AppElement } from '../../js/app-element.js';

class AppIconButton extends AppElement {
  static tag = 'app-icon-button';
  static template = `
    <button class="reset-button icon-button" type="button">
      <img class="icon icon--inverse" alt="">
    </button>`;

  connectedCallback() {
    this.$('img').src = `Assets/icons/${this.getAttribute('icon')}.svg`;
    this.$('button').setAttribute('aria-label', this.getAttribute('label'));
    this.$('button').onclick = () => this.emit(this.getAttribute('event'));
  }

  set unread(value) {
    this.$('button').classList.toggle('icon-button--unread', Boolean(value));
    this.$('button').setAttribute('aria-label', `${this.getAttribute('label')}${value ? ', nuove non lette' : ''}`);
  }
}

AppIconButton.define();
