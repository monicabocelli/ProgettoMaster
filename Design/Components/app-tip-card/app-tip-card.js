// Card di suggerimento (reference 09-infomobilita "Personalizza la tua esperienza!"): a very light green box with a
// title, a text and a centred green link. Data: { title, text, action, href }.
import { AppElement } from '../../js/app-element.js';
import { sentences } from '../../js/dom.js';

class AppTipCard extends AppElement {
  static tag = 'app-tip-card';
  static template = `
    <div class="tip">
      <p class="title"></p>
      <p class="text"></p>
      <a class="action"></a>
    </div>`;

  set data({ title, text, action, href }) {
    this.$('.title').textContent = title;
    sentences(this.$('.text'), text);
    this.$('.action').textContent = action;
    this.$('.action').href = href;
  }
}

AppTipCard.define();
