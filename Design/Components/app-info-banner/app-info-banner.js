// Control/Information banner, as a dismissible card at the top of Home (layout: Moodboard/Bolt1): an icon in a
// circle, a title and a line under it, a close button. Properties: label (title), detail (the line under it).
// Sends "banner-open" when the card is tapped, "banner-close" when it is closed.
import { AppElement } from '../../js/app-element.js';

class AppInfoBanner extends AppElement {
  static tag = 'app-info-banner';
  static template = `
    <div class="info-banner">
      <button class="reset-button open" type="button">
        <span class="badge"><img class="icon icon--inverse" src="Assets/icons/notifications.svg" alt=""></span>
        <span class="copy">
          <span class="label"></span>
          <span class="detail"></span>
        </span>
      </button>
      <button class="reset-button close" type="button" aria-label="Chiudi">✕</button>
    </div>`;

  connectedCallback() {
    this.$('.open').onclick = () => this.emit('banner-open');
    this.$('.close').onclick = () => this.emit('banner-close');
  }

  set label(text) {
    this.$('.label').textContent = text;
  }

  set detail(text) {
    this.$('.detail').textContent = text ?? '';
  }
}

AppInfoBanner.define();
