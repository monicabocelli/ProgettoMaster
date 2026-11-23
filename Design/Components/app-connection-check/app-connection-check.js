// F2 — the message, the two ways side by side, until where the rider can decide, and (E4) the list of trips.
// Data: { result, labels, destination } — result from js/f2/connection-check.js, labels from data/connection.json.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { fill } from '../../js/f2/connection-check.js';

const capital = text => text.charAt(0).toUpperCase() + text.slice(1);

class AppConnectionCheck extends AppElement {
  static tag = 'app-connection-check';
  static template = `
    <p class="message" hidden></p>
    <ul class="ways" role="list"></ul>
    <p class="until"></p>
    <section class="home" hidden>
      <h2 class="home-title"></h2>
      <ol class="home-list"></ol>
    </section>`;

  set data({ result, labels, destination }) {
    const message = this.$('.message');
    message.hidden = !result.message;
    message.textContent = result.message ?? '';
    message.classList.toggle('message--ok', result.outcome === 'holds');

    this.$('.ways').replaceChildren(...result.ways.map(way => this.way(way, labels)));
    this.$('.until').textContent = fill(labels.until, { until: result.ways[0].station });

    // E4 / F4-R5: with no move to give, the trips to the destination, fastest first.
    this.$('.home').hidden = !result.waysHome;
    if (!result.waysHome) return;
    this.$('.home-title').textContent = fill(labels.waysHomeTitle, { destination });
    this.$('.home-list').replaceChildren(...result.waysHome.map(way => {
      const item = el('li', 'home-way');
      if (way.usual) item.append(el('span', 'tag', labels.usualWay));
      item.append(el('span', 'home-text', way.text), el('span', 'place', fill(labels.arrival, way)));
      return item;
    }));
  }

  way(way, labels) {
    const item = el('li', `way way--${way.state}${way.suggested ? ' way--suggested' : ''}`);
    if (way.suggested) item.append(el('app-badge', null, labels.suggested));
    item.append(
      el('span', 'title', `${capital(way.name)} ${way.time}`),
      el('span', 'place', fill(labels.from, { station: way.station })),
      el('span', 'state', fill(labels.states[way.state], { delay: way.delay }))
    );
    return item;
  }
}

AppConnectionCheck.define();
