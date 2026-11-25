// Test controls, not part of the product (P0-R9): a sheet that a bar under the bottom bar opens and closes
// (the bar always shows the simulated time). Inside:
// pick a scenario (its description and steps are shown, each marked once run), play or pause it,
// jump to the next step, set the simulated time and speed, reset. Errors in a step go to the log.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { initStore, set, setMany, addNotification } from '../../js/store.js';
import { createPlayer } from '../../js/scenario-player.js';

const SPEEDS = [1, 10, 60, 300];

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
        <h3>Passi dello scenario</h3>
        <ol class="steps"></ol>
      </div>
      <div class="row">
        <button type="button" class="play">Avvia</button>
        <button type="button" class="next">Passo successivo</button>
        <button type="button" class="reset">Reset</button>
      </div>
      <div class="row">
        <label>Velocità <select class="speed"></select></label>
        <label>Ora simulata <input class="time" type="time"></label>
        <button type="button" class="go">Vai</button>
      </div>
      <p class="clock" aria-live="polite"></p>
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
      onChange: () => this.renderControls()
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
    this.load();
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
    const scenario = this.scenarios.find(s => s.id === this.$('.scenario').value);
    this.scenario = scenario;
    // What the scenario shows, and every step with its time; a step is marked once it has run.
    this.$('.description').textContent = scenario?.description ?? '';
    this.$('.steps').replaceChildren(...(scenario?.steps ?? []).map(step => {
      const item = el('li', 'step');
      item.append(el('span', 'step-time', step.at), el('span', 'step-note', step.note ?? ''), el('span', 'step-done', ''));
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
    const item = this.$('.steps').children[this.scenario?.steps.indexOf(step)];
    if (item) {
      item.classList.add('done');
      item.querySelector('.step-done').textContent = ' · eseguito';
    }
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
    this.$('.handle-clock').textContent = `${time}${playing ? ' · in corso' : ''}${done ? ' · concluso' : ''}`;
    // The field follows the scenario clock, except while the tester is typing a new time.
    if (this.shadowRoot.activeElement !== this.$('.time')) this.$('.time').value = time;
  }
}

AppTestControls.define();
