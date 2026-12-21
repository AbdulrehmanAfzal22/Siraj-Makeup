import { animate, stagger } from 'motion';

export function initializeStorefront() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav');
  const desktop = window.matchMedia('(min-width: 761px)');

  function showMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('is-open', open);
  }

  menuToggle.addEventListener('click', () => showMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', event => {
    if (!event.target.closest('a') || desktop.matches) return;
    showMenu(false);
    const target = event.target.closest('a').getAttribute('href');
    if (target.startsWith('#')) {
      const heading = document.querySelector(target)?.querySelector('h2');
      heading?.setAttribute('tabindex', '-1');
      heading?.focus({preventScroll: true});
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      showMenu(false);
      menuToggle.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!navigation.classList.contains('is-open')) return;
    if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) showMenu(false);
  });
  desktop.addEventListener('change', () => showMenu(false));

  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const entrances = document.querySelectorAll(
      '.section-heading, .discovery-filters, .social-rail, .section-wave, .category-tile, .gallery-item:not([data-repeat]), .garden-studio-card',
    );
    const entranceObserver = new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('has-entered');
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '0px 0px -24px', threshold: 0.04});
    entrances.forEach(entrance => entranceObserver.observe(entrance));
  }
  if (document.querySelector('[data-hero-intro]')) animateHero();
}

function animateHero() {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionPreference.matches) return;
  const copy = animate('[data-hero-intro]', { opacity: [0.65, 1], y: [18, 0] }, {
    duration: 0.64, delay: stagger(0.09), ease: [0.22, 1, 0.36, 1],
  });
  motionPreference.addEventListener('change', () => {
    if (!motionPreference.matches) return;
    copy.complete();
  }, { once: true });
}
