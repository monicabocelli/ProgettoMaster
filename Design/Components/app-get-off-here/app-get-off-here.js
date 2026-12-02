// F4 · P4.2 — "Scendi a <fermata>": the last stop where getting off still leads to a bus near home.
// Data: { lastStop: { stop, way }, home, labels }.
import { AppElement } from '../../js/app-element.js';
import { sentences } from '../../js/dom.js';
import { fill } from '../../js/f2/connection-check.js';
import { wayName } from '../../js/f4/other-way-check.js';

class AppGetOffHere extends AppElement {
  static tag = 'app-get-off-here';
  static template = `
    <a class="box">
      <img class="icon icon--inverse" src="Assets/icons/warning.svg" alt="">
      <span class="copy">
        <strong class="title"></strong>
        <span class="body"></span>
        <span class="last"></span>
      </span>
    </a>`;

  set data({ lastStop, home, labels }) {
    const { stop, way } = lastStop;
    this.$('.box').href = `#other-ways/${way.id}`;
    this.$('.title').textContent = fill(labels.getOffTitle, { stop });
    sentences(this.$('.body'), way.departure
      ? fill(labels.getOffBody, { name: wayName(way), home, time: way.departure })
      : `${wayName(way)} · ${labels.timeUnknown}`);
    this.$('.last').textContent = labels.getOffLast;
  }
}

AppGetOffHere.define();
