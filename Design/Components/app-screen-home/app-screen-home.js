// Screen/Home (Figma node 2:1260). Reads state.home from the store (data/home.json) and hands each child its data.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';

class AppScreenHome extends AppElement {
  static tag = 'app-screen-home';
  static template = `
    <div class="home">
      <header class="header">
        <app-status-bar></app-status-bar>
        <div class="bar">
          <app-icon-button icon="profile" label="Profilo" event="profile-open"></app-icon-button>
          <img class="logo" src="Assets/images/trenord-logo.png" alt="Trenord">
          <app-icon-button class="notifications" icon="notifications" label="Notifiche" event="notifications-open"></app-icon-button>
        </div>
        <h1 class="greeting">Ciao, <span class="first-name"></span>!</h1>
        <app-journey-search class="search"></app-journey-search>
        <app-station-selector class="station"></app-station-selector>
      </header>

      <div class="content">
        <app-info-banner class="banner"></app-info-banner>

        <section class="section" aria-labelledby="home-purchases">
          <h2 class="section__title" id="home-purchases">Acquisti rapidi</h2>
          <app-carousel class="purchases" paginated></app-carousel>
          <app-state-message class="purchases-empty" kind="empty" hidden></app-state-message>
        </section>

        <section class="section section--news" aria-labelledby="home-news">
          <div class="section__head">
            <h2 class="section__title" id="home-news">Info e news</h2>
            <button class="reset-button text-action" type="button">
              Vedi altro
              <img class="icon" src="Assets/icons/chevron-right.svg" alt="">
            </button>
          </div>
          <app-carousel class="news"></app-carousel>
        </section>
      </div>

      <app-bottom-nav current="home"></app-bottom-nav>
    </div>
    <app-state-message class="error" kind="error" hidden></app-state-message>`;

  connectedCallback() {
    this.$('.text-action').onclick = () => this.emit('news-more');
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render({ home, errors }) {
    this.$('.home').hidden = !home;
    this.$('.error').hidden = Boolean(home);
    if (!home) {
      this.$('.error').text = errors.home; // E2: the file is missing or broken.
      return;
    }

    this.$('app-status-bar').data = home.statusBar;
    this.$('.first-name').textContent = home.user.firstName;
    this.$('.notifications').unread = home.hasUnreadNotifications;
    this.$('.station').station = home.departureStation;
    this.$('.banner').label = home.banner.label;

    const purchases = home.quickPurchases;
    this.$('.purchases').hidden = purchases.length === 0;
    this.$('.purchases-empty').hidden = purchases.length > 0;
    this.$('.purchases-empty').text = 'Nessun acquisto rapido disponibile';
    this.$('.purchases').replaceChildren(...purchases.map(item => this.card('app-ticket-card', item)));
    this.$('.news').replaceChildren(...home.news.map(item => this.card('app-news-card', item)));
  }

  card(tag, item) {
    const card = el(tag);
    card.data = item;
    return card;
  }
}

AppScreenHome.define();
