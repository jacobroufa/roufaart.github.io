import { css } from '../lib/lit-all.min.js';

export const sitePageStyles = css`
  :host {
    display: inline-block;
  }

  .link {
    cursor: pointer;
    transition: color 0.2s ease;
  }

  .link:hover {
    color: var(--color-text-light);
    text-shadow: 0 0 0.6rem var(--color-glow-cyan);
  }

  .link[open] {
    color: var(--color-accent-cyan);
    text-shadow: 0.2rem 0.4rem 0.9rem var(--color-glow-cyan);
  }

  .page-content {
    opacity: 0;
    visibility: hidden;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .page-content[open] {
    opacity: 1;
    visibility: visible;
    transition: opacity 0.3s ease, visibility 0.3s ease;
  }
`;