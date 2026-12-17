// The one place that holds the simulated state of the product (Spec-P0, P0-R7). Memory only: a reload starts again.
const listeners = new Set();
let state = null;

export function initStore(initial) {
  state = structuredClone(initial);
  emit();
}

export const getState = () => state;

// Changes one value by its path, e.g. set('journey.legs.0.delayMinutes', 9). Unknown paths are refused.
export function set(path, value) {
  setMany({ [path]: value });
}

// Changes several values at once, with one notice to the listeners: a scenario step is one moment,
// so nobody sees it half applied. If any path is unknown, nothing changes.
export function setMany(changes) {
  const next = structuredClone(state);
  for (const [path, value] of Object.entries(changes)) {
    const keys = path.split('.');
    let node = next;
    for (const key of keys.slice(0, -1)) {
      if (node[key] === undefined || node[key] === null) throw new Error(`Percorso sconosciuto nello store: ${path}`);
      node = node[key];
    }
    node[keys.at(-1)] = value;
  }
  state = next;
  emit();
}

// A confirmation said on the next screen (state.notice, set before moving there): read once, then gone.
export function takeNotice() {
  const notice = state?.notice ?? null;
  if (notice) set('notice', null);
  return notice;
}

export function addNotification(notification) {
  state = { ...state, notifications: [notification, ...state.notifications] };
  emit();
}

export function subscribe(listener) {
  listeners.add(listener);
  if (state) listener(state);
  return () => listeners.delete(listener);
}

function emit() {
  listeners.forEach(listener => listener(state));
}
