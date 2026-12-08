/** FAQ: native <details> already works; this keeps only one answer open per list. */
export function initFaq() {
  document.querySelectorAll('[data-faq]').forEach((group) => {
    group.addEventListener('toggle', (e) => {
      const item = e.target;
      if (!(item instanceof HTMLDetailsElement) || !item.open) return;
      group.querySelectorAll('details[open]').forEach((d) => { if (d !== item) d.open = false; });
    }, true);
  });
}
