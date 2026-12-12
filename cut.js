/* The kathakrit transition, used on every page.
   Leaving: the screen goes near-black, a marigold pen stroke draws across it with its anchor points,
   and the orange nib lands at the end of the line. Arriving: the nib gives a small "play" tap and the
   cover lifts away. The first time the home page opens in a visit, the same drawing is its loading screen.
   window.pixelCut(fn, { keep }) runs fn once the screen is covered; keep leaves it covered (for leaving). */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NIB = 'M46 40.18Q133.62 54.74 194.2 120Q133.62 185.26 46 199.3Q61.6 120 46 40.18ZM116.27 116.62H186.92A3.38 3.38 0 0 1 186.92 123.38H116.27A13 13 0 1 1 116.27 116.62Z';
  const cv = document.createElement('div'); cv.id = 'cut'; cv.setAttribute('aria-hidden', 'true');
  cv.innerHTML = `<svg viewBox="0 0 400 120" class="kt">
    <path class="kt-h" d="M150 28 L250 36"/><circle class="kt-k" cx="150" cy="28" r="4.5"/><circle class="kt-k" cx="250" cy="36" r="4.5"/>
    <path class="kt-s" pathLength="1" d="M24 92 C 110 92, 130 31, 200 32 S 290 84, 322 62"/>
    <rect class="kt-a" x="18" y="86" width="12" height="12"/><rect class="kt-a kt-f" x="194" y="26" width="12" height="12"/>
    <g class="kt-n"><path transform="translate(318 34) scale(.27) translate(-30 -12)" fill="#e8562a" fill-rule="evenodd" d="${NIB}"/></g>
  </svg>`;
  const st = document.createElement('style');
  st.textContent = `#cut{position:fixed;inset:0;z-index:500;pointer-events:none;background:#111216;display:grid;place-items:center;opacity:0;clip-path:inset(0 0 0 0);transition:opacity .16s ease}
  #cut .kt{width:min(64vw,440px);overflow:visible}
  #cut .kt-s{fill:none;stroke:#f3a83b;stroke-width:4;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1}
  #cut .kt-h{stroke:#f3a83b;stroke-width:1.5;opacity:0}
  #cut .kt-k{fill:#111216;stroke:#f3a83b;stroke-width:1.8;opacity:0}
  #cut .kt-a{fill:#111216;stroke:#f3a83b;stroke-width:2;opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.4)}
  #cut .kt-f{fill:#f3a83b}
  #cut .kt-n{opacity:0;transform-box:fill-box;transform-origin:30% 50%;transform:translateX(-14px) scale(.7)}
  /* drawing in */
  #cut.on{opacity:1}
  #cut.on .kt-s{stroke-dashoffset:0;transition:stroke-dashoffset .4s cubic-bezier(.55,0,.25,1) .05s}
  #cut.on .kt-a{opacity:1;transform:none;transition:opacity .15s,transform .25s cubic-bezier(.3,1.6,.5,1)}
  #cut.on .kt-a.kt-f{transition-delay:.2s}
  #cut.on .kt-h,#cut.on .kt-k{opacity:.8;transition:opacity .2s ease .22s}
  #cut.on .kt-n{opacity:1;transform:none;transition:opacity .14s ease .36s,transform .3s cubic-bezier(.3,1.5,.5,1) .36s}
  /* already drawn (arriving) */
  #cut.done,#cut.done *{transition:none!important}
  #cut.done{opacity:1}#cut.done .kt-s{stroke-dashoffset:0}#cut.done .kt-a,#cut.done .kt-n{opacity:1;transform:none}#cut.done .kt-h,#cut.done .kt-k{opacity:.8}
  /* the nib taps "play", then the cover lifts */
  #cut.play .kt-n{animation:ktTap .22s cubic-bezier(.3,1.6,.5,1)}
  #cut.lift{clip-path:inset(0 0 100% 0);transition:clip-path .48s cubic-bezier(.7,0,.2,1)}
  @keyframes ktTap{40%{transform:scale(.86)}100%{transform:scale(1)}}`;
  document.head.appendChild(st); document.body.append(cv);
  const root = document.documentElement;
  let busy = false;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function lift() {
    cv.classList.add('play'); await wait(200);
    cv.classList.add('lift'); root.classList.remove('cutin'); await wait(500);
    cv.className = ''; busy = false;
  }
  window.pixelCut = async (fn, opts = {}) => {
    if (still || busy) { fn(); return; }
    busy = true; cv.className = ''; void cv.offsetWidth; cv.classList.add('on');
    await wait(560); fn();
    if (!opts.keep) { cv.className = 'done'; await wait(60); lift(); }
  };
  // arriving through a transition, or opening the home page for the first time this visit
  let arrived = false, intro = false;
  try {
    arrived = sessionStorage.getItem('pxcut') === '1'; sessionStorage.removeItem('pxcut');
    intro = !arrived && document.currentScript && document.currentScript.dataset.intro === '1' && !sessionStorage.getItem('ktIntro');
    if (intro) sessionStorage.setItem('ktIntro', '1');
  } catch (e) {}
  window.pxArrived = arrived;
  if (!still && arrived) { busy = true; cv.className = 'done'; root.classList.remove('cutin'); requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(lift, 90))); }
  else if (!still && intro) {
    busy = true; cv.style.opacity = '1'; root.classList.remove('cutin');
    requestAnimationFrame(() => requestAnimationFrame(() => cv.classList.add('on')));
    const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise(r => addEventListener('load', r, { once: true }));
    Promise.race([Promise.all([loaded, wait(900)]), wait(1800)]).then(() => { cv.style.opacity = ''; cv.className = 'done'; lift(); });
  } else root.classList.remove('cutin');
  // leaving for another page of the site
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || a.target === '_blank' || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    let url; try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
    if (!/^(https?|file):$/.test(url.protocol) || url.host !== location.host || url.pathname === location.pathname) return;
    if (!/(\.html|\/)$/.test(url.pathname)) return;
    e.preventDefault();
    window.pixelCut(() => { try { sessionStorage.setItem('pxcut', '1'); } catch (err) {} location.href = url.href; }, { keep: true });
  });
  // coming back with the browser's back button can restore a covered screen
  addEventListener('pageshow', e => { if (e.persisted) { cv.className = ''; cv.style.opacity = ''; busy = false; root.classList.remove('cutin'); } });
})();
