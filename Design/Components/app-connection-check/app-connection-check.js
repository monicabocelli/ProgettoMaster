// F2 — the message, the two ways side by side, until where the rider can decide, the rider's choice when the move
// to Cadorna is suggested, and (E4) the list of trips.
// Data: { result, labels, destination, choice } — result from js/f2/connection-check.js, labels from data/connection.json,
// choice: 'other' | 'usual' | null. Event: connection-choice, detail { choice }.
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
    <section class="choice" aria-labelledby="choice-title" hidden>
      <h2 class="choice-title" id="choice-title"></h2>
      <div class="choice-buttons">
        <app-button class="choose-other"></app-button>
        <app-button class="choose-usual" variant="secondary"></app-button>
      </div>
      <p class="chosen" role="status"></p>
    </section>
    <section class="home" hidden>
      <h2 class="home-title"></h2>
      <ol class="home-list"></ol>
    </section>`;

  connectedCallback() {
    this.$('.choose-other').onclick = () => this.emit('connection-choice', { choice: 'other' });
    this.$('.choose-usual').onclick = () => this.emit('connection-choice', { choice: 'usual' });
  }

  set data({ result, labels, destination, choice = null }) {
    this.renderChoice(result, labels, choice);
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

  // F2-R5: with the move suggested, the rider says what they do; once chosen, only the choice made is said.
  renderChoice(result, labels, choice) {
    const [usual, other] = result.ways ?? [];
    const section = this.$('.choice');
    section.hidden = !other?.suggested;
    if (section.hidden) return;
    const values = { other: other.station, change: usual.station };
    this.$('.choice-title').hidden = Boolean(choice);
    this.$('.choice-buttons').hidden = Boolean(choice);
    this.$('.choice-title').textContent = labels.choiceTitle;
    this.$('.choose-other').textContent = fill(labels.chooseOther, values);
    this.$('.choose-usual').textContent = fill(labels.chooseUsual, values);
    this.$('.chosen').textContent = choice ? fill(choice === 'other' ? labels.chosenOther : labels.chosenUsual, values) : '';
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
