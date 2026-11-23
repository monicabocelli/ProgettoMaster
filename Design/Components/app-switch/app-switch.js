// A switch with its label (Design-instructions.md › Controlli › Toggle). The label is the element's text.
// Property: checked. Sends "change" when the rider turns it.
import { AppElement } from '../../js/app-element.js';

class AppSwitch extends AppElement {
  static tag = 'app-switch';
  static template = `
    <label class="switch">
      <input type="checkbox" role="switch">
      <span class="label"><slot></slot></span>
    </label>`;

  connectedCallback() {
    // "change" does not leave the Shadow DOM by itself: it is sent again from the element.
    this.$('input').onchange = () => this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  get checked() { return this.$('input').checked; }
  set checked(value) { this.$('input').checked = Boolean(value); }
}

AppSwitch.define();
