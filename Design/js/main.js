import { loadData } from './data-loader.js';

const app = document.getElementById('app');

const STATUS_LABELS = {
  'on-time': 'In orario',
  'delayed': 'In ritardo',
  'at-risk': 'Coincidenza a rischio',
  'cancelled': 'Soppresso'
};

// I testi vengono dai dati: usiamo textContent, mai innerHTML con valori dei dati.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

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

async function init() {
  try {
    const journey = await loadData('journey');
    app.replaceChildren(renderJourney(journey));
  } catch (error) {
    app.replaceChildren(el('p', 'error', `${error.message}. Apri il prototipo con un server locale (es. Live Server).`));
    console.error(error);
  }
}

init();
