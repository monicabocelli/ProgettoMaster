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
      <header class="bar"><h1 class="title"></h1></header>
      <div class="content">
        <section class="section" aria-labelledby="info-favourites">
          <div class="section-head">
            <h2 class="section-title" id="info-favourites"></h2>
            <button class="reset-button link manage" type="button"></button>
          </div>
          <div class="chips" role="radiogroup"></div>
          <ul class="favourites" role="list"></ul>
          <div class="empty">
            <p class="empty-title"></p>
            <p class="empty-text"></p>
            <a class="link empty-add"></a>
          </div>
        </section>

        <section class="section" aria-labelledby="info-search">
          <h2 class="section-title" id="info-search"></h2>
          <ul class="tiles" role="list"></ul>
        </section>

        <section class="section" aria-labelledby="info-news">
          <div class="section-head">
            <h2 class="section-title" id="info-news"></h2>
            <a class="link" href="#news-for-you"><span class="see-all"></span>
              <img class="icon" src="Assets/icons/chevron-right.svg" alt=""></a>
          </div>
          <app-carousel class="news"></app-carousel>
        </section>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
      <app-bottom-nav current="infomobility"></app-bottom-nav>
    </div>`;

  connectedCallback() {
    this.kind = 'trains';
    this.$('.manage').onclick = () => this.emit('infomobility-item');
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
    this.$('.title').textContent = labels.title;
    this.$('#info-favourites').textContent = labels.favouritesTitle;
    this.$('.manage').textContent = labels.manage;
    this.$('#info-search').textContent = labels.searchTitle;
    this.$('#info-news').textContent = labels.newsTitle;
    this.$('.see-all').textContent = labels.seeAll;

    this.$('.tiles').replaceChildren(...KINDS.map(kind => {
      const tile = el('a', 'tile', labels.searchBy[kind]);
      tile.href = SEARCH[kind];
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
    this.$('.chips').replaceChildren(...KINDS.map(kind => {
      const chip = el('button', 'reset-button chip', labels.favouriteKinds[kind]);
      chip.type = 'button';
      chip.setAttribute('role', 'radio');
      chip.setAttribute('aria-checked', String(kind === this.kind));
      chip.onclick = () => {
        this.kind = kind;
        this.renderFavourites();
      };
      return chip;
    }));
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
    this.$('.empty-title').textContent = labels.favouritesEmptyTitle;
    this.$('.empty-text').textContent = labels.favouritesEmptyText;
    this.$('.empty-add').textContent = labels.favouritesAdd[this.kind];
    this.$('.empty-add').href = SEARCH[this.kind];
  }
}

AppScreenInfomobility.define();
