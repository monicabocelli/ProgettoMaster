// Sample data for the reference page design-system.html: the same properties the screens set.
const $ = selector => document.querySelector(selector);

$('#station').station = 'Garbagnate Milanese';
$('#banner').label = 'Novità APP';
$('#banner').detail = 'Nuove notifiche per i viaggi che fai ogni giorno';
$('#unread').unread = true;
$('#switch').checked = true;
document.querySelectorAll('.placeholder').forEach(card => { card.data = { placeholder: true }; });
$('#leg').data = { mode: 'Treno', line: 'S1', from: 'Porta Venezia', to: 'Garbagnate Milanese', departure: '17:39–18:12', status: 'delayed', delayMinutes: 6 };
$('#notice').data = { prefix: 'S1', updated: 'Aggiornato alle 17:28', severity: 'warning', text: 'Rallentamenti fino a 15 minuti tra Milano Porta Venezia e Milano Bovisa per un guasto tecnico.' };
$('#empty').text = 'Non hai ancora un viaggio abituale.';
