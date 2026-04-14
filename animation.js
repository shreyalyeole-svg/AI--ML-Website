/* ═══════════════════════════════════════════════
   AI INTELLIGENCE HUB — animation.js
   Particle system · Counter · Neural Net · Tilt
   ═══════════════════════════════════════════════ */

'use strict';

/* ══════════════════════
   1. PARTICLE BACKGROUND
══════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animId;
  const COLORS = ['#8B5CF6', '#3B82F6', '#14B8A6', '#F59E0B', '#EC4899'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(80, Math.floor(W * H / 18000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x:  Math.random() * W,
        y:  Math.random() * H,
        vx: (Math.random() - .5) * .35,
        vy: (Math.random() - .5) * .35,
        r:  Math.random() * 1.5 + .4,
        c:  COLORS[Math.floor(Math.random() * COLORS.length)],
        o:  Math.random() * .5 + .3,
      });
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);

    /* draw connections */
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(139,92,246,${(1 - d / 130) * .13})`;
          ctx.lineWidth = .5;
          ctx.stroke();
        }
      }
    }

    /* draw dots */
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c + Math.round(p.o * 255).toString(16).padStart(2, '0');
      ctx.fill();
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    animId = requestAnimationFrame(drawFrame);
  }

  window.addEventListener('resize', () => { resize(); createParticles(); });
  resize();
  createParticles();
  drawFrame();
})();


/* ══════════════════════
   2. COUNTER ANIMATION
══════════════════════ */
(function initCounters() {
  const els = document.querySelectorAll('.stat-val[data-target]');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let current = 0;
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        /* ease-out-expo */
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        current = Math.round(ease * target);
        el.textContent = current;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: .3 });

  els.forEach(el => observer.observe(el));
})();


/* ══════════════════════
   3. NEURAL NETWORK CANVAS
   (drawn inside #tab-viz if present)
══════════════════════ */
function drawNeuralNet(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let running = true;

  const LAYERS = [4, 6, 6, 4, 3];
  const LAYER_COLORS = ['#3B82F6', '#8B5CF6', '#8B5CF6', '#8B5CF6', '#14B8A6'];
  const NODE_R = 9;
  const H = 200;

  function getLayout(W) {
    return LAYERS.map((_, i) => W * .08 + i * (W * .84 / (LAYERS.length - 1)));
  }

  function draw() {
    if (!running) return;
    const W = canvas.offsetWidth || 600;
    canvas.width  = W;
    canvas.height = H;

    const lx = getLayout(W);
    const t  = performance.now() / 1000;

    ctx.clearRect(0, 0, W, H);

    /* connections */
    LAYERS.forEach((nCount, li) => {
      if (li >= LAYERS.length - 1) return;
      const nextCount = LAYERS[li + 1];
      for (let ni = 0; ni < nCount; ni++) {
        const ny = H / 2 + (ni - (nCount - 1) / 2) * 30;
        for (let nni = 0; nni < nextCount; nni++) {
          const nny = H / 2 + (nni - (nextCount - 1) / 2) * 30;
          const pulse = .06 + .04 * Math.sin(t * 1.5 + ni + nni + li);
          ctx.beginPath();
          ctx.moveTo(lx[li], ny);
          ctx.lineTo(lx[li + 1], nny);
          ctx.strokeStyle = `rgba(139,92,246,${pulse})`;
          ctx.lineWidth = .8;
          ctx.stroke();
        }
      }
    });

    /* nodes */
    LAYERS.forEach((nCount, li) => {
      for (let ni = 0; ni < nCount; ni++) {
        const ny = H / 2 + (ni - (nCount - 1) / 2) * 30;
        const pulse = .65 + .35 * Math.sin(t * 2.2 + li * 1.5 + ni);
        const alpha = Math.round((pulse * 180 + 60)).toString(16).padStart(2, '0');

        /* glow */
        ctx.beginPath();
        ctx.arc(lx[li], ny, NODE_R + 4, 0, Math.PI * 2);
        ctx.fillStyle = LAYER_COLORS[li] + '22';
        ctx.fill();

        /* fill */
        ctx.beginPath();
        ctx.arc(lx[li], ny, NODE_R, 0, Math.PI * 2);
        ctx.fillStyle = LAYER_COLORS[li] + alpha;
        ctx.fill();

        /* border */
        ctx.beginPath();
        ctx.arc(lx[li], ny, NODE_R, 0, Math.PI * 2);
        ctx.strokeStyle = LAYER_COLORS[li];
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    });

    /* layer labels */
    const labels = ['Input', 'Hidden 1', 'Hidden 2', 'Hidden 3', 'Output'];
    LAYERS.forEach((_, li) => {
      ctx.fillStyle = 'rgba(148,163,184,.6)';
      ctx.font = '500 9px "JetBrains Mono",monospace';
      ctx.textAlign = 'center';
      ctx.fillText(labels[li], lx[li], H - 4);
    });

    requestAnimationFrame(draw);
  }

  draw();

  return () => { running = false; };
}


/* ══════════════════════
   4. 3D TILT ON CARDS
══════════════════════ */
(function initTilt() {
  const MAX_TILT = 10; /* degrees */

  function addTilt(selector) {
    document.querySelectorAll(selector).forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const cx = rect.left + rect.width  / 2;
        const cy = rect.top  + rect.height / 2;
        const dx = (e.clientX - cx) / (rect.width  / 2);
        const dy = (e.clientY - cy) / (rect.height / 2);
        const tx = -dy * MAX_TILT;
        const ty =  dx * MAX_TILT;
        card.style.transform = `perspective(900px) rotateX(${tx}deg) rotateY(${ty}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform .4s cubic-bezier(.34,1.56,.64,1)';
        setTimeout(() => card.style.transition = '', 400);
      });
    });
  }

  /* Run after DOM settles */
  window.addEventListener('load', () => {
    addTilt('.card');
    addTilt('.arch-card');
    addTilt('.tool-card');
    addTilt('.rm-card');
  });
})();


/* ══════════════════════
   5. SCROLL REVEAL
══════════════════════ */
(function initScrollReveal() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(28px); transition: opacity .55s ease, transform .55s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(style);

  function markReveal() {
    document.querySelectorAll('.card, .arch-card, .tool-card, .pipe-item, .rm-step, .bars-card').forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 6) * 60}ms`;
    });
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: .12 });

  window.addEventListener('load', () => {
    markReveal();
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  });
})();


/* ══════════════════════
   6. CUBE HOVER PAUSE
══════════════════════ */
(function initCubeHover() {
  const cube = document.querySelector('.cube');
  if (!cube) return;
  cube.addEventListener('mouseenter', () => cube.style.animationPlayState = 'paused');
  cube.addEventListener('mouseleave', () => cube.style.animationPlayState = 'running');
})();
