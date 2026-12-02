import { CONFIG } from '../config.js';

const PARTICLE_COUNT = 84;

/**
 * Pre-renders tiny cute particle sprites onto offscreen canvases once
 * so each animation frame only performs fast drawImage blits (60 FPS).
 */
function createSpriteCache(colors) {
  const makeSprite = (size, drawFn) => {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    drawFn(g, size);
    return c;
  };

  // 1. Soft pink mini heart
  const pinkHeart = makeSprite(56, (g, s) => {
    const k = s / 24;
    g.scale(k, k);
    g.fillStyle = colors.softPink;
    g.beginPath();
    g.moveTo(12, 20.5);
    g.bezierCurveTo(12, 20.5, 4.8, 16.1, 2.8, 11.8);
    g.bezierCurveTo(1.4, 8.7, 3.2, 5.2, 6.6, 4.7);
    g.bezierCurveTo(8.6, 4.4, 10.6, 5.4, 12, 7.1);
    g.bezierCurveTo(13.4, 5.4, 15.4, 4.4, 17.4, 4.7);
    g.bezierCurveTo(20.8, 5.2, 22.6, 8.7, 21.2, 11.8);
    g.bezierCurveTo(19.2, 16.1, 12, 20.5, 12, 20.5);
    g.fill();
  });

  // 2. Romantic red mini heart
  const redHeart = makeSprite(52, (g, s) => {
    const k = s / 24;
    g.scale(k, k);
    g.fillStyle = colors.heartRed;
    g.beginPath();
    g.moveTo(12, 20.5);
    g.bezierCurveTo(12, 20.5, 4.8, 16.1, 2.8, 11.8);
    g.bezierCurveTo(1.4, 8.7, 3.2, 5.2, 6.6, 4.7);
    g.bezierCurveTo(8.6, 4.4, 10.6, 5.4, 12, 7.1);
    g.bezierCurveTo(13.4, 5.4, 15.4, 4.4, 17.4, 4.7);
    g.bezierCurveTo(20.8, 5.2, 22.6, 8.7, 21.2, 11.8);
    g.bezierCurveTo(19.2, 16.1, 12, 20.5, 12, 20.5);
    g.fill();
  });

  // 3. Cream / pastel yellow 4-point sparkle
  const sparkle = makeSprite(52, (g, s) => {
    const k = s / 26;
    g.scale(k, k);
    const cx = 13;
    const cy = 13;
    g.fillStyle = colors.cream;
    g.strokeStyle = colors.lavender;
    g.lineWidth = 1.4;
    g.beginPath();
    g.moveTo(cx, 2);
    g.quadraticCurveTo(cx + 1.5, cy - 1.5, 24, cy);
    g.quadraticCurveTo(cx + 1.5, cy + 1.5, cx, 24);
    g.quadraticCurveTo(cx - 1.5, cy + 1.5, 2, cy);
    g.quadraticCurveTo(cx - 1.5, cy - 1.5, cx, 2);
    g.closePath();
    g.fill();
    g.stroke();
  });

  // 4. Tiny lavender daisy blossom
  const flower = makeSprite(60, (g, s) => {
    const k = s / 30;
    g.scale(k, k);
    const cx = 15;
    const cy = 15;
    g.fillStyle = colors.lavender;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      g.beginPath();
      g.arc(cx + Math.cos(a) * 6.2, cy + Math.sin(a) * 6.2, 4.2, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = colors.pastelYellow;
    g.beginPath();
    g.arc(cx, cy, 3.8, 0, Math.PI * 2);
    g.fill();
  });

  // 5. Pastel yellow cute star
  const star = makeSprite(52, (g, s) => {
    const k = s / 24;
    g.scale(k, k);
    g.fillStyle = colors.pastelYellow;
    g.strokeStyle = '#f5d061';
    g.lineWidth = 1.2;
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 9.5 : 4.4;
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const px = 12 + Math.cos(a) * r;
      const py = 12 + Math.sin(a) * r;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.fill();
    g.stroke();
  });

  // 6. Cute pastel sunflower
  const sunflower = makeSprite(64, (g, s) => {
    const k = s / 32;
    g.scale(k, k);
    const cx = 16;
    const cy = 16;

    // Back golden petals
    g.fillStyle = '#fbbf24';
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      g.save();
      g.translate(cx + Math.cos(a) * 8.4, cy + Math.sin(a) * 8.4);
      g.rotate(a);
      g.beginPath();
      g.ellipse(0, 0, 4.6, 2.3, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // Front pastel yellow petals
    g.fillStyle = colors.pastelYellow;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + Math.PI / 10;
      g.save();
      g.translate(cx + Math.cos(a) * 8.0, cy + Math.sin(a) * 8.0);
      g.rotate(a);
      g.beginPath();
      g.ellipse(0, 0, 4.2, 2.1, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // Warm cocoa center
    g.fillStyle = '#7c4d3e';
    g.beginPath();
    g.arc(cx, cy, 5.2, 0, Math.PI * 2);
    g.fill();

    // Soft sunny pollen ring
    g.fillStyle = '#f59e0b';
    g.beginPath();
    g.arc(cx, cy, 2.6, 0, Math.PI * 2);
    g.fill();
  });

  // 7. Soft glowing pastel bokeh orb
  const bokeh = makeSprite(64, (g, s) => {
    const cx = s / 2;
    const grad = g.createRadialGradient(cx, cx, 2, cx, cx, cx);
    grad.addColorStop(0, 'rgba(255, 253, 247, 0.95)');
    grad.addColorStop(0.55, 'rgba(253, 230, 138, 0.6)');
    grad.addColorStop(1, 'rgba(253, 230, 138, 0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(cx, cx, cx, 0, Math.PI * 2);
    g.fill();
  });

  return [pinkHeart, sparkle, flower, sunflower, star, bokeh, pinkHeart, redHeart];
}

export function createCuteParticlesLayer() {
  const canvas = document.createElement('canvas');
  canvas.className = 'cute-particles-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  if (!CONFIG.decorations.enabled) {
    return { element: canvas, destroy: () => { } };
  }

  const ctx = canvas.getContext('2d');
  const sprites = createSpriteCache(CONFIG.decorations.colors);
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionQuery.matches;

  let width = window.innerWidth || 1280;
  let height = window.innerHeight || 800;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let rafId = null;
  let lastTime = 0;
  let destroyed = false;

  // Subtle mouse drift target
  let mouseOffsetX = 0;
  let mouseOffsetY = 0;
  let smoothOffsetX = 0;
  let smoothOffsetY = 0;

  const particles = Array.from({ length: PARTICLE_COUNT }, (_, idx) => {
    const sprite = sprites[idx % sprites.length];
    return {
      sprite,
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(24 + Math.random() * 32),
      vxDrift: (Math.random() - 0.5) * 10,
      swayAmp: 14 + Math.random() * 22,
      swayFreq: 0.75 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      rot: (Math.random() - 0.5) * 0.8,
      rotSpeed: (Math.random() - 0.5) * 0.65,
      scale: 0.52 + Math.random() * 0.68,
      pulseAmp: 0.08 + Math.random() * 0.08,
      pulseFreq: 1.4 + Math.random() * 1.6,
      baseAlpha: 0.45 + Math.random() * 0.43,
      twinkleFreq: 1.3 + Math.random() * 1.7,
      depth: 0.35 + Math.random() * 0.65,
    };
  });

  function resize() {
    width = window.innerWidth || 1280;
    height = window.innerHeight || 800;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reducedMotion) {
      renderFrame(0, 0);
    }
  }

  function renderFrame(dt, nowSec) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    smoothOffsetX += (mouseOffsetX - smoothOffsetX) * 0.06;
    smoothOffsetY += (mouseOffsetY - smoothOffsetY) * 0.06;

    const margin = 38;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.vy * dt;
      p.x += p.vxDrift * dt;
      p.rot += p.rotSpeed * dt;

      if (p.y < -margin) {
        p.y = height + margin;
        p.x = Math.random() * width;
      }
      if (p.x < -margin) p.x = width + margin;
      else if (p.x > width + margin) p.x = -margin;

      const swayX = Math.sin(nowSec * p.swayFreq + p.phase) * p.swayAmp;
      const drawX = p.x + swayX + smoothOffsetX * p.depth;
      const drawY = p.y + smoothOffsetY * p.depth;
      const twinkle = 0.72 + 0.28 * Math.sin(nowSec * p.twinkleFreq + p.phase);
      const pulse = 1 + p.pulseAmp * Math.sin(nowSec * p.pulseFreq + p.phase);

      const size = (p.sprite.width * 0.5) * p.scale * pulse;
      const cos = Math.cos(p.rot);
      const sin = Math.sin(p.rot);

      ctx.globalAlpha = p.baseAlpha * twinkle;
      ctx.setTransform(
        cos * dpr,
        sin * dpr,
        -sin * dpr,
        cos * dpr,
        drawX * dpr,
        drawY * dpr
      );
      ctx.drawImage(p.sprite, -size * 0.5, -size * 0.5, size, size);
    }

    ctx.globalAlpha = 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function loop(timestamp) {
    if (destroyed || document.hidden || reducedMotion) {
      rafId = null;
      return;
    }

    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    renderFrame(dt, timestamp / 1000);
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (destroyed || reducedMotion || document.hidden || rafId !== null) return;
    lastTime = 0;
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function onVisibilityChange() {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  }

  function onMotionChange(e) {
    reducedMotion = e.matches;
    if (reducedMotion) {
      stop();
      renderFrame(0, 0);
    } else {
      start();
    }
  }

  function onPointerMove(e) {
    const nx = e.clientX / (width || 1) - 0.5;
    const ny = e.clientY / (height || 1) - 0.5;
    mouseOffsetX = -nx * 28;
    mouseOffsetY = -ny * 20;
  }

  resize();

  if (reducedMotion) {
    renderFrame(0, 0);
  } else {
    start();
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  motionQuery.addEventListener('change', onMotionChange);

  return {
    element: canvas,
    destroy: () => {
      destroyed = true;
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
      canvas.remove();
    },
  };
}

