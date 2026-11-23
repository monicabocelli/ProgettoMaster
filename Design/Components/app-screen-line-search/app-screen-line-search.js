// Cerca linea (references 10-cerca-linea, 11-cerca-linea-tipologia): a field, Stato linee in tempo reale with the
// kind of lines chosen in a bottom sheet, Mappa linee, the lines with their notices. Reads state.infomobility.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';

class AppScreenLineSearch extends AppElement {
  static tag = 'app-screen-line-search';
  static template = `
    <div class="screen">
      <app-page-header back="#infomobility"></app-page-header>
      <div class="content">
        <label class="field">
          <img class="icon" src="Assets/icons/search.svg" alt="">
          <input class="query" type="search" autocomplete="off">
        </label>
        <h2 class="section-title"></h2>
        <button class="reset-button selector" type="button" aria-haspopup="dialog">
          <span class="kind"></span>
          <img class="icon" src="Assets/icons/chevron-down.svg" alt="">
        </button>
        <button class="reset-button map not-simulated" type="button"></button>
        <ul class="lines" role="list"></ul>
        <app-state-message class="none" kind="empty" hidden></app-state-message>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
    </div>

    <dialog class="sheet" aria-labelledby="line-kind-title">
      <form class="sheet-form" method="dialog">
        <span class="handle" aria-hidden="true"></span>
        <h2 class="sheet-title" id="line-kind-title"></h2>
        <fieldset class="kinds"></fieldset>
        <div class="sheet-actions">
          <app-button variant="secondary" class="reset"></app-button>
          <app-button class="confirm" type="submit" value="confirm"></app-button>
        </div>
      </form>
    </dialog>`;

  connectedCallback() {
    this.$('.query').oninput = () => this.renderLines();
    this.$('.selector').onclick = () => this.openSheet();
    this.$('.reset').onclick = () => this.checkKind(this.data.defaultLineKind);
    this.$('.sheet').onclose = () => {
      if (this.$('.sheet').returnValue !== 'confirm') return;
      this.kind = this.$('.sheet-form').elements.kind.value;
      this.renderLines();
    };
    this.$('.sheet').onclick = event => { // a tap on the backdrop closes the sheet without choosing
      if (event.target === this.$('.sheet')) this.$('.sheet').close();
    };
    this.shadowRoot.addEventListener('click', event => {
      if (event.target.closest('.not-simulated')) this.emit('infomobility-item');
    });
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render({ infomobility, errors }) {
    this.$('.content').hidden = !infomobility;
    this.$('.error').hidden = Boolean(infomobility);
    if (!infomobility) {
      this.$('.error').text = errors.infomobility; // E2
      return;
    }
    this.data = infomobility;
    this.kind ??= infomobility.defaultLineKind;
    const { labels } = infomobility;
    this.$('app-page-header').label = labels.lineSearchTitle;
    this.$('.query').placeholder = labels.lineSearchPlaceholder;
    this.$('.query').setAttribute('aria-label', labels.lineSearchPlaceholder);
    this.$('.section-title').textContent = labels.lineStatusTitle;
    this.$('.map').textContent = labels.lineMap;
    this.$('.sheet-title').textContent = labels.lineKindTitle;
    this.$('.reset').textContent = labels.reset;
    this.$('.confirm').textContent = labels.confirm;
    this.renderLines();
  }

  openSheet() {
    this.$('.kinds').replaceChildren(...this.data.lineKinds.map(kind => {
      const label = el('label', 'option');
      const radio = Object.assign(el('input'), { type: 'radio', name: 'kind', value: kind });
      label.append(radio, el('span', null, kind));
      return label;
    }));
    this.checkKind(this.kind);
    this.$('.sheet').showModal();
  }

  checkKind(kind) {
    this.$('.sheet-form').elements.kind.value = kind;
  }

  renderLines() {
    const { labels, lines } = this.data;
    const query = this.$('.query').value.trim().toLowerCase();
    this.$('.kind').textContent = this.kind;
    const shown = lines.filter(line => line.kind === this.kind && line.name.toLowerCase().includes(query));
    this.$('.lines').replaceChildren(...shown.map(line => {
      const button = el('button', 'reset-button line not-simulated');
      button.type = 'button';
      button.append(el('span', 'line-name', line.name));
      if (line.notices) button.append(el('span', 'notices', `${line.notices} ${labels.notices}`));
      button.append(Object.assign(el('img', 'icon chevron'), { src: 'Assets/icons/chevron-right.svg', alt: '' }));
      const item = el('li');
      item.append(button);
      return item;
    }));
    this.$('.none').hidden = shown.length > 0;
    this.$('.none').text = labels.lineNotFound;
  }
}

AppScreenLineSearch.define();
