/** Mobile menu: accessible toggle with aria-expanded, Escape to close, closes on link click. */
export function initNavigation() {
  const btn = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  if (!btn || !menu) return;
  const label = btn.querySelector('[data-menu-label]');
  const iconOpen = btn.querySelector('[data-icon-open]');
  const iconClose = btn.querySelector('[data-icon-close]');

  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('hidden', !open);
    menu.classList.toggle('flex', open);
    if (label) label.textContent = open ? 'إغلاق القائمة' : 'فتح القائمة';
    if (iconOpen) iconOpen.hidden = open;
    if (iconClose) iconClose.hidden = !open;
  };

  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      btn.focus();
    }
  });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });
  // Reset state when resizing to desktop layout.
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (mq) => {
    if (mq.matches) { menu.classList.remove('flex'); btn.setAttribute('aria-expanded', 'false'); }
  });
}
