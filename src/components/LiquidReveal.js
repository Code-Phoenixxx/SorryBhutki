import { CONFIG } from '../config.js';

const GRID_W = 48;
const GRID_H = 36;
const TOTAL_CELLS = GRID_W * GRID_H;
const BLOB_POINTS = 18;

/**
 * Draws an image onto a 2D canvas matching CSS `object-fit: cover`
 * so top and bottom layers stay perfectly aligned for any photo dimensions.
 */
function drawImageCover(ctx, img, width, height) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = width / height;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) * 0.5;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) * 0.5;
  }

  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
}

/**
 * Traces a smooth closed organic liquid blob around (cx, cy) using
 * multi-harmonic radial modulation + velocity stretch, then erases
 * softly with a radial alpha gradient.
 */
function stampLiquidBlob(ctx, cx, cy, baseRadius, phase, vx, vy, strength = 1) {
  const speed = Math.min(Math.hypot(vx, vy), 32);
  const moveAngle = speed > 0.5 ? Math.atan2(vy, vx) : 0;
  const stretch = 1 + speed * 0.008;
  const squash = 1 / Math.sqrt(stretch);

  const pts = new Array(BLOB_POINTS);
  let maxR = 0;

  for (let i = 0; i < BLOB_POINTS; i++) {
    const theta = (i / BLOB_POINTS) * Math.PI * 2;
    const harmonic =
      1 +
      0.15 * Math.sin(3 * theta + phase) +
      0.09 * Math.cos(5 * theta - phase * 1.3) +
      0.06 * Math.sin(2 * theta + phase * 0.7);
    const r = baseRadius * harmonic;
    if (r > maxR) maxR = r;

    // Local coordinates stretched along cursor motion axis
    const lx = Math.cos(theta) * r;
    const ly = Math.sin(theta) * r;
    const cosA = Math.cos(-moveAngle);
    const sinA = Math.sin(-moveAngle);
    const rx = (lx * cosA - ly * sinA) * stretch;
    const ry = (lx * sinA + ly * cosA) * squash;

    const invCos = Math.cos(moveAngle);
    const invSin = Math.sin(moveAngle);
    pts[i] = {
      x: cx + (rx * invCos - ry * invSin),
      y: cy + (rx * invSin + ry * invCos),
    };
  }

  const grad = ctx.createRadialGradient(cx, cy, maxR * 0.2, cx, cy, maxR * 1.06);
  grad.addColorStop(0, `rgba(0, 0, 0, ${strength})`);
  grad.addColorStop(0.68, `rgba(0, 0, 0, ${0.92 * strength})`);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = grad;
  ctx.beginPath();

  const last = pts[BLOB_POINTS - 1];
  const first = pts[0];
  ctx.moveTo((last.x + first.x) * 0.5, (last.y + first.y) * 0.5);

  for (let i = 0; i < BLOB_POINTS; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % BLOB_POINTS];
    const midX = (curr.x + next.x) * 0.5;
    const midY = (curr.y + next.y) * 0.5;
    ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
  }

  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function createRevealCornerCharm(kind) {
  switch (kind) {
    case 'heart-left':
      return `
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#e11d48" d="M12 20.5s-7.2-4.4-9.2-8.7C1.4 8.7 3.2 5.2 6.6 4.7c2-.3 4 .7 5.4 2.4 1.4-1.7 3.4-2.7 5.4-2.4 3.4.5 5.2 4 3.8 7.1-2 4.3-9.2 8.7-9.2 8.7z"/>
          <ellipse cx="7.4" cy="7.8" rx="1.9" ry="1.1" transform="rotate(-25 7.4 7.8)" fill="rgba(255,255,255,0.45)"/>
        </svg>
      `;
    case 'flower-right': {
      const backPetals = Array.from({ length: 10 }, (_, i) => {
        const deg = i * 36;
        return `<ellipse cx="16" cy="5.6" rx="2.3" ry="4.7" fill="#fbbf24" transform="rotate(${deg} 16 16)"/>`;
      }).join('');
      const frontPetals = Array.from({ length: 10 }, (_, i) => {
        const deg = i * 36 + 18;
        return `<ellipse cx="16" cy="6.1" rx="2.1" ry="4.2" fill="#fde68a" transform="rotate(${deg} 16 16)"/>`;
      }).join('');
      return `
        <svg width="35" height="35" viewBox="0 0 32 32" aria-hidden="true">
          ${backPetals}
          ${frontPetals}
          <circle cx="16" cy="16" r="5.2" fill="#7c4d3e"/>
          <circle cx="16" cy="16" r="2.5" fill="#f59e0b"/>
        </svg>
      `;
    }
    case 'flower-bottom':
      return `
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="7" r="5.2" fill="#ffb3cc"/>
          <circle cx="24.5" cy="13.2" r="5.2" fill="#ffb3cc"/>
          <circle cx="21.2" cy="23" r="5.2" fill="#ffb3cc"/>
          <circle cx="10.8" cy="23" r="5.2" fill="#ffb3cc"/>
          <circle cx="7.5" cy="13.2" r="5.2" fill="#ffb3cc"/>
          <circle cx="16" cy="16" r="4.6" fill="#fff5c0"/>
        </svg>
      `;
    case 'sparkle-bottom':
    default:
      return `
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#fffdf7" stroke="#f5d061" stroke-width="1.3" d="M12 2l2.1 7.9L22 12l-7.9 2.1L12 22l-2.1-7.9L2 12l7.9-2.1z"/>
        </svg>
      `;
  }
}

