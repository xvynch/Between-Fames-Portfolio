/* =========================================================
   BETWEEN FRAMES — script.js  (vanilla JavaScript, no libraries)

   Slides:  0 = Home (cover)   1 = Culture   2 = Music   3 = Panabo
            4 = Personal Reflections   5 = References   6 = Profile
   Everything that changes the slide goes through go(index).
   The page itself never scrolls.
   ========================================================= */
(() => {
  'use strict';

  const CHAPTERS = 3;                       // academic chapter slides (1..3) — they own the dock cards
  const LAST     = 6;                       // last slide (4 = Reflections, 5 = References, 6 = Profile)

  const stage     = document.getElementById('stage');
  const slides    = Array.from(document.querySelectorAll('.slide'));
  const cards     = Array.from(document.querySelectorAll('.chapter-card'));
  const dots      = Array.from(document.querySelectorAll('.dot'));
  const navLinks  = Array.from(document.querySelectorAll('.nav-link[data-go]'));
  const main      = document.getElementById('main');

  let current = 0;

  /* ---------- Slide navigation ---------- */
  function go(index) {
    index = Math.max(0, Math.min(LAST, Number(index) || 0));
    current = index;

    slides.forEach((slide, n) => {
      slide.dataset.pos = n === index ? 'current' : (n < index ? 'before' : 'after');
      slide.setAttribute('aria-hidden', String(n !== index));
      slide.inert = n !== index;
    });

    cards.forEach((card) => {
      const n = Number(card.dataset.go);
      card.classList.toggle('is-selected', n === index);
      card.classList.toggle('is-dim', index >= 1 && index <= CHAPTERS && n !== index);
      card.setAttribute('aria-pressed', String(n === index));
    });

    dots.forEach((dot) => {
      const on = Number(dot.dataset.go) === index;
      dot.classList.toggle('is-active', on);
      if (on) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
    });

    stage.dataset.chapter = String(index);
    main.scrollTop = 0;
    updateNav();
  }

  // Previous / next move through slides 1..6 (chapters, reflections, references, profile) and wrap around
  function step(direction) {
    if (current === 0) { go(direction > 0 ? 1 : LAST); return; }
    go(((current - 1 + direction + LAST) % LAST) + 1);
  }

  function updateNav() {
    navLinks.forEach((link) => {
      const active = Number(link.dataset.go) === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    });
  }

  // Every element with data-go="N" (nav, cards, dots) selects slide N
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => go(el.dataset.go));
  });

  /* ---------- Keyboard ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    if (e.key === 'ArrowRight') { step(1); }
    else if (e.key === 'ArrowLeft') { step(-1); }
  });

  /* ---------- Touch swipe (phones / tablets) ---------- */
  let sx = 0, sy = 0, tracking = false;
  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (!tracking) return;
    tracking = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- Gentle pointer parallax on the side circles ---------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = stage.getBoundingClientRect();
      stage.style.setProperty('--px', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(2));
      stage.style.setProperty('--py', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(2));
    });
  }

  go(0);
})();
