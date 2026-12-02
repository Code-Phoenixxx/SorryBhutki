import './styles/tokens.css';
import './styles/global.css';
import './styles/pages.css';

import { createDecorationsLayer } from './components/Decorations.js';
import { createCuteParticlesLayer } from './components/CuteParticles.js';
import { createHeartLockPage } from './components/HeartLock.js';
import { createPictureFramePage } from './components/PictureFrame.js';
import { createLiquidRevealPage } from './components/LiquidReveal.js';
import { createPleaseModal } from './components/PleaseModal.js';
import { createOutroPage } from './components/OutroPage.js';

const app = document.getElementById('app');

// Mount lightweight ambient floating decorations & animated cute particles once across all pages
const decorations = createDecorationsLayer();
const particles = createCuteParticlesLayer();
document.body.prepend(decorations.element);
document.body.prepend(particles.element);

// Flow-gated state: strictly follows Page 1 -> Page 2 -> Page 3 -> Page 4
let currentRoute = 'lock';
let unlocked = false;
let forgiven = false;
let currentPage = null;
let transitionTimer = null;

const pleaseModal = createPleaseModal({
  onForgive: () => {
    forgiven = true;
    navigateTo('outro');
  },
});
document.body.appendChild(pleaseModal.element);

function buildPage(route) {
  switch (route) {
    case 'lock':
      return createHeartLockPage({
        onUnlock: () => {
          unlocked = true;
          navigateTo('frame');
        },
      });
    case 'frame':
      if (!unlocked) return buildPage('lock');
      return createPictureFramePage({
        onContinue: () => {
          navigateTo('reveal');
        },
      });
    case 'reveal':
      if (!unlocked) return buildPage('lock');
      return createLiquidRevealPage({
        onForgive: () => {
          forgiven = true;
          navigateTo('outro');
        },
        onNotForgive: () => {
          pleaseModal.open();
        },
      });
    case 'outro':
      if (!unlocked || !forgiven) return buildPage('lock');
      return createOutroPage();
    default:
      return buildPage('lock');
  }
}

function mountPage(route) {
  currentRoute = route;
  const nextPage = buildPage(route);
  currentPage = nextPage;
  app.appendChild(nextPage.element);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      nextPage.element.classList.add('is-active');
    });
  });
}

function navigateTo(nextRoute) {
  if (nextRoute === currentRoute) return;
  if ((nextRoute === 'frame' || nextRoute === 'reveal') && !unlocked) return;
  if (nextRoute === 'outro' && (!unlocked || !forgiven)) return;

  clearTimeout(transitionTimer);

  if (currentPage) {
    const outgoing = currentPage;
    outgoing.element.classList.remove('is-active');
    outgoing.element.classList.add('is-leaving');

    transitionTimer = setTimeout(() => {
      outgoing.destroy();
      outgoing.element.remove();
      mountPage(nextRoute);
    }, 340);
  } else {
    mountPage(nextRoute);
  }
}

mountPage('lock');
