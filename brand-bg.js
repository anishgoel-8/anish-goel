/* Behind the page: a pen-tool curve from the Kathakrit marks. One faint bezier with marigold anchor
   squares and a handle, drawn in once and ending at the orange nib. On a computer the handle follows
   the cursor and bends the curve, like dragging a handle in Figma. Nothing runs while it's still. */
(() => {
  const host = document.getElementById('abyss'); if (!host) return;
  if (matchMedia('(max-width: 820px)').matches) return;   // phones: no room for it, it would cross the text
  const NS = 'http://www.w3.org/2000/svg', RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const svg = document.createElementNS(NS, 'svg'); svg.id = 'penbg'; svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<path class="pb-curve"/><line class="pb-h"/><line class="pb-h2"/><circle class="pb-k" r="5"/><circle class="pb-k2" r="5"/>
    <rect class="pb-a" width="10" height="10"/><rect class="pb-a pb-mid" width="10" height="10"/>
    <path class="pb-nib" d="M46 40.18Q133.62 54.74 194.2 120Q133.62 185.26 46 199.3Q61.6 120 46 40.18ZM116.27 116.62H186.92A3.38 3.38 0 0 1 186.92 123.38H116.27A13 13 0 1 1 116.27 116.62Z" fill-rule="evenodd"/>`;
  host.after(svg);
  const st = document.createElement('style');
  st.textContent = `#penbg{position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;overflow:visible}
  #penbg .pb-curve{fill:none;stroke:rgba(236,230,216,.13);stroke-width:2;stroke-linecap:round}
  #penbg .pb-h,#penbg .pb-h2{stroke:rgba(243,168,59,.45);stroke-width:1.2}
  #penbg .pb-k,#penbg .pb-k2{fill:#111216;stroke:rgba(243,168,59,.6);stroke-width:1.4}
  #penbg .pb-a{fill:#111216;stroke:rgba(243,168,59,.7);stroke-width:1.6}
  #penbg .pb-mid{fill:rgba(243,168,59,.75);stroke:none}
  #penbg .pb-nib{fill:#e8562a;opacity:.55}
  #penbg.in .pb-curve{transition:stroke-dashoffset 2.2s cubic-bezier(.22,1,.36,1)}
  #penbg>*:not(.pb-curve){opacity:0;transition:opacity .6s ease 1.4s}#penbg.in>*:not(.pb-curve){opacity:1}#penbg.in .pb-nib{opacity:.55}
  @media (max-width:820px){#penbg{display:none}}`;
  document.head.appendChild(st);
  const $ = c => svg.querySelector(c);
  const curve = $('.pb-curve'), h = $('.pb-h'), h2 = $('.pb-h2'), k = $('.pb-k'), k2 = $('.pb-k2'), [a0, am] = svg.querySelectorAll('.pb-a'), nib = $('.pb-nib');
  let W, H, P, home, hx, hy, tx, ty, raf = 0;
  const set = (el, o) => { for (const n in o) el.setAttribute(n, o[n]); };
  function geo() {
    W = innerWidth; H = innerHeight; const ph = W < 760;
    P = ph ? { s: [-.05 * W, .78 * H], m: [.5 * W, .52 * H], e: [W - 12, .34 * H] }
           : { s: [-.02 * W, .86 * H], m: [.55 * W, .58 * H], e: [W - 26, .3 * H] };
    home = [P.m[0] + (ph ? .2 : .17) * W, P.m[1] - (ph ? .12 : .17) * H];
    if (hx === undefined || !FINE) { hx = tx = home[0]; hy = ty = home[1]; }
    draw();
  }
  function draw() {
    const [sx, sy] = P.s, [mx, my] = P.m, [ex, ey] = P.e, ox = 2 * mx - hx, oy = 2 * my - hy;   // mirrored handle, like a smooth point
    curve.setAttribute('d', `M${sx} ${sy} C${sx + .22 * W} ${sy + .04 * H} ${ox} ${oy} ${mx} ${my} S${ex - .08 * W} ${ey + .06 * H} ${ex} ${ey}`);
    set(h, { x1: mx, y1: my, x2: hx, y2: hy }); set(h2, { x1: mx, y1: my, x2: ox, y2: oy });
    set(k, { cx: hx, cy: hy }); set(k2, { cx: ox, cy: oy });
    set(a0, { x: sx - 5, y: sy - 5 }); set(am, { x: mx - 5, y: my - 5 });
    const sc = W < 760 ? .12 : .2; nib.setAttribute('transform', `translate(${ex - 120 * sc} ${ey - 120 * sc}) scale(${sc}) rotate(-14 120 120)`);
  }
  function tick() {
    raf = 0; hx += (tx - hx) * .12; hy += (ty - hy) * .12; draw();
    if (Math.abs(tx - hx) + Math.abs(ty - hy) > .5) raf = requestAnimationFrame(tick);
  }
  geo(); addEventListener('resize', geo);
  if (!RM) {
    const len = curve.getTotalLength(); curve.style.strokeDasharray = len; curve.style.strokeDashoffset = len;
    requestAnimationFrame(() => requestAnimationFrame(() => { svg.classList.add('in'); curve.style.strokeDashoffset = 0; }));
    setTimeout(() => { curve.style.strokeDasharray = ''; }, 2600);
  } else svg.classList.add('in');
  if (FINE && !RM) addEventListener('pointermove', e => {
    const [mx, my] = P.m, R = Math.min(W, H) * .32, dx = e.clientX - mx, dy = e.clientY - my, d = Math.hypot(dx, dy) || 1, f = Math.min(1, R / d);
    tx = home[0] * .45 + (mx + dx * f) * .55; ty = home[1] * .45 + (my + dy * f) * .55;   // leans toward the cursor, never runs off
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
})();
