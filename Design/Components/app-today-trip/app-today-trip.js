// F29 on Home · "Il mio viaggio". The state of the trip is a label (In corso, In pausa, In programma). Data, one of:
// { labels, invite: true, tracking } — no usual trip yet (E3): add one, or turn on the position so trips are learned and proposed;
// { labels, silenced: { title }, sent: [{ at, text }], trip?: { id, name, paused } } — warnings off or paused: what was
//   sent stays, with its time, marked as no longer updated (F29-R16);
// { labels, trip: { id, name, legs: [{ mode, line, from, to, departs, arrives, status?, delayMinutes? }], onBoard: text | null }, alerts: { lines, targets } } — the trip in use today
//   (F29-R9): a leg changed, late or cancelled, or the connection at risk, is said, with one CTA per page to open: Verifica coincidenza (F2), Altri modi per tornare (F4);
// { labels, next: { id, name, when, legs } } — no trip in use: the next one to leave, labelled In programma.
import { AppElement } from '../../js/app-element.js';
import { el, sentences } from '../../js/dom.js';

// Each leg shown as app-leg: mode, line · from → to, times, status in words. A trip in use with no status set is on time;
// the next trip (not running yet) shows a status only when one is set.
const legItem = inUse => ({ mode, line, from, to, departs, arrives, status, delayMinutes }) => {
  const leg = el('app-leg');
  leg.data = { mode, line, from, to, departure: `${departs}–${arrives}`, status: status ?? (inUse ? 'on-time' : undefined), delayMinutes };
  const item = el('li', 'leg-item');
  item.append(leg);
  return item;
};

class AppTodayTrip extends AppElement {
  static tag = 'app-today-trip';
  static template = `
    <div class="card">
      <div class="head">
        <span class="eyebrow"></span>
        <app-badge class="state" hidden></app-badge>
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
      <div class="actions" hidden>
        <app-button class="add" href="#trip-new"></app-button>
        <app-button class="tracking" variant="secondary" href="#profile"></app-button>
      </div>
    </div>`;

  set data({ labels, invite, tracking, silenced, sent, trip, alerts, next }) {
    this.$('.eyebrow').textContent = labels.todayTitle;
    const badge = this.$('.state');
    const name = this.$('.name');
    const list = this.$('.list');
    this.$('.alert').hidden = true;
    this.$('.actions').hidden = !invite;
    badge.hidden = !trip && !next;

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
      list.replaceChildren(...next.legs.map(legItem(false)));
    } else if (invite) {
      // Empty state: add a trip by hand, or let the position teach the usual trips (F29-R1, R3, R7).
      name.removeAttribute('href');
      name.textContent = '';
      sentences(this.$('.text'), `${labels.setTripInvite} ${tracking ? labels.trackingOnInvite : labels.trackingInvite}`);
      list.replaceChildren();
      this.$('.add').textContent = labels.addTrip;
      this.$('.tracking').textContent = labels.enableTracking;
      this.$('.tracking').hidden = tracking;
    } else if (silenced) {
      if (!trip) name.removeAttribute('href');
      name.textContent = trip?.name ?? silenced.title;
      const status = sent.length ? labels.notUpdated : labels.noMessages;
      sentences(this.$('.text'), trip && !trip.paused ? `${silenced.title}. ${status}` : status);
      list.replaceChildren(...sent.map(({ at, text }) => el('li', 'sent', `${at ?? ''} · ${text}`)));
    } else {
      name.textContent = trip.name;
      sentences(this.$('.text'), trip.onBoard ?? '');
      list.replaceChildren(...trip.legs.map(legItem(true)));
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
}

AppTodayTrip.define();
