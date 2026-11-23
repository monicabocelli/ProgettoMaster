// Screen/Home. Layout from Moodboard/Bolt1 (the mockup only), in the Trenord style of Design-instructions.md:
// a dismissible notice, the trip in use, "where to" heading, three service tiles, the journey search,
// the list of places (departure station and usual trips), then Acquisti rapidi and Info e news.
// Reads state.home (data/home.json) and the usual trips, and hands each child its data.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { canWarn, tripName, legText, currentLeg } from '../../js/f29/usual-trip.js';
import { tripsInUseNow } from '../../js/f29/controller.js';

const capital = text => text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

class AppScreenHome extends AppElement {
  static tag = 'app-screen-home';
  static template = `
    <div class="home">
      <app-status-bar tone="dark"></app-status-bar>

      <div class="top">
        <app-info-banner class="banner"></app-info-banner>
        <app-today-trip class="today" hidden></app-today-trip>

        <div class="heading">
          <h1 class="greeting">Ciao <span class="first-name"></span>, dove andiamo?</h1>
          <app-icon-button class="notifications" icon="notifications" label="Notifiche" event="notifications-open"></app-icon-button>
          <app-icon-button icon="profile" label="Profilo" event="profile-open"></app-icon-button>
        </div>

        <ul class="services" role="list"></ul>
        <app-journey-search class="search"></app-journey-search>
        <ul class="places" role="list" aria-label="I tuoi luoghi"></ul>
      </div>

      <div class="content">
        <section class="section" aria-labelledby="home-purchases">
          <h2 class="section__title" id="home-purchases">Acquisti rapidi</h2>
          <app-carousel class="purchases" paginated></app-carousel>
          <app-state-message class="purchases-empty" kind="empty" hidden></app-state-message>
        </section>

        <section class="section section--news" aria-labelledby="home-news">
          <div class="section__head">
            <h2 class="section__title" id="home-news">Info e news</h2>
            <app-text-action class="text-action">Vedi altro</app-text-action>
          </div>
          <app-carousel class="news"></app-carousel>
        </section>
      </div>

      <app-bottom-nav current="home"></app-bottom-nav>
    </div>
    <app-state-message class="error" kind="error" hidden></app-state-message>`;

  connectedCallback() {
    this.$('.text-action').onclick = () => this.emit('news-more');
    // The notice is closed for this visit of Home (layout of Moodboard/Bolt1: a dismissible card).
    this.$('.banner').addEventListener('banner-close', event => {
      event.stopPropagation();
      this.$('.banner').hidden = true;
    });
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render(state) {
    const { home, errors } = state;
    this.renderTodayTrip(state);
    this.$('.home').hidden = !home;
    this.$('.error').hidden = Boolean(home);
    if (!home) {
      this.$('.error').text = errors.home; // E2: the file is missing or broken.
      return;
    }

    this.$('app-status-bar').data = home.statusBar;
    this.$('.first-name').textContent = capital(home.user.firstName);
    this.$('.notifications').unread = home.hasUnreadNotifications;
    this.$('.banner').label = home.banner.label;
    this.$('.banner').detail = home.banner.detail;
    this.$('.services').replaceChildren(...(home.services ?? []).map(service => {
      const item = el('li');
      item.append(this.card('app-service-tile', service));
      return item;
    }));
    this.renderPlaces(state);

    const purchases = home.quickPurchases;
    this.$('.purchases').hidden = purchases.length === 0;
    this.$('.purchases-empty').hidden = purchases.length > 0;
    this.$('.purchases-empty').text = 'Nessun acquisto rapido disponibile';
    this.$('.purchases').replaceChildren(...purchases.map(item => this.card('app-ticket-card', item)));
    this.$('.news').replaceChildren(...home.news.map(item => this.card('app-news-card', item)));
  }

  // F29: an invite with no usual trip (E3); what was sent, when warnings are off or paused (F29-R16);
  // the trip in use today (F29-R9, R12); nothing otherwise.
  renderTodayTrip(state) {
    const today = this.$('.today');
    const data = state.usualTrips;
    if (!data || !state.usualTripTexts) {
      today.hidden = true;
      return;
    }
    const { labels } = state.usualTripTexts;
    const { warnings } = data.settings;
    today.hidden = false;
    if (!canWarn(state)) {
      // Warnings on but silent: the trip in use is paused.
      const title = !warnings ? labels.silencedTitle : labels.pausedTitle;
      today.data = { labels, silenced: { title }, sent: state.notifications };
      return;
    }
    if (!data.trips.some(t => t.status === 'learned' || t.status === 'set-by-hand')) {
      today.data = { labels, invite: true };
      return;
    }
    const trip = tripsInUseNow(state)[0];
    today.hidden = !trip;
    if (!trip) return;
    const onBoard = data.onBoard?.tripId === trip.id
      ? fill(labels.onBoardState, { leg: legText(currentLeg(trip, state.time)) }) + labels.onBoardTimetable : null;
    today.data = { labels, trip: { id: trip.id, name: tripName(trip), legs: trip.legs.map(legText), onBoard } };
  }

  // The places list: the departure station (opens the station choice), then each usual trip (opens its page).
  renderPlaces({ home, usualTrips, usualTripTexts }) {
    const rows = [{ label: home.departureStation, detail: 'Prossime partenze · cambia stazione', icon: 'train', event: 'station-select' }];
    const followed = (usualTrips?.trips ?? []).filter(t => t.status === 'learned' || t.status === 'set-by-hand');
    const leaves = usualTripTexts?.labels.leaves ?? 'Partenza alle {hour}';
    rows.push(...followed.map(trip => ({
      label: tripName(trip),
      detail: `${trip.days.join(', ')} · ${fill(leaves, { hour: trip.legs[0].departs })}`,
      icon: 'route',
      href: `#my-trips/${trip.id}`
    })));
    this.$('.places').replaceChildren(...rows.map(row => {
      const item = el('li');
      item.append(this.card('app-place-row', row));
      return item;
    }));
  }

  card(tag, item) {
    const card = el(tag);
    card.data = item;
    return card;
  }
}

AppScreenHome.define();
