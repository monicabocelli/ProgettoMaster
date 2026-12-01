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
        <app-segmented class="tabs"></app-segmented>
        <div class="panel"></div>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
    </div>`;

  connectedCallback() {
    this.stationId = this.getAttribute('item-id');
    this.tab = 'services';
    this.$('app-page-header').setAttribute('back', `#board/${this.stationId}`);
    this.$('.sales').onclick = () => this.emit('infomobility-item');
    this.$('.tabs').addEventListener('select', event => {
      this.tab = event.detail.id;
      this.renderPanel();
    });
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
    this.$('.tabs').data = { options: [{ id: 'services', label: labels.services }, { id: 'news', label: labels.stationNews }], selected: this.tab };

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
    const services = el('app-station-services');
    services.data = { groups: this.station.services };
    this.$('.panel').replaceChildren(services);
  }
}

AppScreenStation.define();
