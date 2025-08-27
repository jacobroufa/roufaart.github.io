import { css } from '../../src/lib/lit-all.min.js';

export const siteMenuStyles = css`
  :host {
    width: 2rem;
    height: 2rem;
  }

  :host([open]) .line:nth-child(1) {
    transform: rotate(45deg) translateY(10px) scale(1.2);
  }

  :host([open]) .line:nth-child(2) {
      display: none;
  }

  :host([open]) .line:nth-child(3) {
    transform: rotate(-45deg) translateY(-10px) scale(1.2);
  }

  :host([open]) .menu-content {
    opacity: 1;
    visibility: visible;
  }
  
  .menu-icon {
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      width: 2rem;
      height: 2rem;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      z-index: 2;
  }

  .menu-icon:hover {
      transform: scale(1.2);
  }

  .line {
      width: 100%;
      height: 0.25rem;
      background-color: var(--color-text-primary);
      transition: all 0.3s ease;
  }

  .menu-content {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: calc(100% - 5.4rem);
    margin-top: 5.4rem;
    background-color: var(--color-bg-primary);
    display: flex;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s ease;
    z-index: 1;
  }

  .menu-content slot {
    display: flex;
    flex-direction: column;
    z-index: 1;
  }

  .menu-content slot > * {
    flex: 1 1 auto;
  }
`;