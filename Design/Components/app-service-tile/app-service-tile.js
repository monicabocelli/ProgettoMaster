// A service tile of Home (layout: Moodboard/Bolt1 "Rides · eBikes · Schedule"): an icon on top, a title, a short line.
// Data: { label, detail, icon (file name in Assets/icons), href }.
import { AppElement } from '../../js/app-element.js';

class AppServiceTile extends AppElement {
  static tag = 'app-service-tile';
  static template = `
    <a class="tile">
      <span class="art"><img class="icon" alt=""></span>
      <span class="label"></span>
      <span class="detail"></span>
    </a>`;

  set data({ label, detail, icon, href }) {
    this.$('.tile').href = href;
    this.$('.icon').src = `Assets/icons/${icon}.svg`;
    this.$('.label').textContent = label;
    this.$('.detail').textContent = detail;
  }
}

AppServiceTile.define();
