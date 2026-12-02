import { CONFIG } from '../config.js';

const DECOR_ITEMS = [
  { kind: 'heart', top: '8%', left: '6%', size: 22, dur: '6.5s', delay: '-0.8s', y: '-12px', rotA: '-8deg', rotB: '6deg' },
  { kind: 'sunflower', top: '14%', right: '7%', size: 28, dur: '7.4s', delay: '-2.1s', y: '-14px', rotA: '4deg', rotB: '-8deg' },
  { kind: 'sparkle', top: '24%', left: '12%', size: 18, dur: '4.2s', delay: '-1.2s' },
  { kind: 'star', top: '12%', left: '25%', size: 16, dur: '6.8s', delay: '-3.0s', y: '-10px', rotA: '-6deg', rotB: '8deg' },
  { kind: 'heart', top: '28%', right: '11%', size: 18, dur: '7.1s', delay: '-1.5s', y: '-11px', rotA: '6deg', rotB: '-6deg' },
  { kind: 'sparkle', top: '42%', left: '5%', size: 16, dur: '4.8s', delay: '-0.4s' },
  { kind: 'flower', top: '54%', right: '5%', size: 24, dur: '7.8s', delay: '-2.8s', y: '-13px', rotA: '-5deg', rotB: '7deg' },
  { kind: 'heart', top: '74%', left: '8%', size: 24, dur: '6.9s', delay: '-1.9s', y: '-12px', rotA: '-7deg', rotB: '5deg' },
  { kind: 'star', top: '82%', right: '12%', size: 18, dur: '6.3s', delay: '-0.6s', y: '-10px', rotA: '5deg', rotB: '-7deg' },
  { kind: 'sunflower', top: '84%', left: '19%', size: 26, dur: '7.6s', delay: '-3.4s', y: '-11px', rotA: '-6deg', rotB: '6deg' },
  { kind: 'sparkle', top: '68%', right: '16%', size: 17, dur: '4.5s', delay: '-2.2s' },
  { kind: 'heart', top: '10%', right: '22%', size: 16, dur: '7.2s', delay: '-2.5s', y: '-10px', rotA: '-5deg', rotB: '9deg' },
];

function createSvgMarkup(kind, colorSet, index) {
  switch (kind) {
    case 'heart': {
      const fill = index % 2 === 0 ? colorSet.heartRed : colorSet.softPink;
      return `
        <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
          <path fill="${fill}" d="M12 20.5s-7.2-4.4-9.2-8.7C1.4 8.7 3.2 5.2 6.6 4.7c2-.3 4 .7 5.4 2.4 1.4-1.7 3.4-2.7 5.4-2.4 3.4.5 5.2 4 3.8 7.1-2 4.3-9.2 8.7-9.2 8.7z"/>
        </svg>`;
    }
    case 'flower': {
      const petal = index % 2 === 0 ? colorSet.lavender : colorSet.softPink;
      return `
        <svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true">
          <circle cx="16" cy="7" r="5" fill="${petal}"/>
          <circle cx="24.5" cy="13.2" r="5" fill="${petal}"/>
          <circle cx="21.2" cy="23" r="5" fill="${petal}"/>
          <circle cx="10.8" cy="23" r="5" fill="${petal}"/>
          <circle cx="7.5" cy="13.2" r="5" fill="${petal}"/>
          <circle cx="16" cy="16" r="4.5" fill="${colorSet.pastelYellow}"/>
        </svg>`;
    }
    case 'sunflower': {
      const backPetals = Array.from({ length: 10 }, (_, i) => {
        const deg = i * 36;
        return `<ellipse cx="16" cy="5.8" rx="2.3" ry="4.6" fill="#fbbf24" transform="rotate(${deg} 16 16)"/>`;
      }).join('');
      const frontPetals = Array.from({ length: 10 }, (_, i) => {
        const deg = i * 36 + 18;
        return `<ellipse cx="16" cy="6.2" rx="2.1" ry="4.2" fill="${colorSet.pastelYellow}" transform="rotate(${deg} 16 16)"/>`;
      }).join('');
      return `
        <svg viewBox="0 0 32 32" width="100%" height="100%" aria-hidden="true">
          ${backPetals}
          ${frontPetals}
          <circle cx="16" cy="16" r="5.2" fill="#7c4d3e"/>
          <circle cx="16" cy="16" r="2.5" fill="#f59e0b"/>
        </svg>`;
    }
    case 'star':
      return `
        <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
          <path fill="${colorSet.pastelYellow}" stroke="#f5d061" stroke-width="1" d="M12 2.5l2.6 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.2l-5.3 3 1.1-6.1-4.5-4.2 6.1-.8z"/>
        </svg>`;
    case 'sparkle':
    default:
      return `
        <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
          <path fill="${colorSet.cream}" stroke="${colorSet.lavender}" stroke-width="1.2" d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z"/>
        </svg>`;
  }
}

export function createDecorationsLayer() {
  const layer = document.createElement('div');
  layer.className = 'decor-layer';
  layer.setAttribute('aria-hidden', 'true');

  if (!CONFIG.decorations.enabled) {
    return { element: layer, destroy: () => {} };
  }

  const colors = CONFIG.decorations.colors;

  DECOR_ITEMS.forEach((item, index) => {
    const el = document.createElement('div');
    el.className = item.kind === 'sparkle' ? 'decor-item decor-item--sparkle' : 'decor-item';
    el.style.width = `${item.size}px`;
    el.style.height = `${item.size}px`;
    if (item.top) el.style.top = item.top;
    if (item.left) el.style.left = item.left;
    if (item.right) el.style.right = item.right;
    el.style.setProperty('--float-dur', item.dur);
    el.style.setProperty('--float-delay', item.delay);
    if (item.y) el.style.setProperty('--float-y', item.y);
    if (item.rotA) el.style.setProperty('--rot-a', item.rotA);
    if (item.rotB) el.style.setProperty('--rot-b', item.rotB);
    el.innerHTML = createSvgMarkup(item.kind, colors, index);
    layer.appendChild(el);
  });

  const handleVisibility = () => {
    document.body.classList.toggle('is-hidden', document.hidden);
  };
  document.addEventListener('visibilitychange', handleVisibility);

  return {
    element: layer,
    destroy: () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      layer.remove();
    },
  };
}
