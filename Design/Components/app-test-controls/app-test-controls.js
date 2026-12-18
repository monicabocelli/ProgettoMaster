// Test controls, not part of the product (P0-R9): a sheet that a bar under the bottom bar opens and closes
// (the bar always shows the simulated time). Inside:
// pick a scenario (its description and steps are shown, each marked once run), play or pause it,
// jump to the next step, set the simulated time and speed, reset. Errors in a step go to the log.
// Playing is guided by the prototype: the step reached waits for what it asks the tester to do (step.expect, marked
// "fatto" once done), then for IDLE_MS with no touch in the prototype; then the next step comes.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { initStore, getState, subscribe, set, setMany, addNotification } from '../../js/store.js';
import { createPlayer, expectMet } from '../../js/scenario-player.js';

const SPEEDS = [1, 10, 60, 300];
const IDLE_MS = 5000;
const ACTIVITY = ['pointerdown', 'keydown', 'input', 'wheel', 'touchstart'];

class AppTestControls extends AppElement {
  static tag = 'app-test-controls';
  static template = `
    <button type="button" class="handle" aria-expanded="false" aria-controls="test-panel">
      <span class="handle-title">Controlli di test</span>
      <span class="handle-clock"></span>
      <span class="chevron" aria-hidden="true"></span>
    </button>
    <section class="panel" id="test-panel" aria-label="Controlli di test" hidden>
      <label>Scenario <select class="scenario"></select></label>
      <div class="about">
        <p class="description"></p>
        <h3 hidden>Passi dello scenario</h3>
        <ol class="steps"></ol>
      </div>
      <div class="row">
        <button type="button" class="play">Avvia</button>
        <button type="button" class="next">Passo successivo</button>
        <button type="button" class="reset">Reset</button>
      </div>
      <div class="row" hidden>
        <label>Velocità <select class="speed"></select></label>
        <label>Ora simulata <input class="time" type="time"></label>
        <button type="button" class="go">Vai</button>
      </div>
      <p class="clock" aria-live="polite"></p>
      <p class="waiting"></p>
      <ol class="log"></ol>
    </section>`;

  // { scenarios: [{ id, title, start, steps }], initial } — initial is the store's starting state.
  set data({ scenarios, initial }) {
    this.scenarios = scenarios;
    this.initial = initial;

    this.$('.scenario').replaceChildren(...scenarios.map(s => Object.assign(el('option', null, s.title), { value: s.id })));
    this.$('.speed').replaceChildren(...SPEEDS.map(s => Object.assign(el('option', null, `${s}×`), { value: s })));
    this.$('.speed').value = '1';

    this.player = createPlayer({
      onStep: step => this.apply(step),
      onTime: time => set('time', time),
      onChange: () => this.renderControls(),
      hold: () => Boolean(this.current?.expect && !this.expectDone)
    });

    this.$('.handle').onclick = () => this.toggle();
    this.shadowRoot.addEventListener('keydown', event => { if (event.key === 'Escape') this.toggle(false); });
    this.$('.scenario').onchange = () => this.load({ home: true });
    this.$('.reset').onclick = () => this.load({ home: true });
    this.$('.play').onclick = () => (this.player.playing ? this.player.stop() : this.player.play());
    this.$('.next').onclick = () => this.player.next();
    this.$('.speed').onchange = () => this.player.setSpeed(Number(this.$('.speed').value));
    this.$('.go').onclick = () => { if (this.$('.time').value) this.player.setTime(this.$('.time').value); };

    this.player.setSpeed(Number(this.$('.speed').value));
    this.watchActivity();
    this.load();
  }

  // A touch, a key or a new page in the prototype is activity; the test controls themselves are not.
  watchActivity() {
    const touched = event => { if (!event.composedPath().includes(this)) this.lastActivity = Date.now(); };
    ACTIVITY.forEach(type => document.addEventListener(type, touched, { capture: true, passive: true }));
    window.addEventListener('hashchange', () => { this.lastActivity = Date.now(); });
    subscribe(() => this.checkExpect());
    setInterval(() => this.guide(), 250);
  }

