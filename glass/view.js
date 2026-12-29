'use strict';
/* J-Card on glass: one line of the song, floating low in your view.
   You see the line as it is sung; a swipe up turns it to what it means. The words light up in the cover's colour at the
   pace of the singing. Under them runs the sound wave from the logo: it fills across during a line and, in a gap, counts
   you in to the next one, with a hairline below for how far the song is. There are no buttons to look at: pinch, swipe
   sideways, swipe up. Black gives off no light, so the top of the view stays empty and clear. Timers wake exactly when
   something changes; there is no frame loop. */
function GlassView(root, on) {
  const LINE = 130, WORD = 110; // ms ahead, so a word is lit as it is heard
  const ch = (d) => `<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const L = ch('M7.5 2.5 4 6l3.5 3.5'), R = ch('M4.5 2.5 8 6l-3.5 3.5');
  // the wave: 29 rounded bars. For Christmas songs they become a string of lights that switch on as you sing
  const X = (k) => 112 + k * 17, H = [14, 26, 40, 22, 52, 34, 18, 44, 60, 30, 20, 48, 36, 56, 24, 40, 16, 50, 32, 62, 28, 44, 20, 54, 36, 24, 46, 30, 16];
  const bars = '<g class="gv-bars" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round">' + H.map((h, k) => `<path d="M${X(k)} ${44 - h / 2}V${44 + h / 2}"/>`).join('') + '</g>';
  const B = ['#ff6a5c', '#ffc65a', '#6fd696', '#ffffff'], bulbs = '<g class="gv-bulbs">' + H.slice(0, 14).map((h, k) => { const x = 120 + k * 35, y = 30 + (h % 11), a = (h % 7 - 3) * 8, c = B[k % 4]; return `<g transform="translate(${x} ${y}) rotate(${a})"><circle cy="8" r="14" fill="${c}" opacity=".22"/><ellipse cy="8" rx="5.5" ry="9" fill="${c}"/></g>`; }).join('') + '</g>';
  root.classList.add('gv'); root.innerHTML = `<div class="gv-card"><img alt="" hidden><div><b></b><span></span></div></div>
    <div class="gv-deck" role="group" aria-label="Paused">${[['Song', 'Previous song', 'Next song'], ['Timing', 'Lyrics later', 'Lyrics earlier'], ['Words', 'Lyrics or meaning', 'Lyrics or meaning']].map((r, i) => `<div class="gv-row" data-r="${i}"><button type="button" tabindex="-1" data-d="-1" aria-label="${r[1]}">${L}</button><span></span><button type="button" tabindex="-1" data-d="1" aria-label="${r[2]}">${R}</button></div>`).join('')}</div>
    <div class="gv-say" aria-live="polite"></div>
    <div class="gv-words"><p class="gv-ad"></p><p class="gv-now"></p><p class="gv-next"></p></div>
    <div class="gv-wave" aria-hidden="true"><svg viewBox="0 0 600 96"><g class="gv-j" fill="none" stroke-width="9.4" stroke-linecap="round" transform="translate(-14 -8)"><path d="M62 20V58A17 17 0 0 1 28 58" stroke="#fff"/><path class="gv-b" pathLength="100" d="M45 30V59" stroke="var(--lit)"/><path class="gv-b two" pathLength="100" d="M79 28V67" stroke="var(--lit)"/></g>${bars}${bulbs}<path class="gv-song" d="M112 92H588"/><path class="gv-far" pathLength="100" d="M112 92H588"/></svg><svg class="gv-lit" viewBox="0 0 600 96">${bars}${bulbs}</svg></div>`;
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
  // a: how much of the wave is filled (0 to 1), then how long until it is full. The logo and the bars share one picture, so the fill starts at the first bar
  const cut = (a) => 'inset(0 ' + ((1 - (a <= 0 ? 0.17 : 0.17 + a * 0.83)) * 100).toFixed(2) + '% 0 0)';
  const wave = (a, ms) => { lit.style.transition = 'none'; lit.style.clipPath = cut(a); if (ms > 0) { void lit.getBoundingClientRect(); lit.style.transition = 'clip-path ' + ms + 'ms linear'; lit.style.clipPath = cut(1); } };
  const far = () => { const p = dur ? Math.min(1, Math.max(0, on.now() / dur)) : 0; $('.gv-far').style.strokeDasharray = (p * 100).toFixed(1) + ' 200'; };
  function sync() {
    stop(); far(); const play = on.playing(); root.classList.toggle('still', !play); root.classList.toggle('empty', !lines.length); paintDeck();
    if (!lines.length) { wave(0, 0); return; }
    const t = pos(), jump = t < lastT - 700; lastT = t; let i = -1; for (let k = 0; k < lines.length && lines[k].t <= t + LINE; k++) i = k;
    // in a real pause the next line is already up, unlit, and the wave runs down to it
    const end = i >= 0 ? lines[i].t + sung(i) : 0, nx = lines[i + 1], wait = i < 0 || (nx && t > end + 250 && nx.t - end > 2200) || (nx && !lines[i].text), d = wait ? i + 1 : i, l = lines[d];
    const fresh = put(d); root.classList.toggle('wait', !!wait);
    if (wait) { words.forEach((w) => { w.on = false; w.s.classList.remove('on'); }); const from = Math.max(0, end), left = l.t - t; wave(1 - Math.min(1, left / Math.max(1, l.t - from)), play ? left : 0); if (play) later(sync, left - LINE + 5); return; }
    const D = sung(d), went = t - l.t; words.forEach((w) => { const at = w.at * D - WORD; if (went >= at) { if (!w.on) { w.on = true; w.s.classList.add('on'); } } else { if (w.on && (fresh || jump)) { w.on = false; w.s.classList.remove('on'); } if (play) later(() => { w.on = true; w.s.classList.add('on'); }, at - went); } });
    wave(Math.min(1, Math.max(0, went / D)), play && went < D ? D - went : 0);
    if (play && nx) later(sync, (nx.t - end > 2200 && t <= end + 250 ? end + 260 - t : nx.t - t - LINE + 5));
  }
  function paintDeck() { const s = on.shift(), v = ['Change song', s ? (Math.abs(s) / 1000).toFixed(1) + ' s ' + (s > 0 ? 'earlier' : 'later') : 'Timing', side === 'A' ? 'As it is sung' : 'What it means']; root.querySelectorAll('.gv-row').forEach((r, i) => { r.classList.toggle('sel', i === row); r.children[1].textContent = v[i]; }); }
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
    async flip() { if (side === 'A') { if (!lines.length) return; if (!lines.some((l) => l.en)) { tell('Finding the meaning…', 0); let r = false; try { r = await on.meaning(); } catch { tell('Couldn’t reach the translator'); return; } if (!r) { tell('Already in English'); return; } } tell(''); side = 'B'; } else side = 'A';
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
