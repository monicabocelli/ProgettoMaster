// Tabellone (reference 07-tabelloni-treni): ORA · DESTINAZIONE (or PROVENIENZA) · BIN, one row per train with its
// delay chip, the platform confirmed (blue) or only expected (dashed), the round cart button when the ticket can be
// bought, and a note under the row when there is one.
// Data: { labels, tab: "departures" | "arrivals", rows: [{ time, delay, place, train, platform, confirmed, buyable, note }] }.
// Event: purchase-select.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';

class AppDepartureBoard extends AppElement {
  static tag = 'app-departure-board';
  static template = `
    <table class="board">
      <thead><tr><th class="col-time"></th><th class="col-place"></th><th class="col-platform"></th><th><span class="sr-only"></span></th></tr></thead>
      <tbody></tbody>
    </table>`;

  set data({ labels, tab, rows }) {
    this.$('.col-time').textContent = labels.columns.time;
    this.$('.col-place').textContent = labels.columns[tab];
    this.$('.col-platform').textContent = labels.columns.platform;
    this.$('.sr-only').textContent = labels.buy;
    this.$('tbody').replaceChildren(...rows.flatMap(train => {
      const row = el('tr');
      const time = el('td', 'time');
      time.append(el('span', 'time-value', train.time));
      if (train.delay) time.append(el('span', 'delay', `+${train.delay}'`));
      const place = el('td', 'place');
      place.append(el('span', 'place-name', train.place), el('span', 'train', train.train));
      const platform = el('td');
      platform.append(el('span', `platform${train.confirmed ? ' platform--confirmed' : ''}`, `${labels.platform} ${train.platform}`));
      const buy = el('td');
      if (train.buyable && tab === 'departures') {
        const button = el('button', 'reset-button buy');
        button.type = 'button';
        button.setAttribute('aria-label', `${labels.buy} · ${train.train}`);
        button.append(Object.assign(el('img', 'icon icon--inverse'), { src: 'Assets/icons/cart.svg', alt: '' }));
        button.onclick = () => this.emit('purchase-select');
        buy.append(button);
      }
      row.append(time, place, platform, buy);
      if (!train.note) return [row];
      const note = el('tr', 'note-row');
      const cell = el('td', 'note', train.note);
      cell.colSpan = 4;
      note.append(cell);
      return [row, note];
    }));
  }
}

AppDepartureBoard.define();
