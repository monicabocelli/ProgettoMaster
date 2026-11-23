// A row of the places list on Home (layout: Moodboard/Bolt1 recent places): an icon in a light square,
// a title and a line under it. Data: { label, detail, icon (file name in Assets/icons), href? , event? } —
// with href it opens that address, with event it sends that event (e.g. "station-select").
import { AppElement } from '../../js/app-element.js';

class AppPlaceRow extends AppElement {
  static tag = 'app-place-row';
  static template = `
    <a class="row">
      <span class="art"><img class="icon" alt=""></span>
      <span class="copy">
        <span class="label"></span>
        <span class="detail"></span>
      </span>
    </a>`;

  set data({ label, detail, icon, href, event }) {
    const row = this.$('.row');
    if (href) row.href = href;
    else {
      row.removeAttribute('href');
      row.setAttribute('role', 'button');
      row.tabIndex = 0;
      row.onclick = () => this.emit(event);
      row.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.emit(event); } };
    }
    this.$('.icon').src = `Assets/icons/${icon}.svg`;
    this.$('.label').textContent = label;
    this.$('.detail').textContent = detail;
  }
}

AppPlaceRow.define();
