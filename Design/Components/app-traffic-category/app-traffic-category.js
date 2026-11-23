// Control/Traffic category (Figma "03 / Controls"): the kind of a circulation notice, e.g. "Modifiche alla circolazione".
// The label is the element's text; content-sized.
import { AppElement } from '../../js/app-element.js';

class AppTrafficCategory extends AppElement {
  static tag = 'app-traffic-category';
  static template = `
    <span class="category">
      <img class="icon" src="Assets/icons/check-circle-information.svg" alt="">
      <slot></slot>
    </span>`;
}

AppTrafficCategory.define();
