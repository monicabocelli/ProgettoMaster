// Base of every component (Spec-P0: P0-R3, P0-R4, P0-R6).
// A component lives in Components/<tag>/<tag>.js + <tag>.css; its markup is static, its content comes from data.
export class AppElement extends HTMLElement {
  static tag = '';
  static template = '';

  constructor() {
    super();
    const { tag, template } = this.constructor;
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <link rel="stylesheet" href="styles/shadow-base.css">
      <link rel="stylesheet" href="Components/${tag}/${tag}.css">
      ${template}`;
  }

  $(selector) {
    return this.shadowRoot.querySelector(selector);
  }

  // Events leave the Shadow DOM, so the screen or the shell can handle them (P0-R6).
  emit(name, detail = {}) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  static define() {
    customElements.define(this.tag, this);
  }
}
