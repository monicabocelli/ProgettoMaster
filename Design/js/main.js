import { loadData } from './data-loader.js';
import { el } from './dom.js';
import { renderHome } from './home.js';

const app = document.getElementById('app');

const STATUS_LABELS = {
  'on-time': 'In orario',
  'delayed': 'In ritardo',
  'at-risk': 'Coincidenza a rischio',
  'cancelled': 'Soppresso'
};

function renderLeg(leg) {
  const item = el('li', 'leg');
  item.append(
    el('span', 'leg__mode', leg.mode),
    el('span', null, `${leg.line} · ${leg.from} → ${leg.to}`),
    el('span', null, leg.departure)
  );
  const status = el('span', `status status--${leg.status}`, STATUS_LABELS[leg.status] ?? leg.status);
  if (leg.delayMinutes) status.textContent += ` (+${leg.delayMinutes} min)`;
  item.append(status);
  return item;
}

function renderJourney(journey) {
  const card = el('section', 'card');
  card.append(
    el('h1', null, journey.title),
    el('p', 'muted', `Arrivo previsto ${journey.arrivalTime} · obiettivo ${journey.targetArrival}`)
  );
  const list = el('ul');
  journey.legs.forEach(leg => list.append(renderLeg(leg)));
  card.append(list);
  return card;
}

// Routing con l'hash: #journey = viaggio, tutto il resto = Home.
const SCREENS = {
  home: { data: 'home', render: renderHome, className: 'screen' },
  journey: { data: 'journey', render: renderJourney, className: 'app' }
};

async function init() {
  const screen = SCREENS[location.hash.slice(1)] ?? SCREENS.home;
  try {
    const data = await loadData(screen.data);
    app.className = screen.className;
    app.replaceChildren(screen.render(data));
  } catch (error) {
    app.className = 'app';
    app.replaceChildren(el('p', 'error', `${error.message}. Apri il prototipo con un server locale (es. Live Server).`));
    console.error(error);
  }
}

window.addEventListener('hashchange', init);
init();
