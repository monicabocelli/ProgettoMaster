// Servizi della stazione (reference 08-dettaglio-stazione): each group with its title and its services in a grid of
// three, an icon circle above the label — light green with a green border when the service is there, grey when not
// (said in words too, for screen readers). Data: { groups: [{ group, items: [{ label, available }] }], missing } —
// missing: the words for a service not offered.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

class AppStationServices extends AppElement {
  static tag = 'app-station-services';
  static template = `<div class="groups"></div>`;

  set data({ groups, missing = 'non disponibile' }) {
    this.$('.groups').replaceChildren(...groups.map(({ group, items }) => {
      const section = el('section', 'group');
      const list = el('ul', 'services');
      list.setAttribute('role', 'list');
      list.append(...items.map(({ label, available }) => {
        const item = el('li', `service${available ? '' : ' service--off'}`);
        item.append(el('span', 'service-icon'), el('span', 'service-label', label));
        if (!available) item.append(el('span', 'sr-only', ` · ${missing}`));
        return item;
      }));
      section.append(el('h3', 'group-title', group), list);
      return section;
    }));
  }
}

AppStationServices.define();
