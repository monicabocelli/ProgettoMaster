// Self-check of the F4 logic against the acceptance scenarios and rules of the spec.
// Run from Design/: node js/f4/other-way-check.test.js
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkOtherWays } from './other-way-check.js';

const read = name => JSON.parse(readFileSync(new URL(`../../data/${name}.json`, import.meta.url)));
const data = read('other-ways');
const texts = read('other-ways-texts');
const ctx = d => ({ data: d, texts });
const live = patch => ({ where: 'station', stop: 'Milano Porta Garibaldi', disrupted: true, ...patch });

// Scenario 2 — no disruption: nothing.
let r = checkOtherWays(ctx(data), live({ disrupted: false }), '18:00');
assert.equal(r.notify, false);
assert.equal(r.message, null);

// 7.1 — at Garibaldi during the fault: the other ways from here.
r = checkOtherWays(ctx(data), live(), '18:02');
assert.equal(r.outcome, 'ways');
assert.equal(r.notify, true);
assert.match(r.message, /^Treni per Lissone fermi per un guasto\. Da qui puoi tornare con il percorso metro \+ bus M5 \+ Z222/);

// Scenario 1 — on the train to Monza: told, before Sesto, that Sesto is the last stop for the bus home.
r = checkOtherWays(ctx(data), live({ where: 'on-train' }), '18:05', r.key);
assert.equal(r.outcome, 'get-off');
assert.equal(r.view.lastStop.stop, 'Sesto San Giovanni');
assert.match(r.message, /^Aggiornamento: Scendi a Sesto San Giovanni: da lì il bus Z221 per Lissone parte alle 18:25\. È l'ultima fermata/);
const getOffKey = r.key;

// Nothing changed (train past Greco Pirelli): silent.
assert.equal(checkOtherWays(ctx(data), live({ where: 'on-train', stop: 'Milano Greco Pirelli' }), '18:09', getOffKey).notify, false);

// 7.5 — the 18:25 bus leaves while the train is late: the next bus from Sesto, once.
r = checkOtherWays(ctx(data), live({ where: 'on-train', stop: 'Milano Greco Pirelli' }), '18:26', getOffKey);
assert.equal(r.notify, true);
assert.match(r.message, /parte alle 18:55/);

// 7.6 + 7.4 — the train passes Sesto: nothing ahead leads home, said plainly.
r = checkOtherWays(ctx(data), live({ where: 'on-train', stop: 'Sesto San Giovanni' }), '18:15', getOffKey);
assert.equal(r.outcome, 'no-way');
assert.match(r.message, /^Aggiornamento: Hai superato Sesto San Giovanni\. Da qui non c'è un altro modo per tornare a Lissone/);

// Scenario 3 — no way home from anywhere: said plainly.
const empty = { ...data, waysHome: {} };
r = checkOtherWays(ctx(empty), live({ where: 'on-train' }), '18:05');
assert.equal(r.outcome, 'no-way');
assert.match(r.message, /^Treni per Lissone fermi per un guasto\. Da qui non c'è un altro modo/);

// Section 9 — bus time unknown: the bus is still shown, with its time unknown.
const unknown = structuredClone(data);
unknown.waysHome['Sesto San Giovanni'][0].departure = null;
r = checkOtherWays(ctx(unknown), live({ where: 'on-train' }), '18:05');
assert.match(r.message, /c'è il bus Z221 per Lissone, ma il suo orario non è noto/);

// Section 8 "not sure" — the bus may not be on time: said, and it is still the last stop.
const uncertain = structuredClone(data);
uncertain.waysHome['Sesto San Giovanni'][0].uncertain = true;
uncertain.waysHome['Sesto San Giovanni'][1].uncertain = true;
r = checkOtherWays(ctx(uncertain), live({ where: 'on-train' }), '18:05');
assert.match(r.message, /Non è sicuro che il bus delle 18:25 da Sesto San Giovanni FS sia in orario/);

// Section 9 — sources disagree: the known way comes first.
const mixed = structuredClone(data);
mixed.waysHome['Sesto San Giovanni'][0].uncertain = true;
r = checkOtherWays(ctx(mixed), live({ where: 'on-train' }), '18:05');
assert.equal(r.view.lastStop.way.id, 'z221-1855');

// 7.8 — on a way home: nothing more.
assert.equal(checkOtherWays(ctx(data), live({ where: 'on-way-home' }), '18:30', getOffKey).outcome, 'ended');

console.log('F4 other way home: all checks passed');
