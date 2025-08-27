import { css } from '../../src/lib/lit-all.min.js';

export const glitchImgStyles = css`
  :host {
    display: inline-block;
    position: relative;
    overflow: visible;
  }

  .main-img {
    max-width: 21.4rem;
    max-height: 21.4rem;
    object-fit: contain;
    transition: transform var(--img-duration, 0ms) ease, filter var(--img-duration, 0ms) ease;
    transform: translate(var(--img-x, 0), var(--img-y, 0)) scale(var(--img-scale, 1)) skew(var(--img-skewX, 0deg), var(--img-skewY, 0deg));
    filter: blur(var(--img-blur, 0));
  }

  .anaglyph-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    max-width: 21.4rem;
    max-height: 21.4rem;
    object-fit: contain;
    opacity: var(--anaglyph-opacity, 0);
    z-index: 1;
    transition: none;
    mix-blend-mode: screen;
    filter: sepia(1) hue-rotate(var(--anaglyph-hue, 0deg)) saturate(4) brightness(1.5);
    transform: translate(var(--anaglyph-x, 0), var(--anaglyph-y, 0)) scale(var(--anaglyph-scale, 1)) skew(var(--anaglyph-skewX, 0deg), var(--anaglyph-skewY, 0deg));
    pointer-events: none;
  }


  /* Screen Tearing Effect */
  .screen-tear {
    position: relative;
    overflow: hidden;
  }

  .screen-tear::before {
    content: '';
    position: absolute;
    top: var(--tear-y, 50%);
    left: 0;
    right: 0;
    height: var(--tear-height, 0.1rem);
    background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);
    z-index: 2;
    animation: tear-flicker 50ms infinite;
  }

  .screen-tear::after {
    content: '';
    position: absolute;
    top: var(--tear-y, 50%);
    left: 0;
    right: 0;
    bottom: 0;
    background: inherit;
    transform: translateX(var(--tear-offset, 0px));
    z-index: 1;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  }

  @keyframes tear-flicker {
    0%, 50% { opacity: 1; }
    25%, 75% { opacity: 0.3; }
  }

  /* Compression Artifacts */
  .compression-artifact {
    position: relative;
  }

  .compression-artifact::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      repeating-linear-gradient(
        0deg,
        transparent 0px,
        rgba(255, 0, 0, 0.1) 2px,
        transparent 4px,
        rgba(0, 255, 0, 0.1) 6px,
        transparent 8px
      );
    z-index: 1;
    mix-blend-mode: overlay;
    filter: contrast(var(--compression-intensity, 1.5));
  }

  /* Ghosting Effect */
  .ghosting-effect {
    position: relative;
  }

  .ghosting-effect::before,
  .ghosting-effect::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: inherit;
    background-size: inherit;
    background-position: inherit;
    z-index: 1;
    opacity: var(--ghost-opacity, 0.3);
    mix-blend-mode: screen;
  }

  .ghosting-effect::before {
    transform: translate(var(--ghost-x1, -2px), var(--ghost-y1, 0px));
    filter: hue-rotate(120deg);
  }

  .ghosting-effect::after {
    transform: translate(var(--ghost-x2, 2px), var(--ghost-y2, 0px));
    filter: hue-rotate(240deg);
  }

  /* Color Banding */
  .color-banding {
    position: relative;
  }

  .color-banding::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      var(--band-direction, 180deg),
      rgba(255, 0, 0, var(--band-intensity, 0.1)) 0%,
      transparent 25%,
      rgba(0, 255, 0, var(--band-intensity, 0.1)) 50%,
      transparent 75%,
      rgba(0, 0, 255, var(--band-intensity, 0.1)) 100%
    );
    z-index: 1;
    mix-blend-mode: overlay;
    animation: color-shift var(--band-speed, 200ms) infinite alternate;
  }

  @keyframes color-shift {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(180deg); }
  }

  /* Datamoshing Effect */
  .datamosh {
    position: relative;
  }

  .datamosh::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      linear-gradient(var(--mosh-angle, 45deg), 
        transparent 0%, 
        rgba(255, 0, 255, 0.2) 25%, 
        transparent 50%, 
        rgba(0, 255, 255, 0.2) 75%, 
        transparent 100%);
    z-index: 1;
    mix-blend-mode: difference;
    animation: datamosh-shift var(--mosh-speed, 100ms) infinite;
  }

  @keyframes datamosh-shift {
    0% { transform: translateX(var(--mosh-x1, 0px)) translateY(var(--mosh-y1, 0px)) scaleX(var(--mosh-scaleX1, 1)) scaleY(var(--mosh-scaleY1, 1)) skew(var(--mosh-skewX1, 0deg), var(--mosh-skewY1, 0deg)); }
    12.5% { transform: translateX(var(--mosh-x2, 5px)) translateY(var(--mosh-y2, -3px)) scaleX(var(--mosh-scaleX2, 1.3)) scaleY(var(--mosh-scaleY2, 0.7)) skew(var(--mosh-skewX2, 15deg), var(--mosh-skewY2, -5deg)); }
    25% { transform: translateX(var(--mosh-x3, -8px)) translateY(var(--mosh-y3, 4px)) scaleX(var(--mosh-scaleX3, 0.6)) scaleY(var(--mosh-scaleY3, 1.4)) skew(var(--mosh-skewX3, -20deg), var(--mosh-skewY3, 10deg)); }
    37.5% { transform: translateX(var(--mosh-x4, 12px)) translateY(var(--mosh-y4, -2px)) scaleX(var(--mosh-scaleX4, 1.5)) scaleY(var(--mosh-scaleY4, 0.8)) skew(var(--mosh-skewX4, 25deg), var(--mosh-skewY4, -15deg)); }
    50% { transform: translateX(var(--mosh-x5, -15px)) translateY(var(--mosh-y5, 8px)) scaleX(var(--mosh-scaleX5, 0.4)) scaleY(var(--mosh-scaleY5, 1.8)) skew(var(--mosh-skewX5, -30deg), var(--mosh-skewY5, 20deg)); }
    62.5% { transform: translateX(var(--mosh-x6, 10px)) translateY(var(--mosh-y6, -6px)) scaleX(var(--mosh-scaleX6, 1.2)) scaleY(var(--mosh-scaleY6, 0.9)) skew(var(--mosh-skewX6, 18deg), var(--mosh-skewY6, -12deg)); }
    75% { transform: translateX(var(--mosh-x7, -5px)) translateY(var(--mosh-y7, 3px)) scaleX(var(--mosh-scaleX7, 0.8)) scaleY(var(--mosh-scaleY7, 1.3)) skew(var(--mosh-skewX7, -10deg), var(--mosh-skewY7, 8deg)); }
    87.5% { transform: translateX(var(--mosh-x8, 7px)) translateY(var(--mosh-y8, -1px)) scaleX(var(--mosh-scaleX8, 1.1)) scaleY(var(--mosh-scaleY8, 0.95)) skew(var(--mosh-skewX8, 5deg), var(--mosh-skewY8, -3deg)); }
    100% { transform: translateX(var(--mosh-x1, 0px)) translateY(var(--mosh-y1, 0px)) scaleX(var(--mosh-scaleX1, 1)) scaleY(var(--mosh-scaleY1, 1)) skew(var(--mosh-skewX1, 0deg), var(--mosh-skewY1, 0deg)); }
  }

  /* Strip Glitch Effect */
  .strip-glitch {
    position: relative;
  }

  .strip-glitch::before,
  .strip-glitch::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: inherit;
    background-size: inherit;
    background-position: inherit;
    z-index: 1;
    mix-blend-mode: screen;
  }

  .strip-glitch::before {
    clip-path: polygon(0 var(--strip-start1, 30%), 100% var(--strip-start1, 30%), 100% var(--strip-end1, 40%), 0 var(--strip-end1, 40%));
    transform: translateX(var(--strip-translateX1, -5px));
    filter: hue-rotate(var(--strip-hue1, 0deg)) drop-shadow(var(--strip-shadow1, 2px 0px 0px rgba(255, 0, 0, 0.8)));
    animation: strip-glitch-1 var(--strip-speed, 200ms) infinite;
  }

  .strip-glitch::after {
    clip-path: polygon(0 var(--strip-start2, 60%), 100% var(--strip-start2, 60%), 100% var(--strip-end2, 70%), 0 var(--strip-end2, 70%));
    transform: translateX(var(--strip-translateX2, 3px));
    filter: hue-rotate(var(--strip-hue2, 180deg)) drop-shadow(var(--strip-shadow2, -2px 0px 0px rgba(0, 255, 255, 0.8)));
    animation: strip-glitch-2 var(--strip-speed, 200ms) infinite;
  }

  @keyframes strip-glitch-1 {
    0% { transform: translateX(var(--strip-translateX1, -5px)); }
    32.9% { transform: translateX(var(--strip-translateX1, -5px)); }
    33% { transform: translateX(var(--strip-jump1, 10px)); }
    66.9% { transform: translateX(var(--strip-jump1, 10px)); }
    67% { transform: translateX(var(--strip-translateX1, -5px)); }
    100% { transform: translateX(var(--strip-translateX1, -5px)); }
  }

  @keyframes strip-glitch-2 {
    0% { transform: translateX(var(--strip-translateX2, 3px)); }
    49.9% { transform: translateX(var(--strip-translateX2, 3px)); }
    50% { transform: translateX(var(--strip-jump2, -8px)); }
    83.9% { transform: translateX(var(--strip-jump2, -8px)); }
    84% { transform: translateX(var(--strip-translateX2, 3px)); }
    100% { transform: translateX(var(--strip-translateX2, 3px)); }
  }
`;