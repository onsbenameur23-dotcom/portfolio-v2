(() => {
  'use strict';

  const img = document.querySelector('.personal-sticker');
  if (!img) return;

  const aura = document.querySelector('.sticker-aura');
  const BASE_PATH = 'assets/avatar/';
  const EXT = '.png';

  const GAZE_LABELS = {
    'g-0-0': 'Haut gauche · g-0-0',
    'g-1-0': 'Haut · g-1-0',
    'g-2-0': 'Haut droite · g-2-0',
    'g-0-1': 'Gauche · g-0-1',
    'g-1-1': 'Centre · g-1-1',
    'g-2-1': 'Droite · g-2-1',
    'g-0-2': 'Bas gauche · g-0-2',
    'g-1-2': 'Bas · g-1-2',
    'g-2-2': 'Bas droite · g-2-2',
  };

  const GAZE_VECTORS = {
    'g-0-0': { nx: -0.9, ny: -0.9 },
    'g-1-0': { nx: 0, ny: -0.95 },
    'g-2-0': { nx: 0.9, ny: -0.9 },
    'g-0-1': { nx: -0.95, ny: 0 },
    'g-1-1': { nx: 0, ny: 0 },
    'g-2-1': { nx: 0.95, ny: 0 },
    'g-0-2': { nx: -0.9, ny: 0.9 },
    'g-1-2': { nx: 0, ny: 0.95 },
    'g-2-2': { nx: 0.9, ny: 0.9 },
  };

  // Image absente (bas gauche) : on réutilise « gauche » ; l'inclinaison 3D
  // (GAZE_VECTORS) donne l'impression de regarder vers le bas.
  const FALLBACK_IMAGE = {};
  const srcFor = (code) => `${BASE_PATH}${FALLBACK_IMAGE[code] || code}${EXT}`;

  const tr = (t) => (window.ONS_I18N ? window.ONS_I18N.tr(t) : t);

  const dirLabelEl = document.getElementById('gaze-dir-label');
  const calloutTextEl = document.getElementById('gaze-callout-text');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentCode = 'g-1-1';
  let lockedCode = null;
  let lockTimer = null;
  let lastPointer = null;

  // État lissé pour le suivi 3D fluide
  let targetNx = 0;
  let targetNy = 0;
  let currentNx = 0;
  let currentNy = 0;
  let animRafId = null;

  const preloadGazeImages = () => {
    Object.keys(GAZE_LABELS).forEach((code) => {
      if (code === 'g-1-1' || FALLBACK_IMAGE[code]) return;
      const pre = new Image();
      pre.decoding = 'async';
      pre.src = srcFor(code);
    });
  };

  if ('requestIdleCallback' in window) {
    window.addEventListener('load', () => requestIdleCallback(preloadGazeImages), { once: true });
  } else {
    window.addEventListener('load', () => setTimeout(preloadGazeImages, 200), { once: true });
  }

  document.addEventListener('ons:lang', () => {
    if (dirLabelEl) dirLabelEl.textContent = tr(GAZE_LABELS[currentCode]);
  });

  function applyPoseLoop() {
    if (prefersReducedMotion) {
      animRafId = null;
      return;
    }

    currentNx += (targetNx - currentNx) * 0.22;
    currentNy += (targetNy - currentNy) * 0.22;

    const rotY = currentNx * 14;
    const rotX = -currentNy * 11;
    const moveX = currentNx * 14;
    const moveY = currentNy * 10;

    img.style.transform = `perspective(850px) translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

    if (aura) {
      aura.style.transform = `translate3d(${(moveX * 1.4).toFixed(2)}px, ${(moveY * 1.4).toFixed(2)}px, 0)`;
    }

    if (Math.abs(targetNx - currentNx) > 0.004 || Math.abs(targetNy - currentNy) > 0.004) {
      animRafId = requestAnimationFrame(applyPoseLoop);
    } else {
      animRafId = null;
    }
  }

  function kickPoseLoop(nx, ny) {
    targetNx = Math.max(-1, Math.min(1, nx));
    targetNy = Math.max(-1, Math.min(1, ny));
    if (!animRafId && !prefersReducedMotion) {
      animRafId = requestAnimationFrame(applyPoseLoop);
    }
  }

  function updateGazeImage(code) {
    if (!GAZE_LABELS[code] || code === currentCode) return;
    currentCode = code;
    img.src = srcFor(code);
    if (dirLabelEl) dirLabelEl.textContent = tr(GAZE_LABELS[code]);
  }

  function setGaze(code, message, temporaryMs = 3400) {
    if (!GAZE_LABELS[code]) return;
    updateGazeImage(code);
    if (message && calloutTextEl) calloutTextEl.textContent = tr(message);

    const vec = GAZE_VECTORS[code] || { nx: 0, ny: 0 };
    kickPoseLoop(vec.nx, vec.ny);

    if (!prefersReducedMotion) {
      img.classList.remove('is-looking');
      void img.offsetWidth;
      img.classList.add('is-looking');
    }

    if (temporaryMs > 0) {
      lockedCode = code;
      clearTimeout(lockTimer);
      lockTimer = setTimeout(() => {
        lockedCode = null;
        if (lastPointer) {
          handlePointer(lastPointer.x, lastPointer.y);
        }
      }, temporaryMs);
    }
  }

  function computeGazeAndVector(clientX, clientY) {
    const rect = img.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const dx = clientX - cx;
    const dy = clientY - cy;

    // Normalisation sur la demi-largeur/hauteur de la fenêtre pour une amplitude forte et naturelle
    const maxDistX = Math.max(window.innerWidth * 0.42, rect.width * 0.8);
    const maxDistY = Math.max(window.innerHeight * 0.42, rect.height * 0.8);
    const nx = Math.max(-1, Math.min(1, dx / maxDistX));
    const ny = Math.max(-1, Math.min(1, dy / maxDistY));

    // Zone morte réduite autour du centre de l'avatar
    const deadX = rect.width * 0.1;
    const deadY = rect.height * 0.1;

    let gx = 1;
    let gy = 1;

    if (dx < -deadX) gx = 0;
    else if (dx > deadX) gx = 2;

    if (dy < -deadY) gy = 0;
    else if (dy > deadY) gy = 2;

    return { code: `g-${gx}-${gy}`, nx, ny };
  }

  function handlePointer(x, y) {
    lastPointer = { x, y };
    if (lockedCode) return;
    const { code, nx, ny } = computeGazeAndVector(x, y);
    updateGazeImage(code);
    kickPoseLoop(nx, ny);
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      handlePointer(e.clientX, e.clientY);
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    lastPointer = null;
    if (!lockedCode) {
      updateGazeImage('g-1-1');
      kickPoseLoop(0, 0);
    }
  });

  document.querySelectorAll('.scatter-node').forEach((node) => {
    node.addEventListener('click', () => {
      document.querySelectorAll('.scatter-node').forEach((n) => n.classList.remove('is-active'));
      node.classList.add('is-active');
      setGaze(node.getAttribute('data-gaze'), node.getAttribute('data-focus-text'), 3600);
      const targetSel = node.getAttribute('data-target');
      if (targetSel) {
        const targetEl = document.querySelector(targetSel);
        if (targetEl) {
          setTimeout(() => targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }), 220);
        }
      }
    });
  });

  document.querySelectorAll('.skill-click, .metric-item[data-gaze]').forEach((el) => {
    el.addEventListener('click', () => {
      if (el.classList.contains('skill-click')) {
        document.querySelectorAll('.skill-click').forEach((s) => s.classList.remove('is-selected'));
        el.classList.add('is-selected');
      }
      setGaze(el.getAttribute('data-gaze'), el.getAttribute('data-focus-text'), 3800);
      const targetSel = el.getAttribute('data-target');
      if (targetSel) {
        const targetEl = document.querySelector(targetSel);
        if (targetEl) {
          setTimeout(() => targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' }), 220);
        }
      }
    });
  });

  const cycleOrder = ['g-2-2', 'g-0-0', 'g-2-0', 'g-0-2', 'g-1-1'];
  let cycleIdx = 0;
  img.addEventListener('click', () => {
    const nextCode = cycleOrder[cycleIdx % cycleOrder.length];
    cycleIdx += 1;
    setGaze(nextCode, tr(`Regard orienté : ${GAZE_LABELS[nextCode]}.`), 2800);
  });
})();
