/* Page change, in the brand: the screen fades to near-black with the orange nib in the middle, then fades back.
   Used for jumps inside a page and between pages: leaving fades to the cover, the next page arrives covered and clears.
   window.pixelCut(fn, { keep }) runs fn once the screen is covered; keep leaves it covered (for leaving the page). */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NIB = 'M46 40.18Q133.62 54.74 194.2 120Q133.62 185.26 46 199.3Q61.6 120 46 40.18ZM116.27 116.62H186.92A3.38 3.38 0 0 1 186.92 123.38H116.27A13 13 0 1 1 116.27 116.62Z';
  const cv = document.createElement('div'); cv.id = 'cut'; cv.setAttribute('aria-hidden', 'true');
  cv.innerHTML = `<svg viewBox="30 30 180 180"><path fill="#e8562a" fill-rule="evenodd" d="${NIB}"/></svg>`;
  const st = document.createElement('style');
  st.textContent = `#cut{position:fixed;inset:0;z-index:500;pointer-events:none;background:#111216;opacity:0;display:grid;place-items:center;transition:opacity .22s ease}
  #cut svg{width:44px;height:44px;opacity:0;transform:translateX(-10px) scale(.9);transition:opacity .2s ease .06s,transform .32s cubic-bezier(.22,1,.36,1) .04s}
  #cut.on{opacity:1}#cut.on svg{opacity:1;transform:none}
  #cut.instant,#cut.instant svg{transition:none}`;
  document.head.appendChild(st); document.body.append(cv);
  let busy = false;
  const cover = (then) => { cv.classList.add('on'); setTimeout(() => then && then(), 240); };
  const clear = () => { cv.classList.remove('on'); setTimeout(() => { busy = false; }, 260); };
  window.pixelCut = (fn, opts = {}) => {
    if (still || busy) { fn(); return; }
    busy = true; cover(() => { fn(); if (!opts.keep) setTimeout(clear, 80); });
  };
  // arriving through a cut: start covered, then clear
  let arrived = false;
  try { arrived = sessionStorage.getItem('pxcut') === '1'; sessionStorage.removeItem('pxcut'); } catch (e) {}
  window.pxArrived = arrived;
  if (arrived && !still) { cv.classList.add('instant', 'on'); requestAnimationFrame(() => requestAnimationFrame(() => { cv.classList.remove('instant'); setTimeout(clear, 120); })); }
  requestAnimationFrame(() => document.documentElement.classList.remove('cutin'));
  // leaving for another page of the site
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || a.target === '_blank' || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    let url; try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    if (!/^(https?|file):$/.test(url.protocol) || url.host !== location.host || !/\.html$/.test(url.pathname) || url.pathname === location.pathname) return;
    e.preventDefault();
    window.pixelCut(() => { try { sessionStorage.setItem('pxcut', '1'); } catch (err) {} location.href = url.href; }, { keep: true });
  });
  // coming back with the browser's back button can restore a covered screen
  addEventListener('pageshow', e => { if (e.persisted) { cv.classList.add('instant'); cv.classList.remove('on'); busy = false; requestAnimationFrame(() => cv.classList.remove('instant')); } });
})();
