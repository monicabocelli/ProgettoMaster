// Fermate del percorso (Design-instructions.md › Liste, timeline: reference Trenord4): the stops in order on a green
// vertical line, an empty circle for each. Data: { stops: [text] }.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

class AppStopList extends AppElement {
  static tag = 'app-stop-list';
  static template = `<ol class="stops"></ol>`;

  set data({ stops }) {
    this.$('.stops').replaceChildren(...stops.map(stop => el('li', 'stop', stop)));
  }
}

AppStopList.define();
