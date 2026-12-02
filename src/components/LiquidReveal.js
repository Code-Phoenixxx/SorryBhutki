import { CONFIG } from '../config.js';

const GRID_W = 48;
const GRID_H = 36;
const TOTAL_CELLS = GRID_W * GRID_H;
const BLOB_POINTS = 20;
const MAX_TRAIL_BLOBS = 24;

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
 * multi-harmonic radial modulation + velocity stretch, then punches a soft
 * feathered window using `destination-out`.
 */
function punchLiquidBlob(ctx, cx, cy, baseRadius, phase, vx, vy, alpha = 1) {
  if (baseRadius <= 1 || alpha <= 0.01) return;

  const speed = Math.min(Math.hypot(vx, vy), 34);
  const moveAngle = speed > 0.4 ? Math.atan2(vy, vx) : 0;
  const stretch = 1 + speed * 0.011;
  const squash = 1 / Math.sqrt(stretch);

  const pts = new Array(BLOB_POINTS);
  let maxR = 0;

  for (let i = 0; i < BLOB_POINTS; i++) {
    const theta = (i / BLOB_POINTS) * Math.PI * 2;
    const harmonic =
      1 +
      0.16 * Math.sin(3 * theta + phase) +
      0.1 * Math.cos(5 * theta - phase * 1.25) +
      0.07 * Math.sin(2 * theta + phase * 0.7);
    const r = baseRadius * harmonic;
    if (r > maxR) maxR = r;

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

  const grad = ctx.createRadialGradient(cx, cy, maxR * 0.16, cx, cy, maxR * 1.06);
  grad.addColorStop(0, `rgba(0, 0, 0, ${alpha})`);
  grad.addColorStop(0.64, `rgba(0, 0, 0, ${0.9 * alpha})`);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.beginPath();

  const last = pts[BLOB_POINTS - 1];
  const first = pts[0];
  ctx.moveTo((last.x + first.x) * 0.5, (last.y + first.y) * 0.5);

  for (let i = 0; i < BLOB_POINTS; i++) {
    const curr = pts[i];
    const next = pts[(i + 1) % BLOB_POINTS];
    ctx.quadraticCurveTo(curr.x, curr.y, (curr.x + next.x) * 0.5, (curr.y + next.y) * 0.5);
  }

  ctx.closePath();
  ctx.fill();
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

  // Bottom photograph (hidden beneath top photo canvas when cursor moves away)
  const bottomImg = document.createElement('img');
  bottomImg.className = 'reveal-bottom-img';
  bottomImg.src = CONFIG.images.revealBottomPhoto;
  bottomImg.alt = CONFIG.images.revealBottomPhotoAlt;
  bottomImg.decoding = 'async';
  bottomImg.style.opacity = '0';

  // Top canvas displaying the top photograph with live ephemeral liquid cursor cutouts
  const canvas = document.createElement('canvas');
  canvas.className = 'reveal-top-canvas';

  // Offscreen cached top image buffer so restoring untouched areas takes a single blit
  const topBuffer = document.createElement('canvas');
  const topBufferCtx = topBuffer.getContext('2d');

  // Lightweight GPU-transformed liquid cursor halo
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

  // Ephemeral liquid cursor & exploration state
  const exploredGrid = new Uint8Array(TOTAL_CELLS);
  let exploredCount = 0;
  let hasStartedExploring = false;
  let hasTriggeredReveal = false;
  let canvasReady = false;
  let destroyed = false;

  let logicalW = 820;
  let logicalH = 615;
  let dpr = 1;

  let pointerInside = false;
  let cursorPresence = 0;
  let targetX = 0;
  let targetY = 0;
  let smoothX = 0;
  let smoothY = 0;
  let velX = 0;
  let velY = 0;
  let lastTrailX = null;
  let lastTrailY = null;
  let wobblePhase = 0.4;
  let lastFrameTime = 0;
  let rafId = null;

  let trailBlobs = [];

  const ctx = canvas.getContext('2d');

  const topImg = new Image();
  topImg.decoding = 'async';
  topImg.onload = () => {
    if (destroyed) return;
    logicalW = viewport.clientWidth || 820;
    logicalH = viewport.clientHeight || 615;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const bufW = Math.round(logicalW * dpr);
    const bufH = Math.round(logicalH * dpr);
    canvas.width = bufW;
    canvas.height = bufH;
    topBuffer.width = bufW;
    topBuffer.height = bufH;

    topBufferCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawImageCover(topBufferCtx, topImg, logicalW, logicalH);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(topBuffer, 0, 0);
    bottomImg.style.opacity = '1';
    canvasReady = true;
  };
  topImg.src = CONFIG.images.revealTopPhoto;

  function getBaseRadius() {
    return Math.max(82, logicalW * 0.145);
  }

  function markExploration(cx, cy, radius) {
    if (hasTriggeredReveal) return;
    const nx = cx / logicalW;
    const ny = cy / logicalH;
    const rx = (radius * 0.9) / logicalW;
    const ry = (radius * 0.9) / logicalH;

    const minGX = Math.max(0, Math.floor((nx - rx) * GRID_W));
    const maxGX = Math.min(GRID_W - 1, Math.floor((nx + rx) * GRID_W));
    const minGY = Math.max(0, Math.floor((ny - ry) * GRID_H));
    const maxGY = Math.min(GRID_H - 1, Math.floor((ny + ry) * GRID_H));

    for (let gy = minGY; gy <= maxGY; gy++) {
      const cyNorm = (gy + 0.5) / GRID_H;
      const dy = (cyNorm - ny) / ry;
      for (let gx = minGX; gx <= maxGX; gx++) {
        const idx = gy * GRID_W + gx;
        if (exploredGrid[idx] === 1) continue;
        const cxNorm = (gx + 0.5) / GRID_W;
        const dx = (cxNorm - nx) / rx;
        if (dx * dx + dy * dy <= 1) {
          exploredGrid[idx] = 1;
          exploredCount++;
        }
      }
    }

    if (exploredCount / TOTAL_CELLS >= threshold) {
      hasTriggeredReveal = true;
      hint.classList.add('is-faded');
      apologyArea.classList.add('is-revealed');
    }
  }

  function renderCleanTop() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(topBuffer, 0, 0);
  }

  function renderFrame(dt) {
    if (!canvasReady) return;

    const presenceTarget = pointerInside ? 1 : 0;
    const presenceRate = pointerInside ? 12 : 5.5;
    cursorPresence += (presenceTarget - cursorPresence) * Math.min(1, dt * presenceRate);
    if (!pointerInside && cursorPresence < 0.01) cursorPresence = 0;

    const prevX = smoothX;
    const prevY = smoothY;
    smoothX += (targetX - smoothX) * Math.min(1, dt * 18);
    smoothY += (targetY - smoothY) * Math.min(1, dt * 18);
    velX = (smoothX - prevX) * 0.7;
    velY = (smoothY - prevY) * 0.7;

    wobblePhase += dt * 3.1;

    if (trailBlobs.length > 0) {
      const nextTrails = [];
      for (let i = 0; i < trailBlobs.length; i++) {
        const b = trailBlobs[i];
        b.life -= dt * 1.45;
        if (b.life > 0.02) {
          nextTrails.push(b);
        }
      }
      trailBlobs = nextTrails;
    }

    renderCleanTop();

    const active = cursorPresence > 0.01 || trailBlobs.length > 0;
    if (!active) return;

    const baseRadius = getBaseRadius();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';

    for (let i = 0; i < trailBlobs.length; i++) {
      const b = trailBlobs[i];
      const eased = b.life * b.life;
      punchLiquidBlob(
        ctx,
        b.x,
        b.y,
        b.r * (0.28 + 0.72 * eased),
        b.phase + (1 - b.life) * 1.8,
        b.vx * eased,
        b.vy * eased,
        eased * 0.92
      );
    }

    if (cursorPresence > 0.01) {
      const easedPresence = cursorPresence * (2 - cursorPresence);
      punchLiquidBlob(
        ctx,
        smoothX,
        smoothY,
        baseRadius * easedPresence,
        wobblePhase,
        velX,
        velY,
        easedPresence
      );
    }

    ctx.globalCompositeOperation = 'source-over';
  }

  function tick(timestamp) {
    rafId = null;
    if (destroyed) return;

    if (!lastFrameTime) lastFrameTime = timestamp;
    const dt = Math.min((timestamp - lastFrameTime) / 1000, 0.05);
    lastFrameTime = timestamp;

    renderFrame(dt);

    const stillActive = pointerInside || cursorPresence > 0.01 || trailBlobs.length > 0;
    if (stillActive && !reducedMotion) {
      rafId = requestAnimationFrame(tick);
    } else {
      lastFrameTime = 0;
      if (!pointerInside) {
        renderCleanTop();
      }
    }
  }

  function ensureRunning() {
    if (reducedMotion || rafId !== null) return;
    lastFrameTime = 0;
    rafId = requestAnimationFrame(tick);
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

  function spawnTrailPoints(fromX, fromY, toX, toY, dx, dy) {
    if (reducedMotion) return;
    const baseRadius = getBaseRadius();
    const dist = Math.hypot(toX - fromX, toY - fromY);
    const steps = Math.min(Math.max(1, Math.ceil(dist / 30)), 6);

    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      if (trailBlobs.length >= MAX_TRAIL_BLOBS) {
        trailBlobs.shift();
      }
      trailBlobs.push({
        x: fromX + (toX - fromX) * t,
        y: fromY + (toY - fromY) * t,
        r: baseRadius * (0.72 + Math.random() * 0.22),
        vx: dx * 0.35,
        vy: dy * 0.35,
        phase: wobblePhase + s * 0.45,
        life: 1,
      });
    }
  }

  function onPointerEnter(e) {
    const pt = toViewportCoords(e.clientX, e.clientY);
    pointerInside = true;
    targetX = pt.x;
    targetY = pt.y;
    smoothX = pt.x;
    smoothY = pt.y;
    lastTrailX = pt.x;
    lastTrailY = pt.y;

    cursorHalo.style.transform = `translate3d(${pt.cssX}px, ${pt.cssY}px, 0)`;
    cursorHalo.classList.add('is-visible');

    if (reducedMotion && canvasReady) {
      const baseRadius = getBaseRadius();
      renderCleanTop();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      punchLiquidBlob(ctx, pt.x, pt.y, baseRadius, wobblePhase, 0, 0, 1);
      ctx.globalCompositeOperation = 'source-over';
      markExploration(pt.x, pt.y, baseRadius);
    } else {
      ensureRunning();
    }
  }

  function onPointerMove(e) {
    const pt = toViewportCoords(e.clientX, e.clientY);
    pointerInside = true;

    if (!hasStartedExploring) {
      hasStartedExploring = true;
      hint.classList.add('is-faded');
    }

    const fromX = lastTrailX ?? pt.x;
    const fromY = lastTrailY ?? pt.y;
    const dx = pt.x - fromX;
    const dy = pt.y - fromY;
    const dist = Math.hypot(dx, dy);

    targetX = pt.x;
    targetY = pt.y;

    cursorHalo.style.transform = `translate3d(${pt.cssX}px, ${pt.cssY}px, 0)`;
    cursorHalo.classList.add('is-visible');

    const baseRadius = getBaseRadius();
    markExploration(pt.x, pt.y, baseRadius);

    if (reducedMotion) {
      if (canvasReady) {
        renderCleanTop();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = 'destination-out';
        punchLiquidBlob(ctx, pt.x, pt.y, baseRadius, wobblePhase, dx, dy, 1);
        ctx.globalCompositeOperation = 'source-over';
      }
      return;
    }

    if (dist >= 16) {
      spawnTrailPoints(fromX, fromY, pt.x, pt.y, dx, dy);
      lastTrailX = pt.x;
      lastTrailY = pt.y;
    }

    ensureRunning();
  }

  function onPointerLeave() {
    pointerInside = false;
    lastTrailX = null;
    lastTrailY = null;
    cursorHalo.classList.remove('is-visible');

    if (reducedMotion && canvasReady) {
      trailBlobs = [];
      cursorPresence = 0;
      renderCleanTop();
    } else {
      ensureRunning();
    }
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
      destroyed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      viewport.removeEventListener('pointerenter', onPointerEnter);
      viewport.removeEventListener('pointermove', onPointerMove);
      viewport.removeEventListener('pointerleave', onPointerLeave);
      forgiveBtn.removeEventListener('click', handleForgiveClick);
      notForgiveBtn.removeEventListener('click', handleNotForgiveClick);
    },
  };
}
