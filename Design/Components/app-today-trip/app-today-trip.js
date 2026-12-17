// F29 on Home · "Il mio viaggio". The state of the trip is a label (In corso, In pausa, In programma). Data, one of:
// { labels, invite: true, tracking } — no usual trip yet (E3): add one, or turn on the position so trips are learned and proposed;
// { labels, silenced: { title }, sent: [{ at, text }], trip?: { id, name, paused } } — warnings off or paused: what was
//   sent stays, with its time, marked as no longer updated (F29-R16);
// { labels, trip: { id, name, legs: [{ mode, line, from, to, departs, arrives, status?, delayMinutes? }], onBoard: text | null, leaveNow }, alerts: { lines, targets } } — the trip in use today
//   (F29-R9): a leg changed, late or cancelled, or the connection at risk, is said, with one CTA per page to open: Verifica coincidenza (F2), Altri modi per tornare (F4);
// { labels, next: { id, name, when, legs, leaveNow } } — no trip in use: the next one to leave, labelled In programma; with
//   leaveNow, "Parti prima o più tardi del solito?" and Parto ora.
// Any of them, or alone, can carry proposal (proposalCard in js/f29/usual-trip.js): the trip noticed, shown in this card (F29-R3).
import { AppElement } from '../../js/app-element.js';
import { el, sentences, textWithLink } from '../../js/dom.js';
import { legItem } from '../app-leg/app-leg.js';
import { set } from '../../js/store.js';

// Each leg shown as app-leg, with its status in words. A trip in use with no status set is on time;
// the next trip (not running yet) shows a status only when one is set.
const legStatus = inUse => leg => legItem(leg, leg.status ?? (inUse ? 'on-time' : undefined));

class AppTodayTrip extends AppElement {
  static tag = 'app-today-trip';
  static template = `
    <div class="card">
      <div class="head">
        <span class="eyebrow"></span>
        <span class="badges">
          <app-badge class="state" hidden></app-badge>
          <app-badge class="proposal-badge" variant="scheduled" hidden></app-badge>
        </span>
      </div>
      <a class="name"></a>
      <span class="text"></span>
      <ul class="list" role="list"></ul>
      <div class="alert" role="status" hidden>
        <ul class="alert-lines" role="list"></ul>
        <div class="ctas">
          <app-button class="cta-connection" href="#connection" hidden></app-button>
          <app-button class="cta-other-ways" href="#other-ways" hidden></app-button>
        </div>
      </div>
      <div class="leave" hidden>
        <span class="leave-title"></span>
        <span class="leave-text"></span>
        <app-button class="leave-now" variant="secondary"></app-button>
      </div>
      <div class="proposal" hidden>
        <span class="proposal-name"></span>
        <span class="days"><span class="icon" aria-hidden="true"></span><span class="days-text"></span></span>
        <ul class="proposal-legs" role="list"></ul>
        <app-button class="proposal-details" variant="secondary" href="#my-trips"></app-button>
      </div>
      <div class="actions" hidden>
        <p class="add-hint"></p>
        <app-button class="add" href="#trip-new"></app-button>
        <p class="tracking-hint"></p>
        <app-button class="tracking" variant="secondary"></app-button>
      </div>
    </div>`;

  // F29-R1: turns the position on here, as the switch in Profilo does; the invite then says it is on.
  connectedCallback() {
    this.$('.tracking').onclick = () => set('usualTrips.settings.tracking', true);
    // "Parto ora", as on the trip page: the F29 controller works out today's run from now, on the same legs.
    this.$('.leave-now').onclick = () => set('leaveNow', { tripId: this.leaveId });
  }

