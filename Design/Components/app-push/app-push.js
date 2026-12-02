// A simulated push notification, drawn inside the prototype — never a real browser notification (P0-R8).
// Shows each new notification of the store; the shell can also call show() for short messages (E10).
import { AppElement } from '../../js/app-element.js';
import { sentences } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';

const VISIBLE_MS = 8000;

class AppPush extends AppElement {
  static tag = 'app-push';
  static template = `
    <div class="push" role="status" aria-live="polite" hidden>
      <img class="icon" src="Assets/icons/warning.svg" alt="">
      <p class="text"></p>
      <a class="open" hidden>Apri</a>
      <button class="reset-button close" type="button" aria-label="Chiudi">×</button>
    </div>`;

  connectedCallback() {
    this.$('.close').onclick = () => this.hide();
    this.$('.open').onclick = () => this.hide();
    // The store clones its state on every change, so new notifications are counted, not compared.
    // The first call only remembers how many there are; a reset (fewer) starts the count again.
    this.seen = null;
    this.unsubscribe = subscribe(({ notifications }) => {
      if (this.seen !== null && notifications.length > this.seen) this.show(notifications[0]);
      this.seen = notifications.length;
    });
  }

  disconnectedCallback() {
    this.unsubscribe?.();
    clearTimeout(this.timer);
  }

  show({ text, href }) {
    sentences(this.$('.text'), text);
    const open = this.$('.open');
    open.hidden = !href;
    if (href) open.href = href;
    this.$('.push').hidden = false;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.hide(), VISIBLE_MS);
  }

  hide() {
    this.$('.push').hidden = true;
  }
}

AppPush.define();
