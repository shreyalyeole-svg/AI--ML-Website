/* ═══════════════════════════════════════════════
   AI INTELLIGENCE HUB — main.js
   Tab system · Navbar · Interactions
   ═══════════════════════════════════════════════ */

'use strict';

/* ══════════════════════
   TAB SWITCHING
══════════════════════ */
(function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const sections = document.querySelectorAll('.tab-section');

  function activateTab(target) {
    tabBtns.forEach(b => b.classList.toggle('active', b.dataset.target === target));
    sections.forEach(s => {
      const active = s.id === `tab-${target}`;
      s.classList.toggle('active', active);
      if (active) {
        /* Re-trigger bar animations */
        s.querySelectorAll('.bar-fill').forEach(bar => {
          bar.style.animation = 'none';
          bar.offsetHeight; /* reflow */
          bar.style.animation = '';
        });
        /* Re-trigger scroll reveal in new tab */
        s.querySelectorAll('.reveal').forEach(el => {
          el.classList.remove('visible');
          setTimeout(() => el.classList.add('visible'), 50);
        });
      }
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.target));
  });

  /* Sync nav links with tabs */
  document.querySelectorAll('.nav-link[data-tab]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      activateTab(link.dataset.tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();


/* ══════════════════════
   NAVBAR SCROLL SHADOW
══════════════════════ */
(function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 20
      ? '0 4px 32px rgba(0,0,0,.5)'
      : 'none';
  }, { passive: true });
})();


/* ══════════════════════
   DYNAMIC TYPING EFFECT
   in hero title
══════════════════════ */
(function initTyping() {
  const words = ['Universe', 'Ecosystem', 'Playground', 'Laboratory'];
  const target = document.querySelector('.title-gradient');
  if (!target) return;

  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    if (!deleting) {
      target.textContent = word.slice(0, ++ci);
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      target.textContent = word.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
      }
    }
    setTimeout(type, deleting ? 55 : 90);
  }

  /* Start after a short delay */
  setTimeout(type, 2000);
})();


/* ══════════════════════
   SMOOTH CARD CLICK RIPPLE
══════════════════════ */
(function initRipple() {
  function addRipple(selector) {
    document.querySelectorAll(selector).forEach(card => {
      card.addEventListener('click', e => {
        const rect = card.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        ripple.style.cssText = `
          position:absolute;
          border-radius:50%;
          transform:scale(0);
          animation:rippleAnim .55s ease-out forwards;
          background:rgba(255,255,255,.06);
          width:${size}px;height:${size}px;
          left:${e.clientX - rect.left - size/2}px;
          top:${e.clientY - rect.top - size/2}px;
          pointer-events:none;
          z-index:10;
        `;
        card.appendChild(ripple);
        ripple.addEventListener('animationend', () => ripple.remove());
      });
    });
  }

  /* Add ripple keyframes */
  const style = document.createElement('style');
  style.textContent = `@keyframes rippleAnim { to { transform:scale(2.5); opacity:0; } }`;
  document.head.appendChild(style);

  window.addEventListener('load', () => {
    addRipple('.card');
    addRipple('.arch-card');
    addRipple('.tool-card');
  });
})();


/* ══════════════════════
   GLOWING CURSOR TRAIL
   (subtle purple dots)
══════════════════════ */
(function initCursorTrail() {
  const dots = [];
  const MAX = 8;

  for (let i = 0; i < MAX; i++) {
    const d = document.createElement('div');
    d.style.cssText = `
      position:fixed;pointer-events:none;z-index:9999;
      border-radius:50%;transition:opacity .3s;
      background:rgba(139,92,246,${0.25 - i * 0.025});
      width:${6 - i * .4}px;height:${6 - i * .4}px;
    `;
    document.body.appendChild(d);
    dots.push({ el: d, x: 0, y: 0 });
  }

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  (function moveDots() {
    dots.forEach((dot, i) => {
      const prev = i === 0 ? { x: mx, y: my } : dots[i - 1];
      dot.x += (prev.x - dot.x) * (0.35 - i * 0.025);
      dot.y += (prev.y - dot.y) * (0.35 - i * 0.025);
      dot.el.style.left = `${dot.x - 3}px`;
      dot.el.style.top  = `${dot.y - 3}px`;
    });
    requestAnimationFrame(moveDots);
  })();
})();
