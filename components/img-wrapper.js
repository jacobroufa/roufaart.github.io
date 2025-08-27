import { LitElement, html } from '../../src/lib/lit-all.min.js';
import { imgWrapperStyles } from './img-wrapper.style.js';
import './glitch-img.js';
import './modal-img.js';

class ImgWrapper extends LitElement {
  static styles = imgWrapperStyles;

  static properties = {
    src: { type: String },
    alt: { type: String }
  };

  constructor() {
    super();
    this.src = '';
    this.alt = '';
  }

  showModal() {
    const modal = document.querySelector('modal-img') || this.createModal();
    modal.src = this.src;
    modal.alt = this.alt;
    // Clear existing content and clone child elements
    modal.innerHTML = '';
    Array.from(this.children).forEach(child => {
      modal.appendChild(child.cloneNode(true));
    });
    modal.currentWrapper = this;
    modal.show();
  }

  handleClick = () => {
    this.showModal();
  };

  createModal() {
    const modal = document.createElement('modal-img');
    document.body.appendChild(modal);
    return modal;
  }

  render() {
    return html`
      <glitch-img 
        src="${this.src}" 
        alt="${this.alt}"
        @click="${this.handleClick}">
      </glitch-img>
      <slot style="display: none;"></slot>
    `;
  }
}

customElements.define('img-wrapper', ImgWrapper);