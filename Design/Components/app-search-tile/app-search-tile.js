// Card "Cerca per" (reference 09-infomobilita: Treno · Stazione · Linea): a white card with a centred title that
// opens a search page. Data: { label, href }.
import { AppElement } from '../../js/app-element.js';

class AppSearchTile extends AppElement {
  static tag = 'app-search-tile';
  static template = `<a class="tile"></a>`;

  set data({ label, href }) {
    this.$('.tile').textContent = label;
    this.$('.tile').href = href;
  }
}

AppSearchTile.define();
