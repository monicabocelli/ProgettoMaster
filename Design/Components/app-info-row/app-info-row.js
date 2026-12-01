// Riga con icona e chevron (references 07-tabelloni-treni "Vedi info stazione", 02-biglietti "Digitalizza biglietto"):
// a white card that opens a page. Data: { text, href, icon } — icon: a file in Assets/icons (default train.svg).
import { AppElement } from '../../js/app-element.js';

class AppInfoRow extends AppElement {
  static tag = 'app-info-row';
  static template = `
    <a class="row">
      <img class="icon lead" alt="">
      <span class="text"></span>
      <img class="icon chevron" src="Assets/icons/chevron-right.svg" alt="">
    </a>`;

  set data({ text, href, icon = 'train.svg' }) {
    this.$('.row').href = href;
    this.$('.lead').src = `Assets/icons/${icon}`;
    this.$('.text').textContent = text;
  }
}

AppInfoRow.define();
