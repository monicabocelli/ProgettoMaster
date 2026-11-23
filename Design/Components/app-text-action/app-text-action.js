// Control/Text action (Figma "03 / Controls"): a green text with a chevron, e.g. "Vedi altro ›", "Dettagli ›".
// The label is the element's text. Attribute: href — then it is a link; without it, a button (listen to "click").
import { AppElement } from '../../js/app-element.js';

class AppTextAction extends AppElement {
  static tag = 'app-text-action';
  static template = `
    <button class="reset-button action" type="button">
      <slot></slot>
      <img class="icon" src="Assets/icons/chevron-right.svg" alt="">
    </button>`;
  static observedAttributes = ['href'];

  attributeChangedCallback(_, __, href) {
    const inner = this.$('.action');
    if (!href || inner.tagName === 'A') {
      if (href) inner.href = href;
      return;
    }
    const link = document.createElement('a');
    link.className = 'action';
    link.href = href;
    link.append(...inner.childNodes);
    inner.replaceWith(link);
  }
}

AppTextAction.define();
