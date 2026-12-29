/* Project pages: one renderer, two worlds.
   UX projects open as a Figma file; game projects open at that game's arcade cabinet.
   Content comes from work.js (WORK), pages.js (PAGES) and cases.js (CASES). */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const W = s => (window.toWebp ? toWebp(s) : s);   // smaller .webp twin when there is one (webp.js)
  const MK_UX = '<svg viewBox="40 30 160 180" aria-hidden="true"><path d="M70 190 L120 50 L170 190" fill="none" stroke="#ecebe7" stroke-width="24" stroke-linejoin="round" stroke-linecap="round"/><path d="M92 140 C110 128 132 152 150 140" fill="none" stroke="#ecebe7" stroke-width="24" stroke-linecap="round"/><rect x="62" y="182" width="16" height="16" fill="#1e1e1e" stroke="#3f63d8" stroke-width="4"/><rect x="112" y="42" width="16" height="16" fill="#1e1e1e" stroke="#3f63d8" stroke-width="4"/><rect x="162" y="182" width="16" height="16" fill="#1e1e1e" stroke="#3f63d8" stroke-width="4"/><line x1="150" y1="140" x2="190" y2="112" stroke="#3f63d8" stroke-width="3"/><circle cx="190" cy="112" r="7" fill="#1e1e1e" stroke="#3f63d8" stroke-width="3"/><rect x="143" y="133" width="14" height="14" fill="#3f63d8"/></svg>', MK_G = '<svg viewBox="-6 -6 236 236" aria-hidden="true"><g id="g-blocks"><rect x="60" y="0" width="20" height="20" fill="#ecebe7"/><rect x="80" y="0" width="20" height="20" fill="#ecebe7"/><rect x="100" y="0" width="20" height="20" fill="#ecebe7"/><rect x="120" y="0" width="20" height="20" fill="#ecebe7"/><rect x="140" y="0" width="20" height="20" fill="#ecebe7"/><rect x="40" y="20" width="20" height="20" fill="#ecebe7"/><rect x="60" y="20" width="20" height="20" fill="#ecebe7"/><rect x="80" y="20" width="20" height="20" fill="#ecebe7"/><rect x="100" y="20" width="20" height="20" fill="#ecebe7"/><rect x="120" y="20" width="20" height="20" fill="#ecebe7"/><rect x="140" y="20" width="20" height="20" fill="#ecebe7"/><rect x="160" y="20" width="20" height="20" fill="#ecebe7"/><rect x="20" y="40" width="20" height="20" fill="#ecebe7"/><rect x="40" y="40" width="20" height="20" fill="#ecebe7"/><rect x="60" y="40" width="20" height="20" fill="#ecebe7"/><rect x="140" y="40" width="20" height="20" fill="#ecebe7"/><rect x="160" y="40" width="20" height="20" fill="#ecebe7"/><rect x="180" y="40" width="20" height="20" fill="#ecebe7"/><rect x="0" y="60" width="20" height="20" fill="#ecebe7"/><rect x="20" y="60" width="20" height="20" fill="#ecebe7"/><rect x="160" y="60" width="20" height="20" fill="#ecebe7"/><rect x="180" y="60" width="20" height="20" fill="#ecebe7"/><rect x="0" y="80" width="20" height="20" fill="#ecebe7"/><rect x="20" y="80" width="20" height="20" fill="#ecebe7"/><rect x="0" y="100" width="20" height="20" fill="#ecebe7"/><rect x="20" y="100" width="20" height="20" fill="#ecebe7"/><rect x="140" y="100" width="20" height="20" fill="#ecebe7"/><rect x="160" y="100" width="20" height="20" fill="#ecebe7"/><rect x="180" y="100" width="20" height="20" fill="#ecebe7"/><rect x="200" y="100" width="20" height="20" fill="#ecebe7"/><rect x="0" y="120" width="20" height="20" fill="#ecebe7"/><rect x="20" y="120" width="20" height="20" fill="#ecebe7"/><rect x="140" y="120" width="20" height="20" fill="#ecebe7"/><rect x="160" y="120" width="20" height="20" fill="#ecebe7"/><rect x="180" y="120" width="20" height="20" fill="#ecebe7"/><rect x="200" y="120" width="20" height="20" fill="#ecebe7"/><rect x="0" y="140" width="20" height="20" fill="#ecebe7"/><rect x="20" y="140" width="20" height="20" fill="#ecebe7"/><rect x="180" y="140" width="20" height="20" fill="#ecebe7"/><rect x="200" y="140" width="20" height="20" fill="#ecebe7"/><rect x="20" y="160" width="20" height="20" fill="#ecebe7"/><rect x="40" y="160" width="20" height="20" fill="#ecebe7"/><rect x="60" y="160" width="20" height="20" fill="#ecebe7"/><rect x="180" y="160" width="20" height="20" fill="#ecebe7"/><rect x="40" y="180" width="20" height="20" fill="#ecebe7"/><rect x="60" y="180" width="20" height="20" fill="#ecebe7"/><rect x="80" y="180" width="20" height="20" fill="#ecebe7"/><rect x="100" y="180" width="20" height="20" fill="#ecebe7"/><rect x="120" y="180" width="20" height="20" fill="#ecebe7"/><rect x="60" y="200" width="20" height="20" fill="#ecebe7"/><rect x="80" y="200" width="20" height="20" fill="#ecebe7"/><rect x="100" y="200" width="20" height="20" fill="#ecebe7"/><rect x="120" y="200" width="20" height="20" fill="#ecebe7"/><rect x="140" y="200" width="20" height="20" fill="#ecebe7"/></g><g id="play-button"><rect x="80" y="60" width="20" height="20" fill="#e55a24"/><rect x="80" y="80" width="20" height="20" fill="#e55a24"/><rect x="100" y="80" width="20" height="20" fill="#e55a24"/><rect x="80" y="100" width="20" height="20" fill="#e55a24"/><rect x="100" y="100" width="20" height="20" fill="#e55a24"/><rect x="120" y="100" width="20" height="20" fill="#e55a24"/><rect x="80" y="120" width="20" height="20" fill="#e55a24"/><rect x="100" y="120" width="20" height="20" fill="#e55a24"/><rect x="80" y="140" width="20" height="20" fill="#e55a24"/></g></svg>';
  const src = s => { s = W(s); return I + (s.includes('%') ? s : encodeURI(s)); };
  const UX = ['myon', 'cogniva', 'dishcover', 'heard', 'lyricwave'];
  const GAMES = ['hooker', 'demortuis', 'strife', 'marlowe'];
  const ACC = { hooker: '#e55a24', demortuis: '#3df2ff', strife: '#ffd34d', marlowe: '#39ffb6' };
  const id = window.PROJECT_ID || new URLSearchParams(location.search).get('p');
  const p = WORK.find(w => w.id === id), main = $('#main');
  if (!p) { main.innerHTML = '<p style="padding:40px">That project isn\'t here. <a href="index.html">Back to the table</a></p>'; return; }

  const EXTRAS = ['ecgc', 'forsyth', 'buko'], OTHER = ['zeal', 'rov', 'revelation'];
  const isO = OTHER.includes(p.id), isUX = p.type === 'ux', isX = EXTRAS.includes(p.id) || isO, world = isUX ? 'figma' : isX ? 'paper' : 'arcade';
  const root = document.documentElement; root.dataset.world = world;
  if (!isUX && !isX) root.style.setProperty('--acc', ACC[p.id] || '#e55a24');
  const g = PAGES[p.id] || {}, c = (typeof CASES !== 'undefined' && CASES[p.id]) || {};
  const list = isUX ? UX : isO ? OTHER : isX ? EXTRAS : GAMES, home = isUX ? 'index.html#ux' : isO ? 'index.html' : isX ? 'index.html#extras' : 'index.html#games';
  const next = WORK.find(w => w.id === list[(list.indexOf(p.id) + 1) % list.length]) || p;
  document.title = `${p.name}, by Anish Goel`;
  const md = document.querySelector('meta[name=description]'); if (md) md.content = p.line;

  const ext = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
  const links = [p.play && { label: p.playLabel || 'Play it in your browser', href: p.play }, p.href && { label: p.hrefLabel || 'Open', href: p.href }, ...(g.links || [])].filter(Boolean).filter((l, i, a) => a.findIndex(x => x.href === l.href) === i)
    .filter(l => { const rr = c.reel || {}; return !(rr.youtube && l.href.includes(rr.youtube)) && !(rr.game && l.href === rr.game) && !(rr.video && l.href === rr.video); });   // the picture's own play button already does this
  const cta = links.length ? `<div class="cta">${links.map(l => `<a class="btn" href="${esc(l.href)}"${ext(l.href)}>${esc(l.label)}</a>`).join('')}</div>` : '';
  const facts = c.part || [...(g.meta || []), ['Year', p.year]];
  const did = c.did || (p.did ? [p.did] : []);
  const dim = x => { const d = (window.IMGDIM || {})[decodeURI(W(x))]; return d ? ` width="${d[0]}" height="${d[1]}"` : ''; };
  const img = (x, alt = '') => `<img src="${src(x)}" alt="${esc(alt)}"${dim(x)} loading="lazy" decoding="async" />`;
  const zb = (x, alt = '') => `<button type="button" data-zoom="${src(x)}" aria-label="${alt ? 'Open larger: ' + esc(alt) : 'Open the picture larger'}">${img(x, alt)}</button>`;
  const people = ps => `<ul class="people">${ps.map(([a, b, url]) => {
    const me = a === 'Anish Goel', ini = a.split(/\s+/).map(w => w[0]).slice(0, 2).join('');
    const inner = `<span class="av" aria-hidden="true">${esc(ini)}</span><b>${esc(a)}</b>${b ? `<span class="role">${esc(b)}</span>` : ''}${url ? '<span class="in"><i aria-hidden="true">in</i>LinkedIn</span>' : me ? '<span class="role">That\'s me</span>' : ''}`;
    return `<li${me ? ' class="me"' : ''}>${url ? `<a class="card" href="${esc(url)}" target="_blank" rel="noopener" >${inner}<span class="sr"> (opens in a new tab)</span></a>` : `<div class="card">${inner}</div>`}</li>`;
  }).join('')}</ul>`;
  const credits = (g.after || []).filter(s => s.people || s.tools);
  const more = [...(c.more || [])];

  // the first screen: the thing itself
  const r = c.reel || (p.cover ? {} : null);
  let reel = '';
  if (r && r.video) reel = `<div class="cs-reel poster" id="reel"><img src="${src(r.poster)}" alt="" /><button type="button" class="playb" data-video="${src(r.video)}"><span>${esc(r.label || 'Play')}</span></button></div>`;
  else if (r && r.game) reel = `<div class="cs-reel poster game" id="reel"><img src="${src(r.poster)}" alt="" /><button type="button" class="playb" data-game="${esc(r.game)}"><span>${esc(r.label || 'Play it here')}</span></button></div>`;
  else if (r && r.youtube) reel = `<div class="cs-reel poster" id="reel"><img src="${src(r.poster)}" alt="" /><button type="button" class="playb" data-yt="${esc(r.youtube)}"><span>${esc(r.label || 'Watch')}</span></button></div>`;
  else if (r && !r.full) reel = `<div class="cs-reel" style="--rb:${esc(r.bg || p.bg || '#141414')}"><img src="${r.img ? src(r.img) : esc(W(p.cover))}" alt="${esc(p.name)}" fetchpriority="high" /></div>`;
  const playable = r && (r.video || r.game || r.youtube);

  // one beat of the case: the same pieces in both worlds, dressed differently around them
  const beatInner = (b, k, rowCls) => {
    if (b.widget) return { cls: 'cs-widget', html: `<div class="t"><p class="cs-tag">${esc(b.tag)}</p><h2>${esc(b.claim)}</h2>${b.desc ? `<p class="cs-desc">${esc(b.desc)}</p>` : ''}</div><div data-widget="${esc(b.widget)}"></div>` };
    let fig = '', extra = '', below = '';
    if (b.img) fig = `<figure class="cs-fig${b.phone ? ' phone' : ''}" data-zoom="${src(b.img)}">${img(b.img, b.cap || b.claim || '')}</figure>`;
    if (b.list) extra += `<ul class="cs-list">${b.list.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
    if (b.nums) extra += `<div class="cs-nums">${b.nums.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
    if (b.cards) below += `<div class="cs-cards${b.tall ? ' tall' : ''}">${b.cards.map(([t, d, im, w]) => `<div${w ? ' class="wide"' : ''}><b>${esc(t)}</b>${d ? `<span>${esc(d)}</span>` : ''}${im ? `<img src="${src(im)}" alt="${esc(t)}" data-zoom="${src(im)}" loading="lazy" />` : ''}</div>`).join('')}</div>`;
    if (b.pairs) below += `<div class="cs-pairs" data-n="${b.pairs.length}">${b.pairs.map(([l, im]) => `<figure data-zoom="${src(im)}">${l ? `<figcaption>${esc(l)}</figcaption>` : ''}${img(im, l ? '' : '')}</figure>`).join('')}</div>`;
    if (b.phones) below += `<div class="cs-phones">${b.phones.map(x => zb(x)).join('')}</div>`;
    const wide = !fig;
    const t = `<div class="t"><p class="cs-tag">${esc(b.tag)}</p><h2>${esc(b.claim)}</h2>${b.by ? `<p class="cs-desc cs-by">Drawn by <a href="${esc(b.by[1])}" target="_blank" rel="noopener"><b>${esc(b.by[0])}</b></a>.</p>` : ''}${b.desc ? `<p class="cs-desc">${esc(b.desc)}</p>` : ''}${extra}</div>`;
    return { cls: '', html: `<div class="${rowCls}${wide ? ' wide' : ''}${!wide && k % 2 ? ' flip' : ''}">${t}${fig}</div>${below}` };
  };
  // a project with no written case yet tells its story from its page notes
  const beats = c.beats && c.beats.length ? c.beats : (g.sections || []).map(sec => ({ tag: sec.h, claim: sec.big || sec.h, desc: (sec.p || []).join(' '), list: sec.steps ? sec.steps.map(x => x[0]) : (sec.list || null) }));
  if (!more.length && !(c.beats && c.beats.length) && p.shots) more.push(...p.shots.slice(0, 8));

  if (isUX) {
    // ---------------- the Figma file ----------------
    const frames = [];   // [id, label, html]
    const frame = (fid, name, html, tag, narrow) => frames.push([fid, name, narrow, `<section class="fg-frame" id="${fid}" aria-label="${esc(name)}"${narrow ? ' data-narrow' : ''}><div class="fg-lbl"><b>${esc(tag || name)}</b><span>Frame ${frames.length + 1}</span></div>${html}</section>`]);
    frame('cover', 'Cover', `<div class="fg-box"><div class="fg-hero"><div>
        ${p.award ? `<p class="fg-award"><span class="fg-chip">${esc(g.award || p.award)}</span></p>` : ''}
        <h1 class="${p.name.length > 12 ? 'long' : ''}">${esc(p.name)}</h1>
        <p class="fg-hook">${esc(c.hook || p.line)}</p>${c.sub ? `<p class="fg-sub">${esc(c.sub)}</p>` : ''}${cta}</div>${reel}</div></div>`, `${p.name} / Cover`);
    frame('brief', 'Brief', `<div class="fg-props-inline"><div class="fg-box"><dl>${facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>${did.length ? `<div><p class="fg-dt">My part</p><ul class="fg-did">${did.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}</div></div>
      ${g.stats ? `<div class="fg-stats">${g.stats.map(([a, b]) => `<div class="fg-note"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>` : ''}`, g.stats ? 'Brief' : 'Brief', !g.stats);
    beats.forEach((b, k) => { const x = beatInner(b, k, 'fg-beat'); frame('f' + (k + 1), b.claim, `<div class="fg-box ${x.cls}">${x.html}</div>`, b.tag); });
    frame('outcome', 'Outcome', `<div class="fg-box fg-out"><p class="fg-tag">Outcome</p><p>${esc(c.outcome || p.result || '')}</p></div>`);
    if (more.length) frame('more', 'More from the project', `<div class="fg-box"><p class="fg-tag">More from the project</p><div class="cs-wall">${more.map(x => zb(x)).join('')}</div></div>`);
    if (credits.length) frame('credits', 'Credits', `<div class="fg-box fg-end">${credits.map(s => `<section><h3>${esc(s.h)}</h3>${s.people ? people(s.people) : ''}${s.tools ? `<ul class="cs-tools">${s.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</section>`).join('')}</div>`);
    const nc = CASES[next.id] || {}, nr = nc.reel || {}, nImg = nr.poster ? src(nr.poster) : nr.img ? src(nr.img) : next.cover;
    frame('next', 'Next file', `<a class="fg-box fg-next" href="work-${next.id}.html" style="display:grid"><div><small>Next file in UX</small><b>${esc(next.name)}</b><em>Open it &#8594;</em></div><div class="pv" style="--rb:${esc(nr.bg || next.bg || '#141414')}"><img src="${esc(nImg)}" alt="" loading="lazy" /></div></a>`);

    const icon = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1v10M9 1v10M1 3h10M1 9h10"/></svg>';
    const layers = frames.map(([fid, name, nar]) => `<li${nar ? ' data-narrow' : ''}><a href="#${fid}" data-f="${fid}">${icon}<span>${esc(name)}</span></a></li>`).join('');
    const live = links[0];
    main.innerHTML = `
      <header class="fg-top">
        <div class="fg-l"><a class="cs-home" href="index.html" aria-label="Anish Goel, home">${MK_UX}</a></div>
        <nav class="fg-file" aria-label="Breadcrumb"><span>Anish's files</span><i>/</i><span>UX</span><i>/</i><b>${esc(p.name)}</b></nav>
        <div class="fg-r"><span class="fg-av" title="Anish Goel" aria-hidden="true">AG</span></div>
      </header>
      <nav class="fg-chips" aria-label="Frames">${frames.map(([fid, name]) => `<a href="#${fid}" data-f="${fid}">${esc(name.length > 26 ? name.slice(0, 24) + '…' : name)}</a>`).join('')}</nav>
      <div class="fg-shell">
        <aside class="fg-panel left" aria-label="Layers"><div class="fg-tabs" aria-hidden="true"><span class="on">Layers</span><span>Assets</span></div><p class="fg-h">${esc(p.name)}</p><ol class="fg-layers">${layers}</ol></aside>
        <div class="fg-canvas" id="canvas">${frames.map(f => f[3]).join('')}</div>
        <aside class="fg-panel right" aria-label="Properties"><div class="fg-tabs" aria-hidden="true"><span class="on">Design</span><span>Prototype</span></div>
          <div class="fg-prop"><p class="fg-h" style="padding-left:0">Frame</p><dl>${facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}${p.award ? `<div><dt>Award</dt><dd><span class="fg-chip">${esc(p.award)}</span></dd></div>` : ''}</dl></div>
          ${did.length ? `<div class="fg-prop"><p class="fg-h" style="padding-left:0">My part</p><ul class="fg-did">${did.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
          <div class="fg-prop"><p class="fg-h" style="padding-left:0">Fill</p><div class="fg-swatch"><i style="background:${esc(p.bg || '#141414')}"></i>${p.id === 'lyricwave' ? '<i style="background:#1c1c1f"></i><i style="background:#f7ab0a"></i><i style="background:#ffffff"></i>' : '<i style="background:#f3a83b"></i><i style="background:#2c2c2c"></i>'}</div></div>
        </aside>
      </div>`;
    // which frame you're on lights its layer and chip
    const marks = [...document.querySelectorAll('[data-f]')];
    const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const fid = e.target.id; document.querySelectorAll('.fg-frame.on').forEach(f => f.classList.remove('on')); e.target.classList.add('on');
      marks.forEach(m => m.classList.toggle('on', m.dataset.f === fid)); const chip = document.querySelector(`.fg-chips a[data-f="${fid}"]`); if (chip) chip.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.fg-frame').forEach(f => io.observe(f));
  } else if (isX) {
    // ---------------- paper: the extras live on the same desk as the home page ----------------
    const nc = CASES[next.id] || {}, nr = nc.reel || {}, nImg = nr.poster ? src(nr.poster) : nr.img ? src(nr.img) : next.cover;
    const heroPic = reel || (p.cover ? `<div class="cs-reel"><img src="${esc(W(p.cover))}" alt="${esc(p.name)}" fetchpriority="high" /></div>` : '');
    const rule = '<svg class="pp-rule" viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 6 C220 4 470 9 720 5 S950 7 997 6"/></svg>';
    main.innerHTML = `
      <header class="pp-top"><a class="pp-me" href="index.html">Anish Goel</a></header>
      <section class="pp-hero">
        <div><p class="pp-crumb">Extras / ${esc(p.label)}, ${esc(p.year)}</p>
          <h1 class="${p.name.length > 14 ? 'long' : ''}">${esc(p.name)}</h1>
          ${p.award ? `<p class="pp-award">${esc(g.award || p.award)}</p>` : ''}
          <p class="pp-hook">${esc(c.hook || p.line)}</p>${c.sub ? `<p class="pp-sub">${esc(c.sub)}</p>` : ''}${cta}</div>
        ${heroPic ? `<div class="pp-photo"><span class="tape" aria-hidden="true"></span>${heroPic}</div>` : ''}
      </section>
      <div class="pp-body">
        <div class="pp-card"><dl>${facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
          ${did.length ? `<div class="pp-did"><h2>My part</h2><ul>${did.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}</div>
        ${g.stats ? `<div class="pp-notes">${g.stats.map(([a, b]) => `<div class="pp-note"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>` : ''}
        ${beats.map((b, k) => { const x = beatInner(b, k, 'pp-row'); return `${rule}<section class="pp-beat ${x.cls}">${x.html}</section>`; }).join('')}
        ${rule}<section class="pp-out"><p>${esc(c.outcome || p.result || '')}</p></section>
        ${more.length ? `<section class="pp-more"><h2>More from the project</h2><div class="cs-wall">${more.map(x => zb(x)).join('')}</div></section>` : ''}
        ${credits.length ? `<div class="pp-end">${credits.map(s2 => `<section><h2>${esc(s2.h)}</h2>${s2.people ? people(s2.people) : ''}${s2.tools ? `<ul class="cs-tools">${s2.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</section>`).join('')}</div>` : ''}
        <a class="pp-next" href="work-${next.id}.html"><div><small>Next on the desk</small><b>${esc(next.name)}</b><em>Open it &#8594;</em></div><div class="pv"><span class="tape" aria-hidden="true"></span><img src="${esc(nImg)}" alt="" loading="lazy"${next.id === 'ecgc' ? ' style="object-position:50% 18%"' : ''} /></div></a>
      </div>`;
  } else {
    // ---------------- the arcade cabinet ----------------
    const full = r && r.full, nAcc = ACC[next.id] || '#e55a24';
    const lvls = beats.map((b, k) => { const x = beatInner(b, k, 'ar-row');
      return `<section class="ar-beat ${x.cls}" id="lv${k + 1}" style="--pr:${Math.round((k + 1) / beats.length * 100)}%"><p class="lv"><b>${String(k + 1).padStart(2, '0')}</b>${esc(b.tag || '')}</p>${x.html}</section>`; }).join('');
    const nc = CASES[next.id] || {}, nr = nc.reel || {}, nImg = nr.poster ? src(nr.poster) : nr.img ? src(nr.img) : next.cover;
    main.innerHTML = `
      <header class="ar-top"><a class="cs-home" href="index.html" aria-label="Anish Goel, home">${MK_G}</a><span>${esc(p.name)}</span></header>
      ${full ? `<section class="ar-full" style="--rb:${esc(r.bg || '#111')};--bgimg:url('${src(r.img)}')"><div class="bd" aria-hidden="true"></div><img src="${src(r.img)}" alt="${esc(p.name)} box art" fetchpriority="high" /></section>` : ''}
      <section class="ar-hero${full ? ' is-full' : ''}">
        ${full ? '' : `<div class="ar-cab"><div class="ar-screen">${reel}</div></div>`}
        <div class="ar-panel"><div><p class="ar-crumb"><a href="index.html#games">Games</a> / ${esc(p.label)} / ${esc(p.year)}</p><h1 class="ar-title">${esc(p.name)}</h1><p class="ar-hook">${esc(c.hook || p.line)}</p>${c.sub ? `<p class="ar-sub">${esc(c.sub)}</p>` : ''}${(c.mine || (c.part && c.part[0])) ? `<p class="ar-role"><span>My part</span>${esc(c.mine || c.part[0][1])}</p>` : ''}</div>${cta}</div>
      </section>
      <div class="ar-hud">
        ${g.stats ? `<div class="ar-stats">${g.stats.map(([a, b]) => `<div class="ar-stat"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>` : ''}
        <div class="ar-sel"><section class="ar-card"><h2>The project</h2><dl>${facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section>
          ${did.length ? `<section class="ar-card"><h2>What I did</h2><ul>${did.map(t => `<li>${esc(t)}</li>`).join('')}</ul></section>` : ''}</div>
      </div>
      <div class="ar-lvl">
        ${lvls}
        <section class="ar-out"><p class="over">The result</p><p>${esc(c.outcome || p.result || '')}</p></section>
        ${c.code ? `<section class="ar-code"><p class="over">The code</p><a href="${esc(c.code[1])}" target="_blank" rel="noopener">${esc(c.code[0])} &#8599;</a></section>` : ''}
        ${more.length ? `<section class="ar-more"><h2>More from the game</h2><div class="cs-wall">${more.map(x => zb(x)).join('')}</div></section>` : ''}
        ${credits.length ? `<div class="ar-end">${credits.map(s => `<section><h3>${esc(s.h)}</h3>${s.people ? people(s.people) : ''}${s.tools ? `<ul class="cs-tools">${s.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</section>`).join('')}</div>` : ''}
        <a class="ar-next" href="work-${next.id}.html" style="--nacc:${nAcc}"><div><small>NEXT GAME</small><b>${esc(next.name)}</b><em>Open it &#9654;</em></div><div class="pv"><img src="${esc(nImg)}" alt="" loading="lazy" /></div></a>
      </div>`;
  }

  // phones: the same section bar as the home page, always under your thumb
  { const I2 = { resume: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/>', table: '<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>', ux: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><circle cx="16.5" cy="16.5" r="3.5"/>',
      games: '<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8 10v4M6 12h4"/><circle cx="15.5" cy="11" r=".9"/><circle cx="17.5" cy="13" r=".9"/>', about: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.6 3.6-5.6 7-5.6s6.2 2 7 5.6"/>', studio: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 9h17"/><path d="M6.5 7h.01M9 7h.01"/><path d="M8 13h5M8 16h8"/>', contact: '<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>' };
    const tabs = [['table', 'Home', 'index.html'], ['ux', 'UX', 'index.html#ux'], ['games', 'Games', 'index.html#games'], ['studio', 'Studio', 'portfolios.html'], ['contact', 'Contact', 'contact.html'], ['resume', 'Résumé', isUX ? 'resume/Anish_Goel_Resume_UX.pdf?v=1' : isX ? 'resume/Anish_Goel_Resume.pdf?v=3' : 'resume/Anish_Goel_Resume_Game.pdf?v=1']];
    const bar = document.createElement('nav'); bar.className = 'tabbar'; bar.setAttribute('aria-label', 'Sections');
    bar.innerHTML = tabs.map(([k, l, h]) => `<a href="${h}" data-t="${k}"${k === 'resume' ? ' class="tres" target="_blank" rel="noopener"' : ''}${k === (isUX ? 'ux' : isX ? '' : 'games') ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${I2[k]}</svg><span>${l}</span>${k === 'resume' ? '<span class="sr"> (PDF, opens in a new tab)</span>' : ''}</a>`).join('');
    document.body.appendChild(bar); }

  // interactive pieces (strife.js, cogniva.js, lw-page.js)
  main.querySelectorAll('[data-widget]').forEach(w => { const f = window.WIDGETS && WIDGETS[w.dataset.widget]; if (f) f(w); });

  // the reel plays where it sits
  const pb = main.querySelector('.playb');
  if (pb) pb.addEventListener('click', () => {
    const box = $('#reel'); box.classList.remove('poster');
    if (pb.dataset.game) { box.innerHTML = `<iframe class="gamef" src="${esc(pb.dataset.game)}" title="Play ${esc(p.name)}" allow="fullscreen; autoplay" allowfullscreen></iframe><button type="button" class="fsb">Full screen</button>`; const f = box.querySelector('iframe'); f.focus(); box.querySelector('.fsb').addEventListener('click', () => (box.requestFullscreen ? box.requestFullscreen() : f.requestFullscreen()).then(() => f.focus())); return; }
    if (pb.dataset.video) box.innerHTML = `<video src="${esc(pb.dataset.video)}" controls autoplay playsinline aria-label="Play session of ${esc(p.name)}"></video>`;
    else box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(pb.dataset.yt)}?autoplay=1" title="${esc(p.name)} trailer" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  });

  // pictures open larger; arrows and the keyboard move between them
  const lb = $('#lb'), lbImg = $('#lbImg'), zooms = [...document.querySelectorAll('[data-zoom]')];
  let z = 0;
  const show = n => { z = (n + zooms.length) % zooms.length; lbImg.src = zooms[z].dataset.zoom; };
  zooms.forEach((b, n) => { b.addEventListener('click', () => { show(n); lb.showModal(); });
    // figures that zoom work from the keyboard too
    if (b.tagName !== 'BUTTON' && b.tagName !== 'A') { const t = b.tagName === 'FIGURE' ? (b.querySelector('img') || b) : b; const cap = b.querySelector && b.querySelector('figcaption'); const nm = (cap && cap.textContent.trim()) || (t.getAttribute && t.getAttribute('alt')) || ''; t.tabIndex = 0; t.setAttribute('role', 'button'); if (!t.getAttribute('aria-label')) t.setAttribute('aria-label', nm ? 'Open larger: ' + nm : 'Open the picture larger'); t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(n); lb.showModal(); } }); } });
  $('#lbPrev').addEventListener('click', () => show(z - 1));
  $('#lbNext').addEventListener('click', () => show(z + 1));
  $('#lbClose').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(z - 1); if (e.key === 'ArrowRight') show(z + 1); });
})();
