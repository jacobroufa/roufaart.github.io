import { LitElement, html } from '../../src/lib/lit-all.min.js';
import { sitePageStyles } from './site-page.style.js';

class SitePage extends LitElement {
  static styles = sitePageStyles;

  static properties = {
    name: { type: String },
    open: { type: Boolean, reflect: true },
  };

  constructor() {
    super();
  }

  handleClick = () => {
    this.open = !this.open;

    const menuItems = Array.from(document.querySelectorAll('site-menu site-page'));
    menuItems.forEach(item => {
      if (item !== this) {
        item.open = false;
      }
    });
  };

  render() {
    return html`
      <div class="link" @click=${this.handleClick}>
        ${this.name}
      </div>
      <div class="page-content" ?open=${this.open}>
        <slot></slot>
      </div>
    `;
  }
}

customElements.define('site-page', SitePage);