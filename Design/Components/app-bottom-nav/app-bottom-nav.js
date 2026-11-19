// Pattern/Bottom navigation + Pattern/Android navigation (simulated). Attribute: current — the screen in use.
import { AppElement } from '../../js/app-element.js';

class AppBottomNav extends AppElement {
  static tag = 'app-bottom-nav';
  static template = `
    <nav class="bottom-nav" aria-label="Principale">
      <a class="nav-item" href="#home" data-screen="home">
        <img class="icon icon--inverse" src="Assets/icons/home.svg" alt="">Home
      </a>
      <a class="nav-item" href="#buy" data-screen="buy">
        <img class="icon icon--inverse" src="Assets/icons/cart.svg" alt="">Acquista
      </a>
      <a class="nav-item" href="#tickets" data-screen="tickets">
        <img class="icon icon--inverse" src="Assets/icons/ticket.svg" alt="">Biglietti
      </a>
      <a class="nav-item" href="#my-trips" data-screen="my-trips">
        <img class="icon icon--inverse" src="Assets/icons/route.svg" alt="">Viaggi
      </a>
      <a class="nav-item" href="#infomobility" data-screen="infomobility">
        <img class="icon icon--inverse" src="Assets/icons/train.svg" alt="">Infomobilità
      </a>
    </nav>
    <div class="android-nav" aria-hidden="true">
      <img class="back" src="Assets/icons/android-back.svg" alt="">
      <img class="home" src="Assets/icons/android-home.svg" alt="">
      <img class="recents" src="Assets/icons/android-recents.svg" alt="">
    </div>`;

  connectedCallback() {
    const current = this.getAttribute('current');
    this.shadowRoot.querySelectorAll('.nav-item').forEach(item => {
      if (item.dataset.screen === current) item.setAttribute('aria-current', 'page');
    });
  }
}

AppBottomNav.define();
