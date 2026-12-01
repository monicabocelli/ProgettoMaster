// Infomobilità (main page, reference 09-infomobilita): I tuoi preferiti (Treni · Stazioni · Linee),
// Cerca per (Treno, Stazione, Linea), News per te. Reads state.infomobility (data/infomobility.json).
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';

const KINDS = ['trains', 'stations', 'lines'];
const SEARCH = { trains: '#train-search', stations: '#station-search', lines: '#line-search' };

class AppScreenInfomobility extends AppElement {
  static tag = 'app-screen-infomobility';
  static template = `
    <div class="screen">
      <app-page-header></app-page-header>
      <div class="content">
        <section class="section favourites-section">
          <app-section-head class="section-head favourites-head">
            <app-text-action slot="action" class="manage"></app-text-action>
          </app-section-head>
          <app-filter-chips class="chips"></app-filter-chips>
          <ul class="favourites" role="list"></ul>
          <app-tip-card class="empty"></app-tip-card>
        </section>

        <section class="section" aria-labelledby="info-search">
          <h2 class="section-title" id="info-search"></h2>
          <ul class="tiles" role="list"></ul>
        </section>

        <section class="section news-section">
          <app-section-head class="section-head news-head">
            <app-text-action slot="action" class="see-all" href="#news-for-you"></app-text-action>
          </app-section-head>
          <app-carousel class="news"></app-carousel>
        </section>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
      <app-bottom-nav current="infomobility"></app-bottom-nav>
    </div>`;

  connectedCallback() {
    this.kind = 'trains';
    this.$('.manage').onclick = () => this.emit('infomobility-item');
    this.$('.chips').addEventListener('select', event => {
      this.kind = event.detail.id;
      this.renderFavourites();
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
    this.state = infomobility;
    const { labels } = infomobility;
    this.$('app-page-header').label = labels.title;
    this.$('.favourites-head').label = labels.favouritesTitle;
    this.$('.favourites-section').setAttribute('aria-label', labels.favouritesTitle);
    this.$('.manage').textContent = labels.manage;
    this.$('.chips').label = labels.favouritesTitle;
    this.$('#info-search').textContent = labels.searchTitle;
    this.$('.news-head').label = labels.newsTitle;
    this.$('.news-section').setAttribute('aria-label', labels.newsTitle);
    this.$('.see-all').textContent = labels.seeAll;

    this.$('.tiles').replaceChildren(...KINDS.map(kind => {
      const tile = el('app-search-tile');
      tile.data = { label: labels.searchBy[kind], href: SEARCH[kind] };
      const item = el('li');
      item.append(tile);
      return item;
    }));
    this.$('.news').replaceChildren(...infomobility.news.map(notice => {
      const card = el('app-notice-card', 'news-card');
      card.data = { prefix: labels.updatedPrefix, ...notice };
      return card;
    }));
    this.renderFavourites();
  }

  // The chip chosen shows that kind of favourite, or the box that invites to add one.
  renderFavourites() {
    const { labels, favourites, stations } = this.state;
    this.$('.chips').data = { options: KINDS.map(id => ({ id, label: labels.favouriteKinds[id] })), selected: this.kind };
    const list = favourites[this.kind];
    this.$('.favourites').replaceChildren(...list.map(id => {
      const station = stations.find(s => s.id === id);
      const link = el('a', 'favourite', station?.name ?? id);
      if (station) link.href = `#board/${station.id}`;
      const item = el('li');
      item.append(link);
      return item;
    }));
    this.$('.empty').hidden = list.length > 0;
    this.$('.empty').data = { title: labels.favouritesEmptyTitle, text: labels.favouritesEmptyText, action: labels.favouritesAdd[this.kind], href: SEARCH[this.kind] };
  }
}

AppScreenInfomobility.define();
