// Pattern/News preview: category and date only, as in the Figma. Data: { category, date } or { placeholder: true }.
import { AppElement } from '../../js/app-element.js';

class AppNewsCard extends AppElement {
  static tag = 'app-news-card';
  static template = `
    <div class="card">
      <span class="category">
        <img class="icon" src="Assets/icons/check-circle-information.svg" alt="">
        <span class="category-label"></span>
      </span>
      <p class="date"></p>
    </div>`;

  set data(item) {
    const placeholder = Boolean(item.placeholder);
    this.setAttribute('aria-hidden', String(placeholder));
    this.$('.card').hidden = placeholder;
    if (placeholder) return;
    this.$('.category-label').textContent = item.category;
    this.$('.date').textContent = item.date;
  }
}

AppNewsCard.define();
