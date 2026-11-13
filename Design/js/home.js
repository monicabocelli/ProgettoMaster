import { cloneTemplate, fillSlots } from './dom.js';

// Una card del carosello: contenuto dai dati, oppure anteprima vuota (come nel Figma).
function renderCard(item, templateId, placeholderClass) {
  if (item.placeholder) {
    const empty = document.createElement('li');
    empty.className = placeholderClass;
    empty.setAttribute('aria-hidden', 'true');
    return empty;
  }
  const card = cloneTemplate(templateId);
  fillSlots(card, item);
  const image = card.querySelector('[data-slot-src="image"]');
  if (image) image.src = item.image;
  return card;
}

// La pagina attiva segue lo scorrimento del carosello.
function bindPagination(carousel, pagination) {
  const dots = [...pagination.children];
  carousel.addEventListener('scroll', () => {
    const step = carousel.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(carousel).columnGap);
    const current = Math.min(dots.length - 1, Math.round(carousel.scrollLeft / step));
    dots.forEach((dot, i) => dot.toggleAttribute('aria-current', i === current));
  }, { passive: true });
}

export function renderHome(data) {
  const screen = cloneTemplate('tpl-home');

  fillSlots(screen, {
    time: data.statusBar.time,
    network: data.statusBar.network,
    firstName: data.user.firstName,
    station: data.departureStation,
    bannerLabel: data.banner.label
  });
  screen.querySelector('.js-notifications').classList.toggle('icon-button--unread', data.hasUnreadNotifications);

  const purchases = screen.querySelector('.js-purchases');
  data.quickPurchases.forEach(item => purchases.append(renderCard(item, 'tpl-ticket-card', 'ticket-card ticket-card--preview')));

  const pagination = screen.querySelector('.js-pagination');
  data.quickPurchases.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.setAttribute('aria-current', 'true');
    pagination.append(dot);
  });
  bindPagination(purchases, pagination);

  const news = screen.querySelector('.js-news');
  data.news.forEach(item => news.append(renderCard(item, 'tpl-news-card', 'news-card news-card--preview')));

  return screen;
}
