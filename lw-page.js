/* J-Card's page, in J-Card's own look: black, white, amber for the word being sung, Plus Jakarta Sans (Mukta for Hindi).
   And the app itself, working on the page: a beat with widget: 'lyric-wave' gets a live player that runs a real
   song's synced lyrics (pulled by the J-Card engine from LRCLIB) on the song's own timing. No audio here. */
(() => {
const isLW = () => window.PROJECT_ID === 'lyricwave' || new URLSearchParams(location.search).get('p') === 'lyricwave';
const AMBER = '#f7ab0a', NIGHT = '#08080a', INDIGO = '#f7ab0a', PLUM = '#1c1c1f';
// sound: the official video on YouTube plays the full song for everyone. Its intro shifts the song, so the lyrics need
// YT_MAP: [video ms, album ms] pairs, tapped by ear through the song, since the video's cut runs at its own pace. Until it's set (open the page with ?calibrate=1), the
// sound button stays hidden and the demo runs silent on the song's own timing.
const YT_VIDEO = 'TSVHoHyErBQ', YT_MAP = [];   // checked by ear: the video's clock already matches the lyrics, no correction needed
const CAL = /[?&]calibrate=1/.test(location.search);
const SONG = { id: 'lw-demo-ryb', name: 'Rock Your Body', artists: ['Justin Timberlake'], album: 'Justified', durationMs: 267267, cover: 'images/jcard/ryb.jpg' };
// if LRCLIB can't be reached, the app's own invented demo lines stand in
const FALLBACK = { name: 'Demo track', artist: 'J-Card', durationMs: 60000, lines: [
  { t: 0, interlude: true }, { t: 3000, orig: 'This is how a line looks while it is sung' }, { t: 8000, orig: 'Every word fills as the singer reaches it' },
  { t: 13000, orig: 'Lines that are coming stay soft and blurred' }, { t: 18000, orig: 'So your eye stays on the one in front of you' },
  { t: 23000, orig: 'Click any line and the song jumps there' }, { t: 28000, interlude: true }, { t: 32000, orig: 'On a real song the timing comes from LRCLIB' },
  { t: 37000, orig: 'Matched by title, artist and length' }, { t: 42000, orig: 'So it never shows another song’s words' } ] };

const css = `
@font-face { font-family: "Mukta"; src: url(fonts/mukta-400.woff2) format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "Mukta"; src: url(fonts/mukta-800.woff2) format("woff2"); font-weight: 700 800; font-display: swap; }
@font-face { font-family: "Rozha One"; src: url(fonts/rozha-400.woff2) format("woff2"); font-display: swap; }
@font-face { font-family: "Rozha One"; src: url(fonts/rozha-400-hindi.woff2) format("woff2"); unicode-range: U+0900-097F, U+200C-200D; font-display: swap; }
@property --f { syntax: "<number>"; inherits: false; initial-value: 0; }
@font-face { font-family: "Jakarta LW"; src: url(fonts/jakarta-latin.woff2) format("woff2"); font-weight: 200 800; font-display: swap; }
html.lw-page { --lwf: "Jakarta LW", "Mukta", system-ui, sans-serif; --bg: ${NIGHT}; --lamp: ${AMBER}; --raise: #17171a; --line: rgba(255, 255, 255, .12); }
html.lw-page body { background: ${NIGHT}; }
html.lw-page #abyss { background: radial-gradient(60vmax 60vmax at -10% -10%, rgba(245, 155, 12, .2), transparent 60%), radial-gradient(55vmax 55vmax at 110% 30%, rgba(120, 90, 255, .16), transparent 60%), radial-gradient(50vmax 50vmax at 20% 110%, rgba(245, 155, 12, .1), transparent 60%), ${NIGHT}; }
html.lw-page .cs-top h1, html.lw-page .cs-hook, html.lw-page .cs-beat h2, html.lw-page .cs-out, html.lw-page .cs-out *, html.lw-page .lwd { font-family: var(--lwf); font-stretch: 100%; }
html.lw-page .cs-top h1 { display: flex; align-items: center; gap: .22em; font-size: clamp(46px, 5.4vw, 92px); font-weight: 800; letter-spacing: -.045em; white-space: nowrap; }
html.lw-page .cs-top h1 .lw-ic { width: .9em; height: .9em; flex: none; border-radius: 22%; box-shadow: 0 18px 50px -14px rgba(245, 155, 12, .9); }
html.lw-page .cs-top h1 .lw-wm { --f: 0; padding-bottom: .12em; margin-bottom: -.12em; background: linear-gradient(90deg, ${AMBER} calc(var(--f) * 64%), #fff calc(var(--f) * 64%)); -webkit-background-clip: text; background-clip: text; color: transparent; transition: --f 1.6s cubic-bezier(.3, .7, .2, 1) .3s; }
html.lw-page .cs-top h1.lit .lw-wm { --f: 1; }
html.lw-page .cs-hook { font-weight: 800; letter-spacing: -.03em; }
html.lw-page .cs-tag { color: ${AMBER}; }
html.lw-page .btn.solid { background: ${AMBER}; color: ${NIGHT}; }
html.lw-page .cs-reel, html.lw-page .cs-beat img { border-radius: 20px; }
/* the lyrics fade out at the top and bottom edges, as in the app, so no line is ever sliced */
.lwd-lyrics { -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 24%, #000 78%, transparent 100%); mask-image: linear-gradient(to bottom, transparent 0, #000 24%, #000 78%, transparent 100%); }
/* every desktop screenshot sits in an app window, lit from behind in the brand colours */
html.lw-page .lw-win { position: relative; display: block; border-radius: 16px; overflow: hidden; background: #101012;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, .09), 0 30px 80px -34px rgba(245, 155, 12, .75), 0 50px 110px -50px rgba(247, 171, 10, .55); }
html.lw-page .lw-win .lw-bar { display: flex; align-items: center; gap: 7px; height: 30px; padding: 0 13px; background: #17171a; box-shadow: inset 0 -1px 0 rgba(255, 255, 255, .06); }
html.lw-page .lw-win .lw-bar i { width: 10px; height: 10px; border-radius: 50%; background: #ff5f57; } html.lw-page .lw-win .lw-bar i:nth-child(2) { background: #febc2e; } html.lw-page .lw-win .lw-bar i:nth-child(3) { background: #28c840; }
html.lw-page .lw-win .lw-bar span { margin-left: 10px; font: 700 11px/1 "Mukta", sans-serif; color: rgba(255, 255, 255, .45); }
html.lw-page .lw-win img { display: block; width: 100%; height: auto; border-radius: 0 !important; max-height: none !important; }
html.lw-page .cs-reel { background: transparent !important; overflow: visible; max-height: none; border-radius: 16px; }
html.lw-page .cs-fig:not(.phone) { background: transparent; overflow: visible; border-radius: 16px; }
/* the same rhythm all the way down */
html.lw-page .cs-beat { margin-top: 150px; }
html.lw-page .cs-tag { display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; border-radius: 999px; background: rgba(247, 171, 10, .1); box-shadow: inset 0 0 0 1px rgba(247, 171, 10, .32); }
html.lw-page .cs-cards > div, html.lw-page .cs-nums > div { background: linear-gradient(160deg, rgba(245, 155, 12, .2), rgba(247, 171, 10, .07)) !important; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .09) !important; }
/* the Hinglish comparison: two big shots, side by side */
html.lw-page .cs-pairs { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; margin-top: 40px; }
html.lw-page .cs-pairs figure { padding: 0; background: none; box-shadow: none; }
html.lw-page .cs-pairs figcaption { padding: 0 2px 14px; font: 700 12px/1 "Mukta", sans-serif; letter-spacing: .14em; text-transform: uppercase; color: ${AMBER}; }
/* the sleep phones: spread across, centred */
html.lw-page .cs-phones { justify-content: center; gap: clamp(18px, 3vw, 40px); margin-top: 44px; overflow: visible; }
@media (max-width: 760px) { html.lw-page .cs-pairs { grid-template-columns: 1fr; } html.lw-page .cs-phones { justify-content: flex-start; overflow-x: auto; } }
/* claims fill word by word as they come into view, like a line being sung */
html.lw-page .cs-beat h2 .fw { --f: 0; padding-bottom: .1em; margin-bottom: -.1em; background: linear-gradient(90deg, ${AMBER} calc(var(--f) * 112% - 12%), currentColor calc(var(--f) * 112%)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; transition: --f .38s linear; }
html.lw-page .cs-beat h2.sung .fw { --f: 1; }
html.lw-page .cs-beat h2.sung.done .fw { -webkit-text-fill-color: currentColor; background: none; color: #fff; transition: none; }

/* ── the player ── */
.lwd { position: relative; display: grid; grid-template-columns: minmax(220px, 300px) 1fr; gap: clamp(24px, 4vw, 64px); align-items: stretch; margin-top: 34px; padding: clamp(22px, 3.4vw, 48px); border-radius: 28px; overflow: hidden; background: ${NIGHT}; color: #fff; isolation: isolate; outline: none; box-shadow: 0 0 0 1px rgba(255, 255, 255, .08), 0 50px 100px -40px rgba(0, 0, 0, .9); }
.lwd:focus-visible { box-shadow: 0 0 0 2px ${AMBER}, 0 50px 100px -40px rgba(0, 0, 0, .9); }
.lwd-bg { position: absolute; inset: -20%; z-index: -1; background: var(--art) center / cover; filter: blur(60px) saturate(1.6) brightness(.5); opacity: .8; }
.lwd-bg::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(29, 11, 5, .35), rgba(29, 11, 5, .75)); }
.lwd-cover { width: 100%; aspect-ratio: 1; border-radius: 18px; object-fit: cover; box-shadow: 0 30px 60px -20px rgba(0, 0, 0, .8); background: #17171a; }
.lwd-title { display: block; margin-top: 18px; font-size: 20px; font-weight: 800; letter-spacing: -.01em; }
.lwd-artist { display: block; margin-top: 2px; font-size: 15px; color: rgba(255, 255, 255, .62); }
.lwd-seek { position: relative; height: 18px; margin-top: 14px; cursor: pointer; touch-action: none; }
.lwd-seek::before, .lwd-seek i { content: ""; position: absolute; left: 0; top: 7px; height: 4px; border-radius: 2px; }
.lwd-seek::before { right: 0; background: rgba(255, 255, 255, .18); }
.lwd-seek i { width: 0; background: #fff; }
.lwd-times { display: flex; justify-content: space-between; font-size: 12px; color: rgba(255, 255, 255, .55); font-variant-numeric: tabular-nums; }
.lwd-ctl { display: flex; align-items: center; gap: 10px; margin-top: 12px; }
.lwd-ctl button { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; color: #fff; background: rgba(255, 255, 255, .1); transition: background .2s, transform .15s; }
.lwd-ctl button:hover { background: rgba(255, 255, 255, .2); } .lwd-ctl button:active { transform: scale(.94); }
.lwd-ctl .pp { width: 52px; height: 52px; background: #fff; color: ${NIGHT}; }
.lwd-ctl .pp:hover { background: ${AMBER}; }
.lwd-ctl svg { width: 18px; height: 18px; fill: currentColor; }
.lwd .i-pause, .lwd.playing .i-play { display: none; } .lwd.playing .i-pause { display: block; }
.lwd-note { margin: 16px 0 0; font-size: 13px; line-height: 1.45; color: rgba(255, 255, 255, .55); }
.lwd-src { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; font-size: 12px; color: rgba(255, 255, 255, .45); }
.lwd-meta { align-self: center; }
.lwd-lyrics { position: relative; contain: size; height: auto; min-height: clamp(420px, 56vh, 560px); padding: 0 16px; margin: 0 -16px; overflow: hidden; -webkit-mask: linear-gradient(transparent, #000 16%, #000 80%, transparent); mask: linear-gradient(transparent, #000 16%, #000 80%, transparent); }
.lwd-track { transition: transform .55s cubic-bezier(.2, .8, .2, 1); will-change: transform; }
.lwd-ln { --d: 4; margin: 0; padding: 10px 0; font-size: clamp(24px, 2.8vw, 40px); font-weight: 800; line-height: 1.18; letter-spacing: -.015em; cursor: pointer; transform-origin: 0 50%;
  opacity: calc(1 - var(--d) * .17); filter: blur(calc(var(--d) * .55px)); transform: scale(calc(1 - var(--d) * .03)); transition: opacity .4s, filter .4s, transform .4s; }
.lwd-ln.far { visibility: hidden; }
.lwd-ln:hover { opacity: .9; filter: none; }
.lwd-ln.on { opacity: 1; filter: none; transform: none; }
.lwd-ln .w { display: inline; }
.lwd-ln.on .w { --f: 0; color: transparent; -webkit-background-clip: text; background-clip: text; background-image: linear-gradient(90deg, ${AMBER} calc(var(--f) * 112% - 12%), #fff calc(var(--f) * 112%)); }
.lwd-ln.on { text-shadow: none; filter: drop-shadow(0 0 22px rgba(247, 171, 10, .25)); }
.lwd-ln.gap { display: flex; gap: 12px; padding: 20px 6px; }
.lwd-ln.gap i { width: 10px; height: 10px; border-radius: 50%; background: rgba(255, 255, 255, .55); }
.lwd-ln.gap.on i { animation: lwdB 2.2s ease-in-out infinite; } .lwd-ln.gap.on i:nth-child(2) { animation-delay: .25s; } .lwd-ln.gap.on i:nth-child(3) { animation-delay: .5s; }
@keyframes lwdB { 50% { transform: scale(1.5); background: ${AMBER}; } }
.lwd-status { position: absolute; inset: 0; display: grid; place-items: center; margin: 0; font-size: 18px; font-weight: 700; color: rgba(255, 255, 255, .6); text-align: center; }
/* the Android screenshot, in a phone */
html.lw-page .lw-device { position: relative; display: inline-block; padding: 11px; border-radius: 50px; background: linear-gradient(150deg, #34303f, #121018 60%, #23202c); box-shadow: inset 0 0 0 1.5px #4a4558, inset 0 0 0 4px #0b0a0f, 0 50px 90px -34px rgba(0, 0, 0, .95), 0 0 0 1px rgba(255, 255, 255, .05); }
html.lw-page .lw-device img { display: block; border-radius: 40px !important; box-shadow: none !important; max-height: 74svh; }
html.lw-page .cs-phones .lw-device { padding: 8px; border-radius: 40px; }
html.lw-page .cs-phones .lw-device img { border-radius: 32px !important; height: min(58svh, 560px) !important; }
html.lw-page .cs-phones .lw-device::before { top: 18px; width: 10px; height: 10px; margin-left: -5px; }
html.lw-page .lw-device::before { content: ""; position: absolute; z-index: 2; left: 50%; top: 24px; width: 13px; height: 13px; margin-left: -6.5px; border-radius: 50%; background: #05050a; box-shadow: 0 0 0 2px #1e1b27, inset 0 0 0 3px #11101a; }
html.lw-page .lw-device::after { content: ""; position: absolute; right: -4px; top: 22%; width: 4px; height: 12%; border-radius: 0 3px 3px 0; background: linear-gradient(#3b3647, #1a1822); box-shadow: 0 calc(12vh + 22px) 0 #2a2633; }
html.lw-page .lw-device .lw-btnL { position: absolute; left: -4px; top: 30%; width: 4px; height: 7%; border-radius: 3px 0 0 3px; background: linear-gradient(#3b3647, #1a1822); }
.lwd-sound { display: inline-flex; align-items: center; justify-content: center; gap: 9px; margin-top: 14px; height: 40px; padding: 0 16px 0 12px; border-radius: 999px; font: 700 14px/1 "Mukta", sans-serif; color: #fff; background: rgba(255, 255, 255, .1); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .18); cursor: pointer; transition: background .2s; }
.lwd-sound:hover { background: rgba(255, 255, 255, .18); }
.lwd-sound svg { width: 18px; height: 18px; fill: ${AMBER}; }
.lwd-sound[hidden] { display: none; }
.lwd-spot { margin-top: 14px; border-radius: 12px; overflow: hidden; background: #000; }
.lwd-spot:has(> div.lwd-spot-in:empty) { display: none; }
.lwd-spot iframe { display: block; width: 100%; height: 200px; border: 0; }
.lwd-cal { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 12px; }
.lwd-cal[hidden] { display: none; }
.lwd.cal .lwd-cover, .lwd.cal .lwd-note, .lwd.cal .lwd-src { display: none; }
.lwd.cal .lwd-title { margin-top: 0; }
.lwd-cal button { height: 36px; padding: 0 14px; border-radius: 999px; font: 700 13px/1 "Mukta", sans-serif; color: ${NIGHT}; background: ${AMBER}; }
.lwd-cal button.n { background: rgba(255, 255, 255, .14); color: #fff; }
.lwd-cal .cq { width: 100%; margin: 0; font: 700 15px/1.4 "Mukta", sans-serif; color: #fff; }
.lwd-cal .cq b { color: ${AMBER}; }
.lwd-cal output { width: 100%; font: 600 12px/1.4 "Mukta", sans-serif; color: rgba(255, 255, 255, .6); word-break: break-all; }
.lwd-snote { margin: 10px 0 0; font-size: 13px; line-height: 1.45; color: ${AMBER}; }
.lwd-snote:empty { display: none; }
/* the same player, as the Android app: a phone you can use */
.lwd-mode { display: inline-flex; gap: 4px; margin-top: 30px; padding: 4px; border-radius: 999px; background: rgba(255, 255, 255, .06); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .12); }
.lwd-mode button { height: 38px; padding: 0 18px; border-radius: 999px; font: 700 14px/1 "Mukta", sans-serif; color: rgba(255, 255, 255, .7); }
.lwd-mode button[aria-pressed="true"] { background: ${AMBER}; color: ${NIGHT}; }
.lwd.phone { width: 380px; max-width: 100%; height: 800px; margin: 22px auto 0; padding: 58px 20px 22px; grid-template-columns: 1fr; grid-template-rows: minmax(0, 1fr) auto; gap: 14px; border-radius: 54px;
  box-shadow: inset 0 0 0 1.5px #4a4558, inset 0 0 0 11px #121018, inset 0 0 0 12.5px #2b2836, 0 50px 90px -34px rgba(0, 0, 0, .95); }
.lwd.phone::before { content: ""; position: absolute; z-index: 3; left: 50%; top: 26px; width: 13px; height: 13px; margin-left: -6.5px; border-radius: 50%; background: #05050a; box-shadow: 0 0 0 2px #1e1b27; }
.lwd.phone .lwd-bg { inset: 12px; border-radius: 42px; overflow: hidden; }
.lwd.phone .lwd-lyrics { grid-row: 1; height: 100%; min-height: 0; }
.lwd.phone .lwd-ln { font-size: 25px; padding: 8px 0; }
.lwd.phone .lwd-meta { grid-row: 2; display: grid; grid-template-columns: 48px 1fr; column-gap: 12px; align-items: center; }
.lwd.phone .lwd-cover { grid-row: 1 / 3; width: 48px; border-radius: 10px; box-shadow: none; }
.lwd.phone .lwd-title { margin: 0; font-size: 15px; } .lwd.phone .lwd-artist { font-size: 13px; }
.lwd.phone .lwd-seek, .lwd.phone .lwd-times, .lwd.phone .lwd-ctl, .lwd.phone .lwd-sound, .lwd.phone .lwd-spot, .lwd.phone .lwd-snote, .lwd.phone .lwd-cal { grid-column: 1 / -1; }
.lwd.phone .lwd-seek { margin-top: 10px; }
.lwd.phone .lwd-ctl { justify-content: center; margin-top: 6px; }
.lwd.phone .lwd-note, .lwd.phone .lwd-src { display: none; }
.lwd.phone .lwd-spot iframe { height: 160px; }
@media (max-width: 760px) { .lwd-mode { display: none; } }
@media (max-width: 760px) {
  .lwd-sound, .lwd-spot, .lwd-snote { grid-column: 1 / -1; }
  .lwd { grid-template-columns: 1fr; grid-template-rows: auto auto; gap: 14px; padding: 18px; }
  .lwd-lyrics { order: -1; height: 340px; min-height: 0; }
  .lwd-meta { display: grid; grid-template-columns: 52px 1fr; column-gap: 12px; align-items: center; }
  .lwd-cover { grid-row: 1 / 3; width: 52px; border-radius: 10px; box-shadow: none; }
  .lwd-title { margin-top: 0; font-size: 16px; }
  .lwd-artist { font-size: 13px; }
  .lwd-seek, .lwd-times, .lwd-ctl, .lwd-note, .lwd-src { grid-column: 1 / -1; }
  .lwd-ctl { justify-content: center; margin-top: 6px; }
  .lwd-note { font-size: 12px; text-align: center; }
  .lwd-src { display: none; }
  .lwd-ln { font-size: 24px; }
}
@media (prefers-reduced-motion: reduce) { .lwd-track, .lwd-ln { transition: none; } }
/* the demo player in the app's black, white and amber */
.lwd { color: #ffffff; font-family: "Mukta", sans-serif; } .lwd-bg { display: none; }; }
.lwd .lwd-cover { border-radius: 10px; } .lwd-seek i { background: ${INDIGO}; } .lwd-title, .lwd-ln { font-family: var(--lwf); font-weight: 800; letter-spacing: 0; }
.lwd-ln { color: #8b8790; } .lwd-ln.on { color: #ffffff; filter: none; } .lwd-ln.on .w { background-image: linear-gradient(90deg, ${AMBER} calc(var(--f) * 112% - 12%), #ffffff calc(var(--f) * 112%)); }
.lwd-ctl .pp { background: ${AMBER}; } .lwd-ctl .pp:hover { background: #ffffff; }
/* more than three phones: rows of three instead of one long strip */
@media (min-width: 761px) { html.lw-page .cs-phones:has(> :nth-child(4)) { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; overflow: visible; } html.lw-page .cs-phones:has(> :nth-child(4)) img { width: 100%; height: auto !important; max-height: none; } }
/* this page is drawn as a Figma file: its frames become J-Card's stage */
html.lw-page .fg-canvas :is(h1, h2, p, .btn, a, li, b) { font-family: var(--lwf) !important; } html.lw-page .fg-canvas .gv.xmas p.gv-now { font-family: "Lobster", "Mukta", serif !important; } html.lw-page .fg-canvas .cs-cards * { font-family: var(--lwf) !important; } html.lw-page .fg-canvas .cs-tag { margin-bottom: 14px; }
html.lw-page .fg-canvas h1 { font-weight: 800 !important; letter-spacing: -.055em !important; } html.lw-page .fg-canvas h2 { font-weight: 800 !important; letter-spacing: -.04em !important; line-height: 1.04 !important; }
html.lw-page .fg-canvas .fg-hook { font-weight: 700 !important; letter-spacing: -.025em !important; } html.lw-page .fg-canvas .fg-frame > .fg-box { background: radial-gradient(70% 420px at 88% 0, rgba(247, 171, 10, .13), transparent 70%), #0d0d0f !important; border-color: rgba(255, 255, 255, .1) !important; }
html.lw-page .fg-canvas #cover > .fg-box { background: radial-gradient(70% 90% at 82% 110%, rgba(247, 171, 10, .3), transparent 70%), linear-gradient(#141417, #060607) !important; } html.lw-page .fg-hero .cs-reel { background: none !important; box-shadow: none !important; } html.lw-page .fg-hero .lwj { background: none; box-shadow: none; aspect-ratio: 1; width: 100%; max-width: none; } html.lw-page .fg-hero .lwj svg { inset: 6%; width: 88%; height: 88%; }
/* the logo at the top: its bars move like sound */
.lwj { display: grid; place-items: center; aspect-ratio: 16 / 8.6; border-radius: 22px; overflow: hidden; position: relative; background: radial-gradient(60% 80% at 50% 110%, rgba(247, 171, 10, .28), transparent 70%), linear-gradient(#17171a, #050506); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .1); }
.lwj { min-width: 0; } .lwj svg { position: absolute; inset: 11%; width: 78%; height: 78%; overflow: visible; } .lwj .b { stroke-dasharray: 60 200; stroke-dashoffset: -20; animation: lwjb 1.3s ease-in-out infinite alternate; } .lwj .b2 { animation-duration: 1.7s; animation-delay: -.8s; }
@keyframes lwjb { from { stroke-dasharray: 36 200; stroke-dashoffset: -32; } to { stroke-dasharray: 100 200; stroke-dashoffset: 0; } } .lwj:not(.go) .b { animation-play-state: paused; }
/* the live stage */
.lwt { margin-top: 30px; } .lwt-st { --a: #ffd3c4; --b: #f2a08c; --d: #c9c02f; container-type: size; position: relative; aspect-ratio: 16 / 8.4; border-radius: 20px; overflow: hidden; background: #050506; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .1); font-family: var(--lwf); }
.lwt-glow { position: absolute; inset: -20%; background: radial-gradient(38% 46% at 26% 32%, color-mix(in oklab, var(--b) 46%, transparent), transparent 70%), radial-gradient(34% 40% at 84% 78%, color-mix(in oklab, var(--d) 34%, transparent), transparent 70%); animation: lwtg 14s ease-in-out infinite alternate; } @keyframes lwtg { to { transform: translate(5%, -4%) scale(1.08); } }
.lwt-ln { position: absolute; inset: 7% 6%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.5cqh; } .lwt-w { font-weight: 800; letter-spacing: -.045em; line-height: 1.02; white-space: nowrap; max-width: none; padding: .04em .08em .24em; margin: -.04em 0 -.16em; background: linear-gradient(#fff, var(--a) 45%, var(--b)); -webkit-background-clip: text; background-clip: text; color: transparent; transition: font-size .34s cubic-bezier(.2, .9, .3, 1.15); animation: lwtp .3s cubic-bezier(.2, 1.3, .4, 1); }
.lwt-w.alt { background-image: linear-gradient(90deg, var(--b), var(--d)); } @keyframes lwtp { from { transform: scale(.55); opacity: 0; } }
.lwt-e { position: absolute; font-weight: 800; letter-spacing: -.03em; font-size: 9cqh; line-height: 1; max-width: none; color: var(--d); animation: lwte 1.15s cubic-bezier(.2, .8, .3, 1) both; } .lwt-e:nth-of-type(2) { animation-delay: .13s; } .lwt-e:nth-of-type(3) { animation-delay: .26s; } @keyframes lwte { 0% { opacity: 0; transform: scale(.5); } 22% { opacity: var(--o); transform: scale(var(--z)); } 100% { opacity: 0; transform: scale(calc(var(--z) * 1.12)); } }
.lwt-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 18px; margin-top: 18px; } .lwt-bar p { margin: 0; font-size: 15px; color: #b6b3b8; } .lwt-cv { width: 52px; height: 52px; padding: 0; border: 0; border-radius: 10px; cursor: pointer; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .16); transition: transform .16s; } .lwt-cv:hover { transform: scale(1.06); } .lwt-cv[aria-pressed="true"] { outline: 3px solid #fff; outline-offset: 3px; } .lwt-cv:focus-visible, .lwt-pp:focus-visible { outline: 3px solid ${AMBER}; outline-offset: 3px; }
.lwt-pp { margin-left: auto; height: 44px; padding: 0 18px; border: 0; border-radius: 99px; background: rgba(255, 255, 255, .12); color: #fff; font: 700 15px/1 var(--lwf); cursor: pointer; } .lwt-pp:hover { background: rgba(255, 255, 255, .2); }
@media (max-width: 760px) { .lwt-st { aspect-ratio: 1 / 1.05; } .lwt-e { font-size: 7cqh; } .lwj { aspect-ratio: 1 / .8; } } @media (prefers-reduced-motion: reduce) { .lwt-glow, .lwj .b, .lwt-w { animation: none; } }
/* the brand profile */
.lwk-g { display: grid; grid-template-columns: 1.15fr 1fr; gap: 14px; } .lwk:not(#_v) { background: none; border-radius: 0; overflow: visible; } .lwk-g > div { border-radius: 20px; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .1); background: #131315; } .lwk-g .lwj { aspect-ratio: auto; min-height: 380px; border-radius: 20px; background: radial-gradient(60% 70% at 50% 112%, rgba(247, 171, 10, .3), transparent 70%), linear-gradient(#17171a, #050506); }
.lwk-pal { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 26px 22px 22px; align-items: end; min-height: 380px; box-sizing: border-box; } .lwk-pal div { display: flex; flex-direction: column; justify-content: flex-end; height: 100%; min-width: 0; } .lwk-pal i { display: block; width: min(100%, 62px); height: var(--h); margin: 0 auto 18px 0; border-radius: 99px; transform-origin: 50% 100%; } .lwk-pal b { font-size: 16px; line-height: 1.3; color: #fff; } .lwk-pal span { font-size: 13.5px; line-height: 1.35; color: #b6b3b8; min-height: 3.9em; }
.lwk-row { grid-column: 1 / -1; background: none !important; box-shadow: none !important; display: grid; grid-template-columns: 1.3fr 1.1fr 1fr; gap: 14px; } .lwk-row > div { border-radius: 20px; background: #131315; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .1); padding: 26px 24px 24px; display: flex; flex-direction: column; justify-content: space-between; gap: 26px; min-height: 210px; box-sizing: border-box; } .lwk-row p { margin: 0; font-size: 15px; line-height: 1.45; color: #b6b3b8; }
.lwk-a, .lwk-b { font-family: var(--lwf); font-weight: 800; letter-spacing: -.04em; color: #fff; line-height: 1.12; } .lwk-a { font-size: clamp(34px, 5.4cqw, 58px); } .lwk-a em { font-style: normal; color: #f7ab0a; } .lwk-b { font-size: clamp(28px, 3.8cqw, 42px); } .lwk-row img { width: 104px; height: 104px; border-radius: 12px; object-fit: cover; }
.lwk, .lws { container-type: inline-size; margin-top: 28px; border-radius: 14px; overflow: hidden; background: #0c0c0e; color: #ffffff; font-family: "Mukta", sans-serif; }
html.lw-page .cs-pairs[data-n="1"] { display: block; } html.lw-page .cs-pairs[data-n="1"] figure, html.lw-page .cs-pairs[data-n="1"] img { width: 100%; max-width: none; height: auto; }
@media (min-width: 761px) { html.lw-page .cs-cards:has(> :nth-child(4):last-child) { grid-template-columns: 1fr 1fr; } }
.lws div { padding: 24px 28px; display: grid; grid-template-columns: 130px 1fr; align-items: baseline; gap: 16px; } .lws div + div { border-top: 1px solid #2a2a2e; } .lws span { font-size: 15px; color: #b6b3b8; } .lws b { font: 800 clamp(26px, 6cqw, 44px)/1.2 var(--lwf); } .lws .on b { color: #f7ab0a; }
@container (max-width: 640px) { .lwk-g, .lwk-row { grid-template-columns: 1fr !important; } .lwk-g .lwj { min-height: 0; aspect-ratio: 1 / .86; } .lwk-row > div { min-height: 0; } .lws div { grid-template-columns: 1fr; gap: 4px; padding: 18px 20px; } }
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

const fmt = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const engine = () => window.LyricWave ? Promise.resolve() : new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'lyricwave.js'; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });

function player(host) {
  host.innerHTML = `<div class="lwd-mode" role="group" aria-label="Which app"><button type="button" data-m="desk" aria-pressed="true">Desktop app</button><button type="button" data-m="phone" aria-pressed="false">Android app</button></div>
  <div class="lwd" tabindex="0" role="region" aria-label="J-Card, running on this page">
    <div class="lwd-bg" aria-hidden="true"></div>
    <div class="lwd-meta">
      <img class="lwd-cover" alt="" />
      <b class="lwd-title"></b><span class="lwd-artist"></span>
      <div class="lwd-seek" role="slider" aria-label="Position in the song" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="-1"><i></i></div>
      <div class="lwd-times"><span class="n">0:00</span><span class="r">0:00</span></div>
      <div class="lwd-ctl">
        <button type="button" class="bk" aria-label="Back 10 seconds"><svg viewBox="0 0 16 16"><path d="M8 3V1L4 4l4 3V5a4 4 0 1 1-4 4H2a6 6 0 1 0 6-6z"/></svg></button>
        <button type="button" class="pp" aria-label="Play"><svg class="i-play" viewBox="0 0 16 16"><path d="M4 2v12l10-6z"/></svg><svg class="i-pause" viewBox="0 0 16 16"><path d="M4 2h3v12H4zM9 2h3v12H9z"/></svg></button>
        <button type="button" class="fw" aria-label="Forward 10 seconds"><svg viewBox="0 0 16 16"><path d="M8 3V1l4 3-4 3V5a4 4 0 1 0 4 4h2a6 6 0 1 1-6-6z"/></svg></button>
      </div>
      <button type="button" class="lwd-sound"${YT_MAP === null && !CAL ? ' hidden' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>Play with sound</button>
      <div class="lwd-spot"><div class="lwd-spot-in"></div></div>
      <p class="lwd-snote" aria-live="polite"></p>
      <div class="lwd-cal" hidden><p class="cq"></p><button type="button" class="ctap">Now</button><button type="button" class="n cskip">Skip</button><button type="button" class="n cundo">Undo</button><button type="button" class="n ccopy">Copy for Claude</button><output></output></div>
      <p class="lwd-note">Without sound, the words run on the song’s real timing. Click any line to jump there.</p>
      <span class="lwd-src"></span>
    </div>
    <div class="lwd-lyrics" aria-hidden="true"><div class="lwd-track"></div><p class="lwd-status">Finding the lyrics…</p></div>
  </div>`;
  const $ = q => host.querySelector(q);
  const box = $('.lwd'), track = $('.lwd-track'), status = $('.lwd-status'), bar = $('.lwd-seek i'), tN = $('.lwd-times .n'), tR = $('.lwd-times .r'), pp = $('.pp');
  let lines = [], els = [], words = [], dur = SONG.durationMs, t = 0, playing = false, last = 0, raf = 0, act = -2, rate = .014, inView = false, auto = true;
  let yt = null, synced = false, map = YT_MAP ? YT_MAP.map(x => x.slice()) : [];   // YouTube, once it's playing
  // video time <-> lyrics time: straight lines between the tapped points, carried on past the ends
  const lerp = (x, pts, i, j) => { if (!pts.length) return x; if (pts.length === 1) return x - pts[0][i] + pts[0][j];
    let k = 0; while (k < pts.length - 2 && x > pts[k + 1][i]) k++;
    const p0 = pts[k], p1 = pts[k + 1], sl = (p1[j] - p0[j]) / ((p1[i] - p0[i]) || 1); return p0[j] + (x - p0[i]) * sl; };
  const v2a = v => lerp(v, map.slice().sort((a, b) => a[0] - b[0]), 0, 1);
  const a2v = a => lerp(a, map.slice().sort((x, y) => x[1] - y[1]), 1, 0);

  const setSong = (name, artist, cover, src) => {
    $('.lwd-title').textContent = name; $('.lwd-artist').textContent = artist;
    if (cover) { $('.lwd-cover').src = cover; $('.lwd-bg').style.setProperty('--art', `url('${cover}')`); }
    else $('.lwd-bg').style.background = `radial-gradient(circle at 20% 20%, ${INDIGO}, transparent 60%), radial-gradient(circle at 90% 80%, ${PLUM}, transparent 60%)`;
    $('.lwd-src').textContent = src;
  };
  function build() {
    track.innerHTML = ''; els = []; words = []; act = -2;
    lines.forEach(L => {
      const d = document.createElement('p'); d.className = 'lwd-ln' + (L.interlude ? ' gap' : ''); const ws = [];
      if (L.interlude) d.innerHTML = '<i></i><i></i><i></i>';
      else (L.orig || L.roman || '').split(/\s+/).filter(Boolean).forEach(w => { const s = document.createElement('span'); s.className = 'w'; s.textContent = w + ' '; d.appendChild(s); ws.push({ el: s, n: w.length + 1, f: '' }); });
      d.addEventListener('click', () => { t = Math.max(0, L.t - 150); act = -2; toYT(); play(true); });
      track.appendChild(d); els.push(d); words.push(ws);
    });
    const r = []; lines.forEach((L, i) => { const n = lines[i + 1]; if (!L.interlude && n && n.t > L.t) r.push(((L.orig || '').length + 1) / (n.t - L.t)); });
    r.sort((a, b) => a - b); rate = r.length ? Math.max(.008, r[r.length >> 1]) : .014;
    status.textContent = ''; render(true);
  }
  function render(force) {
    bar.style.width = (Math.min(1, t / dur) * 100).toFixed(2) + '%'; bar.parentNode.setAttribute('aria-valuenow', Math.round(Math.min(1, t / dur) * 100));
    tN.textContent = fmt(t); tR.textContent = '-' + fmt(dur - t);
    if (!lines.length) return;
    let i = -1; for (let k = 0; k < lines.length; k++) { if (lines[k].t <= t + 100) i = k; else break; }
    if (i !== act || force) {
      act = i;
      els.forEach((el, k) => { const d = Math.abs(k - Math.max(0, i)); el.style.setProperty('--d', Math.min(4, d)); el.classList.toggle('far', d > 5); el.classList.toggle('on', k === i); });
      const el = els[Math.max(0, i)], H = track.parentElement.clientHeight;
      if (el) track.style.transform = `translateY(${(-el.offsetTop + H * .42 - el.offsetHeight / 2).toFixed(1)}px)`;
    }
    const L = lines[i], ws = words[i];
    if (L && ws && ws.length) {
      const nx = lines[i + 1], chars = ws.reduce((a, w) => a + w.n, 0);
      const end = Math.min(nx ? nx.t - 120 : L.t + 5000, L.t + Math.max(700, chars / rate), L.t + 9000);
      const p = Math.min(1, Math.max(0, (t - L.t) / Math.max(300, end - L.t)) * 1.06);
      let acc = 0; for (const w of ws) { const v = Math.min(1, Math.max(0, (p * chars - acc) / w.n)).toFixed(2); if (v !== w.f) { w.f = v; w.el.style.setProperty('--f', v); } acc += w.n; }
    }
  }
  function loop(now) {
    raf = 0; if (!playing) return;
    if (synced && yt && yt.getCurrentTime) t = Math.max(0, Math.min(dur, v2a(yt.getCurrentTime() * 1000))); else t += now - last;
    last = now;
    if (t >= dur) { t = dur; pause(); }
    render(); if (playing) raf = requestAnimationFrame(loop);
  }
  function play(user) { if (synced && yt && user) yt.playVideo(); if (user) auto = false; playing = true; box.classList.add('playing'); pp.setAttribute('aria-label', 'Pause'); last = performance.now(); if (t >= dur) t = 0; if (!raf) raf = requestAnimationFrame(loop); }
  function pause(user) { if (synced && yt && user) yt.pauseVideo(); if (user) auto = false; playing = false; box.classList.remove('playing'); pp.setAttribute('aria-label', 'Play'); render(); }
  const toYT = () => { if (synced && yt) yt.seekTo(Math.max(0, a2v(t)) / 1000, true); };
  const seek = d => { t = Math.max(0, Math.min(dur, t + d)); act = -2; toYT(); render(true); };
  host.querySelectorAll('.lwd-mode button').forEach(bt => bt.addEventListener('click', () => {
    const ph = bt.dataset.m === 'phone';
    host.querySelectorAll('.lwd-mode button').forEach(x => x.setAttribute('aria-pressed', String(x === bt)));
    box.classList.toggle('phone', ph); act = -2; requestAnimationFrame(() => render(true));
  }));
  pp.addEventListener('click', () => (playing ? pause(true) : play(true)));
  $('.bk').addEventListener('click', () => seek(-10000));
  $('.fw').addEventListener('click', () => seek(10000));
  const sk = $('.lwd-seek'); let drag = false;
  const at = e => { const r = sk.getBoundingClientRect(); t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * dur; act = -2; render(true); };
  sk.addEventListener('pointerdown', e => { drag = true; sk.setPointerCapture(e.pointerId); at(e); });
  sk.addEventListener('pointermove', e => { if (drag) at(e); });
  sk.addEventListener('pointerup', () => { if (drag) toYT(); drag = false; });
  box.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); playing ? pause(true) : play(true); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); seek(-5000); } else if (e.key === 'ArrowRight') { e.preventDefault(); seek(5000); }
  });
  // it starts by itself when it comes into view, and rests when you scroll away
  new IntersectionObserver(es => es.forEach(en => { inView = en.isIntersecting; if (!lines.length) return; if (inView && auto && !playing) play(); else if (!inView && playing) { pause(); auto = true; } }), { threshold: .45 }).observe(box);
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) { pause(); auto = true; } });

  // sound: the official video, with the lyrics clock read straight from it
  const snote = $('.lwd-snote'), sbtn = $('.lwd-sound'), cal = $('.lwd-cal'), out = cal.querySelector('output'), cq = cal.querySelector('.cq');
  // calibration (only with ?calibrate=1): eight lines spread through the song; tap Now as each one starts
  let targets = [], ti = 0;
  const pickTargets = () => { const L = lines.filter(l => !l.interlude); targets = [0, .14, .28, .42, .56, .7, .84, .96].map(f => L[Math.min(L.length - 1, Math.round(f * (L.length - 1)))]); };
  const showCal = () => {
    cq.innerHTML = ti < targets.length ? `${ti + 1} of ${targets.length}. Tap Now when you hear: <b>\u201c${targets[ti].orig}\u201d</b>` : 'Done. Copy this and send it to Claude.';
    out.textContent = JSON.stringify(map.map(([v, a]) => [Math.round(v), a]));
  };
  sbtn.addEventListener('click', () => {
    sbtn.hidden = true; snote.textContent = 'Loading the song\u2026'; auto = false;
    if (CAL) { map = []; pickTargets(); ti = 0; t = 0; act = -2; cal.hidden = false; box.classList.add('cal'); showCal(); }
    const make = () => {
      yt = new YT.Player($('.lwd-spot-in'), { videoId: YT_VIDEO, width: '100%', height: 200, playerVars: { playsinline: 1, rel: 0, modestbranding: 1 },
        events: {
          onError: () => { synced = false; snote.textContent = 'YouTube blocked the video here, so the words keep their own time.'; if (!playing) play(); },
          onReady: e => { snote.textContent = ''; synced = true; e.target.seekTo(CAL ? 0 : Math.max(0, a2v(t)) / 1000, true); e.target.playVideo(); },
          onStateChange: e => { if (e.data === 1) { if (!playing) play(); } else if (e.data === 2 || e.data === 0) { if (playing) pause(); } }
        } });
    };
    if (window.YT && YT.Player) return make();
    const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { if (prev) prev(); make(); };
    const sc = document.createElement('script'); sc.src = 'https://www.youtube.com/iframe_api'; sc.async = true;
    sc.onerror = () => { snote.textContent = 'The song could not load here, so the words keep their own time.'; sbtn.hidden = false; };
    document.head.appendChild(sc);
  });
  cal.querySelector('.ctap').addEventListener('click', () => {
    if (!yt || ti >= targets.length) return;
    map.push([yt.getCurrentTime() * 1000, targets[ti].t]); ti++; act = -2; showCal();
  });
  cal.querySelector('.cskip').addEventListener('click', () => { if (ti < targets.length) { ti++; showCal(); } });
  cal.querySelector('.cundo').addEventListener('click', () => { if (map.length) { map.pop(); ti = Math.max(0, ti - 1); act = -2; showCal(); } });
  cal.querySelector('.ccopy').addEventListener('click', e => {
    const b = e.currentTarget, txt = out.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy for Claude'; }, 1800); }, () => { b.textContent = 'Select the numbers below'; });
  });

  setSong(SONG.name, SONG.artists.join(', '), SONG.cover, '');
  engine().then(() => window.LyricWave.getLyrics(SONG)).then(r => {
    if (!r || r.kind !== 'synced' || !r.lines.length) throw new Error('none');
    lines = r.lines; dur = SONG.durationMs; $('.lwd-src').textContent = 'Synced lyrics from LRCLIB, matched by the J-Card engine';
    const first = lines.find(l => !l.interlude); t = first ? Math.max(0, first.t - 1500) : 0;
    build(); if (inView && auto) play();
  }).catch(() => {
    lines = FALLBACK.lines; dur = FALLBACK.durationMs; t = 1500;
    setSong(FALLBACK.name, FALLBACK.artist, '', 'LRCLIB could not be reached, so these are the app’s own demo lines');
    build(); if (inView && auto) play();
  });
}
(window.WIDGETS = window.WIDGETS || {})['lyric-wave'] = player;
// The glasses app itself (glass/view.js is the same file the glasses run) over a view. The display can only add light, so it is laid on with "screen".
// Moving the pointer turns your head: the world moves, the lyrics don't. No sound and no sign-in here.
const GSONGS = [{ id: 'g-pankh', name: 'Pankh', artists: ['Seedhe Maut'], album: 'Bayaan', durationMs: 228000, art: 'images/jcard/pankh.jpg' }, { id: 'g-xmas', name: 'All I Want for Christmas Is You', artists: ['Mariah Carey'], album: 'Merry Christmas', durationMs: 241106, xmas: true }, { ...SONG, art: SONG.cover }];
const need = src => new Promise((res, rej) => { if (document.querySelector('script[src="' + src + '"]')) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
const gcss = `
@font-face { font-family: "Lobster"; src: url(fonts/lobster-400.woff2) format("woff2"); font-display: swap; }
.lwg { margin-top: 30px; }
.lwg-stage { position: relative; aspect-ratio: 16 / 9; border-radius: 18px; overflow: hidden; background: #0b0a10; isolation: isolate; }
.lwg-world { position: absolute; inset: -5%; transition: transform .5s cubic-bezier(.2, .7, .2, 1); } .lwg-world canvas { display: block; width: 100%; height: 100%; object-fit: cover; }
.lwg .gv { position: absolute; right: 7%; top: 4%; height: 92%; aspect-ratio: 1; mix-blend-mode: screen; } .lwg .gv:focus-visible { outline: 2px solid rgba(255, 255, 255, .8); outline-offset: -2px; border-radius: 12px; }
.lwg .gv svg { max-width: none; } .lwg .gv p, .lwg .gv span, .lwg .gv b { max-width: none; color: inherit; } .lwg .gv .gv-now span.on { color: var(--lit); }
.lwg-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px 24px; margin-top: 16px; }
.lwg-set { display: inline-flex; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(255, 255, 255, .06); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .16); }
.lwg-set button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 44px; padding: 0 17px; border-radius: 999px; font: 700 15px/1 var(--lwf); color: rgba(255, 255, 255, .88); cursor: pointer; transition: background .15s, transform .1s; } .lwg-set button:hover { background: rgba(255, 255, 255, .1); } .lwg-set button:active { transform: scale(.96); } .lwg-set button:focus-visible { outline: 2px solid ${AMBER}; outline-offset: 2px; }
.lwg-set button[aria-pressed="true"] { background: ${AMBER}; color: ${NIGHT}; } .lwg-set svg { width: 15px; height: 15px; flex: none; }
@media (max-width: 760px) { .lwg-stage { aspect-ratio: 1 / 1.12; } .lwg .gv { right: 2%; left: 2%; top: auto; bottom: 1%; height: auto; width: 96%; } .lwg-bar { flex-direction: column; align-items: stretch; } .lwg-set { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; } .lwg-set button { padding: 0 6px; font-size: 14px; } }
@media (prefers-reduced-motion: reduce) { .lwg-world { transition: none; } }`;
// a view with everything slightly out of focus, as it is when your eyes are on the words
function drawView(cv, kind) {
  const W = cv.width = 1200, H = cv.height = 675, g = cv.getContext('2d'); let sd = 7; const r = () => (sd = (sd * 16807) % 2147483647) / 2147483647, sky = (...c) => { const k = g.createLinearGradient(0, 0, 0, H); c.forEach(([o, v]) => k.addColorStop(o, v)); g.fillStyle = k; g.fillRect(0, 0, W, H); };
  const soft = (px) => { g.filter = px ? 'blur(' + px + 'px)' : 'none'; }, disc = (x, y, R, c, a) => { g.globalAlpha = a; const k = g.createRadialGradient(x, y, 0, x, y, R); k.addColorStop(0, c); k.addColorStop(.82, c); k.addColorStop(1, 'transparent'); g.fillStyle = k; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.globalAlpha = 1; };
  if (kind === 'street') {
    sky([0, '#0d1226'], [.45, '#2a2140'], [.62, '#5a3340'], [.63, '#17131f'], [1, '#0a0910']);
    soft(5); for (let side = 0; side < 2; side++) for (let i = 0; i < 7; i++) { const w = 190 - i * 20, x = side ? W - 40 - i * 62 - w * .4 : 40 + i * 62 - w * .6, h = 560 - i * 62, y = 430 - h + i * 8; g.fillStyle = 'rgb(' + [20 + i * 5, 19 + i * 3, 34 + i * 5] + ')'; g.fillRect(x, y, w, h); for (let k = 0; k < 26 - i * 2; k++) if (r() > .35) { g.fillStyle = ['rgba(255,200,120,.75)', 'rgba(255,226,170,.6)', 'rgba(150,190,255,.45)'][k % 3]; g.fillRect(x + 12 + r() * (w - 34), y + 16 + r() * (h - 60), 9 - i * .7, 13 - i); } }
    g.fillStyle = '#15121c'; g.beginPath(); g.moveTo(470, 425); g.lineTo(730, 425); g.lineTo(1260, H); g.lineTo(-60, H); g.fill();
    soft(2); const C = ['#ffb35c', '#ff5a4a', '#ffe0a0', '#7fb4ff', '#ff8a5a', '#6fe0b0']; for (let i = 0; i < 46; i++) { const d = r(), x = 600 + (r() - .5) * (260 + d * 1100), y = 420 - r() * 70 - d * 90; disc(x, y, 7 + d * 24, C[i % 6], (x > 560 && x < 1130 ? .1 : .24) + r() * .16); }
    soft(9); for (let i = 0; i < 26; i++) { const x = 600 + (r() - .5) * 900, y = 450 + r() * 190; g.globalAlpha = .14 + r() * .2; g.fillStyle = C[i % 6]; g.fillRect(x, y, 10 + r() * 20, 40 + r() * 90); } g.globalAlpha = 1;
  } else if (kind === 'snow') {
    sky([0, '#16233f'], [.5, '#3d5275'], [.62, '#5a6d8c'], [1, '#33435f']);
    const pine = (x, y, h, c) => { g.fillStyle = c; for (let k = 0; k < 6; k++) { const t = k / 6, w = h * (.1 + t * .24), yy = y - h + t * h * .9; g.beginPath(); g.moveTo(x, yy - h * .07); g.quadraticCurveTo(x + w * .5, yy + h * .1, x + w, yy + h * .19); g.lineTo(x - w, yy + h * .19); g.quadraticCurveTo(x - w * .5, yy + h * .1, x, yy - h * .07); g.fill(); } };
    soft(6); for (let i = 0; i < 26; i++) pine(i * 50 + r() * 30, 420 + r() * 14, 120 + r() * 70, 'rgb(' + [44 + r() * 10, 62 + r() * 10, 88] + ')');
    soft(4); g.fillStyle = '#5d7091'; g.beginPath(); g.moveTo(0, 415); g.quadraticCurveTo(420, 380, 700, 418); g.quadraticCurveTo(1000, 440, W, 405); g.lineTo(W, H); g.lineTo(0, H); g.fill();
    for (const [x, h] of [[90, 380], [235, 300], [1010, 330], [1130, 440], [880, 240]]) pine(x, 505 - (h < 310 ? 30 : 0), h, h > 320 ? '#101d2b' : '#1c2d3f');
    soft(12); g.fillStyle = '#42536f'; g.beginPath(); g.moveTo(560, 424); g.quadraticCurveTo(690, 500, 360, H); g.lineTo(860, H); g.quadraticCurveTo(790, 500, 610, 424); g.fill();
    soft(10); for (const [x, y] of [[300, 372], [905, 380]]) { disc(x, y, 120, '#ffb45e', .16); disc(x, y, 26, '#ffd9a0', .8); }
    soft(1.5); for (let i = 0; i < 150; i++) disc(r() * W, r() * H, 1.5 + r() * r() * 9, '#dfe9fb', .16 + r() * .3);
  } else {
    sky([0, '#23264f'], [.3, '#6b3a5c'], [.52, '#a8553f'], [.64, '#c07a45'], [1, '#4a2834']);
    soft(16); disc(300, 400, 50, '#ffe2a0', .9); disc(300, 400, 170, '#ffb870', .28);
    [['#a45f70', 432, 34], ['#74455f', 474, 46], ['#48304a', 532, 54], ['#231b2e', 602, 40]].forEach(([c, y, a], k) => { soft(7 - k); g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 12) g.lineTo(x, y + Math.sin(x / (170 - k * 18) + k * 2.1) * a * .6 + Math.sin(x / 61 + k) * a * .18); g.lineTo(W, H); g.fill(); });
    soft(3); g.strokeStyle = '#191320'; g.lineWidth = 3; for (let i = 0; i < 90; i++) { const x = r() * W, h = 40 + r() * 90; g.beginPath(); g.moveTo(x, H); g.quadraticCurveTo(x + 8, H - h * .6, x + (r() - .3) * 40, H - h); g.stroke(); }
  }
  soft(0);
}
WIDGETS['lw-glasses'] = host => {
  if (!document.getElementById('lwg-css')) { const st = document.createElement('style'); st.id = 'lwg-css'; st.textContent = gcss; const ln = document.createElement('link'); ln.rel = 'stylesheet'; ln.href = 'glass/view.css'; document.head.append(ln, st); }
  const a = d => '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  host.innerHTML = `<div class="lwg"><div class="lwg-stage"><div class="lwg-world"><canvas aria-hidden="true"></canvas></div><div class="lwg-hud" tabindex="0" role="region" aria-label="J-Card on Meta glasses. Enter pauses, left and right change the song, up shows the meaning."></div></div>
    <div class="lwg-bar"><div class="lwg-set" role="group" aria-label="Neural Band gestures"><button type="button" data-k="ArrowLeft" aria-label="Swipe left">${a('M7.5 2.5 4 6l3.5 3.5')}Swipe</button><button type="button" data-k="Enter">Pinch</button><button type="button" data-k="ArrowUp">${a('M2.5 7.5 6 4l3.5 3.5')}Meaning</button><button type="button" data-k="ArrowRight" aria-label="Swipe right">Swipe${a('M4.5 2.5 8 6l-3.500 3.500')}</button></div>
    <div class="lwg-set" role="group" aria-label="What you are looking at"><button type="button" data-v="street" aria-pressed="true">Street</button><button type="button" data-v="snow" aria-pressed="false">Snow</button><button type="button" data-v="dusk" aria-pressed="false">Sunset</button></div></div></div>`;
  const $ = q => host.querySelector(q), cv = $('canvas'), stage = $('.lwg-stage'), world = $('.lwg-world'), hud = $('.lwg-hud');
  let k = 0, pos = 0, at = 0, on = false, auto = true, seen = false, lines = [], shift = 0, id = 0, V = null, end = 0; const now = () => pos + (on ? performance.now() - at : 0);
  const run = v => { if (v === on) return; pos = now(); at = performance.now(); on = v; clearInterval(end); if (v) end = setInterval(() => { if (now() > GSONGS[k].durationMs) song(k + 1); }, 1000); };
  function song(n) { k = (n + GSONGS.length) % GSONGS.length; const s = GSONGS[k], me = ++id; lines = []; shift = 0; pos = 0; at = performance.now(); V.track({ name: s.name, artist: s.artists[0], art: s.art, dur: s.durationMs, xmas: s.xmas });
    engine().then(() => window.LyricWave.getLyrics(s)).then(r => { if (!r || r.kind !== 'synced' || !r.lines.length) throw 0; return r.lines; }).catch(() => FALLBACK.lines).then(L => { if (me !== id) return; lines = L.filter(l => !l.interlude).map(l => ({ t: l.t, text: l.roman || l.orig || '', orig: l.orig })).filter(l => l.text); const f = lines[s.xmas ? 5 : 0]; pos = f ? Math.max(0, f.t - 2200) : 0; at = performance.now(); if (V.side() === 'B') meaning().catch(() => {}).then(() => { if (me === id) V.lines(lines); }); V.lines(lines); }); }
  const meaning = async () => { if (lines.some(l => l.en)) return true; await need('glass/langs.js'); const L = lines, e = await Langs.translate(L.map(l => l.orig || l.text)); L.forEach((l, i) => { if (e[i] && e[i].toLowerCase() !== l.text.toLowerCase()) l.en = e[i]; }); return L.some(l => l.en); };
  const view = v => { host.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v))); drawView(cv, v); }; view('street');
  need('glass/view.js').then(() => { V = GlassView(hud, { now, playing: () => on, shift: () => shift, nudge: ms => { shift += ms; }, meaning, toggle() { run(!on); auto = on; }, skip: d => { song(k + d); if (!on) { run(true); auto = true; V.sync(); } } }); on = seen; at = performance.now(); song(0); });
  new IntersectionObserver(es => es.forEach(e => { seen = e.isIntersecting; if (!V) return; if (seen && auto) run(true); else if (!seen) run(false); V.sync(); }), { threshold: .3 }).observe(stage);
  host.addEventListener('click', e => { const b = e.target.closest('.lwg-bar button'); if (!b || !V) return; if (b.dataset.v) view(b.dataset.v); else V.key(b.dataset.k); });
  hud.addEventListener('keydown', e => { if (V && !e.repeat && V.key(e.key)) e.preventDefault(); });
  stage.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = stage.getBoundingClientRect(); world.style.transform = 'translate(' + (((r.left - e.clientX) / r.width + .5) * 6).toFixed(2) + '%,' + (((r.top - e.clientY) / r.height + .5) * 5).toFixed(2) + '%)'; });
  stage.addEventListener('pointerleave', () => { world.style.transform = ''; });
};
WIDGETS['lw-scripts'] = host => { host.innerHTML = `<div class="lws"><div><span>Original</span><b lang="hi">रात भर जागे हम</b></div><div class="on"><span>J-Card</span><b>Raat bhar jaage hum</b></div><div><span>Meaning</span><b>We stayed up all night</b></div></div>`; };
const LOGO = `<div class="lwj" role="img" aria-label="The J-Card logo: a white J with two amber sound bars"><svg viewBox="6 12 88 74" aria-hidden="true"><defs><linearGradient id="blp" x2="0" y2="1"><stop stop-color="#26262b"/><stop offset="1" stop-color="#0a0a0c"/></linearGradient><linearGradient id="rlp" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".4" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient><linearGradient id="mlp" gradientUnits="userSpaceOnUse" x1="0" y1="26" x2="0" y2="70"><stop stop-color="#ffd15e"/><stop offset="1" stop-color="#f59b0c"/></linearGradient></defs><g fill="none" stroke-width="9.4" stroke-linecap="round" transform="translate(-3.500 2.500)"><path d="M62 20V58A17 17 0 0 1 28 58" stroke="#fff"/><path class="b" pathLength="100" d="M45 28V61" stroke="url(#mlp)"/><path class="b b2" pathLength="100" d="M79 26V69" stroke="url(#mlp)"/></g></svg></div>`;
const goWhenSeen = el => new IntersectionObserver(es => es.forEach(e => el.classList.toggle('go', e.isIntersecting))).observe(el);
WIDGETS['lw-brand'] = host => { host.innerHTML = `<div class="lwk"><div class="lwk-g">${LOGO.replace(/lp\b/g, 'lq')}
  <div class="lwk-pal">${[['#f7ab0a', '62%', 'Amber', 'The word being sung'], ['#fff', '78%', 'White', 'Every other word'], ['#2c2c31', '44%', 'Panel', 'What you can press'], ['#000;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.28)', '56%', 'Black', 'The room around it']].map(c => `<div><i style="background:${c[0]};--h:${c[1]}"></i><b>${c[2]}</b><span>${c[3]}</span></div>`).join('')}</div>
  <div class="lwk-row"><div><span class="lwk-a"><em>Raat</em> bhar<br><em>रात</em> भर</span><p>Plus Jakarta Sans for lyrics, with Mukta for Hindi.</p></div><div><span class="lwk-b">Play, search, sleep</span><p>The same two for buttons, so nothing competes with the words.</p></div><div><img src="${SONG.cover}" alt="" width="104" height="104" /><p>Cover art brings the rest of the colour.</p></div></div></div></div>`; goWhenSeen(host.querySelector('.lwj')); };

/* the live stage: words grow as they land and shrink as the next one takes over; ad-libs echo behind them. The lines are my own. */
WIDGETS['lw-stage'] = host => {
  const COVERS = [['Sunset', '#ffe0d2', '#f2a08c', '#d6c636', 'linear-gradient(150deg,#f2a08c,#7a2f24 60%,#d6c636)'], ['Midnight', '#dfe6ff', '#8ea6ff', '#5fe0d0', 'linear-gradient(150deg,#101a4a,#8ea6ff 70%,#5fe0d0)'], ['Neon', '#ffe0f4', '#ff7ac8', '#a98bff', 'linear-gradient(150deg,#ff7ac8,#37104a 55%,#a98bff)'], ['Mango', '#fff0c8', '#ffc23d', '#ff7a45', 'linear-gradient(150deg,#ffc23d,#ff7a45 60%,#5a1d08)']];
  const LINES = [['Raat bhar', 'jaage', 'hum', 'haan!'], ['Sheher', 'poora', 'so gaya', ''], ['Volume', 'badha', 'de', 'aur!'], ['Yeh gaana', 'apna', 'hai', 'hey!']];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  host.innerHTML = `<div class="lwt"><div class="lwt-st" role="img" aria-label="Lyrics landing one word at a time, in the colours of the chosen cover"><div class="lwt-glow"></div><div class="lwt-ln" aria-hidden="true"></div></div><div class="lwt-bar">${COVERS.map((c, i) => `<button type="button" class="lwt-cv" style="background:${c[4]}" aria-label="${c[0]} cover" aria-pressed="${!i}"></button>`).join('')}<p>Pick a cover. The stage takes its colours.</p><button type="button" class="lwt-pp">Pause</button></div></div>`;
  const st = host.querySelector('.lwt-st'), ln = host.querySelector('.lwt-ln'), pp = host.querySelector('.lwt-pp'), cv = [...host.querySelectorAll('.lwt-cv')];
  const dye = i => { const c = COVERS[i]; ['--a', '--b', '--d'].forEach((k, n) => st.style.setProperty(k, c[n + 1])); cv.forEach((b, n) => b.setAttribute('aria-pressed', n === i)); };
  cv.forEach((b, i) => b.addEventListener('click', () => dye(i))); dye(0);
  let l = 0, w = 0, on = !still, seen = false, timer = 0;
  const size = () => { const W = [...ln.children], n = W.length; W.forEach((e, i) => { const big = i === n - 1, cap = 88 / Math.max(3, e.textContent.length * .58); e.style.fontSize = `min(${big ? 38 : 38 - (n - 1 - i) * 9 - 4}cqh, ${(cap * (big ? 1 : .72)).toFixed(1)}cqw)`; }); };
  const put = () => { const L = LINES[l]; if (w === 0) { ln.textContent = ''; st.querySelectorAll('.lwt-e').forEach(e => e.remove()); }
    if (w < 3) { const e = document.createElement('span'); e.className = 'lwt-w' + (w === 1 ? ' alt' : ''); e.textContent = L[w]; ln.append(e); size(); w++; return w === 3 ? 420 : 460; }
    if (w === 3 && L[3]) { w = 4; for (let k = 0; k < 3; k++) { const e = document.createElement('span'); e.className = 'lwt-e'; e.textContent = L[3]; const left = l % 2; e.style.cssText = `${left ? 'left' : 'right'}:${5 + k * 2.5}%;top:${14 + k * 11}%;--o:${1 - k * .34};--z:${1 + k * .24};animation-delay:${k * .13}s`; st.append(e); } return 1250; }
    w = 0; l = (l + 1) % LINES.length; return L[3] ? 60 : 1000; };
  const run = () => { clearTimeout(timer); if (on && seen) timer = setTimeout(run, put()); };
  pp.addEventListener('click', () => { on = !on; pp.textContent = on ? 'Pause' : 'Play'; run(); }); if (still) { pp.textContent = 'Play'; put(); put(); put(); }
  new IntersectionObserver(es => { const v = es[es.length - 1].isIntersecting; if (v !== seen) { seen = v; run(); } }, { threshold: .25 }).observe(st);
};

/* ── the page wears the brand ── */
if (isLW()) {
  document.documentElement.classList.add('lw-page');
  const dress = () => {
    const h1 = document.querySelector('.cs-top h1, .fg-hero h1'); if (!h1) return false;
    if (h1.closest('.cs-top') && !h1.querySelector('.lw-wm')) {
      h1.innerHTML = `<img class="lw-ic" src="images/jcard/icon-wave.svg" alt="" /><span class="lw-wm">${h1.textContent.trim()}</span>`;
      requestAnimationFrame(() => requestAnimationFrame(() => h1.classList.add('lit')));
    }
    const hi = document.querySelector('.fg-hero img'); if (hi) { const d = document.createElement('div'); d.innerHTML = LOGO; const n = d.firstElementChild; hi.replaceWith(n); goWhenSeen(n); }
    const rl = document.querySelector('.cs-reel'); if (rl && !rl.closest('.fg-hero') && !rl.querySelector('.lwj')) { rl.innerHTML = LOGO; goWhenSeen(rl.firstElementChild); }
    document.querySelectorAll('.cs-reel img, .cs-fig:not(.phone) img, .cs-pairs img').forEach(im => { if (im.closest('.lw-win') || im.closest('.lwd')) return; const w = document.createElement('span'); w.className = 'lw-win'; w.innerHTML = '<span class="lw-bar" aria-hidden="true"><i></i><i></i><i></i><span>J-Card</span></span>'; im.replaceWith(w); w.appendChild(im); });
    document.querySelectorAll('.cs-fig.phone img, .cs-phones img').forEach(im => { if (im.parentElement.classList.contains('lw-device')) return; const d = document.createElement('span'); d.className = 'lw-device'; d.innerHTML = '<i class="lw-btnL" aria-hidden="true"></i>'; im.replaceWith(d); d.appendChild(im); });
    const w = document.querySelector('[data-widget="lyric-wave"]'); if (w) { const sec = w.closest('section'); if (sec && !document.getElementById('try')) { const a = document.createElement('span'); a.id = 'try'; sec.prepend(a); } }
    // claims are sung into view
    const heads = [...document.querySelectorAll('.cs-beat h2')].filter(h => !h.dataset.fw);
    heads.forEach(h => { h.dataset.fw = 1; h.innerHTML = h.textContent.split(/(\s+)/).map(x => /^\s+$/.test(x) ? x : `<span class="fw">${x}</span>`).join(''); });
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; io.unobserve(en.target);
      const ws = [...en.target.querySelectorAll('.fw')];
      ws.forEach((s, k) => { s.style.transitionDelay = (k * .16) + 's'; });
      en.target.classList.add('sung');
      setTimeout(() => en.target.classList.add('done'), ws.length * 160 + 700);
    }), { threshold: .6 });
    heads.forEach(h => io.observe(h));
    return true;
  };
  dress(); { let q = 0; const mo = new MutationObserver(() => { cancelAnimationFrame(q); q = requestAnimationFrame(dress); }); mo.observe(document.documentElement, { childList: true, subtree: true }); setTimeout(() => mo.disconnect(), 6000); } // the page is drawn once from its saved copy and again by case.js
}
})();
