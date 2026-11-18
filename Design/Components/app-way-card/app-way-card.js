// One other way home (F4 · P4.1): mode and line, where it starts, departure, where it ends near home.
// Data: { way, labels }. The card opens the way's detail (P4.5).
import { AppElement } from '../../js/app-element.js';
import { fill } from '../../js/f2/connection-check.js';

class AppWayCard extends AppElement {
  static tag = 'app-way-card';
  static template = `
    <a class="card">
      <span class="line"></span>
      <span class="from"></span>
      <span class="departure"></span>
      <span class="ends"></span>
      <span class="note" hidden></span>
    </a>`;

  set data({ way, labels }) {
    this.$('.card').href = `#other-ways/${way.id}`;
    this.$('.line').textContent = `${way.mode} ${way.line}`;
    this.$('.from').textContent = way.from;
    // Section 9: a way whose time is unknown is shown anyway, saying so.
    this.$('.departure').textContent = way.departure ? fill(labels.departure, { time: way.departure }) : labels.timeUnknown;
    this.$('.ends').textContent = fill(labels.endsNear, { place: way.endsNear });
    this.$('.note').hidden = !way.uncertain;
    this.$('.note').textContent = labels.uncertain;
  }
}

AppWayCard.define();
