// Replays an interaction in the live prototype (an iframe) each time its slide opens: the scenario player moves the clock
// and taps on the prototype's own buttons are shown with a green dot. Same origin as the deck is needed (a local server),
// like the prototype itself; from file:// the frame stays still.
const PROTOTYPE = '../Design/index.html';
const STOP = Symbol('stop');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// What each demo does, on the scenario "Demo completa" (16:55 → 18:52) unless it picks another one.
const DEMOS = {
  // F29: the position is turned on, the trip is noticed three times, then proposed and confirmed.
  learn: async d => {
    await d.pick('f29-suggest-new');
    await d.next();
    await d.tap('app-screen-home', 'app-today-trip', '.tracking');
    await d.next(3);
    await d.tap('app-screen-home', 'app-today-trip', '.proposal-details');
    await d.tap('app-screen-my-trips', '.confirm');
  },
  // F2 then F4: the metro stops at Loreto and the connection is at risk; the rider chooses; later the train at Cadorna is cancelled.
  risk: async d => {
    await d.next(4);
    await d.wait(1800);
    await d.tap('app-screen-home', 'app-today-trip', '.cta-connection');
    await d.wait(1200);
    await d.tap('app-screen-connection', 'app-connection-check', '.ways li:last-child .way-action');
    await d.next(3);
    await d.wait(1800);
  },
  // F2: the two ways side by side, the rider chooses the suggested one.
  choose: async d => {
    await d.next(4);
    await d.tap('app-screen-home', 'app-today-trip', '.cta-connection');
    await d.wait(1200);
    await d.tap('app-screen-connection', 'app-connection-check', '.ways li:last-child .way-action');
  },
  // F4: the train at Cadorna is cancelled, the rider opens the other ways home.
  ways: async d => {
    await d.next(7);
    await d.wait(1500);
    await d.tap('app-screen-home', 'app-today-trip', '.cta-other-ways');
  }
};

function demoApi(frame, run) {
  const alive = () => { if (frame._run !== run) throw STOP; };
  const doc = () => frame.contentDocument;
  const wait = async ms => { await sleep(ms); alive(); };
  // Polls until find() gives something; an element must also be on screen (not hidden, not yet drawn).
  const until = async find => {
    for (let i = 0; i < 100; i++) {
      alive();
      const found = find();
      if (found && (!(found instanceof Element) || found.getClientRects().length)) return found;
      await sleep(100);
    }
    throw new Error('demo: nothing to tap or play');
  };
  const controls = () => until(() => {
    const root = doc().querySelector('app-test-controls')?.shadowRoot;
    return root?.querySelector('.scenario')?.options.length ? root : null;
  });
  // The test bar, and the room the bottom bar leaves for it, and the scroll bar, are not part of what the slide shows.
  const hideControls = () => doc().head.append(Object.assign(doc().createElement('style'), { textContent: 'app-test-controls { display: none !important; } :root { --test-bar: 0px !important; } html { scrollbar-width: none; } ::-webkit-scrollbar { display: none; }' }));

  return {
    async start() { hideControls(); await controls(); await wait(900); },
    wait,
    async pick(id) {
      const select = (await controls()).querySelector('.scenario');
      select.value = id;
      select.dispatchEvent(new Event('change'));
      await wait(600);
    },
    async next(times = 1) {
      for (let i = 0; i < times; i++) {
        (await controls()).querySelector('.next').click();
        await wait(650);
      }
    },
    // path: the element's tag, then one selector per shadow root down to it.
    async tap(...path) {
      const node = await until(() => path.reduce((at, selector) => at && (at.shadowRoot ?? at).querySelector(selector), doc()));
      node.scrollIntoView({ block: 'center' });
      for (let up = frame; up; up = up.parentElement) { up.scrollTop = 0; up.scrollLeft = 0; } // the deck stays where it is
      await wait(300);
      const box = node.getBoundingClientRect();
      const dot = doc().createElement('div');
      dot.style.cssText = `position:fixed;z-index:99999;pointer-events:none;width:44px;height:44px;border-radius:50%;border:3px solid #006338;background:#00633855;left:${box.left + box.width / 2 - 22}px;top:${box.top + box.height / 2 - 22}px`;
      doc().body.append(dot);
      dot.animate([{ transform: 'scale(.4)', opacity: 1 }, { transform: 'scale(1.5)', opacity: 0 }], { duration: 700 }).onfinish = () => dot.remove();
      await wait(450);
      (node.shadowRoot?.querySelector('a.btn') ?? node).click(); // an app-button with an address is a link inside
      await wait(1400);
    }
  };
}

// Loads the prototype fresh (the starting state, Home) and plays the demo named in the iframe's data-demo.
function playDemo(frame) {
  const run = frame._run = Symbol('run');
  frame.onload = async () => {
    try {
      const api = demoApi(frame, run);
      await api.start();
      await DEMOS[frame.dataset.demo](api);
    } catch (error) {
      if (error !== STOP) console.warn(error);
    }
  };
  frame.contentWindow.location.replace(PROTOTYPE);
}

function stopDemo(frame) {
  frame._run = null;
}
