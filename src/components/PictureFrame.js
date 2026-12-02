import { CONFIG } from '../config.js';

function createCornerFlower(petalColor, centerColor) {
  return `
    <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="7" r="5.2" fill="${petalColor}"/>
      <circle cx="24.5" cy="13.2" r="5.2" fill="${petalColor}"/>
      <circle cx="21.2" cy="23" r="5.2" fill="${petalColor}"/>
      <circle cx="10.8" cy="23" r="5.2" fill="${petalColor}"/>
      <circle cx="7.5" cy="13.2" r="5.2" fill="${petalColor}"/>
      <circle cx="16" cy="16" r="4.6" fill="${centerColor}"/>
    </svg>
  `;
}

function createCornerHeart(fillColor) {
  return `
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="${fillColor}" d="M12 20.5s-7.2-4.4-9.2-8.7C1.4 8.7 3.2 5.2 6.6 4.7c2-.3 4 .7 5.4 2.4 1.4-1.7 3.4-2.7 5.4-2.4 3.4.5 5.2 4 3.8 7.1-2 4.3-9.2 8.7-9.2 8.7z"/>
    </svg>
  `;
}

function createCornerSunflower() {
  const backPetals = Array.from({ length: 10 }, (_, i) => {
    const deg = i * 36;
    return `<ellipse cx="16" cy="5.6" rx="2.3" ry="4.7" fill="#fbbf24" transform="rotate(${deg} 16 16)"/>`;
  }).join('');
  const frontPetals = Array.from({ length: 10 }, (_, i) => {
    const deg = i * 36 + 18;
    return `<ellipse cx="16" cy="6.1" rx="2.1" ry="4.2" fill="#fde68a" transform="rotate(${deg} 16 16)"/>`;
  }).join('');
  return `
    <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
      ${backPetals}
      ${frontPetals}
      <circle cx="16" cy="16" r="5.2" fill="#7c4d3e"/>
      <circle cx="16" cy="16" r="2.5" fill="#f59e0b"/>
    </svg>
  `;
}

export function createPictureFramePage({ onContinue }) {
  const section = document.createElement('section');
  section.className = 'page-stage';
  section.setAttribute('aria-label', 'Picture frame memory');

  const container = document.createElement('div');
  container.className = 'frame-stage';

  const frameWrap = document.createElement('div');
  frameWrap.className = 'picture-frame-wrap';

  const cornerTL = document.createElement('div');
  cornerTL.className = 'frame-corner-badge frame-corner-badge--tl';
  cornerTL.innerHTML = createCornerFlower('#d8b4fe', '#fde68a');

  const cornerTR = document.createElement('div');
  cornerTR.className = 'frame-corner-badge frame-corner-badge--tr';
  cornerTR.innerHTML = createCornerHeart('#e11d48');

  const cornerBL = document.createElement('div');
  cornerBL.className = 'frame-corner-badge frame-corner-badge--bl';
  cornerBL.innerHTML = createCornerHeart('#fb7185');

  const cornerBR = document.createElement('div');
  cornerBR.className = 'frame-corner-badge frame-corner-badge--br';
  cornerBR.innerHTML = createCornerSunflower();

  const frameInner = document.createElement('div');
  frameInner.className = 'picture-frame-inner';

  const img = document.createElement('img');
  img.className = 'picture-frame-img';
  img.src = CONFIG.images.framePhoto;
  img.alt = CONFIG.images.framePhotoAlt;
  img.decoding = 'async';

  frameInner.appendChild(img);
  frameWrap.append(cornerTL, cornerTR, cornerBL, cornerBR, frameInner);

  const ctaBtn = document.createElement('button');
  ctaBtn.type = 'button';
  ctaBtn.className = 'btn btn-primary apology-cta-btn';
  ctaBtn.textContent = CONFIG.framePage.buttonText;

  let clicked = false;
  function handleClick() {
    if (clicked) return;
    clicked = true;
    onContinue();
  }
  ctaBtn.addEventListener('click', handleClick);

  // Silently warm cache for Page 3 images so transition feels instantaneous
  const preloadTop = new Image();
  preloadTop.src = CONFIG.images.revealTopPhoto;
  const preloadBottom = new Image();
  preloadBottom.src = CONFIG.images.revealBottomPhoto;

  container.append(frameWrap, ctaBtn);
  section.appendChild(container);

  return {
    element: section,
    destroy: () => {
      ctaBtn.removeEventListener('click', handleClick);
    },
  };
}
