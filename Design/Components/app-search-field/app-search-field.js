// Campo di ricerca (Design-instructions.md › Controlli; references 04, 10, 12, 13): a white pill with the green
// magnifier. Properties: placeholder (also its accessible name), keyboard ("numeric" for train numbers), value.
// The input's own "input" event reaches the page: it leaves the Shadow DOM by itself.
import { AppElement } from '../../js/app-element.js';

class AppSearchField extends AppElement {
  static tag = 'app-search-field';
  static template = `
    <label class="field">
      <img class="icon" src="Assets/icons/search.svg" alt="">
      <input class="query" type="search" autocomplete="off">
    </label>`;

  set placeholder(text) {
    this.$('.query').placeholder = text;
    this.$('.query').setAttribute('aria-label', text);
  }

  set keyboard(mode) { this.$('.query').inputMode = mode; }

  get value() { return this.$('.query').value; }
}

AppSearchField.define();
