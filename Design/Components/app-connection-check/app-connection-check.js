// F2 · P2.1, P2.2, P2.4 — the message, the two ways side by side, and until where the commuter can decide.
// Data: { result, labels } — result from js/f2/connection-check.js, labels from data/connection.json.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { fill } from '../../js/f2/connection-check.js';

const capital = text => text.charAt(0).toUpperCase() + text.slice(1);

class AppConnectionCheck extends AppElement {
  static tag = 'app-connection-check';
  static template = `
    <p class="message" hidden></p>
    <ul class="ways" role="list"></ul>
    <p class="until"></p>`;

  set data({ result, labels }) {
    const message = this.$('.message');
    message.hidden = !result.message;
    message.textContent = result.message ?? '';
    message.classList.toggle('message--ok', result.outcome === 'holds');

    this.$('.ways').replaceChildren(...result.ways.map(way => this.way(way, labels)));
    this.$('.until').textContent = fill(labels.until, { until: result.ways[0].station });
  }

  way(way, labels) {
    const item = el('li', `way way--${way.state}${way.suggested ? ' way--suggested' : ''}`);
    if (way.suggested) item.append(el('span', 'badge', labels.suggested));
    item.append(
      el('span', 'title', `${capital(way.name)} ${way.time}`),
      el('span', 'place', fill(labels.from, { station: way.station })),
      el('span', 'state', fill(labels.states[way.state], { delay: way.delay }))
    );
    return item;
  }
}

AppConnectionCheck.define();
