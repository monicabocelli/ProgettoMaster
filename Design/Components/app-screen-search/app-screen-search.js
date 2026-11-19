// The search pages of Infomobilità, a field and the list it filters (references 13-cerca-treno, 12-cerca-stazione,
// 04-news-per-te). Attribute: current — "train-search" | "station-search" | "news-for-you". Reads state.infomobility.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';

const matches = (text, query) => text.toLowerCase().includes(query.trim().toLowerCase());

// Per page: its texts, and the list items for a query. An empty query lists nothing for trains and stations,
// as in the app; News per te lists everything.
const PAGES = {
  'train-search': {
    texts: l => ({ title: l.trainSearchTitle, placeholder: l.trainSearchPlaceholder, none: l.trainNotFound, extra: l.trainSearchByRoute }),
    items: ({ trains }, query) => (query.trim() ? trains.filter(t => t.number.startsWith(query.trim())) : [])
      .map(t => row(`${t.line} ${t.number}`, `${t.from} ${t.departs} → ${t.to} ${t.arrives}`)),
    inputMode: 'numeric'
  },
  'station-search': {
    texts: l => ({ title: l.stationSearchTitle, placeholder: l.stationSearchPlaceholder, none: l.stationNotFound }),
    items: ({ stations }, query) => (query.trim() ? stations.filter(s => matches(s.name, query)) : [])
      .map(s => row(s.name, null, `#board/${s.id}`))
  },
  'news-for-you': {
    texts: l => ({ title: l.newsTitle, placeholder: l.newsSearchPlaceholder, none: l.newsNotFound }),
    items: ({ news, labels }, query) => news.filter(n => matches(n.text, query)).map(notice => {
      const card = el('app-notice-card');
      card.data = { prefix: labels.updatedPrefix, ...notice };
      return card;
    }),
    showsAll: true
  }
};

function row(title, text, href) {
  const node = el(href ? 'a' : 'div', 'row');
  if (href) node.href = href;
  node.append(el('span', 'row-title', title));
  if (text) node.append(el('span', 'row-text', text));
  return node;
}

class AppScreenSearch extends AppElement {
  static tag = 'app-screen-search';
  static template = `
    <div class="screen">
      <app-page-header back="#infomobility"></app-page-header>
      <div class="content">
        <label class="field">
          <img class="icon" src="Assets/icons/search.svg" alt="">
          <input class="query" type="search" autocomplete="off">
        </label>
        <button class="reset-button extra" type="button" hidden></button>
        <ul class="results" role="list"></ul>
        <app-state-message class="none" kind="empty" hidden></app-state-message>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
    </div>`;

  connectedCallback() {
    this.page = PAGES[this.getAttribute('current')];
    if (this.page.inputMode) this.$('.query').inputMode = this.page.inputMode;
    this.$('.query').oninput = () => this.renderResults();
    this.$('.extra').onclick = () => this.emit('journey-search'); // "Cerca per tratte da - a" → Cerca viaggio, not simulated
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
    this.texts = this.page.texts(infomobility.labels);
    this.$('app-page-header').label = this.texts.title;
    this.$('.query').placeholder = this.texts.placeholder;
    this.$('.query').setAttribute('aria-label', this.texts.placeholder);
    this.$('.extra').hidden = !this.texts.extra;
    this.$('.extra').textContent = this.texts.extra ?? '';
    this.renderResults();
  }

  renderResults() {
    const query = this.$('.query').value;
    const items = this.page.items(this.data, query);
    this.$('.results').replaceChildren(...items.map(node => {
      const item = el('li');
      item.append(node);
      return item;
    }));
    this.$('.none').hidden = items.length > 0 || (!query.trim() && !this.page.showsAll);
    this.$('.none').text = this.texts.none;
  }
}

AppScreenSearch.define();
