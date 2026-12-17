// One trip of the F4 list (F4-R5): mode and line, where it changes, where it starts, departure, arrival and duration, where it ends.
// The usual trip is marked, with its state (waiting for the line, not available today). Data: { way, labels, suggested }:
// suggested, the fastest (first of the list), has the "Consigliato" badge and a green border.
// The card opens the trip's detail.
import { AppElement } from '../../js/app-element.js';
import { fill } from '../../js/f2/connection-check.js';
import { wayName } from '../../js/f4/other-way-check.js';

class AppWayCard extends AppElement {
  static tag = 'app-way-card';
  static template = `
    <a class="card">
      <app-badge class="suggested" hidden></app-badge>
      <app-badge class="tag" variant="quiet" hidden></app-badge>
      <span class="line"></span>
      <span class="changes"></span>
      <span class="from"></span>
      <span class="departure"></span>
      <span class="duration"></span>
      <span class="ends"></span>
      <span class="note uncertain" hidden></span>
      <span class="note extra-ticket" hidden></span>
    </a>`;

  set data({ way, labels, suggested = false }) {
    this.$('.card').href = `#other-ways/${way.id}`;
    // The fastest way: "Consigliato" and the green border, as in app-connection-check.
    this.$('.card').classList.toggle('card--suggested', suggested);
    this.$('.suggested').hidden = !suggested;
    this.$('.suggested').textContent = labels.suggested;
    this.$('.tag').hidden = !way.usual;
    this.$('.tag').textContent = labels.usualTag;
    this.$('.line').textContent = wayName(way);
    this.$('.from').textContent = fill(labels.from, { stop: way.from });
    // Where each change is, so the ways compare without opening each one. No stops in the data: nothing said.
    const legs = way.info?.legs ?? [];
    this.$('.changes').textContent = legs.length === 1 ? labels.noChange
      : legs.slice(1).map(leg => fill(labels.changeAt, { stop: leg.stops[0].name })).join(' · ');

    // E10: not available today, no duration. Fault: waiting for the line. E1: unknown time, shown as such.
    const timeless = way.unavailable ? labels.unavailable : way.state === 'waiting' ? labels.waitingLine : labels.timeUnknown;
    const known = way.arrival != null && !way.unavailable;
    this.$('.departure').textContent = known
      ? `${fill(labels.departure, { time: way.departure })} · ${fill(labels.arrival, { time: way.arrival })}`
      : timeless;
    this.$('.duration').hidden = way.minutes == null;
    this.$('.duration').textContent = fill(labels.duration, { minutes: way.minutes });
    this.$('.ends').textContent = fill(labels.endsNear, { place: way.endsNear });
    this.$('.uncertain').hidden = !way.uncertain;
    this.$('.uncertain').textContent = labels.uncertain;
    this.$('.extra-ticket').hidden = !way.extraTicket; // an extra-urban bus: the subscription does not cover it all
    this.$('.extra-ticket').textContent = labels.extraTicket;
  }
}

AppWayCard.define();
