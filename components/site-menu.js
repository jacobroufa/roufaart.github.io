import { LitElement, html } from '../../src/lib/lit-all.min.js';
import { siteMenuStyles } from './site-menu.style.js';

class SiteMenu extends LitElement {
  static styles = siteMenuStyles;

  static properties = {
    open: { type: Boolean, reflect: true },
  };

  constructor() {
    super();
  }

  handleClick = () => {
    this.open = !this.open;

    if (!this.open) {
      // Close all other menus when this one is closed
      const menuItems = Array.from(this.querySelectorAll('site-page'));
      menuItems.forEach(item => {
        item.open = false;
      });
    }
  };

  render() {
    return html`
      <div class="menu-icon" @click=${this.handleClick}>
          <div class="line"></div>
          <div class="line"></div>
          <div class="line"></div>
      </div>
      <div class="menu-content">
        <slot></slot>
      </div>
    `;
  }
}

customElements.define('site-menu', SiteMenu);