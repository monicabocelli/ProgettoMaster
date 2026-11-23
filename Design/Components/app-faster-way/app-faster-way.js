// F29-R7, R8 — a faster way for the trip being set or edited, to accept or not.
// Data: { labels, text }. Sends "faster-accept" or "faster-decline".
import { AppElement } from '../../js/app-element.js';

class AppFasterWay extends AppElement {
  static tag = 'app-faster-way';
  static template = `
    <section class="faster" role="alert">
      <h2 class="title"></h2>
      <p class="text"></p>
      <div class="actions">
        <button class="primary accept" type="button"></button>
        <button class="secondary decline" type="button"></button>
      </div>
    </section>`;

  connectedCallback() {
    this.$('.accept').onclick = () => this.emit('faster-accept');
    this.$('.decline').onclick = () => this.emit('faster-decline');
  }

  set data({ labels, text }) {
    this.$('.title').textContent = labels.fasterTitle;
    this.$('.text').textContent = text;
    this.$('.accept').textContent = labels.useFaster;
    this.$('.decline').textContent = labels.keepMine;
  }
}

AppFasterWay.define();
