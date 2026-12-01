// Plays a mock scenario on a simulated clock (Spec-P0, P0-R8): faster than real time, paused, or jumped to the next step.
// No DOM: it only calls back. Times are "HH:MM".
export const toMinutes = time => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};
export const toTime = minutes =>
  `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

const REAL_MS_PER_SIMULATED_MINUTE = 60000;

// What a step asks the tester to do, as a check on the store: step.expect = { hint, when: { path, set | equals | min } }.
// path: in the store, e.g. "connectionCheck.choice" or "usualTrips.trips.length"; set: any value but null;
// equals: that value; min: a number at least that. A step with no expect asks nothing.
export function expectMet(expect, state) {
  if (!expect) return true;
  const { path, ...test } = expect.when;
  const value = path.split('.').reduce((node, key) => node?.[key], state);
  if ('equals' in test) return value === test.equals;
  if ('min' in test) return value >= test.min;
  return value !== null && value !== undefined;
}

// hold(): true while the step reached waits for the tester; the clock does not run meanwhile.
export function createPlayer({ onStep, onTime, onChange, hold = () => false }) {
  let steps = [];
  let index = 0;
  let time = 0;
  let speed = 1;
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

  // While playing, the clock runs but stops just before the next step: the step comes with next(), once the tester has
  // done what the step reached asks and left the prototype alone for a moment (js test controls).
  function start() {
    clearInterval(timer);
    timer = setInterval(() => {
      const limit = done() ? Infinity : toMinutes(steps[index].at) - 1;
      if (time < limit && !hold()) setMinutes(time + 1);
    }, REAL_MS_PER_SIMULATED_MINUTE / speed);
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