export function createLiquidRevealPage({ onForgive, onNotForgive }) {
  const threshold = CONFIG.revealPage.revealThreshold;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const section = document.createElement('section');
  section.className = 'page-stage';
  section.setAttribute('aria-label', 'Uncover our memory');

  const stage = document.createElement('div');
  stage.className = 'reveal-stage';

  const hint = document.createElement('p');
  hint.className = 'reveal-hint';
  hint.textContent = CONFIG.revealPage.brushHint;

  const frame = document.createElement('div');
  frame.className = 'reveal-frame';

  const charmTL = document.createElement('div');
  charmTL.className = 'reveal-corner-charm reveal-corner-charm--tl';
  charmTL.innerHTML = createRevealCornerCharm('heart-left');

  const charmTR = document.createElement('div');
  charmTR.className = 'reveal-corner-charm reveal-corner-charm--tr';
  charmTR.innerHTML = createRevealCornerCharm('flower-right');

  const charmBL = document.createElement('div');
  charmBL.className = 'reveal-corner-charm reveal-corner-charm--bl';
  charmBL.innerHTML = createRevealCornerCharm('flower-bottom');

  const charmBR = document.createElement('div');
  charmBR.className = 'reveal-corner-charm reveal-corner-charm--br';
  charmBR.innerHTML = createRevealCornerCharm('sparkle-bottom');

  const viewport = document.createElement('div');
  viewport.className = 'reveal-viewport';

  // Bottom photograph (hidden initially, revealed by erasing top canvas)
  const bottomImg = document.createElement('img');
  bottomImg.className = 'reveal-bottom-img';
  bottomImg.src = CONFIG.images.revealBottomPhoto;
  bottomImg.alt = CONFIG.images.revealBottomPhotoAlt;
  bottomImg.decoding = 'async';
  bottomImg.style.opacity = '0';

  // Top canvas holding the top photograph
  const canvas = document.createElement('canvas');
  canvas.className = 'reveal-top-canvas';

  // Lightweight GPU-composited liquid droplet cursor halo
  const cursorHalo = document.createElement('div');
  cursorHalo.className = 'liquid-cursor-indicator';
  cursorHalo.setAttribute('aria-hidden', 'true');
  cursorHalo.innerHTML = `
    <svg viewBox="0 0 64 64">
      <path
        d="M32 6 C46 5 57 17 57 31 C57 46 44 58 30 57 C16 56 6 45 7 31 C8 17 18 7 32 6 Z"
        fill="rgba(255, 245, 192, 0.22)"
        stroke="rgba(255, 253, 247, 0.85)"
        stroke-width="2"
      />
    </svg>
  `;

  viewport.append(bottomImg, canvas, cursorHalo);
  frame.append(charmTL, charmTR, charmBL, charmBR, viewport);

  // Delayed apology text and two buttons underneath
  const apologyArea = document.createElement('div');
  apologyArea.className = 'reveal-apology-area';

  const apologyLine = document.createElement('p');
  apologyLine.className = 'reveal-apology-line';
  apologyLine.textContent = CONFIG.revealPage.apologyText;

  const actions = document.createElement('div');
  actions.className = 'reveal-actions';

  const forgiveBtn = document.createElement('button');
  forgiveBtn.type = 'button';
  forgiveBtn.className = 'btn btn-primary';
  forgiveBtn.textContent = CONFIG.revealPage.forgiveButtonText;

  const notForgiveBtn = document.createElement('button');
  notForgiveBtn.type = 'button';
  notForgiveBtn.className = 'btn btn-soft';
  notForgiveBtn.textContent = CONFIG.revealPage.notForgiveButtonText;

  actions.append(forgiveBtn, notForgiveBtn);
  apologyArea.append(apologyLine, actions);

  stage.append(hint, frame, apologyArea);
  section.appendChild(stage);

  // State for reveal tracking & smooth 60fps painting
  const coverageGrid = new Uint8Array(TOTAL_CELLS);
  let coveredCount = 0;
  let hasStartedBrushing = false;
  let hasTriggeredReveal = false;
  let canvasReady = false;
  let logicalW = 700;
  let logicalH = 525;
  let dpr = 1;
  let phase = 0.4;
  let lastPt = null;
  let pendingPoint = null;
  let rafId = null;
  let activeDroplets = [];

  const ctx = canvas.getContext('2d');

  // Preload top image and draw onto canvas
  const topImg = new Image();
  topImg.decoding = 'async';
  topImg.onload = () => {
    logicalW = viewport.clientWidth || 700;
    logicalH = viewport.clientHeight || 525;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(logicalW * dpr);
    canvas.height = Math.round(logicalH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawImageCover(ctx, topImg, logicalW, logicalH);
    bottomImg.style.opacity = '1';
    canvasReady = true;
  };
  topImg.src = CONFIG.images.revealTopPhoto;

  function markCoverage(cx, cy, radius) {
    const nx = cx / logicalW;
    const ny = cy / logicalH;
    const rx = (radius * 0.85) / logicalW;
    const ry = (radius * 0.85) / logicalH;

    const minGX = Math.max(0, Math.floor((nx - rx) * GRID_W));
    const maxGX = Math.min(GRID_W - 1, Math.floor((nx + rx) * GRID_W));
    const minGY = Math.max(0, Math.floor((ny - ry) * GRID_H));
    const maxGY = Math.min(GRID_H - 1, Math.floor((ny + ry) * GRID_H));

    for (let gy = minGY; gy <= maxGY; gy++) {
      const cyNorm = (gy + 0.5) / GRID_H;
      const dy = (cyNorm - ny) / ry;
      for (let gx = minGX; gx <= maxGX; gx++) {
        const idx = gy * GRID_W + gx;
        if (coverageGrid[idx] === 1) continue;
        const cxNorm = (gx + 0.5) / GRID_W;
        const dx = (cxNorm - nx) / rx;
        if (dx * dx + dy * dy <= 1) {
          coverageGrid[idx] = 1;
          coveredCount++;
        }
      }
    }

    if (!hasTriggeredReveal && coveredCount / TOTAL_CELLS >= threshold) {
      hasTriggeredReveal = true;
      hint.classList.add('is-faded');
      apologyArea.classList.add('is-revealed');
    }
  }

  function processBrushMove(x, y) {
    if (!canvasReady) return;

    if (!hasStartedBrushing) {
      hasStartedBrushing = true;
      hint.classList.add('is-faded');
    }

    const baseRadius = Math.max(42, logicalW * 0.068);

    if (!lastPt) {
      phase += 0.35;
      stampLiquidBlob(ctx, x, y, baseRadius, phase, 0, 0, 1);
      markCoverage(x, y, baseRadius);
      lastPt = { x, y };
      return;
    }

    const dx = x - lastPt.x;
    const dy = y - lastPt.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 2) return;

    const stepSize = 11;
    const steps = Math.min(Math.ceil(dist / stepSize), 18);

    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const ix = lastPt.x + dx * t;
      const iy = lastPt.y + dy * t;
      phase += 0.22;
      stampLiquidBlob(ctx, ix, iy, baseRadius, phase, dx, dy, 1);
      markCoverage(ix, iy, baseRadius);
    }

    // Spawn occasional tiny liquid edge droplet for organic fluid bloom
    if (!reducedMotion && activeDroplets.length < 10 && Math.random() < 0.32) {
      const angle = Math.random() * Math.PI * 2;
      const offset = baseRadius * (0.62 + Math.random() * 0.32);
      activeDroplets.push({
        x: x + Math.cos(angle) * offset,
        y: y + Math.sin(angle) * offset,
        r: 10 + Math.random() * 10,
        maxR: 18 + Math.random() * 14,
        phase: phase + Math.random() * 3,
        life: 0,
      });
    }

    lastPt = { x, y };
  }

  function tick() {
    rafId = null;

    if (pendingPoint) {
      processBrushMove(pendingPoint.x, pendingPoint.y);
      pendingPoint = null;
    }

    if (activeDroplets.length > 0 && canvasReady) {
      const remaining = [];
      for (let i = 0; i < activeDroplets.length; i++) {
        const d = activeDroplets[i];
        d.life += 0.14;
        const currR = d.r + (d.maxR - d.r) * Math.min(d.life, 1);
        stampLiquidBlob(ctx, d.x, d.y, currR, d.phase + d.life, 0, 0, 0.55);
        markCoverage(d.x, d.y, currR * 0.75);
        if (d.life < 1) {
          remaining.push(d);
        }
      }
      activeDroplets = remaining;
    }

    if (pendingPoint || activeDroplets.length > 0) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function scheduleTick() {
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function toViewportCoords(clientX, clientY) {
    const rect = viewport.getBoundingClientRect();
    const scaleX = logicalW / (rect.width || logicalW);
    const scaleY = logicalH / (rect.height || logicalH);
    const rawX = clientX - rect.left;
    const rawY = clientY - rect.top;
    return {
      cssX: rawX,
      cssY: rawY,
      x: rawX * scaleX,
      y: rawY * scaleY,
    };
  }

  function onPointerEnter(e) {
    const pt = toViewportCoords(e.clientX, e.clientY);
    lastPt = null;
    cursorHalo.style.transform = `translate3d(${pt.cssX}px, ${pt.cssY}px, 0)`;
    cursorHalo.classList.add('is-visible');
    pendingPoint = { x: pt.x, y: pt.y };
    scheduleTick();
  }

  function onPointerMove(e) {
    const pt = toViewportCoords(e.clientX, e.clientY);
    cursorHalo.style.transform = `translate3d(${pt.cssX}px, ${pt.cssY}px, 0)`;
    cursorHalo.classList.add('is-visible');
    pendingPoint = { x: pt.x, y: pt.y };
    scheduleTick();
  }

  function onPointerLeave() {
    lastPt = null;
    cursorHalo.classList.remove('is-visible');
  }

  function handleForgiveClick() {
    onForgive();
  }

  function handleNotForgiveClick() {
    onNotForgive();
  }

  viewport.addEventListener('pointerenter', onPointerEnter);
  viewport.addEventListener('pointermove', onPointerMove);
  viewport.addEventListener('pointerleave', onPointerLeave);
  forgiveBtn.addEventListener('click', handleForgiveClick);
  notForgiveBtn.addEventListener('click', handleNotForgiveClick);

  return {
    element: section,
    destroy: () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      viewport.removeEventListener('pointerenter', onPointerEnter);
      viewport.removeEventListener('pointermove', onPointerMove);
      viewport.removeEventListener('pointerleave', onPointerLeave);
      forgiveBtn.removeEventListener('click', handleForgiveClick);
      notForgiveBtn.removeEventListener('click', handleNotForgiveClick);
    },
  };
}
