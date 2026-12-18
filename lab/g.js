/* shared data and base styles for the Games-section concept demos */
window.G = [
  { id:'hooker', name:'Hooker', kind:'2D action platformer', engine:'Unity', team:'Team of 4', role:'Game dev + level design', made:'4 levels · 4 bosses', play:'Free on itch.io',
    art:'../images/hooker/itch-shot-2.webp', shot:'../images/hooker/itch-shot-1.webp', hue:'#1f8fb0', chapter:'The Seven Seas',
    line:'Four pirates. One of them is your father. Hook your way across the seven seas to find out which.' },
  { id:'demortuis', name:'De Mortuis', kind:'Visual novel', engine:'Twine', team:'Duo', role:'Writer + builder', made:'6 endings · 31 backgrounds', play:'Playable in the browser',
    art:'../images/hc/demortuis.webp', shot:'../images/demortuis/library.webp', hue:'#a46ad0', chapter:'2:07 a.m.',
    line:'You died the night after Iris\'s funeral. A voice sends you back one week to keep Iris and Naomi alive.' },
  { id:'strife', name:'Strife of the Sovereigns', kind:'Board game', engine:'Tabletop, printed', team:'Team of 4', role:'Rules, cards, box, print', made:'73 cards · 144 tokens', play:'Printed and boxed',
    art:'../images/strife/keyart.webp', shot:'../images/strife/board.webp', hue:'#e0a23a', chapter:'Four Crowns',
    line:'Four kingdoms share one land. Only one sovereign will still wear a crown.' },
  { id:'marlowe', name:'Midnight at Marlowe Manor', kind:'Horror mystery', engine:'Processing', team:'Solo', role:'Design + all the code', made:'6 rooms · 4 endings', play:'Playable on the page',
    art:'../images/hc/marlowe.webp', shot:'../images/marlowe/art-dark.webp', hue:'#7f74ff', chapter:'Lights Out',
    line:'1926. Lord Marlowe has been poisoned, and you are trapped in his manor overnight with four suspects.' }
];
G.url = g => '../work-' + g.id + '.html';
document.head.insertAdjacentHTML('beforeend', `<style>
@font-face{font-family:Fraunces;src:url(../fonts/fraunces-latin-fe3a28.woff2) format("woff2");font-weight:300 900;font-display:swap}
@font-face{font-family:Jakarta;src:url(../fonts/jakarta-latin.woff2) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:Dela;src:url(../fonts/dela-gothic-one-latin-41f77d.woff2) format("woff2");font-display:swap}
:root{--bg:#121316;--ink:#ece6d8;--soft:#b8b2a6;--v:#e55a24;--m:#f3a83b;--ui:Jakarta,system-ui,sans-serif;--serif:Fraunces,Georgia,serif;--game:Dela,Jakarta,sans-serif}
*{box-sizing:border-box}html,body{margin:0;height:100%}body{background:var(--bg);color:var(--ink);font:400 16px/1.5 var(--ui);-webkit-font-smoothing:antialiased;overflow:hidden}
a{color:inherit}button{font:inherit;color:inherit}
:focus-visible{outline:3px solid var(--m);outline-offset:3px}
.labnav{position:fixed;top:14px;left:14px;z-index:50;display:flex;gap:8px;font:600 12px var(--ui)}
.labnav a{padding:8px 12px;border-radius:999px;background:rgba(18,19,22,.72);backdrop-filter:blur(8px);border:1px solid rgba(236,230,216,.14);text-decoration:none}
.labnav a[aria-current]{background:var(--m);color:#121316;border-color:var(--m)}
@media (max-width:700px){.labnav{left:8px;right:8px;top:8px;overflow-x:auto;scrollbar-width:none}.labnav a{white-space:nowrap;padding:7px 10px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
</style>`);
G.nav = cur => { const L = [['select','Character select'],['map','World map'],['shelf','Cartridges'],['saves','Save slots'],['table','Card table']];
  document.body.insertAdjacentHTML('afterbegin', '<nav class="labnav" aria-label="Concept demos">' + L.map(([f,t]) => `<a href="${f}.html"${f===cur?' aria-current="page"':''}>${t}</a>`).join('') + '</nav>'); };
/* left/right input from keys, swipes and sideways trackpad scrolls */
G.lr = (fn, opt = {}) => {
  addEventListener('keydown', e => { const k = e.key; if (k==='ArrowRight'||(opt.vert&&k==='ArrowDown')) { fn(1); e.preventDefault(); } else if (k==='ArrowLeft'||(opt.vert&&k==='ArrowUp')) { fn(-1); e.preventDefault(); } });
  let sx = null, sy = null; addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) fn(dx < 0 ? 1 : -1); else if (opt.vert && Math.abs(dy) > 40) fn(dy < 0 ? 1 : -1); });
  let used = false, t = 0, acc = 0; addEventListener('wheel', e => { const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (opt.vert || opt.wheelY ? e.deltaY : 0); if (!d) return;
    e.preventDefault(); clearTimeout(t); t = setTimeout(() => { used = false; acc = 0; }, 200); if (used) return; acc += d; if (Math.abs(acc) > 40) { used = true; fn(acc > 0 ? 1 : -1); } }, { passive: false });
};
