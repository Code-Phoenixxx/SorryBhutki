import { CONFIG } from '../config.js';

function smallHeartSvg(color) {
  return `
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="${color}" d="M12 20.5s-7.2-4.4-9.2-8.7C1.4 8.7 3.2 5.2 6.6 4.7c2-.3 4 .7 5.4 2.4 1.4-1.7 3.4-2.7 5.4-2.4 3.4.5 5.2 4 3.8 7.1-2 4.3-9.2 8.7-9.2 8.7z"/>
    </svg>
  `;
}

/**
 * Singleton "please 🥺" modal.
 * - Cannot be dismissed by clicking outside or pressing Escape.
 * - Clicking "I do not forgive" keeps the single modal open and replays its cute plead animation.
 * - Clicking "I forgive" closes the modal and proceeds to Page 4.
 */
export function createPleaseModal({ onForgive }) {
  const backdrop = document.createElement('div');
  backdrop.className = 'please-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-labelledby', 'please-modal-title');
  backdrop.setAttribute('aria-hidden', 'true');

  const card = document.createElement('div');
  card.className = 'please-modal-card';

  const hearts = document.createElement('div');
  hearts.className = 'please-modal-hearts';
  hearts.innerHTML =
    smallHeartSvg('#f43f5e') + smallHeartSvg('#e11d48') + smallHeartSvg('#fb7185');

  const message = document.createElement('p');
  message.id = 'please-modal-title';
  message.className = 'please-modal-message';
  message.textContent = CONFIG.pleaseModal.message;

  const actions = document.createElement('div');
  actions.className = 'please-modal-actions';

  const forgiveBtn = document.createElement('button');
  forgiveBtn.type = 'button';
  forgiveBtn.className = 'btn btn-primary';
  forgiveBtn.textContent = CONFIG.pleaseModal.forgiveButtonText;

  const notForgiveBtn = document.createElement('button');
  notForgiveBtn.type = 'button';
  notForgiveBtn.className = 'btn btn-soft';
  notForgiveBtn.textContent = CONFIG.pleaseModal.notForgiveButtonText;

  actions.append(forgiveBtn, notForgiveBtn);
  card.append(hearts, message, actions);
  backdrop.appendChild(card);

  let isOpen = false;
  let animTimer = null;

  function replayPleadAnimation() {
    card.classList.remove('is-repleading');
    void card.offsetWidth;
    card.classList.add('is-repleading');
    clearTimeout(animTimer);
    animTimer = setTimeout(() => {
      card.classList.remove('is-repleading');
    }, 480);
  }

  function open() {
    if (isOpen) {
      replayPleadAnimation();
      return;
    }
    isOpen = true;
    backdrop.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('is-open');
    forgiveBtn.focus();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('is-open');
  }

  function onBackdropClick(e) {
    // Clicking outside must NOT dismiss; give a cute gentle nudge instead
    if (e.target === backdrop) {
      replayPleadAnimation();
    }
  }

  function onForgiveClick() {
    close();
    onForgive();
  }

  function onNotForgiveClick() {
    // Repeat the same popup animation and keep both buttons active
    replayPleadAnimation();
  }

  backdrop.addEventListener('click', onBackdropClick);
  forgiveBtn.addEventListener('click', onForgiveClick);
  notForgiveBtn.addEventListener('click', onNotForgiveClick);

  return {
    element: backdrop,
    open,
    close,
    destroy: () => {
      clearTimeout(animTimer);
      backdrop.removeEventListener('click', onBackdropClick);
      forgiveBtn.removeEventListener('click', onForgiveClick);
      notForgiveBtn.removeEventListener('click', onNotForgiveClick);
      backdrop.remove();
    },
  };
}
