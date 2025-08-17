// assets/nav.js
(() => {
  const header = document.querySelector('.site-header');
  const toggle = header?.querySelector('.nav-toggle');
  const menu   = header?.querySelector('#primaryNav') || header?.querySelector('.nav');
  if (!toggle || !menu) return;

  const OPEN = 'is-open';

  const open = () => {
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    menu.classList.add(OPEN);
    document.body.classList.add('nav-open');
  };
  const close = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    menu.classList.remove(OPEN);
    document.body.classList.remove('nav-open');
  };

  toggle.addEventListener('click', () =>
    menu.classList.contains(OPEN) ? close() : open()
  );

  // Close on link tap, outside click, or ESC
  menu.addEventListener('click', (e) => { if (e.target.matches('a')) close(); });
  document.addEventListener('click', (e) => {
    if (!menu.classList.contains(OPEN)) return;
    if (!e.target.closest('.nav-wrap')) close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
})();
