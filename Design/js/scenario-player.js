// Plays a mock scenario on a simulated clock (Spec-P0, P0-R8): faster than real time, paused, or jumped to the next step.
// No DOM: it only calls back. Times are "HH:MM".
export const toMinutes = time => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};
export const toTime = minutes =>
  `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

const REAL_MS_PER_SIMULATED_MINUTE = 60000;

export function createPlayer({ onStep, onTime, onChange }) {
  let steps = [];
  let index = 0;
  let time = 0;
  let speed = 60;
  let timer = null;

  const changed = () => onChange?.();
  const done = () => index >= steps.length;

  // Applies, in file order, every step whose time has come.
  const applyDue = () => {
    while (!done() && toMinutes(steps[index].at) <= time) {
      onStep(steps[index]);
      index += 1;
    }
    if (done()) stop();
  };

  const setMinutes = minutes => {
    time = minutes;
    onTime(toTime(time));
    applyDue();
    changed();
  };

  function stop() {
    clearInterval(timer);
    timer = null;
    changed();
  }

  function start() {
    clearInterval(timer);
    timer = setInterval(() => setMinutes(time + 1), REAL_MS_PER_SIMULATED_MINUTE / speed);
    changed();
  }

  return {
    load(scenario) {
      stop();
      steps = scenario.steps;
      index = 0;
      setMinutes(toMinutes(scenario.start ?? steps[0].at));
    },
    play() { if (!done()) start(); },
    stop,
    next() { if (!done()) setMinutes(Math.max(time, toMinutes(steps[index].at))); },
    setTime(value) { setMinutes(toMinutes(value)); },
    setSpeed(value) {
      speed = value;
      if (timer) start();
    },
    get playing() { return timer !== null; },
    get done() { return done(); },
    get time() { return toTime(time); }
  };
}
