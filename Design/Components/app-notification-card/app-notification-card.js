// A notification (reference 17-notifiche): the warning icon in a circle, a red dot when unread, the whole text,
// the date and time with a clock. Data: { text, when, unread, href? } — with href the card opens that address.
import { AppElement } from '../../js/app-element.js';
import { sentences } from '../../js/dom.js';

class AppNotificationCard extends AppElement {
  static tag = 'app-notification-card';
  static template = `
    <a class="card">
      <span class="head">
        <span class="badge"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9v4.5M12 17v.3M12 3l10 18H2L12 3z"/></svg></span>
        <span class="unread" hidden><span class="sr">Non letta</span></span>
      </span>
      <span class="text"></span>
      <span class="when">
        <svg class="clock" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 4.5V8l2.5 1.5"/></svg>
        <span class="time"></span>
      </span>
    </a>`;

  set data({ text, when, unread, href }) {
    const card = this.$('.card');
    if (href) card.href = href;
    else card.removeAttribute('href');
    this.$('.unread').hidden = !unread;
    sentences(this.$('.text'), text);
    this.$('.time').textContent = when;
  }
}

AppNotificationCard.define();
