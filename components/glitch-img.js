import { LitElement, html } from '../lib/lit-all.min.js';
import { glitchImgStyles } from './glitch-img.style.js';

class GlitchImg extends LitElement {
  static styles = glitchImgStyles;

  static properties = {
    src: { type: String },
    alt: { type: String },
    background: { type: String }
  };

  constructor() {
    super();
    this.src = '';
    this.alt = '';
    this.background = '';
    this.animationTimeouts = [];
    this.artifactInterval = null;
  }

  firstUpdated() {
    this.setupEventListeners();

    if (this.background) {
      this.shadowRoot.querySelector('.main-img').style.background = this.background;
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.cleanup();
  }

  cleanup() {
    this.animationTimeouts.forEach(timeout => clearTimeout(timeout));
    this.animationTimeouts = [];
    
    if (this.artifactInterval) {
      clearInterval(this.artifactInterval);
      this.artifactInterval = null;
    }
    
    document.querySelectorAll('.glitch-artifact').forEach(artifact => artifact.remove());
  }

  setupEventListeners() {
    const img = this.shadowRoot.querySelector('.main-img');
    const anaglyphImg = this.shadowRoot.querySelector('.anaglyph-img');

    img.addEventListener('mouseenter', () => this.startGlitchEffect(img, anaglyphImg));
    img.addEventListener('mouseleave', () => this.stopGlitchEffect(img, anaglyphImg));
  }

  startGlitchEffect(img, anaglyphImg) {
    const randomHue = Math.random() * 360;
    anaglyphImg.style.setProperty('--anaglyph-opacity', '0.5');
    anaglyphImg.style.setProperty('--anaglyph-hue', `${randomHue}deg`);

    const totalDuration = 400;
    const numMovements = Math.floor(Math.random() * 3) + 2;
    const movementInterval = totalDuration / (numMovements + 1);

    const numInitialArtifacts = Math.floor(Math.random() * 3) + 1;

    const createArtifact = () => {
      const artifact = document.createElement('div');
      artifact.className = 'glitch-artifact';
      artifact.style.setProperty('--artifact-bg-image', `url(${this.src})`);
      document.body.appendChild(artifact);

      let artifactX, artifactY, artifactWidth, artifactHeight;

      const isStripe = Math.random() < 0.1;

      if (isStripe) {
        const isHorizontalStripe = Math.random() < 0.5;
        if (isHorizontalStripe) {
          artifactWidth = window.innerWidth * (0.8 + Math.random() * 0.2);
          artifactHeight = Math.random() * 5 + 3;
          artifactX = Math.random() * Math.max(0, window.innerWidth - artifactWidth);
          artifactY = Math.random() * Math.max(0, window.innerHeight - artifactHeight);
        } else {
          artifactWidth = Math.random() * 5 + 3;
          artifactHeight = window.innerHeight * (0.8 + Math.random() * 0.2);
          artifactX = Math.random() * Math.max(0, window.innerWidth - artifactWidth);
          artifactY = Math.random() * Math.max(0, window.innerHeight - artifactHeight);
        }
      } else {
        artifactWidth = Math.random() * 20 + 10;
        artifactHeight = Math.random() * 20 + 10;
        artifactX = Math.random() * Math.max(0, window.innerWidth - artifactWidth);
        artifactY = Math.random() * Math.max(0, window.innerHeight - artifactHeight);
      }

      const artifactOpacity = Math.random() * 0.15 + 0.85;
      const artifactHue = Math.random() < 0.5 ? Math.random() * 360 : 0;
      const artifactScale = Math.random() * 2 + 0.5;
      const artifactRotate = Math.random() * 360;
      const artifactInvert = Math.random() > 0.5 ? 1 : 0;

      const artifactBlur = Math.random() < 0.4 ? Math.random() * Math.max(artifactWidth, artifactHeight) * 2 : 0;
      const artifactSkewX = Math.random() < 0.3 ? (Math.random() - 0.5) * 30 : 0;
      const artifactSkewY = Math.random() < 0.3 ? (Math.random() - 0.5) * 30 : 0;

      let artifactShadow = 'none';
      if (Math.random() < 0.3) {
        const shadowBlur = Math.random() * Math.max(artifactWidth, artifactHeight) * 3;
        const shadowSpread = (Math.random() - 0.3) * Math.max(artifactWidth, artifactHeight);
        const shadowX = (Math.random() - 0.5) * shadowBlur;
        const shadowY = (Math.random() - 0.5) * shadowBlur;
        const shadowGray = Math.random() * 100;
        const shadowOpacity = Math.random() * 0.3 + 0.2;
        artifactShadow = `${shadowX}px ${shadowY}px ${shadowBlur}px ${shadowSpread}px hsla(0, 0%, ${shadowGray}%, ${shadowOpacity})`;
      }

      const bgX = (Math.random() - 0.5) * 250;
      const bgY = (Math.random() - 0.5) * 250;

      artifact.style.setProperty('--artifact-x', `${artifactX}px`);
      artifact.style.setProperty('--artifact-y', `${artifactY}px`);
      artifact.style.setProperty('--artifact-width', `${artifactWidth}px`);
      artifact.style.setProperty('--artifact-height', `${artifactHeight}px`);
      artifact.style.setProperty('--artifact-bg-x', `${bgX}px`);
      artifact.style.setProperty('--artifact-bg-y', `${bgY}px`);
      artifact.style.setProperty('--artifact-opacity', artifactOpacity);
      artifact.style.setProperty('--artifact-hue', `${artifactHue}deg`);
      artifact.style.setProperty('--artifact-scale', artifactScale);
      artifact.style.setProperty('--artifact-rotate', `${artifactRotate}deg`);
      artifact.style.setProperty('--artifact-invert', artifactInvert);
      artifact.style.setProperty('--artifact-blur', `${artifactBlur}px`);
      artifact.style.setProperty('--artifact-skewX', `${artifactSkewX}deg`);
      artifact.style.setProperty('--artifact-skewY', `${artifactSkewY}deg`);
      artifact.style.setProperty('--artifact-shadow', artifactShadow);

      const artifactTimeout = setTimeout(() => {
        artifact.remove();
      }, Math.random() * 200 + 50);
      this.animationTimeouts.push(artifactTimeout);
    };

    for (let a = 0; a < numInitialArtifacts; a++) {
      createArtifact();
    }

    this.artifactInterval = setInterval(() => {
      if (Math.random() < 0.4) {
        createArtifact();
      }
    }, 80);

    const stopArtifactsTimeout = setTimeout(() => {
      if (this.artifactInterval) {
        clearInterval(this.artifactInterval);
        this.artifactInterval = null;
      }
    }, totalDuration);

    this.animationTimeouts.push(stopArtifactsTimeout);

    for (let i = 0; i < numMovements; i++) {
      const delay = i * movementInterval;
      const duration = Math.random() * 15 + 20;

      const timeout = setTimeout(() => {
        const isSkewAnimation = Math.random() < 0.4;

        let x = 0, y = 0, skewX = 0, skewY = 0;

        if (isSkewAnimation) {
          skewX = (Math.random() - 0.5) * 10;
          skewY = (Math.random() - 0.5) * 10;
        } else {
          x = (Math.random() - 0.5) * 60;
          y = (Math.random() - 0.5) * 60;
        }

        const scale = 0.85 + Math.random() * 0.3;
        const blur = Math.random() < 0.3 ? Math.random() * 6 : 0;

        // Apply random visual artifacts
        this.applyVisualArtifact(img, duration);

        img.style.setProperty('--img-duration', `${duration}ms`);
        img.style.setProperty('--img-x', `${x}px`);
        img.style.setProperty('--img-y', `${y}px`);
        img.style.setProperty('--img-scale', scale);
        img.style.setProperty('--img-skewX', `${skewX}deg`);
        img.style.setProperty('--img-skewY', `${skewY}deg`);
        img.style.setProperty('--img-blur', `${blur}px`);

        const anaglyphX = (Math.random() - 0.5) * 100; // -50px to +50px from main image
        const anaglyphY = (Math.random() - 0.5) * 100; // -50px to +50px from main image
        const anaglyphScale = scale + (Math.random() - 0.5) * 0.3;
        const anaglyphSkewX = skewX + (isSkewAnimation ? (Math.random() - 0.5) * 5 : 0);
        const anaglyphSkewY = skewY + (isSkewAnimation ? (Math.random() - 0.5) * 5 : 0);

        const newHue = Math.random() * 360;
        anaglyphImg.style.setProperty('--anaglyph-hue', `${newHue}deg`);
        anaglyphImg.style.setProperty('--anaglyph-x', `${anaglyphX}px`);
        anaglyphImg.style.setProperty('--anaglyph-y', `${anaglyphY}px`);
        anaglyphImg.style.setProperty('--anaglyph-scale', anaglyphScale);
        anaglyphImg.style.setProperty('--anaglyph-skewX', `${anaglyphSkewX}deg`);
        anaglyphImg.style.setProperty('--anaglyph-skewY', `${anaglyphSkewY}deg`);
      }, delay);

      this.animationTimeouts.push(timeout);
    }

    const returnTimeout = setTimeout(() => {
      img.style.setProperty('--img-duration', '80ms');
      img.style.setProperty('--img-x', '0px');
      img.style.setProperty('--img-y', '0px');
      img.style.setProperty('--img-scale', '1');
      img.style.setProperty('--img-skewX', '0deg');
      img.style.setProperty('--img-skewY', '0deg');
      img.style.setProperty('--img-blur', '0px');

      anaglyphImg.style.setProperty('--anaglyph-opacity', '0');
      anaglyphImg.style.setProperty('--anaglyph-x', '0px');
      anaglyphImg.style.setProperty('--anaglyph-y', '0px');
      anaglyphImg.style.setProperty('--anaglyph-scale', '1');
      anaglyphImg.style.setProperty('--anaglyph-skewX', '0deg');
      anaglyphImg.style.setProperty('--anaglyph-skewY', '0deg');
    }, totalDuration - 80);

    this.animationTimeouts.push(returnTimeout);
  }

  applyVisualArtifact(img, duration) {
    const artifactTypes = ['screen-tear', 'compression-artifact', 'ghosting-effect', 'color-banding', 'datamosh', 'strip-glitch'];
    const selectedArtifact = artifactTypes[Math.floor(Math.random() * artifactTypes.length)];
    
    img.classList.add(selectedArtifact);

    switch (selectedArtifact) {
      case 'screen-tear':
        const tearY = Math.random() * 100;
        const tearHeight = Math.random() * 5 + 1;
        const tearOffset = (Math.random() - 0.5) * 20;
        img.style.setProperty('--tear-y', `${tearY}%`);
        img.style.setProperty('--tear-height', `${tearHeight}px`);
        img.style.setProperty('--tear-offset', `${tearOffset}px`);
        break;

      case 'compression-artifact':
        const compressionIntensity = Math.random() * 4 + 2;
        img.style.setProperty('--compression-intensity', compressionIntensity);
        break;

      case 'ghosting-effect':
        const ghostOpacity = Math.random() * 0.6 + 0.2;
        const ghostX1 = (Math.random() - 0.5) * 8;
        const ghostY1 = (Math.random() - 0.5) * 8;
        const ghostX2 = (Math.random() - 0.5) * 8;
        const ghostY2 = (Math.random() - 0.5) * 8;
        img.style.setProperty('--ghost-opacity', ghostOpacity);
        img.style.setProperty('--ghost-x1', `${ghostX1}px`);
        img.style.setProperty('--ghost-y1', `${ghostY1}px`);
        img.style.setProperty('--ghost-x2', `${ghostX2}px`);
        img.style.setProperty('--ghost-y2', `${ghostY2}px`);
        break;

      case 'color-banding':
        const bandDirection = Math.random() * 360;
        const bandIntensity = Math.random() * 0.3 + 0.1;
        const bandSpeed = Math.random() * 200 + 100;
        img.style.setProperty('--band-direction', `${bandDirection}deg`);
        img.style.setProperty('--band-intensity', bandIntensity);
        img.style.setProperty('--band-speed', `${bandSpeed}ms`);
        break;

      case 'datamosh':
        const moshAngle = Math.random() * 360;
        const moshSpeed = Math.random() * 80 + 40; // 40-120ms for faster, more chaotic movement
        img.style.setProperty('--mosh-angle', `${moshAngle}deg`);
        img.style.setProperty('--mosh-speed', `${moshSpeed}ms`);
        
        // Generate random transform values for each keyframe
        for (let i = 1; i <= 8; i++) {
          const moshX = (Math.random() - 0.5) * 30; // -15px to +15px
          const moshY = (Math.random() - 0.5) * 30; // -15px to +15px
          const moshScaleX = Math.random() * 1.5 + 0.3; // 0.3 to 1.8
          const moshScaleY = Math.random() * 1.5 + 0.3; // 0.3 to 1.8
          const moshSkewX = (Math.random() - 0.5) * 60; // -30deg to +30deg
          const moshSkewY = (Math.random() - 0.5) * 60; // -30deg to +30deg
          
          img.style.setProperty(`--mosh-x${i}`, `${moshX}px`);
          img.style.setProperty(`--mosh-y${i}`, `${moshY}px`);
          img.style.setProperty(`--mosh-scaleX${i}`, moshScaleX);
          img.style.setProperty(`--mosh-scaleY${i}`, moshScaleY);
          img.style.setProperty(`--mosh-skewX${i}`, `${moshSkewX}deg`);
          img.style.setProperty(`--mosh-skewY${i}`, `${moshSkewY}deg`);
        }
        break;

      case 'strip-glitch':
        // Random strip positions for first strip
        const stripStart1 = Math.random() * 80; // 0-80%
        const stripEnd1 = stripStart1 + Math.random() * 15 + 5; // 5-20% height
        
        // Random strip positions for second strip  
        const stripStart2 = Math.random() * 80; // 0-80%
        const stripEnd2 = stripStart2 + Math.random() * 15 + 5; // 5-20% height
        
        // Random horizontal translation values
        const stripTranslateX1 = (Math.random() - 0.5) * 20; // -10px to +10px
        const stripTranslateX2 = (Math.random() - 0.5) * 20; // -10px to +10px
        const stripJump1 = (Math.random() - 0.5) * 30; // -15px to +15px
        const stripJump2 = (Math.random() - 0.5) * 30; // -15px to +15px
        
        // Random hue rotation values
        const stripHue1 = Math.random() * 360;
        const stripHue2 = Math.random() * 360;
        
        // Random drop-shadow colors (red/magenta for one strip, cyan/lime for another)
        const redColors = ['rgba(255, 0, 0, 0.8)', 'rgba(255, 0, 255, 0.8)', 'rgba(255, 100, 100, 0.8)'];
        const cyanColors = ['rgba(0, 255, 255, 0.8)', 'rgba(0, 255, 0, 0.8)', 'rgba(100, 255, 255, 0.8)'];
        const stripShadow1 = `${(Math.random() - 0.5) * 6}px 0px 0px ${redColors[Math.floor(Math.random() * redColors.length)]}`;
        const stripShadow2 = `${(Math.random() - 0.5) * 6}px 0px 0px ${cyanColors[Math.floor(Math.random() * cyanColors.length)]}`;
        
        // Random animation speed
        const stripSpeed = Math.random() * 150 + 100; // 100-250ms
        
        img.style.setProperty('--strip-start1', `${stripStart1}%`);
        img.style.setProperty('--strip-end1', `${stripEnd1}%`);
        img.style.setProperty('--strip-start2', `${stripStart2}%`);
        img.style.setProperty('--strip-end2', `${stripEnd2}%`);
        img.style.setProperty('--strip-translateX1', `${stripTranslateX1}px`);
        img.style.setProperty('--strip-translateX2', `${stripTranslateX2}px`);
        img.style.setProperty('--strip-jump1', `${stripJump1}px`);
        img.style.setProperty('--strip-jump2', `${stripJump2}px`);
        img.style.setProperty('--strip-hue1', `${stripHue1}deg`);
        img.style.setProperty('--strip-hue2', `${stripHue2}deg`);
        img.style.setProperty('--strip-shadow1', stripShadow1);
        img.style.setProperty('--strip-shadow2', stripShadow2);
        img.style.setProperty('--strip-speed', `${stripSpeed}ms`);
        break;
    }

    // Remove artifact after duration
    const artifactEndTimeout = setTimeout(() => {
      img.classList.remove(selectedArtifact);
    }, duration * 6);
    this.animationTimeouts.push(artifactEndTimeout);
  }

  stopGlitchEffect(img, anaglyphImg) {
    this.cleanup();

    img.style.setProperty('--img-duration', '300ms');
    img.style.setProperty('--img-x', '0px');
    img.style.setProperty('--img-y', '0px');
    img.style.setProperty('--img-scale', '1');
    img.style.setProperty('--img-skewX', '0deg');
    img.style.setProperty('--img-skewY', '0deg');
    img.style.setProperty('--img-blur', '0px');

    // Remove any lingering artifact classes
    const artifactClasses = ['screen-tear', 'compression-artifact', 'ghosting-effect', 'color-banding', 'datamosh', 'strip-glitch'];
    artifactClasses.forEach(className => img.classList.remove(className));

    anaglyphImg.style.setProperty('--anaglyph-opacity', '0');
    anaglyphImg.style.setProperty('--anaglyph-x', '0px');
    anaglyphImg.style.setProperty('--anaglyph-y', '0px');
    anaglyphImg.style.setProperty('--anaglyph-scale', '1');
    anaglyphImg.style.setProperty('--anaglyph-skewX', '0deg');
    anaglyphImg.style.setProperty('--anaglyph-skewY', '0deg');
  }

  render() {
    return html`
      <img class="main-img" src="${this.src}" alt="${this.alt}">
      <img class="anaglyph-img" src="${this.src}" alt="Anaglyph">
    `;
  }
}

customElements.define('glitch-img', GlitchImg);