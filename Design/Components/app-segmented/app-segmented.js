// Controllo segmentato (Design-instructions.md › Controlli; reference 17-notifiche): a pill of options, the selected one filled green.
// Data: { options: [{ id, label }], selected }. Sends "select" with { id } when an option is chosen.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

class AppSegmented extends AppElement {
  static tag = 'app-segmented';
  static template = `<div class="segmented" role="tablist"></div>`;

  set data({ options, selected }) {
    this.$('.segmented').replaceChildren(...options.map(({ id, label }) => {
      const tab = el('button', 'reset-button option', label);
      tab.type = 'button';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', String(id === selected));
      tab.onclick = () => this.emit('select', { id });
      return tab;
    }));
  }
}

AppSegmented.define();
