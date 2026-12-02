import { CONFIG } from '../config.js';

export function createOutroPage() {
  const section = document.createElement('section');
  section.className = 'page-stage';
  section.setAttribute('aria-label', 'Final apology message');

  const card = document.createElement('article');
  card.className = 'outro-card';

  const heartWrap = document.createElement('div');
  heartWrap.className = 'outro-heart-wrap';
  heartWrap.innerHTML = `
    <svg viewBox="0 0 180 165" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id="outroHeartGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ff6b8b" />
          <stop offset="55%" stop-color="#e11d48" />
          <stop offset="100%" stop-color="#be123c" />
        </linearGradient>
      </defs>
      <!-- Soft pastel glow aura -->
      <circle cx="90" cy="84" r="68" fill="#fff5c0" opacity="0.65" />
      <circle cx="90" cy="84" r="54" fill="#ffd6e4" opacity="0.55" />

      <!-- Cute central red heart -->
      <path
        d="M90 144 C90 144 26 102 22 60 C19 32 42 16 65 20 C79 22 86 33 90 42 C94 33 101 22 115 20 C138 16 161 32 158 60 C154 102 90 144 90 144 Z"
        fill="url(#outroHeartGrad)"
      />
      <!-- Shine -->
      <ellipse cx="52" cy="44" rx="14" ry="7.5" transform="rotate(-24 52 44)" fill="rgba(255,255,255,0.32)" />

      <!-- Sweet happy face -->
      <path d="M64 68 Q69 62 74 68" fill="none" stroke="#432c52" stroke-width="3" stroke-linecap="round" />
      <path d="M106 68 Q111 62 116 68" fill="none" stroke="#432c52" stroke-width="3" stroke-linecap="round" />
      <ellipse cx="58" cy="77" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.85" />
      <ellipse cx="122" cy="77" rx="6.5" ry="3.8" fill="#fda4af" opacity="0.85" />
      <path d="M82 77 Q90 85 98 77" fill="none" stroke="#432c52" stroke-width="2.8" stroke-linecap="round" />

      <!-- Tiny lavender & yellow blossoms flanking the heart -->
      <g transform="translate(24, 108)">
        <circle cx="0" cy="-6" r="4.2" fill="#d8b4fe" />
        <circle cx="5.7" cy="-1.8" r="4.2" fill="#d8b4fe" />
        <circle cx="3.5" cy="4.8" r="4.2" fill="#d8b4fe" />
        <circle cx="-3.5" cy="4.8" r="4.2" fill="#d8b4fe" />
        <circle cx="-5.7" cy="-1.8" r="4.2" fill="#d8b4fe" />
        <circle cx="0" cy="0" r="3.5" fill="#fde68a" />
      </g>
      <g transform="translate(154, 106)">
        <circle cx="0" cy="-6" r="4.2" fill="#fde68a" />
        <circle cx="5.7" cy="-1.8" r="4.2" fill="#fde68a" />
        <circle cx="3.5" cy="4.8" r="4.2" fill="#fde68a" />
        <circle cx="-3.5" cy="4.8" r="4.2" fill="#fde68a" />
        <circle cx="-5.7" cy="-1.8" r="4.2" fill="#fde68a" />
        <circle cx="0" cy="0" r="3.5" fill="#fda4af" />
      </g>
      <!-- Tiny sparkles -->
      <path fill="#fffdf7" stroke="#c4b5fd" stroke-width="1" d="M32 32l1.8 5.2L39 39l-5.2 1.8L32 46l-1.8-5.2L25 39l5.2-1.8z" />
      <path fill="#fffdf7" stroke="#fde68a" stroke-width="1" d="M148 30l1.6 4.4L154 36l-4.4 1.6L148 42l-1.6-4.4L142 36l4.4-1.6z" />
    </svg>
  `;

  const heading = document.createElement('h1');
  heading.className = 'outro-heading';
  heading.textContent = CONFIG.outroPage.heading;

  const letterBox = document.createElement('div');
  letterBox.className = 'outro-letter-box';

  const message = document.createElement('p');
  message.className = 'outro-message';
  message.textContent = CONFIG.outroPage.message;

  const signature = document.createElement('p');
  signature.className = 'outro-signature';
  signature.textContent = CONFIG.outroPage.signature;

  letterBox.append(message, signature);
  card.append(heartWrap, heading, letterBox);
  section.appendChild(card);

  return {
    element: section,
    destroy: () => {},
  };
}
