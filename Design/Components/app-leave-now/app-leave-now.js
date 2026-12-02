// F29 · "Parti più tardi?" on the trip page: the rider leaves now ("Parto ora": today's run is worked out again from
// now, on the same legs), or, once left, goes back to the usual timetable.
// Data: { title, text, left, leaveLabel, backLabel } — left: today's run already retimed. Events: leave-now, back-to-usual.
import { AppElement } from '../../js/app-element.js';
import { sentences } from '../../js/dom.js';

class AppLeaveNow extends AppElement {
  static tag = 'app-leave-now';
  static template = `
    <section class="block">
      <h2 class="title"></h2>
      <p class="text"></p>
      <app-button class="leave"></app-button>
      <app-button variant="secondary" class="back"></app-button>
    </section>`;

  connectedCallback() {
    this.$('.leave').onclick = () => this.emit('leave-now');
    this.$('.back').onclick = () => this.emit('back-to-usual');
  }

  set data({ title, text, left, leaveLabel, backLabel }) {
    this.$('.title').textContent = title;
    sentences(this.$('.text'), text);
    this.$('.leave').textContent = leaveLabel;
    this.$('.leave').hidden = left;
    this.$('.back').textContent = backLabel;
    this.$('.back').hidden = !left;
  }
}

AppLeaveNow.define();
