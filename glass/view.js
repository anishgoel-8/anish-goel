'use strict';
/* J-Card on glass: a cassette playing in your view.
   Side A is the line as it is sung, side B is what it means; a swipe up flips the tape. The words light up in the
   cover's colour at the pace of the singing. The tape underneath winds across during a line and, in a gap, counts you in
   to the next one. There are no buttons to look at: pinch, swipe sideways, swipe up. Black gives off no light, so the
   top of the view stays empty and clear. Timers wake exactly when something changes; there is no frame loop. */
function GlassView(root, on) {
  const LINE = 130, WORD = 110; // ms ahead, so a word is lit as it is heard
  const ch = (d) => `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const L = ch('M7.5 2.5 4 6l3.5 3.5'), R = ch('M4.5 2.5 8 6l-3.5 3.5');
  const reel = (c) => `<g class="gv-reel ${c}"><circle class="gv-wound" r="30"/><circle r="13" fill="#000"/><g class="gv-hub"><circle r="12" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M0-12v6M10.400 6 5.200 3M-10.400 6-5.200 3" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></g></g>`;
  const B = ['#ff6a5c', '#ffc65a', '#6fd696', '#fff0cc'], bulbs = [118, 151, 192, 224, 263, 304, 341, 374, 414, 446, 484].map((x, i) => { const a = [-24, 12, -9, 27, -17, 8, -30, 19, -11, 25, -14][i], y = 46; return `<g transform="translate(${x} ${y}) rotate(${a})"><circle cy="8" r="11" fill="${B[i % 4]}" opacity=".2"/><ellipse cy="8" rx="3.800" ry="6.400" fill="${B[i % 4]}"/></g>`; }).join('');
  root.classList.add('gv'); root.innerHTML = `<div class="gv-card"><img alt="" hidden><div><b></b><span></span></div></div>
    <div class="gv-deck" role="group" aria-label="Paused">${[['Song', 'Previous song', 'Next song'], ['Timing', 'Lyrics later', 'Lyrics earlier'], ['Side', 'Flip the tape', 'Flip the tape']].map((r, i) => `<div class="gv-row" data-r="${i}"><button type="button" tabindex="-1" data-d="-1" aria-label="${r[1]}">${L}</button><span></span><button type="button" tabindex="-1" data-d="1" aria-label="${r[2]}">${R}</button></div>`).join('')}</div>
    <div class="gv-say" aria-live="polite"></div>
    <div class="gv-words"><p class="gv-ad"></p><p class="gv-now"></p><p class="gv-next"></p></div>
    <svg class="gv-tape" viewBox="0 0 600 88" aria-hidden="true"><path class="gv-run" d="M100 44H500"/><path class="gv-lit" d="M100 44H500" pathLength="100"/><g class="gv-bulbs">${bulbs}</g>${reel('a')}${reel('b')}<text class="gv-side" x="300" y="30" text-anchor="middle">A</text></svg>`;
  const $ = (q) => root.querySelector(q), now = $('.gv-now'), next = $('.gv-next'), ad = $('.gv-ad'), lit = $('.gv-lit'), say = $('.gv-say');
  let lines = [], rate = 0.014, shown = '', words = [], timers = [], sayT = 0, cardT = 0, side = 'A', row = 0, dur = 0, msg = '', lastT = 0;
  const later = (f, ms) => timers.push(setTimeout(f, Math.max(0, ms))), stop = () => { timers.forEach(clearTimeout); timers = []; };
  const pos = () => on.now() + on.shift();
  const sung = (i) => { const l = lines[i], n = lines[i + 1], c = l.text.length + 1; return Math.max(300, Math.min(n ? n.t - l.t - 120 : 5000, Math.max(700, c / rate), 9000)); };
  const text = (l) => (side === 'B' && l.en) || l.text;
  // words in brackets are the backing voice: they get their own small line instead of crowding the one you sing
  const split = (s) => { const back = [], main = s.replace(/[([]([^)\]]+)[)\]]/g, (_, x) => { back.push(x.trim()); return ' '; }).replace(/\s+/g, ' ').replace(/\s+([,.!?])/g, '$1').trim(); return main.replace(/[\s,.]/g, '') ? [main, back.join(', ')] : [back.join(', '), '']; };
  function put(i) {
    const key = i + side + lines.length; if (key === shown) return false; shown = key;
    const [m, b] = split(text(lines[i])); now.textContent = ''; ad.textContent = b;
    let c = 0; const all = m.length + 1; words = m.split(' ').filter(Boolean).map((w) => { const s = document.createElement('span'); s.textContent = w; now.append(s, ' '); const o = { s, at: c / all, on: false }; c += w.length + 1; return o; });
    now.className = 'gv-now' + (m.length > 70 ? ' xs' : m.length > 40 ? ' sm' : ''); void now.offsetWidth; now.classList.add('in');
    next.textContent = lines[i + 1] ? split(text(lines[i + 1]))[0] : ''; return true;
  }
  const tape = (a, ms) => { lit.style.transition = 'none'; lit.style.strokeDashoffset = 100 - a * 100; if (ms > 0) { void lit.getBoundingClientRect(); lit.style.transition = 'stroke-dashoffset ' + ms + 'ms linear'; lit.style.strokeDashoffset = 0; } };
  const reels = () => { const p = dur ? Math.min(1, Math.max(0, on.now() / dur)) : 0, r = (q) => Math.sqrt(256 + (1600 - 256) * q) ; [['a', 1 - p, 50], ['b', p, 550]].forEach(([c, q, x]) => { $('.gv-reel.' + c).setAttribute('transform', `translate(${x} 44)`); $('.gv-reel.' + c + ' .gv-wound').setAttribute('r', r(q).toFixed(1)); }); };
  function sync() {
    stop(); reels(); const play = on.playing(); root.classList.toggle('still', !play); root.classList.toggle('empty', !lines.length); paintDeck();
    if (!lines.length) { tape(0, 0); return; }
    const t = pos(), jump = t < lastT - 700; lastT = t; let i = -1; for (let k = 0; k < lines.length && lines[k].t <= t + LINE; k++) i = k;
    // in a real pause the next line is already up, unlit, and the tape runs down to it
    const end = i >= 0 ? lines[i].t + sung(i) : 0, nx = lines[i + 1], wait = i < 0 || (nx && t > end + 250 && nx.t - end > 2200) || (nx && !lines[i].text), d = wait ? i + 1 : i, l = lines[d];
    const fresh = put(d); root.classList.toggle('wait', !!wait);
    if (wait) { words.forEach((w) => { w.on = false; w.s.classList.remove('on'); }); const from = Math.max(0, end), left = l.t - t; tape(1 - Math.min(1, left / Math.max(1, l.t - from)), play ? left : 0); if (play) later(sync, left - LINE + 5); return; }
    const D = sung(d), went = t - l.t; words.forEach((w) => { const at = w.at * D - WORD; if (went >= at) { if (!w.on) { w.on = true; w.s.classList.add('on'); } } else { if (w.on && (fresh || jump)) { w.on = false; w.s.classList.remove('on'); } if (play) later(() => { w.on = true; w.s.classList.add('on'); }, at - went); } });
    tape(Math.min(1, Math.max(0, went / D)), play && went < D ? D - went : 0);
    if (play && nx) later(sync, (nx.t - end > 2200 && t <= end + 250 ? end + 260 - t : nx.t - t - LINE + 5));
  }
  function paintDeck() { const s = on.shift(), v = ['Change song', s ? (Math.abs(s) / 1000).toFixed(1) + ' s ' + (s > 0 ? 'earlier' : 'later') : 'Timing', side === 'A' ? 'Side A: as sung' : 'Side B: meaning']; root.querySelectorAll('.gv-row').forEach((r, i) => { r.classList.toggle('sel', i === row); r.children[1].textContent = v[i]; }); $('.gv-side').textContent = side; }
  const tell = (s, ms = 2600) => { msg = s; say.textContent = s; root.classList.toggle('says', !!s); clearTimeout(sayT); if (s && ms) sayT = setTimeout(() => tell(''), ms); };
  const card = (ms = 4500) => { root.classList.add('carded'); clearTimeout(cardT); cardT = setTimeout(() => root.classList.remove('carded'), ms); };
  // the brightest strong colour on the cover, lifted until it glows on glass
  function colour(img) { try { const c = document.createElement('canvas'); c.width = c.height = 20; const g = c.getContext('2d'); g.drawImage(img, 0, 0, 20, 20); const d = g.getImageData(0, 0, 20, 20).data, bin = new Array(18).fill(0); for (let i = 0; i < d.length; i += 4) { const r = d[i] / 255, a = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, a, b), mn = Math.min(r, a, b), s = mx - mn; if (s < 0.16) continue; let h = mx === r ? ((a - b) / s) % 6 : mx === a ? (b - r) / s + 2 : (r - a) / s + 4; bin[Math.floor((((h * 60) + 360) % 360) / 20)] += s * s * mx; } const top = Math.max(...bin); if (top < 1.2) return ''; return 'hsl(' + (bin.indexOf(top) * 20 + 10) + ' 100% 69%)'; } catch { return ''; } }
  const api = {
    sync, tell, card,
    track(t) { lines = []; shown = ''; words = []; lastT = 0; now.textContent = next.textContent = ad.textContent = ''; dur = t ? t.dur : 0; root.style.removeProperty('--lit'); root.classList.toggle('xmas', !!(t && t.xmas)); $('.gv-card b').textContent = t ? t.name : ''; $('.gv-card span').textContent = t ? t.artist : '';
      const im = $('.gv-card img'); im.hidden = true; if (t && t.art) { im.crossOrigin = 'anonymous'; im.onload = () => { im.hidden = false; const c = colour(im); if (c && !root.classList.contains('xmas')) root.style.setProperty('--lit', c); }; im.src = t.art; } else im.removeAttribute('src'); if (t) card(); sync(); },
    lines(l) { lines = (l || []).filter((x, i, a) => x.text || a[i + 1]).filter((x) => x.text && x.text !== '♪'); shown = ''; const r = []; lines.forEach((x, i) => { const n = lines[i + 1]; if (n && n.t > x.t) r.push((x.text.length + 1) / (n.t - x.t)); }); r.sort((a, b) => a - b); rate = r.length ? Math.max(0.008, r[r.length >> 1]) : 0.014; sync(); },
    xmas(v) { root.classList.toggle('xmas', v); if (v) root.style.removeProperty('--lit'); },
    async flip() { if (side === 'A') { if (!lines.length) return; if (!lines.some((l) => l.en)) { tell('Turning the tape over…', 0); let r = false; try { r = await on.meaning(); } catch { tell('Couldn’t reach the translator'); return; } if (!r) { tell('Already in English'); return; } } tell(''); side = 'B'; } else side = 'A';
      root.classList.add('flip'); setTimeout(() => { shown = ''; sync(); root.classList.remove('flip'); }, 170); },
    toggle() { row = 0; on.toggle(); clearTimeout(cardT); root.classList.remove('carded'); sync(); },
    skip(d) { root.classList.remove('wind', 'back'); void root.offsetWidth; root.classList.add('wind'); root.classList.toggle('back', d < 0); setTimeout(() => root.classList.remove('wind', 'back'), 900); on.skip(d); },
    side: () => side,
    act(d) { if (row === 0) api.skip(d); else if (row === 1) { on.nudge(d * 100); shown = ''; sync(); } else api.flip(); },
    key(k) { const still = !on.playing(); if (k === 'Enter' || k === ' ') api.toggle(); else if (k === 'ArrowLeft' || k === 'ArrowRight') { const d = k === 'ArrowLeft' ? -1 : 1; if (still) api.act(d); else api.skip(d); } else if (k === 'ArrowUp' || k === 'ArrowDown') { if (still) { row = Math.max(0, Math.min(2, row + (k === 'ArrowUp' ? -1 : 1))); paintDeck(); } else api.flip(); } else return false; return true; },
    stop };
  root.addEventListener('click', (e) => { const b = e.target.closest('.gv-row button'); if (b) { row = +b.parentNode.dataset.r; api.act(+b.dataset.d); paintDeck(); } else if (!e.target.closest('.gv-deck')) api.toggle(); });
  return api;
}
if (typeof module !== 'undefined') module.exports = GlassView;
