// Dettaglio stazione · #station/<id> (reference 08-dettaglio-stazione): name, address, zone, Punti vendita vicini,
// tabs Servizi · Notizie. Attribute: item-id — the station. Reads state.infomobility.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';

class AppScreenStation extends AppElement {
  static tag = 'app-screen-station';
  static template = `
    <div class="screen">
      <app-page-header></app-page-header>
      <div class="content">
        <h2 class="station-name"></h2>
        <p class="address"></p>
        <span class="zone"></span>
        <button class="reset-button sales not-simulated" type="button"></button>
        <div class="tabs" role="tablist"></div>
        <div class="panel"></div>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
    </div>`;

  connectedCallback() {
    this.stationId = this.getAttribute('item-id');
    this.tab = 'services';
    this.$('app-page-header').setAttribute('back', `#board/${this.stationId}`);
    this.$('.sales').onclick = () => this.emit('infomobility-item');
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render({ infomobility, errors }) {
    const station = infomobility?.stations.find(s => s.id === this.stationId);
    this.$('.content').hidden = !station;
    this.$('.error').hidden = Boolean(station);
    if (!station) {
      this.$('.error').text = infomobility ? infomobility.labels.stationNotFoundTitle : errors.infomobility;
      return;
    }
    this.data = infomobility;
    this.station = station;
    const { labels } = infomobility;
    this.$('app-page-header').label = labels.stationTitle;
    this.$('.station-name').textContent = `${labels.stationPrefix} ${station.name}`;
    this.$('.address').textContent = station.address;
    this.$('.zone').textContent = station.zone;
    this.$('.sales').textContent = labels.salesPoints;
    this.renderPanel();
  }

  renderPanel() {
    const { labels } = this.data;
    this.$('.tabs').replaceChildren(...[['services', labels.services], ['news', labels.stationNews]].map(([tab, text]) => {
      const button = el('button', 'reset-button tab', text);
      button.type = 'button';
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', String(tab === this.tab));
      button.onclick = () => {
        this.tab = tab;
        this.renderPanel();
      };
      return button;
    }));

    if (this.tab === 'news') {
      const { news } = this.station;
      const empty = el('app-state-message');
      empty.setAttribute('kind', 'empty');
      empty.text = labels.stationNewsEmpty;
      this.$('.panel').replaceChildren(...(news.length ? news.map(notice => {
        const card = el('app-notice-card');
        card.data = { prefix: labels.updatedPrefix, ...notice };
        return card;
      }) : [empty]));
      return;
    }
    // Servizi: each group with its services; one not offered is shown dimmed, as in the app.
    this.$('.panel').replaceChildren(...this.station.services.map(({ group, items }) => {
      const section = el('section', 'group');
      const list = el('ul', 'services');
      list.setAttribute('role', 'list');
      list.append(...items.map(({ label, available }) => {
        const item = el('li', `service${available ? '' : ' service--off'}`);
        item.append(el('span', 'service-icon'), el('span', 'service-label', label));
        return item;
      }));
      section.append(el('h3', 'group-title', group), list);
      return section;
    }));
  }
}

AppScreenStation.define();
