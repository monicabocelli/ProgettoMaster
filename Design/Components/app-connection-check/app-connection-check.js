// F2 — the message, the two ways side by side, the rider's choice when the move
// to Cadorna is suggested, and (E4) the list of trips.
// Data: { result, labels, destination, choice } — result from js/f2/connection-check.js, labels from data/connection.json,
// choice: 'other' | 'usual' | null. Event: connection-choice, detail { choice }.
import { AppElement } from '../../js/app-element.js';
import { el, sentences } from '../../js/dom.js';
import { fill } from '../../js/f2/connection-check.js';

class AppConnectionCheck extends AppElement {
  static tag = 'app-connection-check';
  static template = `
    <p class="message" hidden></p>
    <h2 class="choice-title" hidden></h2>
    <ul class="ways" role="list"></ul>
    <p class="chosen" role="status"></p>
    <section class="home" hidden>
      <h2 class="home-title"></h2>
      <ol class="home-list"></ol>
    </section>`;

  set data({ result, labels, destination, choice = null }) {
    const message = this.$('.message');
    message.hidden = !result.message;
    sentences(message, result.message);
    message.classList.toggle('message--ok', result.outcome === 'holds');

    const actions = this.renderChoice(result, labels, choice);
    this.$('.ways').replaceChildren(...result.ways.map((way, i) => this.way(way, labels, destination, actions?.[i])));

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

  // F2-R5: with the move suggested, the rider says what they do, with the action in each way's card ("Cosa fai?"
  // above the cards); once chosen, only the choice made is said. Returns the actions in the order of the ways, or null.
  renderChoice(result, labels, choice) {
    const [usual, other] = result.ways ?? [];
    const suggested = Boolean(other?.suggested);
    const values = suggested ? { other: other.station, change: usual.station } : {};
    const title = this.$('.choice-title');
    title.hidden = !suggested || Boolean(choice);
    title.textContent = labels.choiceTitle;
    this.$('.chosen').textContent = suggested && choice ? fill(choice === 'other' ? labels.chosenOther : labels.chosenUsual, values) : '';
    if (title.hidden) return null;
    return [['usual', labels.chooseUsual, 'secondary'], ['other', labels.chooseOther]].map(([id, label, variant]) => {
      const button = el('app-button', 'way-action', fill(label, values));
      if (variant) button.setAttribute('variant', variant);
      button.onclick = () => this.emit('connection-choice', { choice: id });
      return button;
    });
  }

  way(way, labels, destination, action) {
    const item = el('li', `way way--${way.state}${way.suggested ? ' way--suggested' : ''}`);
    if (way.suggested) item.append(el('app-badge', null, labels.suggested));
    if (way.id === 'usual') {
      const badge = el('app-badge', null, labels.usualTrip);
      badge.variant = 'quiet'; // outlined grey, not the green of "Consigliato"
      item.append(badge);
    }
    item.append(
      el('span', 'title', fill(labels.wayTitle, way)),
      el('span', 'place', fill(labels.line, way)),
      el('span', 'place', fill(labels.from, { station: way.station })),
      el('span', 'state', fill(labels.states[way.state], { delay: way.delay }))
    );
    // F2-R5: when each choice gets the rider to the destination, the thing to compare; the usual one lost, with the next train.
    if (way.arrival) item.append(el('span', 'arrives', fill(way.next ? labels.arrivesNext : labels.arrivesAt, { ...way, destination })));
    if (action) item.append(action);
    return item;
  }
}

AppConnectionCheck.define();
