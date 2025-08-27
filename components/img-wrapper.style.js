import { css } from '../../src/lib/lit-all.min.js';

export const imgWrapperStyles = css`
  :host {
    display: inline-block;
    cursor: pointer;
  }
  
  glitch-img {
    transition: opacity 0.2s ease;
  }
  
  :host(:hover) glitch-img {
    opacity: 0.9;
  }
`;