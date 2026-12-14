// Pannello dal basso per l'ora (Moodboard/Trenord/SelezioneOrario.jpg): handle, title, Partenza | Arrivo (app-segmented),
// two wheels, hours and minutes, the one in the middle chosen, in green; Annulla · Conferma. A tap on the backdrop, or Esc,
// closes it without choosing. Data: { title, kinds: [{ id, label }], kind, hour: "HH:MM", hoursLabel, minutesLabel,
// cancelLabel, confirmLabel }. Method: open(). Event: time-confirm, detail { kind, hour } — only on Conferma.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

const ROW = 48; // px: one value of a wheel
const pad = n => String(n).padStart(2, '0');

class AppTimeSheet extends AppElement {
  static tag = 'app-time-sheet';
  static template = `
    <dialog class="sheet" aria-labelledby="sheet-title">
      <form class="sheet-form" method="dialog">
        <span class="handle" aria-hidden="true"></span>
        <h2 class="sheet-title" id="sheet-title"></h2>
        <app-segmented class="kinds"></app-segmented>
        <div class="wheels">
          <div class="wheel hours" tabindex="0" role="listbox"></div>
          <div class="wheel minutes" tabindex="0" role="listbox"></div>
        </div>
        <div class="sheet-actions">
          <app-button variant="secondary" class="cancel" type="submit" value="cancel"></app-button>
          <app-button class="confirm" type="submit" value="confirm"></app-button>
        </div>
      </form>
    </dialog>`;

  connectedCallback() {
    const sheet = this.$('.sheet');
    this.$('.hours').replaceChildren(...Array.from({ length: 24 }, (_, i) => this.value(i)));
    this.$('.minutes').replaceChildren(...Array.from({ length: 60 }, (_, i) => this.value(i)));
    for (const wheel of this.shadowRoot.querySelectorAll('.wheel')) {
      wheel.onscroll = () => this.mark(wheel);
      // Keyboard: up and down move the wheel by one value.
      wheel.onkeydown = event => {
        const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
        if (!step) return;
        event.preventDefault();
        this.scrollTo(wheel, this.index(wheel) + step, 'smooth');
      };
    }
    this.$('.kinds').addEventListener('select', event => this.setKind(event.detail.id));
    sheet.onclose = () => {
      if (sheet.returnValue !== 'confirm') return;
      // The value marked while scrolling: a closed dialog has no layout, its wheels read scrollTop 0.
      const [h, m] = ['.hours', '.minutes'].map(s => [...this.$(s).children].findIndex(item => item.getAttribute('aria-selected') === 'true'));
      this.emit('time-confirm', { kind: this.kind, hour: `${pad(h)}:${pad(m)}` });
    };
    sheet.onclick = event => { // a tap on the backdrop closes the sheet without choosing
      if (event.target === sheet) sheet.close();
    };
  }

  // One value of a wheel: a tap brings it to the middle.
  value(n) {
    const item = el('span', 'value', pad(n));
    item.setAttribute('role', 'option');
    item.onclick = () => this.scrollTo(item.parentElement, n, 'smooth');
    return item;
  }

  set data(settings) {
    this.settings = settings;
    this.$('.sheet-title').textContent = settings.title;
    this.$('.hours').setAttribute('aria-label', settings.hoursLabel);
    this.$('.minutes').setAttribute('aria-label', settings.minutesLabel);
    this.$('.cancel').textContent = settings.cancelLabel;
    this.$('.confirm').textContent = settings.confirmLabel;
  }

  setKind(kind) {
    this.kind = kind;
    this.$('.kinds').data = { options: this.settings.kinds, selected: kind };
  }

  open() {
    const { kind, hour } = this.settings;
    this.setKind(kind);
    this.$('.sheet').returnValue = '';
    this.$('.sheet').showModal();
    // After showModal: a closed dialog has no layout to scroll.
    hour.split(':').map(Number).forEach((n, i) => this.scrollTo(this.$(['.hours', '.minutes'][i]), n, 'instant'));
  }

  index(wheel) {
    return Math.max(0, Math.min(wheel.children.length - 1, Math.round(wheel.scrollTop / ROW)));
  }

  scrollTo(wheel, n, behavior) {
    wheel.scrollTo({ top: n * ROW, behavior });
    if (behavior === 'instant') this.mark(wheel);
  }

  // The value in the middle is the one chosen.
  mark(wheel) {
    const chosen = this.index(wheel);
    [...wheel.children].forEach((item, i) => item.setAttribute('aria-selected', String(i === chosen)));
  }
}

AppTimeSheet.define();
