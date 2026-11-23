// Sample data for ui-kit.html: the prototype's own data files and logic (F2, F4), set through the same properties
// the screens use. Each screen is shown live in a frame of index.html.
import { loadData } from './data-loader.js';
import { el } from './dom.js';
import { checkConnection, fill } from './f2/connection-check.js';
import { checkOtherWays } from './f4/other-way-check.js';
import { tripName, legText } from './f29/usual-trip.js';

const $ = selector => document.querySelector(selector);
const item = (tag, data) => Object.assign(el(tag), { data });

const [home, connection, otherWays, otherWaysTexts, usualTrips, usualTripTexts] = await Promise.all(
  ['home', 'connection', 'other-ways', 'other-ways-texts', 'usual-trips', 'usual-trip-texts'].map(loadData));
const { labels } = usualTripTexts;

// Controls and elements
$('#station').station = home.departureStation;
$('#banner').label = home.banner.label;
$('#banner').detail = home.banner.detail;
$('#unread').unread = true;
$('#switch-on').checked = true;
$('#state-empty').text = labels.listEmpty;
$('#state-error').text = 'Impossibile caricare data/home.json (404)';
$('#state-unavailable').text = 'Non disponibile in questo prototipo.';

// Patterns
$('#status-dark').data = home.statusBar;
$('#status-light').data = home.statusBar;
$('#tiles').replaceChildren(...home.services.map(service => {
  const li = el('li');
  li.append(item('app-service-tile', service));
  return li;
}));
const trips = usualTrips.trips;
$('#places').replaceChildren(...[
  { label: home.departureStation, detail: 'Prossime partenze · cambia stazione', icon: 'train', event: 'station-select' },
  ...trips.map(trip => ({ label: tripName(trip), detail: `${trip.days.join(', ')} · ${fill(labels.leaves, { hour: trip.legs[0].departs })}`, icon: 'route', href: '#' }))
].map(row => {
  const li = el('li');
  li.append(item('app-place-row', row));
  return li;
}));
$('#carousel').replaceChildren(...home.quickPurchases.map(purchase => item('app-ticket-card', purchase)));
$('#ticket').data = home.quickPurchases[0];
$('#news').data = home.news[0];
$('#notice').data = { prefix: 'S1', updated: 'Aggiornato alle 17:28', severity: 'warning', text: 'Rallentamenti fino a 15 minuti tra Milano Porta Venezia e Milano Bovisa per un guasto tecnico.' };
$('#leg-delayed').data = { mode: 'Metro', line: 'M1', from: 'Sesto Marelli', to: 'Porta Venezia', departure: '17:12–17:25', status: 'delayed', delayMinutes: 12 };
$('#leg-cancelled').data = { mode: 'Treno', line: 'S1', from: 'Porta Venezia', to: 'Garbagnate Milanese', departure: '17:39–18:12', status: 'at-risk' };

// F29
const evening = trips.find(t => t.id === 'ufficio-casa');
$('#today-trip').data = { labels, trip: { id: evening.id, name: tripName(evening), legs: evening.legs.map(legText), onBoard: null } };
$('#today-silenced').data = { labels, silenced: { title: labels.pausedTitle }, sent: [{ at: '17:28', text: 'Non riesci a prendere il passante delle 17:39 a Porta Venezia.' }] };
$('#today-invite').data = { labels, invite: true };
$('#faster').data = { labels, text: fill(usualTripTexts.messages.faster, { arrives: '18:12', minutes: 10, line: 'Metro M1 · Sesto Marelli → Porta Venezia · 17:12–17:25 · Treno S1 · Porta Venezia → Garbagnate Milanese · 17:39–18:12' }) };

// F2: the connection is lost, the train from Cadorna is suggested.
const lost = { position: 'on-metro', onUsualTrip: true, metroStop: 'Loreto', metroArrivalAtChange: '17:37', connectionDeparture: '17:39', sourcesAgree: true, otherRunsAsPlanned: true, passanteOvercrowded: false, slowerWalkMinutes: 0, walkProblem: null };
$('#connection').data = { result: checkConnection(connection, lost, null), labels: connection.labels, destination: connection.trip.destination };

// F4: a fault on the line, on the train after Greco Pirelli.
const f4 = checkOtherWays({ data: otherWays, texts: otherWaysTexts },
  { where: 'on-train', stop: 'Milano Greco Pirelli', disruption: { kind: 'fault' } }, '18:16', null);
$('#ways').replaceChildren(...f4.view.list.slice(0, 2).map(way => {
  const li = el('li');
  li.append(item('app-way-card', { way, labels: otherWaysTexts.labels }));
  return li;
}));
if (f4.view.lastStop) $('#get-off').data = { lastStop: f4.view.lastStop, home: otherWays.trip.destination, labels: otherWaysTexts.labels };

// Shell
$('#push-button').onclick = () => $('app-push').show({ text: 'Non riesci a prendere il passante delle 17:39 a Porta Venezia. Resta sulla metro fino a Cadorna.' });

// Screens, live: each one in a frame of the prototype at its address.
const SCREENS = [
  ['app-screen-home', '#home', 'Home'],
  ['app-screen-my-trips', '#my-trips', 'I miei viaggi'],
  ['app-screen-my-trip', '#my-trips/ufficio-casa', 'Il viaggio (Sesto Marelli → Garbagnate Milanese)'],
  ['app-screen-edit-trip', '#trip-edit/ufficio-casa', 'Modifica viaggio'],
  ['app-screen-new-trip', '#trip-new', 'Nuovo viaggio'],
  ['app-screen-connection', '#connection', 'Verifica coincidenza (F2)'],
  ['app-screen-connection-settings', '#connection-settings', 'La mia coincidenza (F2)'],
  ['app-screen-other-ways', '#other-ways', 'Altri modi per tornare (F4)'],
  ['app-screen-way', `#other-ways/${otherWays.trips[0].id}`, 'Un altro modo per tornare (F4)'],
  ['app-screen-profile', '#profile', 'Profilo'],
  ['app-screen-infomobility', '#infomobility', 'Infomobilità'],
  ['app-screen-search', '#train-search', 'Cerca treno / stazione / news'],
  ['app-screen-line-search', '#line-search', 'Cerca linea'],
  ['app-screen-board', '#board', 'Tabellone'],
  ['app-screen-station', '#station', 'Stazione'],
  ['app-screen-unavailable', '#buy', 'Non disponibile (Acquista, Biglietti)']
];
$('#screen-list').replaceChildren(...SCREENS.map(([tag, address, what]) => {
  const figure = el('figure', 'screen-item');
  const frame = Object.assign(el('iframe'), { src: `index.html${address}`, title: tag, loading: 'lazy' });
  figure.append(frame, el('span', 'name', tag), el('span', 'what', `${what} · ${address}`));
  return figure;
}));
