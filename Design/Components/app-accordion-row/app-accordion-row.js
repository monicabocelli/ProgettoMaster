// Sezione apribile del Profilo (reference 21-profilo-fondo: "Gestione profilo", "Impostazioni e consensi"): a white
// card with the title on the left and the green chevron ⌄ on the right. Opening is not simulated: the page listens to
// "click". Data: { label }.
import { AppElement } from '../../js/app-element.js';

class AppAccordionRow extends AppElement {
  static tag = 'app-accordion-row';
  static template = `
    <button class="reset-button row" type="button" aria-expanded="false">
      <span class="label"></span>
      <img class="icon chevron" src="Assets/icons/chevron-down.svg" alt="">
    </button>`;

  set data({ label }) { this.$('.label').textContent = label; }
}

AppAccordionRow.define();
