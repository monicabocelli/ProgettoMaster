// Sample data for ui-kit.html: the prototype's own data files and logic (F2, F4), set through the same properties
// the screens use. Each screen is shown live in a frame of index.html.
import { loadData } from './data-loader.js';
import { el } from './dom.js';
import { checkConnection, fill } from './f2/connection-check.js';
import { checkOtherWays } from './f4/other-way-check.js';
import { tripName } from './f29/usual-trip.js';

const $ = selector => document.querySelector(selector);
const item = (tag, data) => Object.assign(el(tag), { data });

const [home, connection, otherWays, otherWaysTexts, usualTrips, usualTripTexts, infomobility, profile] = await Promise.all(
  ['home', 'connection', 'other-ways', 'other-ways-texts', 'usual-trips', 'usual-trip-texts', 'infomobility', 'profile'].map(loadData));
const { labels } = usualTripTexts;

// Controls and elements
$('#station').station = home.departureStation;
$('#banner').label = home.banner.label;
$('#unread').unread = true;
$('#switch-on').checked = true;
$('#state-empty').text = labels.listEmpty;
$('#state-error').text = 'Impossibile caricare data/home.json (404)';
$('#state-unavailable').text = 'Non disponibile in questo prototipo.';

$('#segmented').data = { selected: 'trips', options: [{ id: 'trips', label: 'Viaggi' }, { id: 'infomobility', label: 'Infomobilità' }, { id: 'offers', label: 'Offerte' }] };

const info = infomobility.labels;
const station = infomobility.stations[0];
$('#search-field').placeholder = info.lineSearchPlaceholder;
const chips = ['trains', 'stations', 'lines'].map(id => ({ id, label: info.favouriteKinds[id] }));
$('#filter-chips').data = { options: chips, selected: 'trains' };
$('#filter-chips').addEventListener('select', event => { $('#filter-chips').data = { options: chips, selected: event.detail.id }; });
$('#sheet').data = { title: info.lineKindTitle, options: infomobility.lineKinds, selected: infomobility.defaultLineKind, resetTo: infomobility.defaultLineKind, resetLabel: info.reset, confirmLabel: info.confirm };
$('#sheet-button').onclick = () => $('#sheet').open();
$('#sheet').addEventListener('sheet-confirm', event => { $('#sheet-result').textContent = `Scelta: ${event.detail.value}`; });

// Patterns
$('#info-row').data = { text: info.stationInfo, href: '#' };
$('#tip-card').data = { title: info.favouritesEmptyTitle, text: info.favouritesEmptyText, action: info.favouritesAdd.trains, href: '#' };
[['train', 'trains'], ['station', 'stations'], ['line', 'lines']].forEach(([id, kind]) => { $(`#tile-${id}`).data = { label: info.searchBy[kind], href: '#' }; });
$('#line-card').data = { name: infomobility.lines[0].name, notices: `${infomobility.lines[0].notices} ${info.notices}` };
$('#departure-board').data = { labels: info, tab: 'departures', rows: station.departures.slice(0, 3) };
$('#station-services').data = { groups: station.services };
$('#stop-list').data = { stops: otherWays.trip.usual.info.legs.flatMap(leg => leg.stops.map(stop => stop.name)) };
$('#way-stops').data = { legs: otherWays.trips.find(way => way.info.legs.length > 1).info.legs, labels: otherWaysTexts.labels };
$('#quick-action').data = profile.quickAccess.widgets[0];
$('#quick-link').data = { ...profile.quickAccess.widgets.at(-1), href: '#' };
$('#accordion-row').data = { label: profile.sections[0] };
$('#status-light').data = home.statusBar;
const trips = usualTrips.trips;
$('#carousel').replaceChildren(...home.quickPurchases.map(purchase => item('app-ticket-card', purchase)));
$('#ticket').data = home.quickPurchases[0];
$('#news').data = home.news[0];
$('#notice').data = { prefix: 'S1', updated: 'Aggiornato alle 17:28', severity: 'warning', text: 'Rallentamenti fino a 15 minuti tra Milano Porta Venezia e Milano Bovisa per un guasto tecnico.' };
$('#notification-unread').data = { text: 'Rischi di perdere il passante delle 17:39 a Porta Venezia. Ti conviene restare sulla metro fino a Cadorna: da lì il treno parte alle 18:00.', when: 'Oggi · 17:28', unread: true, href: '#connection' };
$('#notification-read').data = { text: 'Il treno 24326 (PAVIA 08:39 - GARBAGNATE MILANESE 09:51) oggi terminerà il viaggio nella stazione di MILANO BOVISA.', when: '19 novembre 2026 · 08:30', unread: false };
$('#leg-delayed').data = { mode: 'Metro', line: 'M1', from: 'Sesto Marelli', to: 'Porta Venezia', departure: '17:12–17:25', status: 'delayed', delayMinutes: 12 };
$('#leg-cancelled').data = { mode: 'Treno', line: 'S1', from: 'Porta Venezia', to: 'Garbagnate Milanese', departure: '17:39–18:12', status: 'at-risk' };

