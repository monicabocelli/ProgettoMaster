// A small label on a card (Design-instructions.md › Chip ed etichette): the state said in words, the colour only adds to it.
// The text is the element's text. Attribute: variant — "" (filled green, e.g. "Consigliato"), "quiet" (outlined grey, "In pausa"),
// "in-use" (black text on light green, no border: "In corso"), "scheduled" (blue, as app-traffic-category: "In programma").
import { AppElement } from '../../js/app-element.js';

class AppBadge extends AppElement {
  static tag = 'app-badge';
  static template = `<span class="badge"><slot></slot></span>`;

  get variant() { return this.getAttribute('variant') ?? ''; }
  set variant(value) { this.setAttribute('variant', value); }
}

AppBadge.define();
