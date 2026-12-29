/* Page changes: no loading screen. The browser's own page transition plays, and each kind of page
   arrives in its own way: home settles in, UX files slide in like a new frame, games open with an
   iris wipe, Studio is wiped on from the left, contact and pricing rise up. Reduced motion: none. */
(() => {
  try { sessionStorage.removeItem('pxcut'); } catch (e) {}
  document.documentElement.classList.remove('cutin');
  window.pixelCut = (fn) => fn();   // kept so older calls still work
  const kind = p => {
    p = p.split('/').pop() || 'index.html';
    if (p === '' || p.startsWith('index')) return 'home';
    if (p.startsWith('portfolios')) return 'studio';
    if (p.startsWith('contact') || p.startsWith('pricing')) return 'talk';
    if (/^work-(hooker|demortuis|marlowe|strife)/.test(p)) return 'game';
    if (p.startsWith('work-')) return 'ux';
    return 'page';
  };
  addEventListener('pagereveal', e => { if (e.viewTransition) e.viewTransition.types.add(kind(location.pathname)); });
  addEventListener('pageswap', e => { if (e.viewTransition && e.activation && e.activation.entry) e.viewTransition.types.add(kind(new URL(e.activation.entry.url).pathname)); });
})();
