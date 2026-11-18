// Horizontal carousel of cards (Acquisti rapidi, Info e news). Cards go in as children.
// Attribute: paginated — shows the Carousel pagination, whose active dot follows the scroll.
import { AppElement } from '../../js/app-element.js';

class AppCarousel extends AppElement {
  static tag = 'app-carousel';
  static template = `
    <div class="track" role="list"><slot></slot></div>
    <div class="pagination" aria-hidden="true" hidden></div>`;

  connectedCallback() {
    const track = this.$('.track');
    const pagination = this.$('.pagination');
    pagination.hidden = !this.hasAttribute('paginated');

    this.$('slot').addEventListener('slotchange', () => {
      const cards = this.$('slot').assignedElements();
      cards.forEach(card => card.setAttribute('role', 'listitem'));
      pagination.replaceChildren(...cards.map((_, i) => {
        const dot = document.createElement('span');
        if (i === 0) dot.setAttribute('aria-current', 'true');
        return dot;
      }));
    });

    track.addEventListener('scroll', () => {
      const dots = [...pagination.children];
      const first = this.$('slot').assignedElements()[0];
      if (!first || !dots.length) return;
      const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
      const current = Math.min(dots.length - 1, Math.round(track.scrollLeft / step));
      dots.forEach((dot, i) => dot.toggleAttribute('aria-current', i === current));
    }, { passive: true });
  }
}

AppCarousel.define();
