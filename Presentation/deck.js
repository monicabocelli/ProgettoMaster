// Deck navigation: arrows/space/click, #n in the address, speaker notes (N), a pitch timer that starts on the first move.
const deck = document.querySelector('.deck');
const slides = [...document.querySelectorAll('.slide')];
const count = document.querySelector('.count');
const bar = document.querySelector('.progress span');
const notes = document.querySelector('.notes');
const notesButton = document.querySelector('[data-notes-toggle]');
const timer = document.querySelector('.timer');
let current = 0;
let startedAt = null;

function fit() {
  const scale = Math.min(innerWidth / 1600, innerHeight / 900) * 0.96;
  deck.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

function show(index) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === current);
    slide.inert = i !== current; // hidden slides (and the iframe) stay out of the tab order
  });
  // A design slide replays its interaction in the prototype each time it opens; the others stop.
  slides.forEach((slide, i) => slide.querySelectorAll('iframe[data-demo]').forEach(frame => (i === current ? playDemo(frame) : stopDemo(frame))));
  count.textContent = `${current + 1} / ${slides.length}`;
  bar.style.width = `${((current + 1) / slides.length) * 100}%`;
  notes.textContent = slides[current].dataset.notes || '';
  history.replaceState(null, '', `#${current + 1}`);
}

function go(step) {
  startedAt ??= Date.now();
  show(current + step);
}

function toggleNotes() {
  notes.hidden = !notes.hidden;
  notesButton.setAttribute('aria-pressed', String(!notes.hidden));
}

addEventListener('keydown', event => {
  if (event.target.closest?.('iframe, input, textarea')) return;
  if (['ArrowRight', 'PageDown', ' '].includes(event.key)) { event.preventDefault(); go(1); }
  else if (['ArrowLeft', 'PageUp'].includes(event.key)) { event.preventDefault(); go(-1); }
  else if (event.key === 'Home') show(0);
  else if (event.key === 'End') show(slides.length - 1);
  else if (event.key.toLowerCase() === 'n') toggleNotes();
  else if (event.key.toLowerCase() === 'f') document.documentElement.requestFullscreen?.();
});
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => go(Number(button.dataset.go))));
notesButton.addEventListener('click', toggleNotes);

setInterval(() => {
  if (!startedAt) return;
  const s = Math.floor((Date.now() - startedAt) / 1000);
  timer.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  timer.style.color = s > 300 ? '#ff8a80' : ''; // past the 5 minutes of the pitch
}, 1000);

addEventListener('resize', fit);
fit();
show((parseInt(location.hash.slice(1), 10) || 1) - 1);