  set data({ labels, invite, tracking, silenced, sent, trip, alerts, next, proposal }) {
    this.$('.eyebrow').textContent = labels.todayTitle;
    this.renderProposal(proposal, labels);
    const badge = this.$('.state');
    const name = this.$('.name');
    const list = this.$('.list');
    this.$('.alert').hidden = true;
    // Today's trip, scheduled or in use: "Parti prima o più tardi del solito?" and Parto ora, when Home says so.
    const leaving = next ?? trip;
    this.leaveId = leaving?.id;
    this.$('.leave').hidden = !leaving?.leaveNow;
    this.$('.leave-title').textContent = labels.leaveNowTitle;
    this.$('.leave-text').textContent = labels.leaveNowHint;
    this.$('.leave-now').textContent = labels.leaveNow;
    this.$('.actions').hidden = !invite;
    // Position on and nothing proposed yet: said here. Once a trip is proposed, the proposal takes its place
    // (what the position does stays in I miei viaggi).
    const learning = tracking && !proposal;
    badge.hidden = !trip && !next && !(invite && learning);
    name.classList.toggle('plain', Boolean(!next && invite)); // the invite's titles are not a trip's name: black, not green

    if (trip) {
      badge.textContent = trip.paused ? labels.pausedState : labels.inUse;
      badge.variant = trip.paused ? 'quiet' : 'in-use';
      name.href = `#my-trips/${trip.id}`;
    }

    if (next) {
      badge.textContent = labels.scheduled;
      badge.variant = 'scheduled';
      name.href = `#my-trips/${next.id}`;
      name.textContent = next.name;
      sentences(this.$('.text'), next.when);
      list.replaceChildren(...next.legs.map(legStatus(false)));
    } else if (invite) {
      // Empty state: add a trip by hand, or let the position teach the usual trips (F29-R1, R3, R7).
      // Position on: that comes first (on, what it will do, where to turn it off), then adding a trip by hand.
      name.removeAttribute('href');
      name.textContent = tracking ? (learning ? labels.trackingOnTitle : '') : labels.inviteTitle;
      if (learning) {
        badge.textContent = labels.trackingOnBadge;
        badge.variant = '';
      }
      sentences(this.$('.text'), tracking ? (learning ? labels.trackingOnInvite : '') : labels.inviteText);
      // "Profilo" is a link to the page where the position is turned off.
      if (learning) this.$('.text').append(el('br'), ...textWithLink(labels.trackingOffHint, labels.profileLink, '#profile'));
      this.$('.add-hint').textContent = learning ? labels.addTripHint : ''; // "Non vuoi aspettare?": gone once a trip is proposed
      list.replaceChildren();
      this.$('.add').textContent = labels.addTrip;
      this.$('.tracking').textContent = labels.enableTracking;
      this.$('.tracking').hidden = tracking;
      // F29-R1: what the position records and keeps, said before the tap that turns it on.
      this.$('.tracking-hint').textContent = tracking ? '' : labels.trackingWhat;
    } else if (silenced) {
      if (!trip) name.removeAttribute('href');
      name.textContent = trip?.name ?? silenced.title;
      const status = sent.length ? labels.notUpdated : labels.noMessages;
      sentences(this.$('.text'), trip && !trip.paused ? `${silenced.title}. ${status}` : status);
      list.replaceChildren(...sent.map(({ at, text }) => el('li', 'sent', `${at ?? ''} · ${text}`)));
    } else if (!trip) {
      // Only a proposal to show.
      name.removeAttribute('href');
      name.textContent = '';
      this.$('.text').textContent = '';
      list.replaceChildren();
    } else {
      name.textContent = trip.name;
      sentences(this.$('.text'), trip.onBoard ?? '');
      list.replaceChildren(...trip.legs.map(legStatus(true)));
      // Something wrong with a leg or the connection: said, with the way to the other ways home.
      this.$('.alert').hidden = !alerts?.lines.length;
      if (alerts?.lines.length) {
        this.$('.alert-lines').replaceChildren(...alerts.lines.map(text => sentences(el('li'), text)));
        // One CTA for each page that can help: the connection (F2), the other ways home (F4).
        this.$('.cta-connection').hidden = !alerts.targets.includes('#connection');
        this.$('.cta-connection').textContent = labels.checkConnection;
        this.$('.cta-other-ways').hidden = !alerts.targets.includes('#other-ways');
        this.$('.cta-other-ways').textContent = labels.otherWaysHome;
        // The first CTA is filled; the second, when there are two, is outlined.
        if (alerts.targets.includes('#connection')) this.$('.cta-other-ways').setAttribute('variant', 'secondary');
        else this.$('.cta-other-ways').removeAttribute('variant');
      }
    }
  }

  // F29-R3: the trip noticed, in the same card; Vedi dettagli opens I miei viaggi, where it is confirmed or refused.
  renderProposal(proposal, labels) {
    this.$('.proposal').hidden = !proposal;
    this.$('.proposal-badge').hidden = !proposal; // in the head, at the right, in line with "Il mio viaggio"
    if (!proposal) return;
    this.$('.proposal-badge').textContent = proposal.badges[0].label;
    this.$('.proposal-name').textContent = proposal.name;
    this.$('.days-text').textContent = proposal.days.join(', ');
    this.$('.proposal-legs').replaceChildren(...proposal.legs.map(leg => legItem(leg)));
    this.$('.proposal-details').textContent = labels.seeDetails;
  }
}

AppTodayTrip.define();
