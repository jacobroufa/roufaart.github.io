import { LitElement, html } from '../../src/lib/lit-all.min.js';
import { modalImgStyles } from './modal-img.style.js';

class ModalImg extends LitElement {
  static styles = modalImgStyles;

  static properties = {
    src: { type: String },
    alt: { type: String },
    open: { type: Boolean, reflect: true },
    currentWrapper: { type: Object }
  };

  constructor() {
    super();
    this.src = '';
    this.alt = '';
    this.open = false;
    this.currentWrapper = null;
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('keydown', this.handleKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
       document.addEventListener('keydown', this.handleKeyDown);
  }

  updated(changedProperties) {
    super.updated(changedProperties);
    
    // If the current wrapper changed, scroll to the active thumbnail
    if (changedProperties.has('currentWrapper') && this.open) {
      requestAnimationFrame(this.scrollToActiveThumbnail);
    }
  }

  handleKeyDown = (e) => {
    if (!this.open) return;
    
    switch (e.key) {
      case 'Escape':
        this.close();
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        const prevWrapper = this.getPreviousWrapper();
        if (prevWrapper) {
          prevWrapper.showModal();
        }
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        const nextWrapper = this.getNextWrapper();
        if (nextWrapper) {
          nextWrapper.showModal();
        }
        break;
    }
  };

  handleCloseClick() {
    this.close();
  }

  handlePrevClick(e) {
    e.stopPropagation();
    const prevWrapper = this.getPreviousWrapper();
    if (prevWrapper) {
      prevWrapper.showModal();
    }
  }

  handleNextClick(e) {
    e.stopPropagation();
    const nextWrapper = this.getNextWrapper();
    if (nextWrapper) {
      nextWrapper.showModal();
    }
  }

  handleThumbnailClick(wrapper) {
    return (e) => {
      e.stopPropagation();
      wrapper.showModal();
    };
  }

  getWrappers() {
    const noWrapper = [[], -1];
    if (!this.currentWrapper) return noWrapper;
    
    const parent = this.currentWrapper.parentElement;
    if (!parent) return noWrapper;
    
    const wrappers = Array.from(parent.querySelectorAll('img-wrapper'));
    return [wrappers, wrappers.indexOf(this.currentWrapper)];
  }

  getPreviousWrapper() {
    const [wrappers, currentIndex] = this.getWrappers();
    return currentIndex > 0 ? wrappers[currentIndex - 1] : null;
  }

  getNextWrapper() {
    const [wrappers, currentIndex] = this.getWrappers();
    return currentIndex < wrappers.length - 1 ? wrappers[currentIndex + 1] : null;
  }

  close() {
    this.open = false;
    // Re-enable body scroll
    document.body.style.overflow = '';
  }

  show() {
    this.open = true;
    // Disable body scroll
    document.body.style.overflow = 'hidden';
    // Scroll to active thumbnail after render
    this.updateComplete.then(() => {
      requestAnimationFrame(this.scrollToActiveThumbnail);
    });
  }

  scrollToActiveThumbnail = () => {
    const activeThumbnail = this.shadowRoot.querySelector('.thumbnail.active');
    if (activeThumbnail) {
      activeThumbnail.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'center'
      });
    }
  };

  render() {
    const hasPrev = !!this.getPreviousWrapper();
    const hasNext = !!this.getNextWrapper();
    const [allWrappers, currentIndex] = this.getWrappers();
    
    return html`
      <div class="modal-container">
        <button class="close-button" @click="${this.handleCloseClick}" aria-label="Close modal">
          ×
        </button>
        <button 
          class="nav-arrow prev" 
          @click="${this.handlePrevClick}"
          ?disabled="${!hasPrev}"
          aria-label="Previous image">
          ‹
        </button>
        <button 
          class="nav-arrow next" 
          @click="${this.handleNextClick}"
          ?disabled="${!hasNext}"
          aria-label="Next image">
          ›
        </button>
        <div class="modal-content">
          <img class="modal-image" src="${this.src}" alt="${this.alt}" />
          <div class="modal-description">
            <slot></slot>
          </div>
        </div>
      </div>
      <div class="thumbnail-sidebar">
        ${allWrappers.map((wrapper, index) => html`
          <img 
            class="thumbnail ${index === currentIndex ? 'active' : ''}"
            src="${wrapper.src}" 
            alt="${wrapper.alt}"
            @click="${this.handleThumbnailClick(wrapper)}"
            title="${wrapper.alt}"
          />
        `)}
      </div>
    `;
  }
}

customElements.define('modal-img', ModalImg);