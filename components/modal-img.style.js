import { css } from '../lib/lit-all.min.js';

export const modalImgStyles = css`
  :host {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: var(--color-bg-primary);
    display: flex;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s ease, visibility 0.3s ease;
    z-index: 3;
  }

  :host([open]) {
    opacity: 1;
    visibility: visible;
  }

  .modal-container {
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    background: var(--color-bg-primary);
    overflow: hidden;
  }

  .close-button,
  .nav-arrow {
    background: transparent;
    border: none;
    color: var(--color-text-light);
    cursor: pointer;
    font-size: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    width: 5rem;
    height: 5rem;
    transition: all 0.2s ease;
    user-select: none;
    z-index: 1;
    text-shadow: 0.1rem 0.1rem 0.3rem var(--color-shadow-dark);
    filter: drop-shadow(0 0 0.6rem var(--color-shadow-dark));
  }

  .close-button:hover,
  .nav-arrow:hover {
    color: var(--color-accent-cyan);
    filter: drop-shadow(0.3rem 0.3rem 1.4rem var(--color-glow-cyan)) drop-shadow(0.1rem 0.1rem 0.6rem var(--color-shadow-dark));
    transform: scale(1.2);
  }

  .close-button {
    top: 1.4rem;
    right: 1.4rem;
  }

  .nav-arrow {
    top: 50%;
  }

  .nav-arrow.prev {
    left: 1.4rem;
  }

  .nav-arrow.next {
    right: 1.4rem;
  }

  .nav-arrow:disabled {
    color: var(--color-text-disabled);
    cursor: not-allowed;
    text-shadow: 0.07rem 0.07rem 0.1rem var(--color-shadow-medium);
    filter: drop-shadow(0 0 0.3rem var(--color-shadow-medium));
  }

  .nav-arrow:disabled:hover {
    color: var(--color-text-disabled);
    filter: drop-shadow(0 0 0.3rem var(--color-shadow-medium));
  }

  .thumbnail-sidebar {
    height: 100vh;
    background: var(--color-bg-secondary);
    border-left: 0.07rem solid var(--color-border-light);
    overflow-y: auto;
    padding: 0.8rem 0.4rem;
    display: flex;
    flex-direction: column;
    gap: 0;
    box-sizing: border-box;
    flex-shrink: 0;
  }

  .thumbnail-container {
    flex-shrink: 0;
    margin: 0 auto 1.1rem;
    width: 7.1rem;
  }

  .thumbnail {
    width: 100%;
    height: auto;
    object-fit: cover;
    border-radius: 0.4rem;
    cursor: pointer;
    transition: opacity 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
    border: 0.2rem solid transparent;
    box-shadow: 0 0.1rem 0.6rem var(--color-shadow-light);
    display: block;
    margin-bottom: 0.4rem;
  }

  .thumbnail:hover {
    opacity: 0.8;
    transform: scale(1.05);
    box-shadow: 0 0.3rem 0.9rem var(--color-shadow-medium);
  }

  .thumbnail.active {
    border-color: var(--color-accent-cyan);
    opacity: 1;
    box-shadow: 0.2rem 0.4rem 0.9rem var(--color-glow-cyan);
  }

  .thumbnail-title {
    color: var(--color-text-primary);
    font-size: 1rem;
    font-weight: 600;
    text-align: center;
    padding: 1.1rem 0.7rem 0.7rem 0.7rem;
    margin-bottom: 0.7rem;
    border-bottom: 0.1rem solid var(--color-border-light);
    opacity: 0.8;
  }

  .thumbnail-description {
    color: var(--color-text-primary);
    font-size: 0.8rem;
    font-weight: 400;
    text-align: center;
    line-height: 1.3;
    opacity: 0.7;
    padding: 0 0.2rem;
    word-wrap: break-word;
    hyphens: auto;
  }

  .modal-content {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    overflow: hidden;
    padding: 0;
    height: 100vh;
  }

  .modal-image {
    display: block;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .modal-description {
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
    max-height: 40vh;
    overflow-y: auto;
  }

  @media (max-width: 54.9rem) {
    :host {
      flex-direction: column;
    }

    .modal-container {
      flex: 1;
      order: 2;
      display: flex;
      flex-direction: column;
      height: calc(100vh - 7.1rem);
    }

    .modal-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 0;
      justify-content: start;
    }

    .thumbnail-sidebar {
      width: 100%;
      min-height: 10vh;
      max-height: 13vh;
      border-left: none;
      border-bottom: 0.07rem solid var(--color-border-light);
      flex-direction: row;
      overflow-x: auto;
      overflow-y: hidden;
      padding: 0.7rem 1.1rem;
      order: 1;
      flex-shrink: 0;
      align-items: center;
    }

    .thumbnail-container {
      flex-shrink: 0;
      margin-right: 0.7rem;
      margin-bottom: 0;
      width: 7.1rem;
    }

    .thumbnail {
      width: 100%;
      margin-bottom: 0.3rem;
      margin-right: 0;
    }

    .thumbnail-title {
      font-size: 0.9rem;
      padding: 0.7rem 0.5rem 0.5rem 0.5rem;
      margin-right: 0.7rem;
      margin-bottom: 0;
      border-bottom: none;
      border-right: 0.1rem solid var(--color-border-light);
      flex-shrink: 0;
      display: flex;
      align-items: center;
      white-space: nowrap;
    }

    .thumbnail-description {
      display: none;
    }

    .modal-image {
      width: 100%;
      object-fit: cover;
      flex: 1 2 auto;
      max-height: max-content;
    }

    .modal-description {
      position: static;
      flex: 1;
      height: max-content;
      max-height: 100%;
      width: 100%;
      background: var(--color-bg-overlay);
      backdrop-filter: blur(0.7rem);
      font-size: 0.9rem;
      padding: 1.1rem;
      margin: 0;
      overflow-y: auto;
      box-sizing: border-box;
    }

    .close-button,
    .nav-arrow {
      font-size: 3rem;
      width: 4rem;
      height: 4rem;
    }

    .close-button {
      top: 0.7rem;
      right: 0.7rem;
    }

    .nav-arrow {
      top: 30vh;
    }

    .nav-arrow.prev {
      left: 0.7rem;
    }

    .nav-arrow.next {
      right: 0.7rem;
    }
  }
`;