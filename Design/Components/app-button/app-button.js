// Button of the Trenord app (Design-instructions.md › Pulsanti): a pill, filled green (primary) or outlined (secondary).
// The label is the element's text. Attributes: variant ("primary" | "secondary"), href (then it is a link),
// type ("button" | "submit": submits the form it is in; in a <form method="dialog"> it closes the dialog with `value`),
// value, disabled. Properties: href, disabled.
import { AppElement } from '../../js/app-element.js';

class AppButton extends AppElement {
  static tag = 'app-button';
  static template = `<button class="btn" type="button"><slot></slot></button>`;
  static observedAttributes = ['href', 'disabled'];

  constructor() {
    super();
    this.shadowRoot.addEventListener('click', event => this.activate(event));
  }

  attributeChangedCallback() {
    const href = this.getAttribute('href');
    // A link when it has an address, a button otherwise: the same look, the right element.
    const want = href ? 'A' : 'BUTTON';
    let inner = this.$('.btn');
    if (inner.tagName !== want) {
      const next = document.createElement(want.toLowerCase());
      next.className = 'btn';
      if (want === 'BUTTON') next.type = 'button';
      next.append(...inner.childNodes);
      inner.replaceWith(next);
      inner = next;
    }
    if (href) inner.href = href;
    if (want === 'BUTTON') inner.disabled = this.disabled;
    else inner.toggleAttribute('aria-disabled', this.disabled);
  }

  get href() { return this.getAttribute('href') ?? ''; }
  set href(value) { this.setAttribute('href', value); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', Boolean(value)); }

  // type="submit": the form around the button is submitted (its own checks first), or its dialog closed with `value`.
  activate(event) {
    if (this.disabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (this.getAttribute('type') !== 'submit') return;
    const form = this.closest('form');
    if (!form) return;
    if (form.method === 'dialog') this.closest('dialog')?.close(this.getAttribute('value') ?? '');
    else form.requestSubmit();
  }
}

AppButton.define();
