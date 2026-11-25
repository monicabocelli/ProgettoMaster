// Notifiche (#notifications, reference 17-notifiche): tabs Viaggi · Infomobilità · Offerte.
// Viaggi gathers every warning sent about the rider's trips (F2, F4, F29: state.notifications, newest first), so they can
// all be found again here; those not seen before opening the page carry the red dot. Opening the page marks them seen
// (state.notificationsSeen), which takes the red dot off the bell on Home. Infomobilità: the notices of
// data/infomobility.json. Offerte: none in the prototype. Texts: data/notifications-texts.json.
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { getState, subscribe, set } from '../../js/store.js';

class AppScreenNotifications extends AppElement {
  static tag = 'app-screen-notifications';
  static template = `
    <div class="screen">
      <app-page-header back="#home">
        <app-icon-button slot="action" icon="settings" label="Impostazioni delle notifiche" event="notification-settings"></app-icon-button>
      </app-page-header>
      <div class="content">
        <app-segmented></app-segmented>
        <ul class="list" role="list"></ul>
        <app-state-message class="empty" kind="empty" hidden></app-state-message>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
    </div>`;

  connectedCallback() {
    this.tab = 'trips';
    this.seenBefore = getState().notificationsSeen ?? 0; // what was already seen, before this visit
    this.$('app-segmented').addEventListener('select', event => {
      this.tab = event.detail.id;
      this.render(getState());
    });
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render(state) {
    const texts = state.notificationTexts;
    this.$('.content').hidden = !texts;
    this.$('.error').hidden = Boolean(texts);
    if (!texts) {
      this.$('.error').text = state.errors.notificationTexts; // E2
      return;
    }
    const { notifications } = state;
    // While the page is open, every trip warning counts as seen: the bell on Home has no red dot.
    if (notifications.length !== state.notificationsSeen) set('notificationsSeen', notifications.length);

    const header = this.$('app-page-header');
    header.label = texts.title;
    header.setAttribute('back-label', texts.back);
    this.$('app-segmented').data = {
      selected: this.tab,
      options: ['trips', 'infomobility', 'offers'].map(id => ({ id, label: texts.tabs[id] }))
    };

    const unseen = notifications.length - this.seenBefore;
    const items = {
      trips: notifications.map((n, i) => ({ text: n.text, when: `${texts.today} · ${n.at ?? ''}`, unread: i < unseen, href: n.href })),
      infomobility: (state.infomobility?.news ?? []).map(n => ({ text: n.text, when: n.updated, unread: false })),
      offers: []
    }[this.tab];

    this.$('.list').replaceChildren(...items.map(data => {
      const card = el('app-notification-card');
      card.data = data;
      const li = el('li');
      li.append(card);
      return li;
    }));
    this.$('.empty').hidden = items.length > 0;
    this.$('.empty').text = texts[`${this.tab}Empty`];
  }
}

AppScreenNotifications.define();
