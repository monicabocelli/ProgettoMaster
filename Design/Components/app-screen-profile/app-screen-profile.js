// Profilo (secondary page, from the profile icon on Home). Reads state.profile (data/profile.json).
// Only the I miei viaggi widget is simulated (→ Viaggi tab); every other item says "Non disponibile" (E10).
import { AppElement } from '../../js/app-element.js';
import { el } from '../../js/dom.js';
import { subscribe } from '../../js/store.js';

class AppScreenProfile extends AppElement {
  static tag = 'app-screen-profile';
  static template = `
    <div class="screen">
      <header class="bar">
        <a class="back" href="#home" aria-label="Torna alla Home">
          <img class="icon icon--inverse" src="Assets/icons/system-back.svg" alt="">
        </a>
        <h1 class="title"></h1>
      </header>
      <div class="content">
        <section class="block account">
          <span class="initials" aria-hidden="true"></span>
          <span class="name"></span>
          <span class="email"></span>
          <button class="reset-button link not-simulated account-action" type="button"></button>
        </section>

        <section class="section" aria-labelledby="profile-quick">
          <div class="section-head">
            <h2 class="section-title" id="profile-quick"></h2>
            <button class="reset-button link not-simulated customize" type="button"></button>
          </div>
          <ul class="widgets" role="list"></ul>
          <button class="reset-button block add not-simulated" type="button"></button>
        </section>

        <section class="section" aria-labelledby="profile-trips">
          <h2 class="section-title" id="profile-trips"></h2>
          <ul class="cards" role="list"></ul>
        </section>

        <ul class="sections" role="list"></ul>
        <button class="reset-button logout not-simulated" type="button"></button>
        <p class="version"></p>
      </div>
      <app-state-message class="error" kind="error" hidden></app-state-message>
    </div>`;

  connectedCallback() {
    // One listener for every item the prototype does not simulate.
    this.shadowRoot.addEventListener('click', event => {
      if (event.target.closest('.not-simulated')) this.emit('profile-item');
    });
    this.unsubscribe = subscribe(state => this.render(state));
  }

  disconnectedCallback() {
    this.unsubscribe?.();
  }

  render({ profile, errors }) {
    this.$('.content').hidden = !profile;
    this.$('.error').hidden = Boolean(profile);
    if (!profile) {
      this.$('.error').text = errors.profile; // E2
      return;
    }
    const { account, quickAccess, forYourTrips } = profile;
    this.$('.title').textContent = profile.title;
    this.$('.initials').textContent = account.initials;
    this.$('.name').textContent = account.name;
    this.$('.email').textContent = account.email;
    this.$('.account-action').textContent = account.action;

    this.$('#profile-quick').textContent = quickAccess.title;
    this.$('.customize').textContent = quickAccess.customize;
    this.$('.widgets').replaceChildren(...quickAccess.widgets.map(widget => {
      // A widget with an address opens it; the others are not simulated.
      const tile = widget.href ? el('a', 'block widget') : el('button', 'reset-button block widget not-simulated');
      if (widget.href) tile.href = widget.href;
      else tile.type = 'button';
      tile.append(el('span', 'widget-label', widget.label));
      if (widget.action) tile.append(el('span', 'link', widget.action));
      const item = el('li');
      item.append(tile);
      return item;
    }));
    this.$('.add').textContent = `+ ${quickAccess.add}`;

    this.$('#profile-trips').textContent = forYourTrips.title;
    this.$('.cards').replaceChildren(...forYourTrips.cards.map(card => {
      const button = el('button', 'reset-button block not-simulated');
      button.type = 'button';
      button.append(el('span', 'card-title', card.title), el('span', 'link', card.action));
      const item = el('li');
      item.append(button);
      return item;
    }));

    this.$('.sections').replaceChildren(...profile.sections.map(name => {
      const button = el('button', 'reset-button block row not-simulated', name);
      button.type = 'button';
      const item = el('li');
      item.append(button);
      return item;
    }));
    this.$('.logout').textContent = profile.logout;
    this.$('.version').textContent = profile.version;
  }
}

AppScreenProfile.define();
