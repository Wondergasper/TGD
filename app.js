/* ══════════════════════════════════════
   TheGoodnessDare Foundation — JS
══════════════════════════════════════ */
(function () {
  'use strict';

  // ── Page map
  const pageMap = {
    home: 'page-home',
    background: 'page-background',
    values: 'page-values',
    sdg: 'page-sdg',
    involve: 'page-involve',
  };

  // ── Navigate to a page
  function goTo(pageKey) {
    if (!pageMap[pageKey]) return;

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageMap[pageKey]);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(l => {
      l.classList.toggle('active', l.dataset.page === pageKey);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMobileMenu();
    setTimeout(observeFadeUps, 100);
  }

  // ── Bind all [data-page] elements
  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-page]');
    if (!el) return;
    e.preventDefault();
    goTo(el.dataset.page);
  });

  // ── Mobile nav
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  function closeMobileMenu() {
    hamburger && hamburger.classList.remove('open');
    navLinks && navLinks.classList.remove('open');
  }

  hamburger && hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // ── Navbar shadow on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar && navbar.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  // ── Scroll fade-up (Intersection Observer)
  function observeFadeUps() {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;

    const els = activePage.querySelectorAll('.fade-up:not(.visible)');
    if (!els.length) return;

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
      els.forEach(el => obs.observe(el));
    } else {
      els.forEach(el => el.classList.add('visible'));
    }
  }

  window.addEventListener('scroll', observeFadeUps, { passive: true });

  // ── Copy account number
  window.copyAccount = function () {
    const text = '2374413420';
    const btn = document.getElementById('copyBtn');
    const label = document.getElementById('copyLabel');
    if (!btn || !label) return;

    const done = () => {
      btn.classList.add('copied');
      label.textContent = '✅ Copied!';
      setTimeout(() => {
        btn.classList.remove('copied');
        label.textContent = '📋 Copy Account Number';
      }, 2500);
    };

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) { }
      document.body.removeChild(ta);
      done();
    }
  };

  // ── Stagger animation helper
  function stagger(selector, delay) {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.style.transitionDelay = `${i * delay}s`;
    });
  }

  // ── Init
  function init() {
    observeFadeUps();
    stagger('.who-card', 0.08);
    stagger('.vmm-box', 0.09);
    stagger('.value-item', 0.06);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
