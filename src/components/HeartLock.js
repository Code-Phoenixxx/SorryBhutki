import { CONFIG } from '../config.js';

const KEYPAD_KEYS = [
  { label: '1', value: '1', type: 'digit' },
  { label: '2', value: '2', type: 'digit' },
  { label: '3', value: '3', type: 'digit' },
  { label: '4', value: '4', type: 'digit' },
  { label: '5', value: '5', type: 'digit' },
  { label: '6', value: '6', type: 'digit' },
  { label: '7', value: '7', type: 'digit' },
  { label: '8', value: '8', type: 'digit' },
  { label: '9', value: '9', type: 'digit' },
  { label: 'Clear', value: 'clear', type: 'clear', aria: 'Clear entered digits' },
  { label: '0', value: '0', type: 'digit' },
  { label: '⌫', value: 'backspace', type: 'backspace', aria: 'Backspace' },
];

const BURST_POSITIONS = [
  { bx: '-78px', by: '-68px', br: '-18deg' },
  { bx: '76px', by: '-72px', br: '16deg' },
  { bx: '-95px', by: '-18px', br: '-24deg' },
  { bx: '96px', by: '-20px', br: '22deg' },
  { bx: '-36px', by: '-96px', br: '-10deg' },
  { bx: '40px', by: '-94px', br: '12deg' },
];

