// What a screen or a block shows instead of its content: an error (E2), an empty list (E4), a part not simulated (E10).
// Attribute: kind = "error" | "empty" | "unavailable". Property: text.
import { AppElement } from '../../js/app-element.js';
import { sentences } from '../../js/dom.js';

class AppStateMessage extends AppElement {
  static tag = 'app-state-message';
  static template = `<p class="message" role="status"></p>`;

  set text(value) {
    sentences(this.$('.message'), value);
  }
}

AppStateMessage.define();
