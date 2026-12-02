// A circulation notice (News per te, Notizie of a station). Data: { prefix, updated, severity, text },
// severity = "warning" | "info" | "ok"; the text is cut to three lines, as in the app.
import { AppElement } from '../../js/app-element.js';
import { sentences } from '../../js/dom.js';

const ICONS = { warning: 'warning.svg', info: 'check-circle-information.svg', ok: 'check-circle.svg' };

class AppNoticeCard extends AppElement {
  static tag = 'app-notice-card';
  static template = `
    <article class="card">
      <img class="icon" alt="">
      <p class="updated"></p>
      <p class="text"></p>
    </article>`;

  set data({ prefix, updated, severity, text }) {
    this.$('.icon').src = `Assets/icons/${ICONS[severity] ?? ICONS.info}`;
    this.$('.updated').textContent = `${prefix} ${updated}`;
    sentences(this.$('.text'), text);
  }
}

AppNoticeCard.define();
