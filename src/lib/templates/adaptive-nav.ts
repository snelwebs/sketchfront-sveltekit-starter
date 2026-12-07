/**
 * The menu row or the menu button, by what fits (a template's adaptiveNav): <header data-nav-layout="wide"> when the
 * brand and the whole menu fit on one line, "compact" (the phone menu) when they do not. It measures the real menu, so
 * the number of pages, translated labels, the logo and the fonts all count. Phones (860px and less) always get the
 * button. The template's stylesheet styles both layouts, and keeps a fixed width for the moment before this runs.
 * Returns a function that stops it.
 */
export function adaptiveNav(header: HTMLElement): () => void {
  const bar = header.querySelector<HTMLElement>('.nav-bar');
  const brand = bar?.querySelector<HTMLElement>('.brand');
  const nav = bar?.querySelector<HTMLElement>('.nav');
  if (!bar || !brand || !nav) return () => {};
  const phone = matchMedia('(max-width: 860px)');

  const update = () => {
    if (phone.matches) {
      header.dataset['navLayout'] = 'compact';
      return;
    }
    // Measure with the one-row styles ([data-nav-layout="wide"]: nothing wraps or shrinks).
    header.dataset['navLayout'] = 'wide';
    const barStyle = getComputedStyle(bar);
    const available = bar.clientWidth - parseFloat(barStyle.paddingLeft) - parseFloat(barStyle.paddingRight);
    // A wrapper without a box of its own (display: contents, e.g. a component's host element) counts by its children.
    const parts = Array.from(nav.children)
      .flatMap((part) => (getComputedStyle(part).display === 'contents' ? Array.from(part.children) : [part]))
      .filter((part) => part.getClientRects().length > 0);
    const gap = parseFloat(getComputedStyle(nav).columnGap) || 0;
    const menu = parts.reduce((width, part) => width + part.getBoundingClientRect().width, 0) + gap * Math.max(parts.length - 1, 0);
    const needed = brand.getBoundingClientRect().width + (parseFloat(barStyle.columnGap) || 0) + menu;
    if (needed > available + 0.5) header.dataset['navLayout'] = 'compact';
  };

  // Again when the width, the logo, the fonts or the menu (labels, a control shown by its script) change.
  const resize = new ResizeObserver(update);
  resize.observe(bar);
  const logo = brand.querySelector('img');
  if (logo) resize.observe(logo);
  const changes = new MutationObserver(update);
  changes.observe(nav, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
  let active = true;
  document.fonts?.ready.then(() => { if (active) update(); });
  update();
  return () => {
    active = false;
    resize.disconnect();
    changes.disconnect();
  };
}
