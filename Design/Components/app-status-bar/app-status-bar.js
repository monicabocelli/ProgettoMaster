// Android status bar, simulated. Data: { time, network }.
import { AppElement } from '../../js/app-element.js';

class AppStatusBar extends AppElement {
  static tag = 'app-status-bar';
  static template = `
    <div class="status-bar" aria-hidden="true">
      <span class="time"></span>
      <img class="indicators" src="Assets/images/system-status-indicators.png" alt="">
      <span class="network"></span>
      <img class="icon icon--inverse signal" src="Assets/icons/mobile-signal.svg" alt="">
      <img class="icon icon--inverse battery" src="Assets/icons/battery.svg" alt="">
    </div>`;

  set data({ time, network }) {
    this.$('.time').textContent = time;
    this.$('.network').textContent = network;
  }
}

AppStatusBar.define();
