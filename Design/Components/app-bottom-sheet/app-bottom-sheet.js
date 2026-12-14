// Pannello dal basso (Design-instructions.md › Controlli; reference 11-cerca-linea-tipologia): handle, title, one
// option among several (radio) or, with multiple, any of them (check boxes), Ripristina · Conferma; the page behind
// darkens. A tap on the backdrop, or Esc, closes it without choosing.
// Data: { title, options: [text], selected, resetTo, resetLabel, confirmLabel, multiple } — with multiple, selected and
// resetTo are arrays. Method: open(). Event: sheet-confirm, detail { value } (an array with multiple) — only on Conferma.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

class AppBottomSheet extends AppElement {
  static tag = 'app-bottom-sheet';
  static template = `
    <dialog class="sheet" aria-labelledby="sheet-title">
      <form class="sheet-form" method="dialog">
        <span class="handle" aria-hidden="true"></span>
        <h2 class="sheet-title" id="sheet-title"></h2>
        <fieldset class="options"></fieldset>
        <div class="sheet-actions">
          <app-button variant="secondary" class="reset"></app-button>
          <app-button class="confirm" type="submit" value="confirm"></app-button>
        </div>
      </form>
    </dialog>`;

  connectedCallback() {
    const sheet = this.$('.sheet');
    this.$('.reset').onclick = () => this.check(this.settings.resetTo);
    sheet.onclose = () => {
      if (sheet.returnValue !== 'confirm') return;
      const value = this.settings.multiple
        ? [...this.shadowRoot.querySelectorAll('input[name="option"]:checked')].map(box => box.value)
        : this.$('.sheet-form').elements.option.value;
      this.emit('sheet-confirm', { value });
    };
    sheet.onclick = event => { // a tap on the backdrop closes the sheet without choosing
      if (event.target === sheet) sheet.close();
    };
  }

  set data(settings) {
    this.settings = settings;
    this.$('.sheet-title').textContent = settings.title;
    this.$('.reset').textContent = settings.resetLabel;
    this.$('.confirm').textContent = settings.confirmLabel;
  }

  open() {
    const { options, selected, multiple } = this.settings;
    this.$('.options').replaceChildren(...options.map(option => {
      const label = el('label', 'option');
      label.append(Object.assign(el('input'), { type: multiple ? 'checkbox' : 'radio', name: 'option', value: option }), el('span', null, option));
      return label;
    }));
    this.check(selected);
    this.$('.sheet').returnValue = '';
    this.$('.sheet').showModal();
  }

  check(value) {
    if (!this.settings.multiple) return void (this.$('.sheet-form').elements.option.value = value);
    this.shadowRoot.querySelectorAll('input[name="option"]').forEach(box => { box.checked = value.includes(box.value); });
  }
}

AppBottomSheet.define();
