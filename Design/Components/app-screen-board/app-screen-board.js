// Tabelloni treni · #board/<id> (reference 07-tabelloni-treni): the station with its star (favourite), the link to
// Dettaglio stazione, the board with Partenze · Arrivi. Attribute: item-id — the station. Reads state.infomobility.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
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
        <a class="info-row">
          <img class="icon" src="Assets/icons/train.svg" alt="">
          <span class="info-text"></span>
          <img class="icon chevron" src="Assets/icons/chevron-right.svg" alt="">
        </a>
        <div class="board-head">
          <h3 class="board-title"></h3>
          <span class="updated"></span>
        </div>
        <div class="tabs" role="tablist"></div>
        <table class="board">
          <thead><tr><th class="col-time"></th><th class="col-place"></th><th class="col-platform"></th><th><span class="sr-only"></span></th></tr></thead>
          <tbody></tbody>
        </table>
        <app-state-message class="none" kind="empty" hidden></app-state-message>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
    </div>`;

  connectedCallback() {
    this.stationId = this.getAttribute('item-id');
    this.tab = 'departures';
    this.$('.star').onclick = () => this.toggleFavourite();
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
    this.$('.info-row').href = `#station/${station.id}`;
    this.$('.info-text').textContent = labels.stationInfo;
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
    this.$('.tabs').replaceChildren(...['departures', 'arrivals'].map(tab => {
      const button = el('button', 'reset-button tab', labels[tab]);
      button.type = 'button';
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', String(tab === this.tab));
      button.onclick = () => {
        this.tab = tab;
        this.renderBoard();
      };
      return button;
    }));
    this.$('.col-time').textContent = labels.columns.time;
    this.$('.col-place').textContent = labels.columns[this.tab];
    this.$('.col-platform').textContent = labels.columns.platform;
    this.$('.sr-only').textContent = labels.buy;

    const rows = this.station[this.tab];
    this.$('tbody').replaceChildren(...rows.flatMap(train => {
      const row = el('tr');
      const time = el('td', 'time');
      time.append(el('span', 'time-value', train.time));
      if (train.delay) time.append(el('span', 'delay', `+${train.delay}'`));
      const place = el('td', 'place');
      place.append(el('span', 'place-name', train.place), el('span', 'train', train.train));
      const platform = el('td');
      platform.append(el('span', `platform${train.confirmed ? ' platform--confirmed' : ''}`, `${labels.platform} ${train.platform}`));
      const buy = el('td');
      if (train.buyable && this.tab === 'departures') {
        const button = el('button', 'reset-button buy');
        button.type = 'button';
        button.setAttribute('aria-label', `${labels.buy} · ${train.train}`);
        button.append(Object.assign(el('img', 'icon icon--inverse'), { src: 'Assets/icons/cart.svg', alt: '' }));
        button.onclick = () => this.emit('purchase-select');
        buy.append(button);
      }
      row.append(time, place, platform, buy);
      if (!train.note) return [row];
      const note = el('tr', 'note-row');
      const cell = el('td', 'note', train.note);
      cell.colSpan = 4;
      note.append(cell);
      return [row, note];
    }));
    this.$('.board').hidden = rows.length === 0;
    this.$('.none').hidden = rows.length > 0;
    this.$('.none').text = labels.boardEmpty;
  }
}

AppScreenBoard.define();