export function createHeartLockPage({ onUnlock }) {
  const expectedCode = String(CONFIG.passcode);
  const codeLength = expectedCode.length;

  let entered = '';
  let isChecking = false;
  let isUnlocked = false;
  let verifyTimer = null;
  let unlockTimer = null;
  let errorResetTimer = null;

  const section = document.createElement('section');
  section.className = 'page-stage';
  section.setAttribute('aria-label', CONFIG.lockPage.heading);

  const card = document.createElement('div');
  card.className = 'lock-card';

  const heading = document.createElement('h1');
  heading.className = 'lock-heading';
  heading.textContent = CONFIG.lockPage.heading;

  // Adorable red heart hugging a 4-digit combination lock
  const illustration = document.createElement('div');
  illustration.className = 'heart-lock-illustration';
  illustration.innerHTML = `
    <svg class="heart-lock-svg" viewBox="0 0 320 270" aria-hidden="true">
      <defs>
        <linearGradient id="heartBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ff5d7d" />
          <stop offset="55%" stop-color="#e11d48" />
          <stop offset="100%" stop-color="#be123c" />
        </linearGradient>
        <linearGradient id="lockBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fffdf8" />
          <stop offset="100%" stop-color="#f7ecff" />
        </linearGradient>
        <linearGradient id="shackleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="50%" stop-color="#fef3c7" />
          <stop offset="100%" stop-color="#f5d061" />
        </linearGradient>
      </defs>

      <!-- Large adorable red heart peeking behind & embracing the lock -->
      <path
        d="M160 244 C160 244 42 174 34 100 C28 54 64 24 102 28 C128 31 148 48 160 66 C172 48 192 31 218 28 C256 24 292 54 286 100 C278 174 160 244 160 244 Z"
        fill="url(#heartBodyGrad)"
      />
      <!-- Soft shine on heart upper-left lobe -->
      <ellipse cx="86" cy="64" rx="22" ry="12" transform="rotate(-24 86 64)" fill="rgba(255,255,255,0.28)" />

      <!-- Cute happy eyes & blush peeking beside the padlock shackle -->
      <circle cx="102" cy="82" r="4.8" fill="#432c52" />
      <circle cx="100.6" cy="80.5" r="1.6" fill="#ffffff" />
      <circle cx="218" cy="82" r="4.8" fill="#432c52" />
      <circle cx="216.6" cy="80.5" r="1.6" fill="#ffffff" />
      <ellipse cx="90" cy="91" rx="8" ry="4.5" fill="#fda4af" opacity="0.78" />
      <ellipse cx="230" cy="91" rx="8" ry="4.5" fill="#fda4af" opacity="0.78" />

      <!-- Padlock Shackle (animates open on unlock) -->
      <g class="lock-shackle">
        <path
          d="M134 114 V84 C134 65 145 53 160 53 C175 53 186 65 186 84 V114"
          fill="none"
          stroke="url(#shackleGrad)"
          stroke-width="12"
          stroke-linecap="round"
        />
        <path
          d="M134 114 V84 C134 65 145 53 160 53 C175 53 186 65 186 84 V114"
          fill="none"
          stroke="#e5b84b"
          stroke-width="2"
          stroke-linecap="round"
          opacity="0.45"
        />
      </g>

      <!-- Rounded 4-digit Padlock Body -->
      <rect
        x="108"
        y="108"
        width="104"
        height="96"
        rx="24"
        fill="url(#lockBodyGrad)"
        stroke="#e9d8fd"
        stroke-width="3"
      />
      <!-- Pastel yellow band on lock face -->
      <rect
        x="120"
        y="124"
        width="80"
        height="32"
        rx="11"
        fill="#fff5c0"
        stroke="#f3d977"
        stroke-width="1.8"
      />
      <!-- Tiny combo dial marks inside lock band -->
      <circle cx="136" cy="140" r="3.8" fill="#d8b4fe" />
      <circle cx="152" cy="140" r="3.8" fill="#d8b4fe" />
      <circle cx="168" cy="140" r="3.8" fill="#d8b4fe" />
      <circle cx="184" cy="140" r="3.8" fill="#d8b4fe" />

      <!-- Sweet mini heart keyhole below band -->
      <path
        d="M160 190 C160 190 147 180 147 172 C147 167 151 164 155 164 C157.5 164 159.2 166 160 168 C160.8 166 162.5 164 165 164 C169 164 173 167 173 172 C173 180 160 190 160 190 Z"
        fill="#f43f5e"
      />

      <!-- Cute chubby heart arms hugging around the sides of the padlock -->
      <path
        d="M54 134 C58 158 86 174 120 166 C129 164 133 154 127 147 C121 140 109 143 100 141 C84 138 75 127 72 117 Z"
        fill="#e11d48"
        stroke="#be123c"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <path
        d="M266 134 C262 158 234 174 200 166 C191 164 187 154 193 147 C199 140 211 143 220 141 C236 138 245 127 248 117 Z"
        fill="#e11d48"
        stroke="#be123c"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
    </svg>
    <div class="unlock-burst" aria-hidden="true">
      ${BURST_POSITIONS.map(
        (pos) => `
        <svg class="unlock-burst-heart" width="22" height="22" viewBox="0 0 24 24"
          style="--bx:${pos.bx};--by:${pos.by};--br:${pos.br};">
          <path fill="#e11d48" d="M12 20.5s-7.2-4.4-9.2-8.7C1.4 8.7 3.2 5.2 6.6 4.7c2-.3 4 .7 5.4 2.4 1.4-1.7 3.4-2.7 5.4-2.4 3.4.5 5.2 4 3.8 7.1-2 4.3-9.2 8.7-9.2 8.7z"/>
        </svg>
      `
      ).join('')}
    </div>
  `;

  // 4 Digit indicators
  const indicators = document.createElement('div');
  indicators.className = 'digit-indicators';
  indicators.setAttribute('role', 'status');
  indicators.setAttribute('aria-label', 'Four-digit code entry');

  const slotEls = [];
  for (let i = 0; i < codeLength; i++) {
    const slot = document.createElement('div');
    slot.className = 'digit-slot';
    slot.innerHTML = '<span class="digit-dot"></span>';
    indicators.appendChild(slot);
    slotEls.push(slot);
  }

  // Error message
  const errorEl = document.createElement('p');
  errorEl.className = 'lock-error';
  errorEl.setAttribute('aria-live', 'assertive');
  errorEl.textContent = '';

  // Custom numeric keypad
  const keypad = document.createElement('div');
  keypad.className = 'keypad';

  KEYPAD_KEYS.forEach((key) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className =
      key.type === 'digit' ? 'keypad-btn' : 'keypad-btn keypad-btn--action';
    btn.textContent = key.label;
    if (key.aria) btn.setAttribute('aria-label', key.aria);
    btn.dataset.action = key.value;
    keypad.appendChild(btn);
  });

  function renderSlots() {
    slotEls.forEach((slot, idx) => {
      const char = entered[idx];
      slot.classList.toggle('is-filled', Boolean(char));
      slot.classList.toggle('is-active', !isUnlocked && idx === entered.length);
      slot.classList.toggle('is-unlocked', isUnlocked);

      if (char) {
        slot.textContent = char;
      } else {
        slot.innerHTML = '<span class="digit-dot"></span>';
      }
    });
  }

  function showError() {
    errorEl.textContent = CONFIG.lockPage.errorMessage;
    errorEl.classList.add('is-visible');
    illustration.classList.remove('is-error');
    indicators.classList.remove('is-error');
    // Force reflow cleanly only on error event so shake replays
    void indicators.offsetWidth;
    illustration.classList.add('is-error');
    indicators.classList.add('is-error');

    clearTimeout(errorResetTimer);
    errorResetTimer = setTimeout(() => {
      illustration.classList.remove('is-error');
      indicators.classList.remove('is-error');
    }, 450);

    entered = '';
    isChecking = false;
    renderSlots();
  }

  function clearError() {
    errorEl.classList.remove('is-visible');
    errorEl.textContent = '';
  }

  function triggerUnlock() {
    isUnlocked = true;
    isChecking = false;
    clearError();
    renderSlots();
    illustration.classList.add('is-unlocked');
    unlockTimer = setTimeout(() => {
      onUnlock();
    }, 820);
  }

  function handleDigit(digit) {
    if (isChecking || isUnlocked || entered.length >= codeLength) return;
    clearError();
    entered += digit;
    renderSlots();

    if (entered.length === codeLength) {
      isChecking = true;
      verifyTimer = setTimeout(() => {
        if (entered === expectedCode) {
          triggerUnlock();
        } else {
          showError();
        }
      }, 170);
    }
  }

  function handleBackspace() {
    if (isChecking || isUnlocked || entered.length === 0) return;
    clearError();
    entered = entered.slice(0, -1);
    renderSlots();
  }

  function handleClear() {
    if (isChecking || isUnlocked) return;
    clearError();
    entered = '';
    renderSlots();
  }

  function onKeypadClick(event) {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'backspace') {
      handleBackspace();
    } else if (action === 'clear') {
      handleClear();
    } else {
      handleDigit(action);
    }
  }

  function onKeyDown(event) {
    if (isUnlocked) return;
    if (event.key >= '0' && event.key <= '9') {
      event.preventDefault();
      handleDigit(event.key);
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      handleBackspace();
    } else if (event.key === 'Escape' || event.key === 'Delete') {
      event.preventDefault();
      handleClear();
    }
  }

  keypad.addEventListener('click', onKeypadClick);
  window.addEventListener('keydown', onKeyDown);

  renderSlots();

  card.append(heading, illustration, indicators, errorEl, keypad);
  section.appendChild(card);

  return {
    element: section,
    destroy: () => {
      clearTimeout(verifyTimer);
      clearTimeout(unlockTimer);
      clearTimeout(errorResetTimer);
      keypad.removeEventListener('click', onKeypadClick);
      window.removeEventListener('keydown', onKeyDown);
    },
  };
}
