/* Behind the page: the dot grid, and nothing else until you move. Dots near the cursor turn into small
   pen-tool anchor squares in marigold, then fade back out. It never draws a shape of its own and
   stops running the moment the last square has faded. Computers only. */
(() => {
  const host = document.getElementById('abyss'); if (!host) return;
  if (!matchMedia('(hover: hover) and (pointer: fine) and (min-width: 821px)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas'); cv.id = 'anchors'; cv.setAttribute('aria-hidden', 'true');
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';
  host.after(cv);
  const ctx = cv.getContext('2d'); if (!ctx) return;
  const C = 32, R = 130;
  let W, H, cols, rows, lit, dpr, px = -1e4, py = -1e4, raf = 0, moved = false;
  function size() {
    dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / C) + 1; rows = Math.ceil(H / C) + 1; lit = new Float32Array(cols * rows);
  }
  function frame() {
    raf = 0; ctx.clearRect(0, 0, W, H); let busy = false;
    if (moved) { moved = false;
      for (let r = Math.max(0, Math.floor((py - R) / C)); r <= Math.min(rows - 1, Math.ceil((py + R) / C)); r++)
        for (let c = Math.max(0, Math.floor((px - R) / C)); c <= Math.min(cols - 1, Math.ceil((px + R) / C)); c++) {
          const d = Math.hypot(c * C - px, r * C - py); if (d < R) { const v = (1 - d / R) ** 2; if (v > lit[r * cols + c]) lit[r * cols + c] = v; } } }
    ctx.lineWidth = 1.2;
    for (let i = 0; i < lit.length; i++) { const l = lit[i]; if (l < .012) { lit[i] = 0; continue; }
      lit[i] = l * .94; busy = true;
      const x = (i % cols) * C, y = Math.floor(i / cols) * C, s = 3 + l * 3;
      ctx.strokeStyle = `rgba(243,168,59,${(l * .38).toFixed(3)})`; ctx.strokeRect(x - s, y - s, s * 2, s * 2); }
    if (busy) raf = requestAnimationFrame(frame);
  }
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; moved = true; if (!raf && !document.hidden) raf = requestAnimationFrame(frame); }, { passive: true });
})();
