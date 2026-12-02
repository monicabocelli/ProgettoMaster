// The app shell (Spec-P0): registers the components, sets the store from mock data, routes by hash.
import './components.js';
import { loadData } from './data-loader.js';
import { el } from './dom.js';
import { initStore, getState, subscribe } from './store.js';
import './f2/controller.js';
import { tripsInUseNow } from './f29/controller.js';
import './f4/controller.js';

const app = document.getElementById('app');
const push = document.querySelector('app-push');
const controls = document.querySelector('app-test-controls');
const statusBar = document.querySelector('app-status-bar');

// #<screen> or #<screen>/<id> → screen component (P0-R2). An unknown address shows Home (E3).
const ROUTES = {
  home: 'app-screen-home',
  connection: 'app-screen-connection',
  'connection-settings': 'app-screen-connection-settings',
  'my-trips': 'app-screen-my-trips',
  'trip-new': 'app-screen-new-trip',
  'trip-edit': 'app-screen-my-trips', // #trip-edit/<id> only; without an id, the list
  'other-ways': 'app-screen-other-ways',
  buy: 'app-screen-unavailable',
  tickets: 'app-screen-unavailable',
  infomobility: 'app-screen-infomobility',
  'train-search': 'app-screen-search',
  'station-search': 'app-screen-search',
  'line-search': 'app-screen-line-search',
  'news-for-you': 'app-screen-search',
  board: 'app-screen-board',
  station: 'app-screen-station',
  profile: 'app-screen-profile',
  notifications: 'app-screen-notifications'
};

// Events from parts the prototype does not simulate: a short message instead (E10).
const NOT_SIMULATED = [
  'notification-settings', 'journey-search', 'station-select',
  'banner-open', 'purchase-select', 'news-more', 'profile-item', 'infomobility-item'
];

function route() {
  const [name, id] = location.hash.slice(1).split('/');
  // #journey (notifications, back from F2 and F4) is the page of the trip in use, or the list when none is.
  if (name === 'journey') {
    const trip = tripsInUseNow(getState())[0];
    return location.replace(trip ? `#my-trips/${trip.id}` : '#my-trips');
  }
  const current = name in ROUTES ? name : 'home';
  // Details: #my-trips/<id> is one usual trip and #trip-edit/<id> edits its settings (F29); #other-ways/<id> is one other way home (F4).
  const DETAILS = { 'my-trips': 'app-screen-my-trip', 'trip-edit': 'app-screen-edit-trip', 'other-ways': 'app-screen-way' };
  const screen = el(id && DETAILS[current] ? DETAILS[current] : ROUTES[current]);
  screen.setAttribute('current', current);
  if (id) screen.setAttribute('item-id', id);
  app.replaceChildren(screen);
}

// data/store-initial.json names the data files that make the starting state. A missing file
// leaves its part empty with an error to show (E2); the rest of the prototype keeps working.
async function loadInitialState() {
  const { sources, state } = await loadData('store-initial');
  const initial = { ...state, errors: {} };
  for (const [key, file] of Object.entries(sources)) {
    try {
      initial[key] = await loadData(file);
    } catch (error) {
      initial[key] = null;
      initial.errors[key] = error.message;
      console.error(error);
    }
  }
  return initial;
}

async function loadScenarios() {
  const ids = await loadData('scenarios/index');
  return Promise.all(ids.map(async id => ({ id, ...(await loadData(`scenarios/${id}`)) })));
}

function showError(text) {
  const message = el('app-state-message');
  message.setAttribute('kind', 'error');
  message.text = text;
  app.replaceChildren(message);
}

async function start() {
  let initial;
  try {
    initial = await loadInitialState();
  } catch (error) {
    // E1: usually the prototype was opened without a local server.
    console.error(error);
    return showError(`${error.message}. Apri il prototipo con un server locale (es. Live Server).`);
  }

  initStore(initial);
  // The clock follows the scenario playing (state.time), else the time in home.json.
  subscribe(({ home, time }) => { if (home) statusBar.data = { ...home.statusBar, time: time ?? home.statusBar.time }; });
  NOT_SIMULATED.forEach(name =>
    app.addEventListener(name, () => push.show({ text: 'Non disponibile in questo prototipo.' })));
  app.addEventListener('profile-open', () => { location.hash = '#profile'; });
  app.addEventListener('notifications-open', () => { location.hash = '#notifications'; });
  window.addEventListener('hashchange', route);
  route();

  try {
    controls.data = { scenarios: await loadScenarios(), initial };
  } catch (error) {
    console.error(error); // The app still works without scenarios.
  }
}

start();
