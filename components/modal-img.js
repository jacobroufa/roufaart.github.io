import { LitElement, html } from '../lib/lit-all.min.js';
import { modalImgStyles } from './modal-img.style.js';

class ModalImg extends LitElement {
  static styles = modalImgStyles;

  static properties = {
    src: { type: String },
    alt: { type: String },
    background: { type: String },
    open: { type: Boolean, reflect: true },
    currentWrapper: { type: Object }
  };

  constructor() {
    super();
    this.src = '';
    this.alt = '';
    this.background = '';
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

    if (this.background) {
      this.shadowRoot.querySelector('.modal-image').style.background = this.background;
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

  getWrappersWithTitles() {
    const noWrapper = [[], -1];
    if (!this.currentWrapper) return noWrapper;
    
    const parent = this.currentWrapper.parentElement;
    if (!parent) return noWrapper;
    
    const children = Array.from(parent.children);
    const wrappers = children.filter(child => child.tagName.toLowerCase() === 'img-wrapper');
    const currentIndex = wrappers.indexOf(this.currentWrapper);
    
    // Build array with titles and wrappers in order, grouping wrappers under titles
    const items = [];
    let currentTitle = null;
    let titleAdded = false;
    
    children.forEach(child => {
      if (child.classList.contains('grid-title')) {
        currentTitle = child.textContent;
        titleAdded = false; // Reset flag for new title
      } else if (child.tagName.toLowerCase() === 'img-wrapper') {
        // Add title only once per section, when we encounter the first wrapper
        if (currentTitle && !titleAdded) {
          items.push({ type: 'title', title: currentTitle });
          titleAdded = true;
        }
        items.push({ type: 'wrapper', wrapper: child });
      }
    });
    
    return [items, currentIndex];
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
    const [itemsWithTitles, _] = this.getWrappersWithTitles();
    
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
        ${itemsWithTitles.map(item => {
          if (item.type === 'title') {
            return html`<div class="thumbnail-title">${item.title}</div>`;
          } else {
            const wrapper = item.wrapper;
            const wrapperIndex = allWrappers.indexOf(wrapper);
            return html`
              <div class="thumbnail-container">
                <img 
                  class="thumbnail ${wrapperIndex === currentIndex ? 'active' : ''}"
                  src="${wrapper.src}" 
                  alt="${wrapper.alt}"
                  @click="${this.handleThumbnailClick(wrapper)}"
                  title="${wrapper.alt}"
                  style="background: ${wrapper.background || 'transparent'}"
                />
                <div class="thumbnail-description">${wrapper.alt}</div>
              </div>
            `;
          }
        })}
      </div>
    `;
  }
}

customElements.define('modal-img', ModalImg);