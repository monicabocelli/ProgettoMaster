// Test controls, outside the phone frame and not part of the product (P0-R9):
// pick a scenario, play or pause it, jump to the next step, set the simulated time and speed, reset.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { initStore, set, addNotification } from '../../js/store.js';
import { createPlayer } from '../../js/scenario-player.js';

const SPEEDS = [1, 10, 60, 300];

class AppTestControls extends AppElement {
  static tag = 'app-test-controls';
  static template = `
    <section aria-labelledby="test-title">
      <h2 id="test-title">Controlli di test</h2>
      <label>Scenario <select class="scenario"></select></label>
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
    this.$('.speed').value = '60';

    this.player = createPlayer({
      onStep: step => this.apply(step),
      onTime: time => set('time', time),
      onChange: () => this.renderControls()
    });

    this.$('.scenario').onchange = () => this.load();
    this.$('.reset').onclick = () => this.load();
    this.$('.play').onclick = () => (this.player.playing ? this.player.stop() : this.player.play());
    this.$('.next').onclick = () => this.player.next();
    this.$('.speed').onchange = () => this.player.setSpeed(Number(this.$('.speed').value));
    this.$('.go').onclick = () => { if (this.$('.time').value) this.player.setTime(this.$('.time').value); };

    this.player.setSpeed(Number(this.$('.speed').value));
    this.load();
  }

  // Starting a scenario, or Reset, brings the store back to its starting state (P0-R9).
  load() {
    initStore(this.initial);
    this.$('.log').replaceChildren();
    const scenario = this.scenarios.find(s => s.id === this.$('.scenario').value);
    if (scenario) this.player.load(scenario);
  }

  // A step changes the store and may send a notification (P0-R8). A wrong path is reported, the rest still runs.
  apply(step) {
    for (const [path, value] of Object.entries(step.set ?? {})) {
      try {
        set(path, value);
      } catch (error) {
        console.error(error);
        this.log(`${step.at} · errore: ${error.message}`);
      }
    }
    if (step.notify) addNotification({ at: step.at, ...step.notify });
    if (step.note) this.log(`${step.at} · ${step.note}`);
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
  }
}

AppTestControls.define();
