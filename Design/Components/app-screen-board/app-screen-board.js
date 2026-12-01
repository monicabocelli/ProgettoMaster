// Tabelloni treni · #board/<id> (reference 07-tabelloni-treni): the station with its star (favourite), the link to
// Dettaglio stazione, the board with Partenze · Arrivi. Attribute: item-id — the station. Reads state.infomobility.
import { AppElement } from '../../js/app-element.js';
import { subscribe, set } from '../../js/store.js';

class AppScreenBoard extends AppElement {
  static tag = 'app-screen-board';
  static template = `
    <div class="screen">
      <app-page-header back="#station-search"></app-page-header>
      <div class="content">
        <div class="station-head">
          <h2 class="station-name"></h2>
          <button class="reset-button star" type="button" aria-pressed="false">
            <span class="star-shape" aria-hidden="true">☆</span>
          </button>
        </div>
        <app-info-row class="info-row"></app-info-row>
        <div class="board-head">
          <h3 class="board-title"></h3>
          <span class="updated"></span>
        </div>
        <app-segmented class="tabs"></app-segmented>
        <app-departure-board class="board"></app-departure-board>
        <app-state-message class="none" kind="empty" hidden></app-state-message>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
    </div>`;

  connectedCallback() {
    this.stationId = this.getAttribute('item-id');
    this.tab = 'departures';
    this.$('.star').onclick = () => this.toggleFavourite();
    this.$('.tabs').addEventListener('select', event => {
      this.tab = event.detail.id;
      this.renderBoard();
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
      this.$('.error').text = infomobility ? infomobility.labels.stationNotFoundTitle : errors.infomobility; // E2, E3
      return;
    }
    this.data = infomobility;
    this.station = station;
    const { labels, favourites } = infomobility;
    const favourite = favourites.stations.includes(station.id);
    this.$('app-page-header').label = labels.boardTitle;
    this.$('.station-name').textContent = `${labels.stationPrefix} ${station.name}`;
    this.$('.star').setAttribute('aria-pressed', String(favourite));
    this.$('.star').setAttribute('aria-label', favourite ? labels.favouriteRemove : labels.favouriteAdd);
    this.$('.star-shape').textContent = favourite ? '★' : '☆';
    this.$('.info-row').data = { text: labels.stationInfo, href: `#station/${station.id}` };
    this.$('.board-title').textContent = labels.boardSubtitle;
    this.$('.updated').textContent = `${labels.updatedAt} ${station.updatedAt}`;
    this.renderBoard();
  }

  // The star adds the station to I tuoi preferiti in Infomobilità, or takes it away.
  toggleFavourite() {
    const list = this.data.favourites.stations;
    const id = this.station.id;
    set('infomobility.favourites.stations', list.includes(id) ? list.filter(s => s !== id) : [...list, id]);
  }

  renderBoard() {
    const { labels } = this.data;
    this.$('.tabs').data = { options: ['departures', 'arrivals'].map(id => ({ id, label: labels[id] })), selected: this.tab };
    const rows = this.station[this.tab];
    this.$('.board').data = { labels, tab: this.tab, rows };
    this.$('.board').hidden = rows.length === 0;
    this.$('.none').hidden = rows.length > 0;
    this.$('.none').text = labels.boardEmpty;
  }
}

AppScreenBoard.define();
