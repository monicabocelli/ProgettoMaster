// A small label on a card (Design-instructions.md › Chip ed etichette): the state said in words, the colour only adds to it.
// The text is the element's text. Attribute: variant — "" (filled green, e.g. "In corso", "Consigliato") or "quiet" (outlined grey, e.g. "In pausa").
import { AppElement } from '../../js/app-element.js';

class AppBadge extends AppElement {
  static tag = 'app-badge';
  static template = `<span class="badge"><slot></slot></span>`;

  get variant() { return this.getAttribute('variant') ?? ''; }
  set variant(value) { this.setAttribute('variant', value); }
}

AppBadge.define();
