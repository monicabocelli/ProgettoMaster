// Widget e card del Profilo (reference 18-profilo: "Accesso rapido", "Per i tuoi viaggi"): a white card with a title
// and, when there is one, a green action. With an address it opens it; without, it is a button the page listens to
// ("click"). Data: { label, action, href }.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

class AppQuickCard extends AppElement {
  static tag = 'app-quick-card';
  static template = `<div class="slot"></div>`;

  set data({ label, action, href }) {
    const card = href ? el('a', 'card') : el('button', 'reset-button card');
    if (href) card.href = href;
    else card.type = 'button';
    card.append(el('span', 'label', label));
    if (action) card.append(el('span', 'action', action));
    this.$('.slot').replaceChildren(card);
  }
}

AppQuickCard.define();
