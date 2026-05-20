/* ═══════════════════════════════════════════════════════════════
   ANOTHE.RD — main.js
   Cursor, Preloader, Nav scroll + mobile, WhatsApp bubble,
   Scroll reveal, Portfolio filter, Form submit
   Shared across all pages.
═══════════════════════════════════════════════════════════════ */

/* ── PRELOADER ───────────────────────────────────────────────── */
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const preCounter = document.getElementById('preCounter');
  if (!preloader) return;

  let count = 0;
  const interval = setInterval(() => {
    count = Math.min(count + Math.floor(Math.random() * 18) + 5, 100);
    if (preCounter) preCounter.textContent = String(count).padStart(3, '0');
    if (count >= 100) {
      clearInterval(interval);
      setTimeout(() => preloader.classList.add('done'), 200);
    }
  }, 60);
})();

/* ── CUSTOM CURSOR ───────────────────────────────────────────── */
(function initCursor() {
  const cursor     = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursor-ring');
  if (!cursor || !cursorRing) return;

  document.addEventListener('mousemove', e => {
    cursor.style.left     = e.clientX + 'px';
    cursor.style.top      = e.clientY + 'px';
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top  = e.clientY + 'px';
  });

  function setCursorState(state) {
    cursor.className     = state ? state + '-cur' : '';
    cursorRing.className = state ? state + '-cur' : '';
  }
  function toggleHov(on) {
    cursor.classList.toggle('hov', on);
    cursorRing.classList.toggle('hov', on);
  }

  // Video elements → cyan square cursor
  document.querySelectorAll('[data-type="video"], .p-play-icon').forEach(el => {
    el.addEventListener('mouseenter', () => setCursorState('video'));
    el.addEventListener('mouseleave', () => setCursorState(''));
  });
  // Photo elements → red dot cursor
  document.querySelectorAll('[data-type="photo"]').forEach(el => {
    el.addEventListener('mouseenter', () => setCursorState('photo'));
    el.addEventListener('mouseleave', () => setCursorState(''));
  });
  // Interactive elements → hover state
  document.querySelectorAll('a, button, input, textarea, select').forEach(el => {
    el.addEventListener('mouseenter', () => toggleHov(true));
    el.addEventListener('mouseleave', () => toggleHov(false));
  });
})();

/* ── NAV SCROLL + ACTIVE LINK ────────────────────────────────── */
(function initNav() {
  const mainNav = document.getElementById('mainNav');
  const sections = document.querySelectorAll('section[id]');
  if (!mainNav) return;

  window.addEventListener('scroll', () => {
    mainNav.classList.toggle('scrolled', window.scrollY > 60);

    const scrollY = window.scrollY;
    sections.forEach(sec => {
      const top    = sec.offsetTop - 120;
      const bottom = top + sec.offsetHeight;
      const id     = sec.getAttribute('id');
      const link   = document.querySelector(`.nav-links a[data-section="${id}"]`);
      if (link) link.classList.toggle('active', scrollY >= top && scrollY < bottom);
    });
  }, { passive: true });

  // Parallax hero grid
  window.addEventListener('scroll', () => {
    const hg = document.querySelector('.hero-grid');
    if (hg) hg.style.transform = `translateY(${window.scrollY * 0.15}px)`;
  }, { passive: true });
})();

/* ── MOBILE NAV ──────────────────────────────────────────────── */
(function initMobileNav() {
  const navHam    = document.getElementById('navHam');
  const mobileNav = document.getElementById('mobileNav');
  if (!navHam || !mobileNav) return;

  navHam.addEventListener('click', () => {
    navHam.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });

  // Expose globally for onclick in HTML
  window.closeMobileNav = function () {
    navHam.classList.remove('open');
    mobileNav.classList.remove('open');
  };
})();

/* ── SCROLL REVEAL ───────────────────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal, .timeline-item');
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 90);
      }
    });
  }, { threshold: 0.08 });

  els.forEach(el => obs.observe(el));
})();

/* ── PORTFOLIO FILTER ────────────────────────────────────────── */
(function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      document.querySelectorAll('.portfolio-item').forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.style.transition = 'opacity .4s, transform .4s';
        if (match) {
          item.style.display   = '';
          item.style.opacity   = '1';
          item.style.transform = 'scale(1)';
        } else {
          item.style.opacity   = '0';
          item.style.transform = 'scale(.96)';
          setTimeout(() => { if (!match) item.style.display = 'none'; }, 400);
        }
      });
    });
  });

  // Touch fallback for overlays
  document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('touchstart', () => {
      const overlay = item.querySelector('.p-overlay');
      if (overlay) overlay.style.opacity = '1';
    }, { passive: true });
    item.addEventListener('touchend', () => {
      setTimeout(() => {
        const overlay = item.querySelector('.p-overlay');
        if (overlay) overlay.style.opacity = '0';
      }, 2000);
    }, { passive: true });
  });
})();

/* ── CONTACT FORM SUBMIT ─────────────────────────────────────── */
window.submitForm = function () {
  const nameEl    = document.getElementById('f-name');
  const contactEl = document.getElementById('f-contact');
  if (!nameEl || !contactEl) return;

  const name    = nameEl.value.trim();
  const contact = contactEl.value.trim();

  // Reset styles
  [nameEl, contactEl].forEach(el => {
    el.style.borderColor = '';
    el.style.boxShadow   = '';
  });

  if (!name || !contact) {
    if (!name) {
      nameEl.style.borderColor = 'var(--red-bright)';
      nameEl.style.boxShadow   = '0 0 8px var(--red-glow)';
    }
    if (!contact) {
      contactEl.style.borderColor = 'var(--red-bright)';
      contactEl.style.boxShadow   = '0 0 8px var(--red-glow)';
    }
    setTimeout(() => {
      nameEl.style.borderColor    = '';
      nameEl.style.boxShadow      = '';
      contactEl.style.borderColor = '';
      contactEl.style.boxShadow   = '';
    }, 1800);
    return;
  }

  const success = document.getElementById('formSuccess');
  const btnSubmit = document.getElementById('btnSubmit');
  if (success) success.classList.add('show');
  if (btnSubmit) btnSubmit.style.display = 'none';

  document.querySelectorAll('.form-group, .form-row, .form-heading, .form-sub').forEach(el => {
    el.style.transition = 'opacity .4s';
    el.style.opacity    = '.15';
  });
};