// F29
const evening = trips.find(t => t.id === 'ufficio-casa');
$('#trip-row').data = { href: '#', name: tripName(evening), days: evening.days, legs: evening.legs, status: labels.status[evening.status], badges: [{ label: labels.inUse, variant: 'in-use' }, { label: labels.pausedState, variant: 'quiet' }] };
const leave = { title: labels.leaveNowTitle, leaveLabel: labels.leaveNow, backLabel: labels.backToUsual };
$('#leave-now').data = { ...leave, text: labels.leaveNowHint, left: false };
$('#leave-now-left').data = { ...leave, text: fill(labels.leftNow, { from: 'Sesto Marelli', departs: '17:44', arrives: '18:42' }), left: true };
$('#today-trip').data = { labels, trip: { id: evening.id, name: tripName(evening), legs: evening.legs.map((leg, i) => (i === evening.legs.length - 1 ? { ...leg, status: 'at-risk' } : leg)), onBoard: null },
  alerts: { lines: ['Rischi di perdere il passante delle 17:39 a Porta Venezia. Ti conviene restare sulla metro fino a Cadorna: da lì il treno parte alle 18:00.'], targets: ['#connection', '#other-ways'] } };
$('#today-next').data = { labels, next: { id: evening.id, name: tripName(evening), when: fill(labels.nextToday, { hour: evening.legs[0].departs }), legs: evening.legs } };
$('#today-silenced').data = { labels, silenced: { title: labels.pausedTitle }, trip: { id: evening.id, name: tripName(evening), paused: true }, sent: [{ at: '17:28', text: 'Rischi di perdere il passante delle 17:39 a Porta Venezia.' }] };
$('#today-invite').data = { labels, invite: true, tracking: false };
$('#faster').data = { labels, text: fill(usualTripTexts.messages.faster, { arrives: '18:12', minutes: 10, line: 'Metro M1 · Sesto Marelli → Porta Venezia · 17:12–17:25 · Treno S1 · Porta Venezia → Garbagnate Milanese · 17:39–18:12' }) };

// F2: the connection is lost, the train from Cadorna is suggested.
const lost = { position: 'on-metro', onUsualTrip: true, metroStop: 'Loreto', metroArrivalAtChange: '17:37', connectionDeparture: '17:39', sourcesAgree: true, otherRunsAsPlanned: true, passanteOvercrowded: false, slowerWalkMinutes: 0, walkProblem: null };
const connectionData = { result: checkConnection(connection, lost, null), labels: connection.labels, destination: connection.trip.destination };
$('#connection').data = connectionData;
// The rider's choice: here it only shows the chosen way (in the prototype it also updates "Il mio viaggio").
$('#connection').addEventListener('connection-choice', event => { $('#connection').data = { ...connectionData, choice: event.detail.choice }; });

// F4: a fault on the line, on the train after Greco Pirelli.
const f4 = checkOtherWays({ data: otherWays, texts: otherWaysTexts },
  { where: 'on-train', stop: 'Milano Greco Pirelli', disruption: { kind: 'fault' } }, '18:16', null);
$('#ways').replaceChildren(...f4.view.list.slice(0, 2).map((way, i) => {
  const li = el('li');
  li.append(item('app-way-card', { way, labels: otherWaysTexts.labels, suggested: i === 0 }));
  return li;
}));
if (f4.view.lastStop) $('#get-off').data = { lastStop: f4.view.lastStop, home: otherWays.trip.destination, labels: otherWaysTexts.labels };

// Shell
$('#push-button').onclick = () => $('app-push').show({ text: 'Rischi di perdere il passante delle 17:39 a Porta Venezia. Ti conviene restare sulla metro fino a Cadorna.' });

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
  ['app-screen-notifications', '#notifications', 'Notifiche: Viaggi, Infomobilità, Offerte'],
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