  // The step reached: once what it asks is done, it is marked "fatto" and the wait for no activity starts from then.
  checkExpect() {
    const step = this.current;
    if (!step?.expect || this.expectDone || !expectMet(step.expect, getState())) return;
    this.expectDone = true;
    this.readyAt = Date.now();
    const item = this.stepItem(step);
    if (item) item.querySelector('.step-todo').textContent = ` · Da fare: ${step.expect.hint} · fatto`;
    this.renderWaiting();
  }

  // While playing: the next step comes after IDLE_MS with no activity, once the step reached has been done.
  guide() {
    if (!this.player?.playing) return;
    if (this.current?.expect && !this.expectDone) return;
    if (Date.now() - Math.max(this.lastActivity ?? 0, this.readyAt ?? 0) >= IDLE_MS) this.player.next();
  }

  stepItem(step) {
    return this.$('.steps').children[this.scenario?.steps.indexOf(step)];
  }

  // What the scenario is waiting for, in words.
  renderWaiting() {
    const step = this.current;
    const waiting = this.player?.playing && !this.player.done;
    this.$('.waiting').textContent = !waiting ? ''
      : step?.expect && !this.expectDone ? `In attesa: ${step.expect.hint}`
      : 'Il passo successivo arriva dopo 5 secondi senza toccare il prototipo.';
  }

  // Opens or closes the sheet; closed, only the bar is left.
  toggle(open = this.$('.panel').hidden) {
    this.$('.panel').hidden = !open;
    this.$('.handle').setAttribute('aria-expanded', String(open));
    if (!open) this.$('.handle').focus();
  }

  // Starting a scenario, or Reset, brings the store back to its starting state (P0-R9) and, when the tester chose it,
  // the prototype back to Home. On the first load the address is kept, so a link to a page (and the UI kit) still works.
  load({ home = false } = {}) {
    if (home) location.hash = '#home';
    initStore(this.initial);
    this.$('.log').replaceChildren();
    this.current = null;
    this.expectDone = false;
    this.readyAt = Date.now();
    const scenario = this.scenarios.find(s => s.id === this.$('.scenario').value);
    this.scenario = scenario;
    // What the scenario shows, and every step with its time; a step is marked once it has run.
    this.$('.description').textContent = scenario?.description ?? '';
    this.$('.steps').replaceChildren(...(scenario?.steps ?? []).map(step => {
      const item = el('li', 'step');
      item.append(el('span', 'step-time', step.at), el('span', 'step-note', step.note ?? ''),
        el('span', 'step-todo', step.expect ? ` · Da fare: ${step.expect.hint}` : ''), el('span', 'step-done', ''));
      return item;
    }));
    if (scenario) this.player.load(scenario);
  }

  // A step changes the store all at once and may send a notification (P0-R8).
  // A wrong path is reported and the step is skipped; the scenario goes on.
  apply(step) {
    try {
      setMany(step.set ?? {});
    } catch (error) {
      console.error(error);
      this.log(`${step.at} · errore: ${error.message}`);
    }
    if (step.notify) addNotification({ at: step.at, ...step.notify });
    const item = this.stepItem(step);
    if (item) {
      item.classList.add('done');
      item.querySelector('.step-done').textContent = ' · eseguito';
    }
    this.$('.steps .current')?.classList.remove('current');
    item?.classList.add('current');
    // From here the scenario waits for this step: what it asks (if anything), then no activity for a moment.
    this.current = step;
    this.expectDone = false;
    this.readyAt = Date.now();
    this.checkExpect();
  }

  log(text) {
    this.$('.log').append(el('li', null, text));
  }

  renderControls() {
    if (!this.player) return;
    const { playing, done, time } = this.player;
    this.$('.play').textContent = playing ? 'Pausa' : 'Avvia';
    this.$('.play').disabled = done;
    this.$('.next').disabled = done;
    this.$('.clock').textContent = `Ora simulata ${time}${done ? ' · scenario concluso' : ''}`;
    this.renderWaiting();
    this.$('.handle-clock').textContent = `${time}${playing ? ' · in corso' : ''}${done ? ' · concluso' : ''}`;
    // The field follows the scenario clock, except while the tester is typing a new time.
    if (this.shadowRoot.activeElement !== this.$('.time')) this.$('.time').value = time;
  }
}

AppTestControls.define();
