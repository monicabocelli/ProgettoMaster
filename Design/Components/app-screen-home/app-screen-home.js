// Screen/Home. Reads state.home from the store (data/home.json) and hands each child its data.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { getState, subscribe, takeNotice } from '../../js/store.js';
import { fill } from '../../js/f2/connection-check.js';
import { canWarn, tripName, legText, currentLeg, tripAlerts, legsWithStatus, nextTrip, proposalCard } from '../../js/f29/usual-trip.js';
import { tripsInUseNow } from '../../js/f29/controller.js';

class AppScreenHome extends AppElement {
  static tag = 'app-screen-home';
  static template = `
    <div class="home">
      <header class="header">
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
        <p class="notice" role="status"></p>
        <app-today-trip class="today" hidden></app-today-trip>

        <section class="section" aria-labelledby="home-purchases">
          <h2 class="section__title" id="home-purchases">Acquisti rapidi</h2>
          <app-carousel class="purchases" paginated></app-carousel>
          <app-state-message class="purchases-empty" kind="empty" hidden></app-state-message>
        </section>

        <section class="section section--news" aria-label="Info e news">
          <app-section-head class="section__head" label="Info e news">
            <app-text-action slot="action" class="text-action">Vedi altro</app-text-action>
          </app-section-head>
          <app-carousel class="news"></app-carousel>
        </section>
      </div>

      <app-bottom-nav current="home"></app-bottom-nav>
    </div>
    <app-state-message class="error" kind="error" hidden></app-state-message>`;

  connectedCallback() {
    this.$('.text-action').onclick = () => this.emit('news-more');
    // The choice just confirmed in Verifica coincidenza (F2) or on a way (F4), said above Il mio viaggio.
    // Said until the clock moves on: the next moment of the trip makes it old news.
    this.$('.notice').textContent = takeNotice() ?? '';
    this.noticeAt = getState().time;
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render(state) {
    const { home, errors } = state;
    if (state.time !== this.noticeAt) this.$('.notice').textContent = '';
    this.renderTodayTrip(state);
    this.$('.home').hidden = !home;
    this.$('.error').hidden = Boolean(home);
    if (!home) {
      this.$('.error').text = errors.home; // E2: the file is missing or broken.
      return;
    }

    this.$('.first-name').textContent = home.user.firstName;
    this.$('.notifications').unread = state.notifications.length > (state.notificationsSeen ?? 0); // none, or all seen: no red dot
    this.$('.station').station = home.departureStation;

    const purchases = home.quickPurchases;
    this.$('.purchases').hidden = purchases.length === 0;
    this.$('.purchases-empty').hidden = purchases.length > 0;
    this.$('.purchases-empty').text = 'Nessun acquisto rapido disponibile';
    this.$('.purchases').replaceChildren(...purchases.map(item => this.card('app-ticket-card', item)));
    this.$('.news').replaceChildren(...home.news.map(item => this.card('app-news-card', item)));
  }

  // F29: an invite with no usual trip (E3); what was sent, when warnings are off or paused (F29-R16);
  // the trip in use today (F29-R9, R12); nothing otherwise. Each carries the proposal waiting for an answer (F29-R3), if any.
  renderTodayTrip(state) {
    const today = this.$('.today');
    const data = state.usualTrips;
    if (!data || !state.usualTripTexts) {
      today.hidden = true;
      return;
    }
    const { labels } = state.usualTripTexts;
    const { warnings, tracking } = data.settings;
    const trip = tripsInUseNow(state)[0];
    const proposal = data.proposal && proposalCard(data.proposal, labels, '#my-trips');
    // "Parti prima o più tardi?", for today's trip, scheduled or in use, until the rider chose a way in F2 or F4 (then
    // they are already travelling at the usual time) or today's run was set (Parto ora, or that choice); not once the
    // rider has acted on the trip: said "Sono a bordo" (the app does not guess it from where the rider is).
    const aboard = t => data.onBoard?.tripId === t.id;
    const leaveNow = t => !state.connectionCheck.choice && !state.disruptionCheck.choice && t.today?.day !== state.day && !aboard(t);
    today.hidden = false;
    if (!canWarn(state)) {
      // Warnings off, or the trip in use paused: what was sent stays (F29-R16).
      const title = !warnings ? labels.silencedTitle : labels.pausedTitle;
      today.data = { labels, silenced: { title }, sent: state.notifications, trip: trip && { id: trip.id, name: tripName(trip), paused: Boolean(trip.pause) }, proposal };
      return;
    }
    if (!data.trips.some(t => t.status === 'learned' || t.status === 'set-by-hand')) {
      today.data = { labels, invite: true, tracking, proposal };
      return;
    }
    if (!trip) {
      // No trip in use: the next one to leave, labelled In programma; the day a trip is added by hand, that one.
      const added = data.trips.filter(t => t.added?.day === state.day).at(-1);
      const next = nextTrip(added ? [added] : data.trips, { day: state.day, time: state.time }, labels.weekdays);
      today.hidden = !next && !proposal;
      if (next || proposal) today.data = { labels, proposal, next: next && {
        id: next.trip.id, name: tripName(next.trip), legs: next.trip.legs,
        leaveNow: next.today && leaveNow(next.trip),
        when: fill(next.today ? labels.nextToday : labels.nextOn, { day: next.day.charAt(0).toUpperCase() + next.day.slice(1), hour: next.trip.legs[0].departs })
      } };
      return;
    }
    const onBoard = data.onBoard?.tripId === trip.id
      ? fill(labels.onBoardState, { leg: legText(currentLeg(trip, state.time)) }) + labels.onBoardTimetable : null;
    today.data = { labels, trip: { id: trip.id, name: tripName(trip), legs: legsWithStatus(trip, state), onBoard, leaveNow: leaveNow(trip) }, alerts: tripAlerts(trip, state), proposal };
  }

  card(tag, item) {
    const card = el(tag);
    card.data = item;
    return card;
  }
}

AppScreenHome.define();
