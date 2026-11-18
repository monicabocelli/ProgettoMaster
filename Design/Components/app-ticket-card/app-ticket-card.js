// Pattern/Ticket card. Data: { title, action, image } or { placeholder: true } (empty preview, as in the Figma).
// Sends "purchase-select" with the title on tap.
import { AppElement } from '../../js/app-element.js';

class AppTicketCard extends AppElement {
  static tag = 'app-ticket-card';
  static template = `
    <div class="card">
      <p class="title"></p>
      <button class="reset-button action" type="button">
        <span class="action-label"></span>
        <img class="icon" src="Assets/icons/arrow-right.svg" alt="">
      </button>
      <img class="image" alt="">
    </div>`;

  set data(item) {
    const placeholder = Boolean(item.placeholder);
    this.toggleAttribute('placeholder', placeholder);
    this.setAttribute('aria-hidden', String(placeholder));
    this.$('.card').hidden = placeholder;
    if (placeholder) return;
    this.$('.title').textContent = item.title;
    this.$('.action-label').textContent = item.action;
    this.$('.image').src = item.image;
    this.$('.action').onclick = () => this.emit('purchase-select', { title: item.title });
  }
}

AppTicketCard.define();
