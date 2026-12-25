/* A project's own buttons (try it, play it, watch it) follow you down the page.
   They sit in the first screen; once that scrolls away the same buttons float in a corner, and they
   step back out when the originals are in view again, so you never see the pair twice. */
(() => {
  let tries = 0;
  const start = () => {
    if (document.documentElement.dataset.world === 'paper' || matchMedia('(max-width:768px)').matches) return;   // phones keep the buttons inline, and the screen for the work   // the desk pages keep their buttons where they are
    const src = document.querySelector('main .cta, #main .cta, .cta');
    if (!src || !src.querySelector('a')) { if (++tries < 40) setTimeout(start, 100); return; }
    const bar = document.createElement('div'); bar.className = 'fcta'; bar.setAttribute('aria-label', 'Project links');
    [...src.querySelectorAll(src.dataset.float ? `a[href="${src.dataset.float}"]` : 'a')].slice(0, 2).forEach((a, k) => { const b = a.cloneNode(true); b.className = 'fcta-b' + (k ? '' : ' first'); b.removeAttribute('style'); b.tabIndex = -1; bar.appendChild(b); });
    bar.setAttribute('aria-hidden', 'true');   // the originals are the ones a screen reader and the Tab key meet
    document.body.appendChild(bar);
    // also step out while the place a button leads to is on screen (a "See pricing" button over the pricing section)
    const seen = new Set(), targets = [src, ...[...src.querySelectorAll('a[href^="#"]')].map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean)];
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); bar.classList.toggle('on', !seen.size); }, { threshold: 0 });
    targets.forEach(t => io.observe(t));
  };
  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();
