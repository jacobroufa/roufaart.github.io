import { css } from '../lib/lit-all.min.js';

export const imgWrapperStyles = css`
  :host {
    display: inline-block;
    cursor: pointer;
    text-align: center;
  }
  
  .image-container {
    position: relative;
    display: inline-block;
  }
  
  glitch-img {
    transition: opacity 0.2s ease;
    display: block;
  }
  
  :host(:hover) glitch-img {
    opacity: 0.9;
  }
  
  .hover-description {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 2.1rem;
    background: var(--color-bg-overlay);
    backdrop-filter: blur(0.7rem);
    color: var(--color-text-light);
    font-size: 1.1rem;
    line-height: 1.5;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s ease;
    pointer-events: none;
  }
  
  :host(:hover) .hover-description {
    opacity: 1;
    visibility: visible;
  }
`;