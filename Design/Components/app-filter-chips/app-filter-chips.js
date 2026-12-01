// Chip di filtro (reference 09-infomobilita "Treni · Stazioni · Linee"): pills with a green border; the chosen one is
// filled green, the others light green. Data: { options: [{ id, label }], selected }. Event: select, detail { id }.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

class AppFilterChips extends AppElement {
  static tag = 'app-filter-chips';
  static template = `<div class="chips" role="radiogroup"></div>`;

  set label(text) { this.$('.chips').setAttribute('aria-label', text); }

  set data({ options, selected }) {
    this.$('.chips').replaceChildren(...options.map(({ id, label }) => {
      const chip = el('button', 'reset-button chip', label);
      chip.type = 'button';
      chip.setAttribute('role', 'radio');
      chip.setAttribute('aria-checked', String(id === selected));
      chip.onclick = () => this.emit('select', { id });
      return chip;
    }));
  }
}

AppFilterChips.define();
