// Titolo di sezione con link (references 03-home "Info e news · Vedi altro ›", 09-infomobilita "I tuoi preferiti ·
// Gestisci ›", 18-profilo "Accesso rapido · Personalizza ›"): the title on the left, the link on the right.
// Attribute or property: label — the title. Slot "action": the link, usually an app-text-action.
import { AppElement } from '../../js/app-element.js';

class AppSectionHead extends AppElement {
  static tag = 'app-section-head';
  static template = `
    <div class="head">
      <h2 class="title"></h2>
      <slot name="action"></slot>
    </div>`;
  static observedAttributes = ['label'];

  attributeChangedCallback(_, __, text) { this.label = text; }

  set label(text) { this.$('.title').textContent = text ?? ''; }
}

AppSectionHead.define();
