// UX space: the pieces of a Figma file (dark theme) floating free in 3D space.
// Drag to orbit, scroll or pinch to zoom, click a piece to fly to it and use it.
// Pieces: five project frames with Design panels, auto layout, components, the pen tool,
// comments, a toolbar, cursors and the locked Game design page.
import * as THREE from './three.module.min.js';
import { loadFont, text3D, wrap, measure } from './text3d.js';

const BG = 0x1e1e1e, BLUE = 0x3f63d8, PINK = 0xff24bd, PURPLE = 0x9747ff;

export async function startSpace({ canvas, projects, onOpen, onEnd, onFocus }) {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [UI, HAND] = await Promise.all([loadFont('fonts/hand/inter-glyphs.json'), loadFont('fonts/hand/hand-glyphs.json')]);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.35));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = false;
  const scene = new THREE.Scene();
  scene.background = null;   // the blueprint grid and its anchors live behind the canvas (index.html), in Grid and Free space alike
  scene.fog = new THREE.Fog(BG, 22, 60);
  { const cv = getComputedStyle(document.documentElement).getPropertyValue('--cv').trim(); if (cv) scene.fog.color.set(cv); addEventListener('uxcanvas', e => scene.fog.color.set(e.detail)); }
  // the canvas behind the file: Figma's dot grid, a vignette and two low warm glows in the brand colours (vermilion, marigold)
  function paintBg(w, h) {
    const c = document.createElement('canvas'), W = c.width = Math.max(2, Math.round(w / 2)), H = c.height = Math.max(2, Math.round(h / 2)), x = c.getContext('2d'), M = Math.max(W, H);
    x.fillStyle = '#1d1d1f'; x.fillRect(0, 0, W, H);
    const glow = (cx, cy, r, col) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); };
    glow(W * .06, H * 1.04, M * .62, 'rgba(229,90,36,.26)'); glow(W * .96, -H * .06, M * .55, 'rgba(243,168,59,.16)');
    const v = x.createRadialGradient(W / 2, H / 2, M * .25, W / 2, H / 2, M * .78); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.36)'); x.fillStyle = v; x.fillRect(0, 0, W, H);
    x.fillStyle = 'rgba(255,255,255,.055)'; for (let yy = 5; yy < H; yy += 11) for (let xx = 5; xx < W; xx += 11) x.fillRect(xx, yy, 1, 1);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const camera = new THREE.PerspectiveCamera(42, 1, .1, 120); scene.add(camera);
  scene.add(new THREE.AmbientLight(0xffffff, 1.05));
  const key = new THREE.DirectionalLight(0xffffff, 1.5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 8;
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: .5, far: 60 }); scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x8ab8ff, .55); rim.position.set(8, 4, 6); scene.add(rim);

  // ---------- kit ----------
  const MC = {};
  const mat = (c, e = .25, r = .55) => MC[c + '|' + e] || (MC[c + '|' + e] = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: e, roughness: r, metalness: .05 }));
  const TXT = mat(0xe6e6e6, .35), WHITE = mat(0xffffff, .5), INK_ON_TEAL = mat(0xf6f2ea, .5), MUTED = mat(0x9a9a9a, .25),
    // text that sits straight on the canvas (not on a panel) gets its own materials, so a light canvas can turn it dark
    CVT = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: .5, roughness: .55 }), CVM = new THREE.MeshStandardMaterial({ color: 0x9a9a9a, emissive: 0x9a9a9a, emissiveIntensity: .25, roughness: .55 }), PANEL = mat(0x2c2c2c, 0, .85), FIELD = mat(0x383838, .05, .8),
    LINE = mat(0x3d3d3d, .05), BLU = mat(BLUE, .45, .4), ORANGE = mat(0xff8a65, .4), PNK = mat(PINK, .5), PUR = mat(PURPLE, .45);
  const glass = (c, o) => new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: .6 });
  function rbox(w, h, d, r, m) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.max(.001, Math.min(r, w / 2, h / 2));
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const bev = Math.min(d * .3, .02, h * .2);
    const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(.002, d - bev * 2), bevelEnabled: bev > .001, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 6 });
    g.translate(0, 0, -d / 2 + bev);
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = true; mesh.receiveShadow = true; return mesh;
  }
  const inkFor = light => { CVT.color.set(light ? 0x1a1a1c : 0xffffff); CVT.emissive.set(light ? 0x000000 : 0xffffff); CVM.color.set(light ? 0x4a4640 : 0xc2bcb0); CVM.emissive.set(light ? 0x000000 : 0xc2bcb0); };
  inkFor(document.documentElement.dataset.cvlight === '1'); addEventListener('uxcanvas', () => inkFor(document.documentElement.dataset.cvlight === '1'));
  function put(group, font, str, size, m, x, y, z, opts = {}) {
    const t = text3D(font, str, m, { size, depth: opts.depth ?? size * .22, curve: font === HAND ? 2 : 4, align: opts.align || 'left' });
    t.position.set(x, y - size * .78, z); group.add(t); return t;
  }
  const fit = (t, maxW) => { const w = t.geometry.userData.width; if (w > maxW) t.scale.setScalar(maxW / w); return t; };
  const clickables = [], ticks = [], frames = [];
  const click = (mesh, fn, opts = {}) => { mesh.userData.click = fn; mesh.userData.drag = opts.drag; clickables.push(mesh); return mesh; };


  // ---------- space: a far shell of dots, Figma's canvas grid turned into stars ----------
  {
    const N = 500, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = 40 + Math.random() * 20, s = Math.sqrt(1 - u * u); pos.set([r * s * Math.cos(th), r * u, r * s * Math.sin(th)], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0x4a4a4a, size: .1, sizeAttenuation: true, fog: false })));
  }
  key.position.set(-8, 12, 14);

  // ---------- pieces ----------
  const pieces = [];   // { group, home, size:{w,h}, title }
  function makePiece(content, w, h, opts = {}) {
    const g = new THREE.Group(); g.add(content); scene.add(g);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(w, h, .4), new THREE.MeshBasicMaterial({ visible: false })); g.add(hit);
    const p = { group: g, w, h, title: opts.title || '', kind: opts.kind || 'feature', hit, phase: Math.random() * 6 }; hit.userData.piece = p; g.userData.piece = p;
    pieces.push(p); return g;
  }
  // a Design panel for a project (3D text, wrapped to width)
  function designPanel(p, PW, PH) {
    const g = new THREE.Group(), FZ = .074, X0 = -PW / 2 + .2;
    g.add(rbox(PW, PH, .14, .16, PANEL));
    let y = PH / 2 - .22;
    put(g, UI, 'Design', .14, WHITE, X0, y, FZ); put(g, UI, 'Prototype', .14, MUTED, X0 + .8, y, FZ); y -= .34;
    const d1 = rbox(PW, .012, .01, 0, LINE); d1.position.set(0, y, FZ); g.add(d1); y -= .2;
    put(g, UI, 'Frame', .1, MUTED, X0, y, FZ); y -= .18;
    fit(put(g, UI, p.name, .36, WHITE, X0, y, FZ, { depth: .07 }), PW - .4); y -= .52;
    put(g, UI, 'Type', .1, MUTED, X0, y, FZ); y -= .19;
    const ty = `${p.label}, ${p.year}`; fit(put(g, UI, ty, .12, TXT, X0, y, FZ), PW - .4); y -= .3;
    if (p.award) {
      const aw = Math.min(PW - .4, measure(UI, p.award, .11) + .26), chip = rbox(aw, .28, .03, .07, glass(0xf24e1e, .22)); chip.position.set(X0 + aw / 2, y - .14, FZ); g.add(chip);
      fit(put(g, UI, p.award, .11, ORANGE, X0 + .13, y - .07, FZ + .015), aw - .26); y -= .44;
    }
    const d2 = rbox(PW, .012, .01, 0, LINE); d2.position.set(0, y, FZ); g.add(d2); y -= .2;
    put(g, UI, 'Description', .1, MUTED, X0, y, FZ); y -= .2;
    const btnY = -PH / 2 + .36, room = Math.max(1, Math.floor((y - (btnY + .32)) / .19)), ls = wrap(UI, p.line, .115, PW - .42), sh = ls.slice(0, room);
    sh.forEach((ln, k) => put(g, UI, k === sh.length - 1 && ls.length > sh.length ? ln.replace(/\s*\S*$/, '…') : ln, .115, TXT, X0, y - k * .19, FZ));
    const btn = rbox(PW - .4, .42, .08, .1, BLU); btn.position.set(0, btnY, FZ + .02); g.add(btn);
    put(g, UI, 'Open case study', .14, INK_ON_TEAL, 0, btnY + .085, FZ + .065, { align: 'center' });
    click(btn, () => onOpen(p));
    return g;
  }

  const loader = new THREE.TextureLoader();
  function frameMesh(p, FW) {
    const FH = FW * 10 / 16, g = new THREE.Group();
    const img = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
    const t = loader.load(p.cover, tx => { const a = tx.image.width / tx.image.height, fa = FW / FH; if (a > fa) img.scale.set(1, fa / a, 1); else img.scale.set(a / fa, 1, 1); img.material.opacity = 1; });
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; img.material.map = t;
    img.position.z = .04; g.add(img);
    const hit = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), new THREE.MeshBasicMaterial({ visible: false })); hit.position.z = .05; g.add(hit);
    g.add(rbox(FW + .02, FH + .02, .07, .03, mat(new THREE.Color(p.bg || '#141414').getHex(), 0, .8)));
    put(g, UI, p.name, .16, CVM, -FW / 2, FH / 2 + .36, 0);
    const sel = new THREE.Group(); sel.visible = false;
    sel.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(FW + .06, FH + .06)), new THREE.LineBasicMaterial({ color: BLUE })));
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -1], [0, 1], [-1, 0], [1, 0]]) { const h = rbox(.14, .14, .05, .02, WHITE); h.position.set(a * (FW / 2 + .03), b * (FH / 2 + .03), .07); sel.add(h); }
    const pw = measure(UI, p.size, .13) + .28, pill = rbox(pw, .28, .06, .1, BLU); pill.position.set(0, -FH / 2 - .3, .04); sel.add(pill);
    put(sel, UI, p.size, .13, WHITE, 0, -FH / 2 - .3 + .075, .08, { align: 'center' });
    // hover: the frame lifts off the canvas and gets a bright edge, so the work reads before the chrome
    const hov = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(FW + .1, FH + .1)), new THREE.LineBasicMaterial({ color: 0xf1ebdf, transparent: true, opacity: 0 }));
    hov.position.z = .06; g.add(hov);
    g.add(sel); g.userData = { sel, FW, FH, hov, hit }; frames.push(g);
    click(hit, () => { if (sel.visible) onOpen(p); else selectFrame(g); });
    return g;
  }
  let selected = null, hovered = null;
  ticks.push(() => frames.forEach(f => { const on = f === hovered, z = on ? .3 : 0; f.position.z += (z - f.position.z) * .18; const m = f.userData.hov.material; m.opacity += ((on ? .95 : 0) - m.opacity) * .2; }));
  function selectFrame(g) { if (selected) selected.userData.sel.visible = false; selected = g; if (g) g.userData.sel.visible = true; }


  // the title piece at the centre
  {
    const g = new THREE.Group();
    put(g, HAND, 'UX', 1.9, CVT, 0, 2.1, 0, { align: 'center', depth: .3 });
    put(g, UI, "Anish's files  /  UX", .24, CVM, 0, -.05, 0, { align: 'center' });
        makePiece(g, 6.5, 3.4, { title: 'UX', kind: 'title' });
  }
  // project pieces: a frame and its Design panel
  const frameGroups = [];
  projects.forEach(p => {
    const g = new THREE.Group(), FW = 4.4, PW = 3, PH = 4.3, FH = FW * 10 / 16;
    const f = frameMesh(p, FW), panel = designPanel(p, PW, PH);
    f.position.set(-(PW + .5) / 2, .3, 0); panel.position.set((FW + .5) / 2, 0, .2); panel.rotation.y = -.15;
    g.add(f, panel); frameGroups.push(g);
    makePiece(g, FW + PW + .7, Math.max(FH + 1, PH), { title: p.name, kind: 'project' });
  });
  autoLayout(); components(); penTool(); comments();
  // ---------- feature: auto layout ----------
  function autoLayout() {
    const g = new THREE.Group(), W = 6.2, H = 2.6;
    const fr = rbox(W, H, .08, .08, mat(0x262626, 0, .8)); g.add(fr);
    put(g, UI, 'Auto layout', .2, CVT, -W / 2, H / 2 + .55, 0);
    put(g, UI, 'Drag the pink handle to change the gap', .13, CVM, -W / 2, H / 2 + .25, 0);
    const cards = [0, 1, 2].map(k => { const c = rbox(1.4, 1.5, .14, .12, mat([0x3a3a3a, 0x3a3a3a, 0x3a3a3a][k], .05, .7)); g.add(c); const bar = rbox(.9, .14, .03, .05, k === 1 ? BLU : FIELD); bar.position.set(0, .45, .08); c.add(bar); const l1 = rbox(1, .08, .02, .03, LINE); l1.position.set(0, .1, .08); c.add(l1); const l2 = rbox(.7, .08, .02, .03, LINE); l2.position.set(-.15, -.08, .08); c.add(l2); return c; });
    const gapMarks = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, .5, .02), glass(PINK, .35)); g.add(m); return m; });
    const gapLabel = new THREE.Group(); g.add(gapLabel);
    const track = rbox(4, .06, .04, .03, LINE); track.position.set(0, -H / 2 - .45, .05); g.add(track);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(.16, 24, 16), PNK); knob.position.set(0, -H / 2 - .45, .12); knob.castShadow = true; g.add(knob);
    let gap = .35, shown = -1;
    function layoutCards() {
      const total = 1.4 * 3 + gap * 2, x0 = -total / 2 + .7;
      cards.forEach((c, k) => { c.userData.tx = x0 + k * (1.4 + gap); if (c.userData.x === undefined) c.position.x = c.userData.tx; });
      gapMarks.forEach((m, k) => { m.userData.tx = x0 + .7 + k * (1.4 + gap) + gap / 2; m.scale.x = Math.max(.01, gap); });
      const val = Math.round(gap * 48);
      if (val !== shown) { shown = val; gapLabel.traverse(o => o.geometry && o.geometry.dispose()); gapLabel.clear(); put(gapLabel, UI, `gap ${val}`, .13, PNK, 0, -H / 2 - .02, .1, { align: 'center' }); }
    }
    layoutCards();
    knob.userData.tick = () => { cards.forEach(c => { c.position.x += (c.userData.tx - c.position.x) * .2; c.userData.x = c.position.x; }); gapMarks.forEach(m => { m.position.x += (m.userData.tx - m.position.x) * .2; m.position.z = .1; }); };
    click(knob, null, { drag: (pt) => { const local = g.worldToLocal(pt.clone()); const x = Math.max(-2, Math.min(2, local.x)); knob.position.x = x; gap = .05 + (x + 2) / 4 * .9; layoutCards(); } });
    knob.position.x = (gap - .05) / .9 * 4 - 2;
    ticks.push(knob.userData.tick);
    makePiece(g, W, H + 1.8, { title: 'Auto layout', tool: 'move' });
  }

  // ---------- feature: components ----------
  function components() {
    const g = new THREE.Group();
    put(g, UI, 'Components', .2, CVT, -3.1, 2.15, 0);
    put(g, UI, 'Recolor the main component. Every instance follows.', .13, CVM, -3.1, 1.85, 0);
    const mkBtn = (main) => { const b = new THREE.Group(); const body = rbox(2, .62, .12, .16, mat(BLUE, .45, .4)); b.add(body); put(b, UI, 'Hire Anish', .17, INK_ON_TEAL, 0, .1, .08, { align: 'center' }); b.userData.body = body; return b; };
    const main = mkBtn(true); main.position.set(-1.6, .75, 0); g.add(main);
    const dia = new THREE.Mesh(new THREE.OctahedronGeometry(.14, 0), PUR); dia.position.set(-2.75, 1.25, .1); g.add(dia);
    put(g, UI, 'Main component', .11, mat(PURPLE, .6), -2.55, 1.32, 0);
    const outline = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(2.2, .82)), new THREE.LineBasicMaterial({ color: PURPLE })); outline.position.set(-1.6, .75, .07); g.add(outline);
    const inst = [[1.6, .75], [-1.6, -.55], [1.6, -.55]].map(([x, y]) => { const b = mkBtn(); b.position.set(x, y, 0); g.add(b); const d = new THREE.Mesh(new THREE.OctahedronGeometry(.1, 0), new THREE.MeshBasicMaterial({ color: PURPLE, wireframe: true })); d.position.set(x - 1.12, y + .45, .1); g.add(d); return b; });
    const all = [main, ...inst], target = new THREE.Color(BLUE);
    [0x3f63d8, 0xf24e1e, 0x14ae5c, 0xffc700, 0x9747ff].forEach((c, k) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(.2, 24, 16), mat(c, .45, .35)); s.position.set(-1.2 + k * .6, -1.6, .15); s.castShadow = true; g.add(s);
      click(s, () => { target.set(c); s.scale.setScalar(1.25); setTimeout(() => s.scale.setScalar(1), 180); });
    });
    put(g, UI, 'Fill', .11, MUTED, -1.95, -1.52, 0);
    ticks.push(() => all.forEach((b, k) => { const m = b.userData.body.material; if (!m.userData.own) { b.userData.body.material = m.clone(); b.userData.body.material.userData.own = true; } const mm = b.userData.body.material; const lag = k ? .07 : .2; mm.color.lerp(target, lag); mm.emissive.lerp(target, lag); }));
    makePiece(g, 6.4, 4.4, { title: 'Components' });
  }

  // ---------- feature: pen tool ----------
  function penTool() {
    const g = new THREE.Group(), W = 6, H = 3.2;
    const board = rbox(W, H, .06, .1, mat(0x242424, 0, .9)); g.add(board);
    put(g, UI, 'Pen tool', .2, CVT, -W / 2, H / 2 + .55, 0);
    put(g, UI, 'Click the board to place anchor points', .13, CVM, -W / 2, H / 2 + .25, 0);
    const pts = [new THREE.Vector3(-2.2, -.6, .06), new THREE.Vector3(-.8, .8, .06), new THREE.Vector3(.6, -.5, .06)];
    const anchors = new THREE.Group(), pathG = new THREE.Group(); g.add(anchors, pathG);
    function redraw() {
      [anchors, pathG].forEach(x => { x.traverse(o => o.geometry && o.geometry.dispose()); x.clear(); });
      pts.forEach((p, k) => { const a = rbox(.16, .16, .05, .02, k === pts.length - 1 ? BLU : WHITE); a.position.copy(p).setZ(.12); anchors.add(a); });
      if (pts.length > 1) { const curve = new THREE.CatmullRomCurve3(pts.map(p => p.clone().setZ(.1)), false, 'catmullrom', .5); const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, pts.length * 24, .035, 8, false), WHITE); tube.castShadow = true; pathG.add(tube); }
    }
    redraw();
    click(board, null, { tap: true });
    board.userData.tapAt = pt => { const l = g.worldToLocal(pt.clone()); if (Math.abs(l.x) > W / 2 - .2 || Math.abs(l.y) > H / 2 - .2) return; if (pts.length > 12) pts.shift(); pts.push(new THREE.Vector3(l.x, l.y, .06)); redraw(); };
    const clr = rbox(.9, .36, .06, .08, FIELD); clr.position.set(W / 2 - .6, -H / 2 - .4, .04); g.add(clr);
    put(g, UI, 'Clear', .13, TXT, W / 2 - .6, -H / 2 - .325, .08, { align: 'center' });
    click(clr, () => { pts.length = 0; redraw(); });
    makePiece(g, W, H + 1.8, { title: 'Pen tool', tool: 'pen' });
  }

  // ---------- feature: comments ----------
  function comments() {
    const g = new THREE.Group(), W = 6, H = 3.2;
    const zone = rbox(W, H, .05, .1, mat(0x242424, 0, .9)); g.add(zone);
    put(g, UI, 'Comments', .2, CVT, -W / 2, H / 2 + .55, 0);
    put(g, UI, 'Click anywhere on the board to leave a comment', .13, CVM, -W / 2, H / 2 + .25, 0);
    const notes = ['love this', 'ship it', 'hire him', 'nice spacing', 'more of this', 'clean', 'ok this is good'];
    const pins = new THREE.Group(); g.add(pins); let n = 0;
    function pin(x, y, who, txt, col) {
      const p = new THREE.Group(); p.position.set(x, y, .06);
      const head = new THREE.Mesh(new THREE.SphereGeometry(.2, 24, 16), mat(col, .45)); head.position.z = .22; head.castShadow = true; p.add(head);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(.1, .22, 16), mat(col, .45)); tip.rotation.x = -Math.PI / 2; tip.position.z = .06; p.add(tip);
      put(p, UI, who, .14, WHITE, 0, .06, .42, { align: 'center' });
      const tw = measure(UI, txt, .12) + .3, card = rbox(tw, .32, .05, .09, FIELD); card.position.set(.3 + tw / 2, .05, .26); p.add(card);
      put(p, UI, txt, .12, TXT, .45, .11, .29);
      p.scale.setScalar(.01); p.userData.grow = 1; pins.add(p); if (pins.children.length > 7) { const o = pins.children[0]; pins.remove(o); o.traverse(q => q.geometry && q.geometry.dispose()); }
    }
    pin(-1.8, .7, 'A', 'start here', 0xf24e1e); pin(.6, -.6, 'R', 'clean', 0x14ae5c);
    click(zone, null, { tap: true });
    zone.userData.tapAt = pt => { const l = g.worldToLocal(pt.clone()); if (Math.abs(l.x) > W / 2 - .3 || Math.abs(l.y) > H / 2 - .3) return; pin(Math.min(l.x, W / 2 - 1.6), l.y, 'Y', notes[n++ % notes.length], BLUE); };
    ticks.push(() => pins.children.forEach(p => { if (p.userData.grow) { const s = p.scale.x + (1 - p.scale.x) * .2; p.scale.setScalar(s); if (s > .99) { p.scale.setScalar(1); p.userData.grow = 0; } } }));
    makePiece(g, W, H + 1.8, { title: 'Comments', tool: 'comment' });
  }

  // ---------- arrange the pieces around the title, in a loose shell ----------
  function arrange() {
    const rest = pieces.slice(1), n = rest.length;
    pieces[0].home = new THREE.Vector3(0, 0, 0);
    rest.forEach((p, i) => {
      const a = i / n * Math.PI * 2 + .3, ring = i % 2, R = ring ? 19 : 15, y = (ring ? 4.2 : -3.4) + Math.sin(i * 1.7) * .6;
      p.home = new THREE.Vector3(Math.sin(a) * R, y, Math.cos(a) * R);
    });
    pieces.forEach(p => { p.scatter = p.home.clone(); p.group.position.copy(p.home); });
  }
  arrange();
  // Tidy up, like Figma's: every piece snaps into a neat grid facing you
  let tidy = false, aimTheta = null, aimPhi = null;
  // ---------- the file behind the frames: a blueprint layout grid (fine 8 pt lines, 64 pt major lines, 12 column bands, a few rulers and crosshairs) ----------
  const board = (() => {
    const S = 2048, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
    // column bands, Figma's red layout grid kept very faint
    const COLS = 12, gut = 24, cw = (S - gut * (COLS + 1)) / COLS; x.fillStyle = 'rgba(229,90,36,.016)';
    for (let i = 0; i < COLS; i++) x.fillRect(gut + i * (cw + gut), 0, cw, S);
    // fine and major lines
    for (let v = 0; v <= S; v += 32) { const major = v % 256 === 0; x.fillStyle = major ? 'rgba(236,230,216,.10)' : 'rgba(236,230,216,.035)';
      x.fillRect(v, 0, major ? 2 : 1, S); x.fillRect(0, v, S, major ? 2 : 1); }
    // ruler ticks on two edges, crosshairs at a few major crossings
    x.fillStyle = 'rgba(236,230,216,.22)'; for (let v = 0; v < S; v += 32) { const L = v % 256 === 0 ? 22 : 9; x.fillRect(v, 0, 2, L); x.fillRect(0, v, L, 2); }
    x.strokeStyle = 'rgba(243,168,59,.35)'; x.lineWidth = 2; [[512, 512], [1536, 1024], [768, 1792]].forEach(([X, Y]) => { x.beginPath(); x.moveTo(X - 18, Y); x.lineTo(X + 18, Y); x.moveTo(X, Y - 18); x.lineTo(X, Y + 18); x.stroke(); x.beginPath(); x.arc(X, Y, 8, 0, Math.PI * 2); x.stroke(); });
    x.fillStyle = 'rgba(236,230,216,.25)'; x.font = '600 18px "Jakarta","Plus Jakarta Sans",system-ui,sans-serif'; [[520, 500, 'x 512  y 512'], [1544, 1012, 'x 1536  y 1024']].forEach(([X, Y, t]) => x.fillText(t, X + 14, Y - 14));
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(4, 4); tex.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(128, 128), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false, fog: false }));
    m.position.set(0, 0, -2.5); m.renderOrder = -1; scene.add(m); return m; })();

  function tidyHomes() {
    const proj = pieces.filter(p => p.kind === 'project'), feat = pieces.filter(p => p.kind === 'feature'), title = pieces.find(p => p.kind === 'title');
    const cols = camera.aspect < .9 ? 1 : camera.aspect < 1.4 ? 2 : 3, cw = 10.2, ch = 6;
    // MYON and Cogniva lead: on wide screens they get their own row, a size up
    const lead = cols >= 3 ? Math.min(2, proj.length) : 0, LS = 1.28, rest = proj.length - lead, rrows = Math.ceil(rest / cols), leadH = lead ? ch * LS : 0;
    const fcols = camera.aspect < .9 ? 2 : 4, fcw = 5.2, fch = 3.4, frows = Math.ceil(feat.length / fcols);
    const totalH = 3 + leadH + rrows * ch + 1.2 + frows * fch; let y = totalH / 2;
    title.tidy = new THREE.Vector3(0, y - 1.4, 0); title.tscale = .85; y -= 3;
    proj.forEach((p, i) => {
      if (i < lead) { p.tidy = new THREE.Vector3((i - (lead - 1) / 2) * cw * LS * .96, y - leadH / 2, 0); p.tscale = LS; return; }
      const j = i - lead, r = Math.floor(j / cols), c = j % cols, inRow = Math.min(cols, rest - r * cols);
      p.tidy = new THREE.Vector3((c - (inRow - 1) / 2) * cw, y - leadH - (r + .5) * ch, 0); p.tscale = 1; });
    y -= leadH + rrows * ch + 1.2;
    feat.forEach((p, i) => { const r = Math.floor(i / fcols), c = i % fcols, inRow = Math.min(fcols, feat.length - r * fcols);
      p.tidy = new THREE.Vector3((c - (inRow - 1) / 2) * fcw, y - (r + .5) * fch, 0); p.tscale = .62; });
    const rows = rrows + (lead ? LS : 0);
    const topH = 3 + rows * ch; // the title and the projects: what the first view fits
    if (cols === 1) return { w: cw * .92, h: 3.6 + ch * 1.4, cy: totalH / 2 - (3.6 + ch * 1.4) / 2 + .6 };   // phone: fill the width, pan down for more
    return { w: cols * cw, h: topH + 3.6, cy: totalH / 2 - topH / 2 + 1.1 };
  }
  // zoomed in on a project in Grid, every project lines up in one row so you can slide side to side through all of them
  let strip = false, sliding = false, topY = 0;
  const projList = () => pieces.filter(p => p.kind === 'project');
  function toStrip() { if (strip) return; strip = true; const L = projList(), y = L[0].tidy ? L[0].tidy.y : 0, gap = 10.4;
    L.forEach((p, i) => { p.strip = new THREE.Vector3((i - (L.length - 1) / 2) * gap, y, 0); p.home = p.strip.clone(); }); }
  function unStrip() { if (!strip) return; strip = false; sliding = false; if (tidy) pieces.forEach(p => { if (p.tidy) p.home = p.tidy.clone(); }); }
  function setTidy(on) {
    strip = false; sliding = false;
    pieces.forEach(p => { if (p.kind === 'feature') p.group.visible = !on; });
    tidy = on; focused = null; onFocus && onFocus(null);
    if (on) { const box = tidyHomes(); pieces.forEach(p => p.home = p.tidy.clone()); aimTheta = 0; aimPhi = Math.PI / 2;
      const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); goalRadius = Math.min(R_MAX_T, Math.max((box.w / 2) / (tan * camera.aspect), (box.h / 2 + .8) / tan) * 1.02);
      goalTarget.set(0, box.cy - .5, 0); topY = box.cy - .5; }
    else { pieces.forEach(p => { p.home = p.scatter.clone(); p.tscale = 1; }); goalTarget.set(0, 0, 0); goalRadius = 30; aimPhi = 1.25; }
  }

  // ---------- camera: orbit with inertia, zoom, fly-to ----------
  const target = new THREE.Vector3(), goalTarget = new THREE.Vector3();
  let theta = .35, phi = 1.25, radius = 30, goalRadius = 30, vTheta = 0, vPhi = 0, idle = 0, focused = null;
  const R_MIN = 4, R_MAX = 34, R_MAX_T = 70;
  function size() { const r = { width: canvas.clientWidth, height: canvas.clientHeight }; if (!r.width) return; /* clientWidth ignores CSS transforms, so the opening zoom can't leave it low-res */ renderer.setSize(r.width, r.height, false);  camera.aspect = r.width / r.height; camera.fov = camera.aspect < .9 ? 58 : 42; camera.updateProjectionMatrix(); }
  size(); addEventListener('resize', () => { size(); if (tidy && !focused) setTidy(true); });
  { let lw = 0; new ResizeObserver(() => { const w = canvas.clientWidth; if (w && w !== lw) { const first = !lw; lw = w; size(); if (tidy && !focused) { setTidy(true); if (first) { radius = goalRadius; target.copy(goalTarget); } } } }).observe(canvas); }
  function fitRadius(p) { const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); return Math.max((p.w / 2) / (tan * camera.aspect), (p.h / 2) / tan) * 1.15 + .6; }
  function focus(p) {
    focused = p; idle = 0;
    if (!p) { if (tidy) { setTidy(true); } else { goalTarget.set(0, 0, 0); goalRadius = 30; } onFocus && onFocus(null); return; }
    sliding = false;
    if (tidy && p.kind === 'project') { toStrip(); goalTarget.copy(p.strip); } else { unStrip(); goalTarget.copy(p.group.position); }
    goalRadius = fitRadius(p);
    // swing round so we face the piece from outside the shell
    const dir = p.group.position.clone().setY(0); if (!tidy && dir.lengthSq() > .1) { const want = Math.atan2(dir.x, dir.z); let d = want - theta; d = Math.atan2(Math.sin(d), Math.cos(d)); theta += d; }
    if (!tidy) phi = 1.45; onFocus && onFocus(p.title);
  }

  // ---------- input ----------
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  let down = null, dragging = null, moved = 0, last = null;
  const ptr = e => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1)); ray.setFromCamera(v2, camera); };
  const pieceOf = o => { while (o && !(o.userData && o.userData.piece)) o = o.parent; return o && o.userData.piece; };
  function pick() { const live = o => { for (let q = o; q; q = q.parent) if (q.visible === false) return false; return true; }; const objs = [...clickables, ...pieces.map(p => p.hit)].filter(live); return ray.intersectObjects(objs, false); }
  canvas.addEventListener('pointerdown', e => {
    ptr(e); down = { x: e.clientX, y: e.clientY }; last = { x: e.clientX, y: e.clientY }; moved = 0; idle = 0;
    const hits = pick(), h = hits.find(x => x.object.userData.drag);
    if (h && focused && pieceOf(h.object) === focused) { dragging = { obj: h.object, plane: new THREE.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()).negate(), h.point) }; }
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    ptr(e);
    if (!down && e.pointerType !== 'touch') { const h = ray.intersectObjects(frames.filter(f => { for (let q = f; q; q = q.parent) if (q.visible === false) return false; return true; }).map(f => f.userData.hit), false)[0]; const f = h ? frames.find(x => x.userData.hit === h.object) : null; if (f !== hovered) { hovered = f; canvas.style.cursor = f ? 'pointer' : ''; } }
    if (down) {
      moved = Math.max(moved, Math.hypot(e.clientX - down.x, e.clientY - down.y));
      if (dragging) { const p = new THREE.Vector3(); if (ray.ray.intersectPlane(dragging.plane, p)) dragging.obj.userData.drag(p); }
      else if (tidy) { const r = canvas.getBoundingClientRect(), u = radius * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 2 / r.height; goalTarget.x -= (e.clientX - last.x) * u; goalTarget.y += (e.clientY - last.y) * u; target.copy(goalTarget); }
      else { const r = canvas.getBoundingClientRect(); vTheta = -(e.clientX - last.x) / r.width * 4; vPhi = -(e.clientY - last.y) / r.height * 2.4; theta += vTheta; phi = Math.max(.35, Math.min(2.6, phi + vPhi)); }
      last = { x: e.clientX, y: e.clientY }; return;
    }
    const h = pick()[0]; canvas.style.cursor = h ? (pieceOf(h.object) === focused ? (h.object.userData.drag ? 'grab' : 'pointer') : 'zoom-in') : (tidy ? 'move' : 'grab');
  });
  const up = () => {
    if (down && !dragging && moved < 7) {
      const hits = pick();
      const inner = hits.find(x => (x.object.userData.click || x.object.userData.tapAt) && pieceOf(x.object) === focused);
      if (inner) { const o = inner.object; if (o.userData.tapAt) o.userData.tapAt(inner.point); else o.userData.click(inner.point); }
      else if (hits[0]) { const p = pieceOf(hits[0].object); if (p && p !== focused) focus(p); }
      else focus(null);
    }
    down = null; dragging = null;
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', () => { down = null; dragging = null; });
  canvas.addEventListener('wheel', e => {
    // zoom toward whatever is under the cursor; fully zoomed out, the page scrolls on
    // Grid reads like a page: scrolling moves down through it (pinch or Ctrl + scroll still zooms); at either end the page itself scrolls on
    if (tidy && !focused && !e.ctrlKey && !e.metaKey) {
      const ys = pieces.filter(p => p.tidy && p.group.visible).map(p => p.tidy.y), top = topY, bottom = Math.min(top, Math.min(...ys) + 1.5);
      const u = radius * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 2 / (canvas.getBoundingClientRect().height || 800);
      const d = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0) * (e.deltaMode === 1 ? 16 : 1);
      if (!d || (d > 0 && goalTarget.y <= bottom + .01) || (d < 0 && goalTarget.y >= top - .01)) return;
      e.preventDefault(); idle = 0; goalTarget.y = Math.max(bottom, Math.min(top, goalTarget.y - d * u)); goalTarget.x += (0 - goalTarget.x) * .2; return;
    }
    const out = e.deltaY > 0, maxR = tidy ? R_MAX_T : R_MAX;
    if (out && goalRadius >= maxR - .01 && !focused) return;
    e.preventDefault(); idle = 0;
    if (focused && out) { focused = null; unStrip(); onFocus && onFocus(null); }
    ptr(e);
    const hit = ray.intersectObjects(pieces.filter(p => p.group.visible).map(p => p.hit), false)[0];
    let point = hit ? hit.point : null;
    if (!point) { const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()).negate(), goalTarget); point = new THREE.Vector3(); if (!ray.ray.intersectPlane(pl, point)) point = goalTarget.clone(); }
    const nr = Math.max(R_MIN, Math.min(maxR, goalRadius * (1 + Math.max(-.5, Math.min(.5, e.deltaY * .0015)))));
    const k = 1 - nr / goalRadius;          // move the target toward the point by the share we zoomed
    goalTarget.lerp(point, Math.max(-.6, Math.min(.85, k)));
    if (out && nr >= maxR - .5) goalTarget.lerp(tidy ? new THREE.Vector3(0, .8, 0) : new THREE.Vector3(), .3);
    goalRadius = nr;
  }, { passive: false });
  addEventListener('keydown', e => { if (e.key === 'Escape' && focused) focus(null); });

  // ---------- loop ----------
  let wake = 90; ['pointerdown', 'pointermove', 'wheel'].forEach(ev => canvas.addEventListener(ev, () => { wake = 45; }, { passive: true }));
  let paused = false; const clock = new THREE.Clock(), tmp = new THREE.Vector3(), q = new THREE.Quaternion(), m4 = new THREE.Matrix4();
  function frame() {
    requestAnimationFrame(frame);
    if (paused) { clock.getDelta(); return; }
    const dt = Math.min(.05, clock.getDelta()), t = clock.elapsedTime;
    if (!down) { theta += vTheta; phi = Math.max(.35, Math.min(2.6, phi + vPhi)); vTheta *= .92; vPhi *= .9; idle += dt; if (idle > 4 && !focused && !tidy && !RM) theta += dt * .05; }
    if (aimTheta !== null) { let d = aimTheta - theta; d = Math.atan2(Math.sin(d), Math.cos(d)); theta += d * .08; if (Math.abs(d) < .002) aimTheta = null; }
    if (aimPhi !== null) { phi += (aimPhi - phi) * .08; if (Math.abs(aimPhi - phi) < .002) aimPhi = null; }
    target.lerp(goalTarget, RM ? 1 : .07);
    board.visible = false;
    scene.fog.near = tidy ? 400 : Math.max(22, radius * .9); scene.fog.far = tidy ? 500 : Math.max(60, radius * 2.2); radius += (goalRadius - radius) * (RM ? 1 : .07);
    camera.position.set(target.x + radius * Math.sin(phi) * Math.sin(theta), target.y + radius * Math.cos(phi), target.z + radius * Math.sin(phi) * Math.cos(theta));
    camera.lookAt(target);
    key.target.position.copy(target);
    // pieces drift and turn to face you, so the text always reads
    pieces.forEach(p => {
      const still = p === focused;
      const bob = still || tidy ? 0 : Math.sin(t * .6 + p.phase) * .35;
      // when you fly to one piece, the rest drift out of the way so nothing sits in front of it
      if (!p.cur) p.cur = p.home.clone();
      const goal = tmp.copy(p.home);
      if (focused && !still && !tidy) goal.add(p.home.clone().sub(focused.home).setY(0).normalize().multiplyScalar(9));
      p.cur.lerp(goal, tidy ? .09 : .05);
      p.group.position.set(p.cur.x, p.cur.y + bob, p.cur.z);
      const sc = (focused && !still && !tidy ? .75 : 1) * (tidy ? (p.tscale || 1) : 1); p.group.scale.setScalar(p.group.scale.x + (sc - p.group.scale.x) * .06);
      if (tidy) q.identity(); else { m4.lookAt(camera.position, p.group.position, camera.up); q.setFromRotationMatrix(m4); }
      const tilt = still || tidy ? 0 : Math.sin(t * .4 + p.phase) * .05;
      const e = new THREE.Euler().setFromQuaternion(q, 'YXZ'); e.z += tilt; q.setFromEuler(e);
      p.group.quaternion.slerp(q, still ? .2 : .06);
    });
    if (focused && !sliding) { goalTarget.copy(focused.cur || focused.home); }
    ticks.forEach(fn => fn(dt, t));
    const moving = Math.abs(goalRadius - radius) > .002 || target.distanceToSquared(goalTarget) > 1e-6 || Math.abs(vTheta) > 1e-5 || Math.abs(vPhi) > 1e-5 || aimTheta !== null || aimPhi !== null;
    if (moving || !tidy || down || focused || wake > 0) { renderer.render(scene, camera); wake = Math.max(0, wake - 1); }
  }
  setTidy(true); radius = goalRadius; theta = 0; phi = Math.PI / 2; aimTheta = aimPhi = null; target.copy(goalTarget);
  pieces.forEach(p => { p.cur = p.home.clone(); p.group.position.copy(p.home); p.group.scale.setScalar(p.tscale || 1); });
  requestAnimationFrame(frame);
  // step to the previous or next project while one is focused
  const step = dir => { const list = pieces.filter(p => p.kind === 'project'); if (!focused || !list.length) return false;
    const i = list.indexOf(focused); if (i < 0) return false; focus(list[(i + dir + list.length) % list.length]); wake = 90; return true; };
  // a trackpad swipe slides the row freely; when the fingers stop it settles on the nearest project
  const slide = dx => { if (!focused || !strip) return false; const L = projList(), u = radius * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 2 / (canvas.getBoundingClientRect().height || 800);
    sliding = true; idle = 0; goalTarget.x = Math.max(L[0].strip.x - 2, Math.min(L[L.length - 1].strip.x + 2, goalTarget.x + dx * u)); wake = 60; return true; };
  // a short, deliberate swipe is enough to move on: past a fifth of the gap it goes to the next project in that direction
  const snap = () => { if (!sliding || !focused) return; const L = projList(), i = L.indexOf(focused), gap = L.length > 1 ? L[1].strip.x - L[0].strip.x : 1, d = goalTarget.x - focused.strip.x;
    const n = Math.abs(d) < gap * .2 ? 0 : Math.sign(d) * Math.max(1, Math.round(Math.abs(d) / gap)); focus(L[Math.max(0, Math.min(L.length - 1, i + n))]); wake = 90; };
  const toWorld = (x, y) => { const r = canvas.getBoundingClientRect(); v2.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height * 2 - 1)); ray.setFromCamera(v2, camera);
    const q = new THREE.Vector3(); return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), q) ? { x: q.x, y: q.y } : null; };
  const toScreen = (x, y) => { const r = canvas.getBoundingClientRect(), v = new THREE.Vector3(x, y, 0).project(camera); return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, z: v.z }; };
  const goTo = i => { const L = projList(); if (L[i]) { focus(L[i]); wake = 90; } };
  return { toWorld, toScreen, goTo, projects: () => projList().map(p => p.title), step, slide, snap, get focusedTitle() { return focused ? focused.title : null; }, setPaused: v => { paused = v; wake = 45; }, relayout: () => { size(); wake = 45; }, back: () => focus(null), setProgress: () => {}, tidy: on => { setTidy(on); wake = 120; }, get isTidy() { return tidy; } };
}
