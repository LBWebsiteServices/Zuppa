// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Mobile nav drawer =====
// Below ~860px the top nav links (.nav-links) are hidden by CSS, so this
// hamburger button + slide-in panel is the replacement nav for phones.
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const navOverlay = document.getElementById('navOverlay');
const mobileNavClose = document.getElementById('mobileNavClose');

function openNav() {
  mobileNav.classList.add('is-open');
  navOverlay.classList.add('is-open');
  menuToggle.classList.add('is-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  mobileNav.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // stop background scroll while open
}

function closeNav() {
  mobileNav.classList.remove('is-open');
  navOverlay.classList.remove('is-open');
  menuToggle.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  mobileNav.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (menuToggle && mobileNav && navOverlay) {
  menuToggle.addEventListener('click', () => {
    mobileNav.classList.contains('is-open') ? closeNav() : openNav();
  });
  mobileNavClose.addEventListener('click', closeNav);
  navOverlay.addEventListener('click', closeNav);

  // Close when a link inside the drawer is tapped (anchor-jump, so no route change to hook into)
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) closeNav();
  });
}

// ===== Scroll-reveal animations =====
// Elements with class="reveal" fade + slide up once when they enter the viewport.
// Respects prefers-reduced-motion (handled in CSS) and only animates each element once.
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealEls.length) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // animate in once, then leave it alone
      }
    });
  }, {
    threshold: 0.15,      // trigger when ~15% of the element is visible
    rootMargin: '0px 0px -40px 0px' // trigger slightly before it fully reaches the bottom edge
  });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  // No IntersectionObserver support (very old browsers) — just show everything
  revealEls.forEach(el => el.classList.add('is-visible'));
}
