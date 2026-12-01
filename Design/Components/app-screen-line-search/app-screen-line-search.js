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
        <app-search-field class="query"></app-search-field>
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

    <app-bottom-sheet class="sheet"></app-bottom-sheet>`;

  connectedCallback() {
    this.$('.query').oninput = () => this.renderLines();
    this.$('.selector').onclick = () => this.openSheet();
    this.$('.sheet').addEventListener('sheet-confirm', event => {
      this.kind = event.detail.value;
      this.renderLines();
    });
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
    this.$('.section-title').textContent = labels.lineStatusTitle;
    this.$('.map').textContent = labels.lineMap;
    this.renderLines();
  }

  openSheet() {
    const { labels, lineKinds, defaultLineKind } = this.data;
    this.$('.sheet').data = { title: labels.lineKindTitle, options: lineKinds, selected: this.kind, resetTo: defaultLineKind, resetLabel: labels.reset, confirmLabel: labels.confirm };
    this.$('.sheet').open();
  }

  renderLines() {
    const { labels, lines } = this.data;
    const query = this.$('.query').value.trim().toLowerCase();
    this.$('.kind').textContent = this.kind;
    const shown = lines.filter(line => line.kind === this.kind && line.name.toLowerCase().includes(query));
    this.$('.lines').replaceChildren(...shown.map(line => {
      const card = el('app-line-card', 'not-simulated');
      card.data = { name: line.name, notices: line.notices ? `${line.notices} ${labels.notices}` : null };
      const item = el('li');
      item.append(card);
      return item;
    }));
    this.$('.none').hidden = shown.length > 0;
    this.$('.none').text = labels.lineNotFound;
  }
}

AppScreenLineSearch.define();
