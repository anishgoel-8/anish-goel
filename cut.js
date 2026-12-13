/* The kathakrit transition. It plays in two places only, so ordinary clicks stay instant:
   opening a project from the home page, and the first time the home page loads in a visit.
   Leaving: the screen goes near-black, the orange nib pops in and its pen slit cuts through it.
   Arriving: the nib taps "play", a ring goes out, and the cover lifts away. The first time the home page opens in a visit, the same drawing is its loading screen.
   window.pixelCut(fn, { keep }) runs fn once the screen is covered; keep leaves it covered (for leaving). */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NIB = 'M46 40.18Q133.62 54.74 194.2 120Q133.62 185.26 46 199.3Q61.6 120 46 40.18ZM116.27 116.62H186.92A3.38 3.38 0 0 1 186.92 123.38H116.27A13 13 0 1 1 116.27 116.62Z';
  const cv = document.createElement('div'); cv.id = 'cut'; cv.setAttribute('aria-hidden', 'true');
  cv.innerHTML = `<svg viewBox="30 30 180 180" class="kt">
    <circle class="kt-r" cx="120" cy="120" r="70"/>
    <path class="kt-n" fill="#e8562a" d="M46 40.18Q133.62 54.74 194.2 120Q133.62 185.26 46 199.3Q61.6 120 46 40.18Z"/>
    <path class="kt-s" pathLength="1" d="M116.27 120H190.3"/>
    <circle class="kt-c" cx="116.27" cy="120" r="13"/>
  </svg>`;
  const st = document.createElement('style');
  st.textContent = `#cut{position:fixed;inset:0;z-index:500;pointer-events:none;background:#111216;display:grid;place-items:center;opacity:0;clip-path:inset(0 0 0 0);transition:opacity .22s ease}
  #cut .kt{width:76px;height:76px;overflow:visible}
  #cut .kt-n{transform-box:fill-box;transform-origin:35% 50%;transform:scale(.4) rotate(-20deg);opacity:0}
  #cut .kt-s{fill:none;stroke:#111216;stroke-width:6.8;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1}
  #cut .kt-c{fill:#111216;transform-box:fill-box;transform-origin:center;transform:scale(0)}
  #cut .kt-r{fill:none;stroke:#e8562a;stroke-width:3;opacity:0;transform-box:fill-box;transform-origin:center}
  /* leaving: the nib pops in, then the pen slit cuts through it */
  #cut.on{opacity:1}
  #cut.on .kt-n{opacity:1;transform:none;transition:opacity .22s,transform .48s cubic-bezier(.22,.72,.24,1)}
  #cut.on .kt-c{transform:none;transition:transform .28s cubic-bezier(.22,.72,.24,1) .2s}
  #cut.on .kt-s{stroke-dashoffset:0;transition:stroke-dashoffset .32s cubic-bezier(.22,.72,.24,1) .28s}
  /* already drawn (arriving) */
  #cut.done,#cut.done *,#cut.off,#cut.off *{transition:none!important}
  #cut.off{opacity:0}
  #cut.done{opacity:1}#cut.done .kt-n,#cut.done .kt-c{opacity:1;transform:none}#cut.done .kt-s{stroke-dashoffset:0}
  /* the nib taps play, a ring goes out, the cover lifts */
  #cut.play .kt-n{animation:ktTap .24s cubic-bezier(.3,1.6,.5,1)}
  #cut.play .kt-r{animation:ktRing .85s cubic-bezier(.2,.7,.3,1) forwards}
  #cut.lift{clip-path:inset(0 0 100% 0);transition:clip-path .72s cubic-bezier(.65,0,.25,1)}
  @keyframes ktTap{45%{transform:scale(.84)}100%{transform:scale(1)}}
  @keyframes ktRing{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(2.6)}}`;
  document.head.appendChild(st); document.body.append(cv);
  const root = document.documentElement;
  let busy = false;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function lift() {
    cv.classList.add('play'); await wait(300);
    cv.classList.remove('done'); cv.classList.add('lift'); root.classList.remove('cutin'); await wait(760);
    cv.className = 'off'; busy = false;   // gone at once, so it can't flash back over the page
  }
  window.pixelCut = async (fn, opts = {}) => {
    if (still || busy) { fn(); return; }
    busy = true; cv.className = ''; void cv.offsetWidth; cv.classList.add('on');
    await wait(720); fn();
    if (!opts.keep) { cv.className = 'done'; await wait(100); lift(); }
  };
  // arriving through a transition, or opening the home page for the first time this visit
  let arrived = false, intro = false;
  try {
    arrived = sessionStorage.getItem('pxcut') === '1'; sessionStorage.removeItem('pxcut');
    intro = !arrived && document.currentScript && document.currentScript.dataset.intro === '1' && !sessionStorage.getItem('ktIntro');
    if (intro) sessionStorage.setItem('ktIntro', '1');
  } catch (e) {}
  window.pxArrived = arrived;
  if (!still && arrived) { busy = true; cv.className = 'done'; root.classList.remove('cutin'); requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(lift, 40))); }
  else if (!still && intro) {
    busy = true; cv.style.opacity = '1'; root.classList.remove('cutin');
    requestAnimationFrame(() => requestAnimationFrame(() => cv.classList.add('on')));
    const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise(r => addEventListener('load', r, { once: true }));
    Promise.race([Promise.all([loaded, wait(900)]), wait(1800)]).then(() => { cv.style.opacity = ''; cv.className = 'done'; lift(); });
  } else root.classList.remove('cutin');
  // Smooth, consistent transitions for every same-site page change.
  // In-page anchors and external links remain native and immediate.
  const isPageChange = url => url.origin === location.origin && url.pathname !== location.pathname;
  const go = url => window.pixelCut(() => { try { sessionStorage.setItem('pxcut', '1'); } catch (err) {} location.href = url.href; }, { keep: true });
  window.ktGo = href => {
    let url; try { url = new URL(href, location.href); } catch (e) { location.href = href; return; }
    if (!still && isPageChange(url)) go(url); else location.href = url.href;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || a.target === '_blank' || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    let url; try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    if (!/^(https?|file):$/.test(url.protocol) || !isPageChange(url) || still) return;
    e.preventDefault(); go(url);
  });
  // coming back with the browser's back button can restore a covered screen
  addEventListener('pageshow', e => { if (e.persisted) { cv.className = 'off'; cv.style.opacity = ''; busy = false; root.classList.remove('cutin'); } });
})();
