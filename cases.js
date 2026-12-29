/* Each project page, in the order a hiring manager reads one.
   hook: the one line. sub: a sentence or two under it.
   reel: what fills the first screen (video, youtube or an image); nothing is ever cropped. full: true makes an image fill the whole window.
   part: the facts about my part. did: what I did, in short lines.
   beats: the case, one point at a time. Each: tag (where it sits in the process), claim (short, set big), desc (a sentence or two),
     and one of img (+ phone, cap) | cards [[title, text, img?]] | pairs [[label, img]] | list [] | phones [] | nums [[number, label]].
   widget: 'name' swaps the picture for an interactive piece (strife.js).
   outcome: the last word. more: pictures not used above. */
const CASES = {
  demortuis: {
    kind: 'game',
    hook: 'You died at 2:07 a.m. A voice sends you back one week.',
    sub: 'Keep Iris and Naomi alive. A visual novel I wrote and built in Twine, with six endings.',
    reel: { video: 'demortuis/play-session.mp4', poster: 'demortuis/title.webp', label: 'Watch a play session' },
    mine: 'Story, systems, the Twine build and all 31 backgrounds',
    part: [['Role', 'Writer, designer and developer'], ['Built in', 'Twine'], ['Team', 'Me, with character art by Ishan Iyer'], ['Year', '2026']],
    did: ['Wrote the story.', 'Designed the systems: two meters and timed texts.', 'Built it in Twine.', 'Shot all 31 backgrounds on my own campus.'],
    beats: [
      { tag: 'The game', claim: 'One week to keep two friends alive.', desc: 'A visual novel. You died at 2:07 a.m., and a voice sends you back one week. Each day you pick who to spend it with and answer texts before they time out. Three big choices decide which of six endings you reach.', img: 'demortuis/room-iris.jpg' },
      { tag: 'The design problem', claim: 'Worried every day. Never unfair.', desc: 'Two meters drain mid-week, so every day asks who you spend it on.', img: 'demortuis/bench-night.jpg' },
      { tag: 'Pressure', claim: 'Answer in 14 seconds.', desc: 'Texts arrive with a timer. Three big choices lead to six endings.', img: 'demortuis/vending.jpg' },
      { tag: 'Characters', claim: 'Art for the game.', by: ['Ishan Iyer', 'https://www.linkedin.com/in/ishan-iyer-8291052bb/'], desc: 'Iris, Naomi and Maeve.', cards: [['Iris', '', 'demortuis/iris-normal.png'], ['Naomi', '', 'demortuis/naomi-normal.png'], ['Maeve', '', 'demortuis/maeve-normal.png'], ['Naomi, expression sheet', '', 'demortuis/naomi-sheet.jpg', 1]], tall: true },
      { tag: 'Places', claim: 'Every background is my campus.', desc: 'I shot all 31 of them around SCAD, then photobashed and edited each one into the game\'s look.', pairs: [['', 'demortuis/room-iris-bw.jpg'], ['', 'demortuis/gallery.jpg'], ['', 'demortuis/library.jpg']] },
      { tag: 'Playtesting', claim: 'Playtesting changed three things.', cards: [
        ['A daily cap on recovery', 'So one good day can\'t undo a bad week.'],
        ['A shorter second run', 'It keeps what you already learned.'],
        ['One loudness', 'Every sound was remastered to match.'] ] },
    ],
    outcome: 'Finished, with six endings. Free to play in the browser.',
    more: [],
  },

  hooker: {
    kind: 'game',
    hook: 'Four pirates. One of them is your father.',
    sub: 'Hook your way across the seven seas to find out which. A 2D action platformer in Unity, by a team of four.',
    reel: { youtube: 'no_r6m2u-24', poster: 'hooker/itch-bg.png', label: 'Watch the trailer' },
    mine: 'Tutorial, ship level and the Unity level tools',
    code: ['The Unity project on GitHub', 'https://github.com/agg-dev21/hooker'],
    part: [['Role', 'Game developer and designer'], ['Engine', 'Unity 6, C#'], ['Team', '4 people'], ['Play', 'Free on itch.io']],
    did: ['Built the seven-room tutorial.', 'Built the ship level.', 'Wrote Unity editor tools that build rooms from code.'],
    beats: [
      { tag: 'The game', claim: 'Hook first. Ask about Dad later.', desc: 'A 2D action platformer. You play Raphael, whose mother left when he was a boy. Four pirates might be his father, and each one is a boss. You swing across ships and docks with a grappling hook, beat a pirate, keep his power, and sail on to the next.', img: 'hooker/itch-shot-2.jpg' },
      { tag: 'Moves', claim: 'Five moves. One hook.', desc: 'Everything in the game comes back to these. The hook pulls you to hook points and is your main way across a level.',
        cards: [['Run', '', 'hooker/cast-player-run.webp'], ['Dash', 'Goes through bullets.', 'hooker/cast-player-dash.webp'], ['Punch', '', 'hooker/cast-player-attack.webp'], ['Hook', 'Grab a hook point and swing.', 'hooker/cast-player-hook.webp']] },
      { tag: 'Bosses', claim: 'Four suspects. Four fights.', desc: 'Every attack is shown before it lands. Lose, and the boss heals and the fight starts over.', tall: true,
        cards: [['Hardy, level 1', 'Lashes a tentacle along the deck, jump-slams, and bursts spikes from the floor.', 'hooker/cast-hardy.webp'],
                ['Oscar, level 2', 'A poison lizard. Dodge his dash and he hits the wall and floods the room with poison.', 'hooker/cast-oscar.webp'],
                ['Madame O, level 3', 'Half woman, half octopus. She never leaves her throne. She marks you in red, then chains you.', 'hooker/cast-madameo.webp'],
                ['KK, level 4', 'Sends waves that soak you. The fourth soak hits hard. Then he turns into a monster.', 'hooker/cast-kk.webp']] },
      { tag: 'Rewards', claim: 'Beat a boss, keep its power.', desc: 'Each win changes how you play the next level, so the order you pick matters.',
        cards: [['Hardy\'s Spikes', 'Fire his spike lash yourself. It sets enemies on fire.', 'hooker/unlock-hardy.webp'], ['Poison Hook', 'Oscar\'s teeth on your hook. Every hook hit poisons.', 'hooker/unlock-poison.webp'],
                ['Siren\'s Chain', 'Pull an enemy to you and hold it. Bosses get stunned.', 'hooker/unlock-chain.webp'], ['Ariel', 'Free her from the jail in level 2. She calls down a column of light.', 'hooker/cast-ariel.webp']] },
      { tag: 'Levels', claim: 'A boat between every level.', desc: 'After each boss you sail on to the next level. From the boat you can go back to any level you have already cleared.',
        pairs: [['Level 1: Hardy, on the deck', 'hooker/itch-shot-1.jpg'], ['Level 1: below deck', 'hooker/itch-shot-3.jpg'], ['The sea between levels', 'hooker/ocean.png']] },
      { tag: 'Level design', claim: 'One move per room.', desc: 'I built seven tutorial rooms that teach one move each, and only let you out once you have used it. So the first boss tests what you already know.',
        pairs: [['1. Move: the town street', 'hooker/tut-town-street.webp'], ['2. Jump: the shipyard', 'hooker/tut-shipyard-2.webp'], ['3. Dash: a pit between two houses', 'hooker/tut-town-pit.webp'], ['4. Punch: a wall to break', 'hooker/tut-town-broken-wall.webp'], ['5. Hook: up the shipyard', 'hooker/tut-shipyard-3.webp'], ['6. Dash through bullets', 'hooker/tut-town-right.webp'], ['7. Dock, and set sail', 'hooker/dock-room.webp']] },
      { tag: 'Tools', claim: 'Layouts placed by code.', desc: 'Under the hand-drawn art, every platform, hazard and exit is placed by Unity editor tools I wrote. A layout changes in one line and rebuilds, instead of being moved by hand. Here are two rooms as the tools plan them, next to the finished art.',
        pairs: [['Plan: the Move room', 'hooker/room-move.png'], ['Final: the Move room', 'hooker/tut-town-street.webp'], ['Plan: the Hook room', 'hooker/room-hook.png'], ['Final: the Hook room', 'hooker/tut-shipyard-3.webp']] },
    ],
    outcome: 'Shipped and playable from start to end: a seven-room tutorial, four levels, four boss fights and an ending. Free on itch.io.',
    more: [],
  },

  marlowe: {
    kind: 'game',
    hook: 'Lord Marlowe has been poisoned. Then the lights go out.',
    sub: 'A point-and-click horror mystery I designed and programmed in Processing. Everything you see is drawn with code. Play it right here.',
    reel: { game: 'play/marlowe/index.html', poster: 'marlowe/art-cover.jpg', label: 'Play it here' },
    mine: 'Solo: story, code, art and the lantern',
    code: ['The Processing source on GitHub', 'https://github.com/anishgoel-8/anish-goel/tree/main/play/marlowe'],
    part: [['Role', 'Designer and programmer'], ['Built in', 'Processing (Java)'], ['Course', 'GAME 220, SCAD'], ['Year', '2026']],
    did: ['Wrote the mystery and its four endings.', 'Programmed every screen and system.', 'Drew all six rooms and four suspects in code, no image files.', 'Built a lantern that lights the dark rooms from the mouse.'],
    beats: [
      { tag: 'The game', claim: 'A murder mystery that turns into horror.', desc: 'A point-and-click game. You play Inspector Vale in 1926, called to Marlowe Manor after the lord is poisoned. Search six rooms, question four suspects and collect fourteen clues, then confront them with the evidence and name the killer.', img: 'marlowe/art-suspects.jpg' },
      { tag: 'The turn', claim: 'Halfway through, it becomes a horror game.', desc: 'After five clues the lights die. Your lantern follows the mouse, two new rooms open, and someone starts moving through the dark.', img: 'marlowe/art-dark.jpg' },
      { tag: 'Light and dark', claim: 'The same rooms, before and after.', desc: 'Every room is drawn twice: lit for the investigation, and dark for the second act, where only your lantern shows the way.',
        pairs: [['The study', 'marlowe/study.jpg'], ['Inspecting the study', 'marlowe/study-inspect.jpg'], ['The cellar', 'marlowe/cellar.jpg'], ['The cellar, lights out', 'marlowe/cellar-dark.jpg']] },
      { tag: 'Confronting', claim: 'Evidence wears them down.', desc: 'Put clues in front of a suspect. Strong evidence breaks their composure until they confess.', img: 'marlowe/confront.jpg' },
      { tag: 'Code', claim: 'No images. No sound files.', desc: 'Every room, suspect and light is drawn with Processing shapes while the game runs.', nums: [['14', 'clues, each a class that unlocks new dialogue'], ['4', 'endings, from case closed to lost your nerve'], ['0', 'image or sound files: every room is drawn with shapes']] },
    ],
    outcome: 'Finished and playable: two acts, four endings, and it runs right here in your browser.',
    more: [],
  },
  strife: {
    kind: 'game',
    hook: 'Four kingdoms. One crown.',
    sub: 'A board game of crowns, gold and ruin for 2 to 4 players. Designed, printed and boxed by a team of four.',
    reel: { img: 'strife/box-top-soft.jpg', bg: '#121212', full: true },
    mine: 'The rules, the 16-page rulebook, all 73 cards and the box',
    part: [['Role', 'Game design, rulebook, cards and box'], ['Team', '4 people'], ['Context', 'GAME 121 at SCAD'], ['Year', '2026']],
    did: ['Designed the rules with the team.', 'Wrote the 16-page rulebook.', 'Designed all 73 cards and the box.', 'Set up every print file.'],
    beats: [
      { tag: 'The game', claim: 'Rule a kingdom. Take the crown.', desc: 'A board game for 2 to 4 players. Each of you rules a kingdom with Gold, Population and Defence. Draw cards, survive what they throw at you, and ambush rivals to take their land. The last sovereign standing wins.', img: 'strife/setup.jpg' },
      { tag: 'The world', claim: 'Who wears the crown?', desc: 'Four kingdoms, four sovereigns, one throne. The diamond on the box is also the map. Drag the crown onto a sovereign to meet their kingdom.', widget: 'strife-crown' },
      { tag: 'The board', claim: 'A diamond that comes apart.', desc: 'Four kingdom boards lock together around a crater. When you conquer a kingdom, you take its board.', widget: 'strife-board' },
      { tag: 'Play it', claim: 'Can you survive eight turns?', desc: 'One kingdom, the real cards and the real numbers from the rulebook. Hit zero on any token and you have one turn to recover. Two crises at once and you fall.', widget: 'strife-reign' },
      { tag: 'Cards', claim: '73 cards. Every one a small story.', desc: 'Actions you hold, events that hit at once, and situations with two paths. Each type has its own back, so you know what you are drawing.', widget: 'strife-hand' },
      { tag: 'The design problem', claim: 'Tense to the very end.', desc: 'Conquest games crown the leader too early. Here nobody is knocked out at once, big empires are easier to break, and the underdog wins ties.', img: 'strife/setup.jpg' },
      { tag: 'Process', claim: 'Sketched, playtested, rewritten.', desc: 'The sovereigns started in my sketchbook, the card frames were drawn before a single rule was final, and every playtest sent us back to the numbers.',
        pairs: [['The four sovereigns, first sketches', 'strife/sketch-sovereigns.jpg'], ['Coloured in', 'strife/sketch-colour.jpg'], ['Card frames', 'strife/card-frames.jpg'], ['Planning the board', 'strife/sketch-board.jpg'], ['Playtesting with the team', 'strife/playtest.jpg'], ['Every token, counted out', 'strife/tokens.jpg']] },
      { tag: 'Print', claim: 'Printed, cut and boxed.', desc: 'A 16-page illustrated rulebook, a token tray and a box with art on every side.',
        pairs: [['The 16-page rulebook', 'strife/rulebook.jpg'], ['The box', 'strife/box.jpg'], ['The token tray', 'strife/tray.jpg'], ['Key art: the four sovereigns', 'strife/keyart.jpg']] },
      { tag: 'The team', claim: 'The court that built it.', desc: 'Four designers, one per kingdom, with the finished game on the table: the box, the rulebook, the board and the token tray.', widget: 'strife-court' },
    ],
    outcome: 'A finished board game, printed and boxed for the final presentation.',
    more: [],
  },

  lyricwave: {
    "kind": "ux",
    "hook": "Sing along in the script you actually read.",
    "sub": "A Spotify lyrics player for Windows, Android and Meta glasses, named after the paper card in a cassette case where the lyrics were printed.",
    "reel": {
      "img": "jcard/logo-wave.jpg",
      "bg": "#0c0c0e"
    },
    "part": [
      [
        "Role",
        "Design and code, solo"
      ],
      [
        "Platforms",
        "Windows, Android, Meta glasses"
      ],
      [
        "Built with",
        "Electron, Capacitor, JavaScript"
      ],
      [
        "Data",
        "Spotify, LRCLIB, Genius"
      ]
    ],
    "did": [
      "Designed every screen and Scene.",
      "Built the lyrics engine.",
      "Wrote the Hindi and Punjabi to Hinglish converter.",
      "Designed the logo and brand."
    ],
    "beats": [
      {
        "tag": "Try it",
        "claim": "Press play.",
        "desc": "Click any line to jump to it.",
        "widget": "lyric-wave"
      },
      {
        "tag": "The idea",
        "claim": "I sing in Hindi. I read in English letters.",
        "desc": "Spotify shows many Hindi songs in Devanagari. J-Card shows the same line the way people type it, with the meaning one tap away.",
        "widget": "lw-scripts"
      },
      {
        "tag": "Scenes",
        "claim": "Every word lands on the beat.",
        "desc": "It swells as it’s sung, then shrinks for the next one. Ad-libs echo behind it.",
        "widget": "lw-stage"
      },
      {
        "tag": "In the app",
        "claim": "The cover paints the room.",
        "desc": "The Don Toliver Scene on my second monitor.",
        "pairs": [
          [
            "",
            "jcard/scene-wide.jpg"
          ]
        ]
      },
      {
        "tag": "More Scenes",
        "claim": "Six more ways to see one line.",
        "phones": [
          "jcard/scene-visual.jpg",
          "jcard/scene-sleeve.jpg",
          "jcard/scene-editorial.jpg",
          "jcard/scene-poster.jpg",
          "jcard/scene-marquee.jpg",
          "jcard/scene-spotlight.jpg"
        ]
      },
      {
        "tag": "Glasses",
        "claim": "Just the line, floating in your view.",
        "desc": "On Meta’s display glasses there are no buttons to look at. Pinch to pause, swipe to change song, or swipe up to see what the line means.",
        "widget": "lw-glasses"
      },
      {
        "tag": "Brand",
        "claim": "The J is one bar of the sound wave.",
        "desc": "The name comes from the card in a cassette case, where the lyrics were printed. The logo shows what the app does with them.",
        "widget": "lw-brand"
      },
      {
        "tag": "Also inside",
        "claim": "The rest of the player.",
        "cards": [
          [
            "Sleep and wake",
            "Music fades out at night. A mix starts quietly in the morning."
          ],
          [
            "Stats and Wrapped",
            "Any year, any time."
          ],
          [
            "Two screens",
            "Lyrics on one, cover on the other."
          ],
          [
            "Festive looks",
            "Christmas, New Year and Diwali."
          ]
        ]
      }
    ],
    "outcome": "Hindi lyrics I can sing along to, on my laptop and my phone.",
    "more": []
  },
  myon: {
    kind: 'ux',
    hook: 'See which muscle is really doing the work.',
    sub: 'A muscle-activation app, designed in Figma and shipped as a working front end in 48 hours at Figbuild 2026.',
    reel: { img: 'myon/myon.jpg', bg: '#000' },
    part: [['Role', 'UI and UX, front end, visual identity'], ['Team', '2 people'], ['Time', '48 hours'], ['Tools', 'Figma, Figma Make, TypeScript, Tailwind']],
    did: ['Mapped the flow in Figma.', 'Prototyped it in Figma Make.', 'Built it in TypeScript and Tailwind.', 'Designed the identity.'],
    beats: [
      { tag: 'Problem', claim: 'My forearm was doing the work.', desc: 'For months I thought I was training my biceps. Your nervous system picks the strongest muscle, not the one you mean to train.', img: 'myon/upmockup-apple-iphone17air-myon.png' },
      { tag: 'Insight', claim: 'You can\'t focus on what you can\'t feel.', desc: 'Conscious focus raises activation by up to 40%. Fitness trackers only see the whole body.', nums: [['60%+', 'of experienced lifters train the wrong muscle without knowing'], ['40%', 'more activation from conscious focus']] },
      { tag: 'Solution', claim: 'Patches read it. The app shows it.', desc: 'EMG sensor patches pair with a live dashboard: which muscle is firing, which is compensating, and what to fix between sets.', img: 'myon/myon-patch-mockup.png' },
      { tag: 'Solution', claim: 'Live, during the set.', desc: 'Train shows activation as it happens.', img: 'myon/screenshot-2026-04-25-194746.jpg', phone: true },
      { tag: 'Solution', claim: 'A score after every set.', desc: 'Each session scores your mind-muscle connection, until you don\'t need the patches.', img: 'myon/screenshot-2026-04-25-194738.jpg', phone: true },
      { tag: 'Process', claim: 'Figma to a live app in 48 hours.', cards: [
        ['Flow, in Figma', 'Four core screens and the identity, before any code.'],
        ['Prototype, in Figma Make', 'Real interactions, to check the flow and the feel.'],
        ['Build, in TypeScript', 'A working app, shipped under the deadline.'],
        ['Pitch', 'A video for the judges, with the app live on Vercel.'] ] },
      { tag: 'The app', claim: 'Home, Train, Squad, Progress.', phones: ['myon/screenshot-2026-04-25-194654.jpg', 'myon/screenshot-2026-04-25-194702.jpg', 'myon/screenshot-2026-04-25-194712.jpg', 'myon/screenshot-2026-04-25-194804.jpg', 'myon/screenshot-2026-04-25-194809.jpg', 'myon/screenshot-2026-04-25-194819.jpg'] },
    ],
    outcome: 'A working app live on Vercel, and 52 likes on Devpost.',
    more: [],
  },

  heard: {
    kind: 'ux',
    hook: 'A delivery tracker for being listened to.',
    sub: 'Find the noise, warn first, then watch it get quiet. A solo app design for the Civic by Design Figma challenge.',
    reel: { img: 'heard/cover-phones.jpg', bg: '#1a1513' },
    part: [['Role', 'UX and UI designer'], ['Team', 'Solo'], ['Context', 'Civic by Design 2026, product track'], ['Tools', 'Figma']],
    did: ['Designed the whole app in Figma.', 'Tested it on real phones.', 'Cut what testing said to cut.'],
    beats: [
      { tag: 'Problem', claim: 'Most people never find out what happened.', desc: 'Noise is New York City\'s most common 311 complaint. Under 1% of closed NYPD noise cases led to a summons.', img: 'heard/heard-1.png' },
      { tag: 'Solution', claim: 'Find it.', desc: 'Point your phone and it leads you to the noise.', img: 'heard/screen-ar.png', phone: true },
      { tag: 'Solution', claim: 'Warn first.', desc: 'An anonymous, friendly note goes to the source before anyone calls 311.', img: 'heard/screen-note.png', phone: true },
      { tag: 'Solution', claim: 'Track it like a delivery.', desc: 'If it goes to 311, the report tracks like a food delivery.', img: 'heard/screen-tracker.png', phone: true },
      { tag: 'Solution', claim: 'Watch it get quiet.', desc: 'The sound wave flattens when the noise stops. Then you say whether it stayed quiet.', img: 'heard/screen-quiet.png', phone: true },
      { tag: 'Testing', claim: 'Testing cut 80% of the map.', desc: 'Tested with friends on their own phones.', img: 'heard/heard-5.png',
        list: ['Cut the music feature. It repeated the rest of the app.', 'Explained every permission before asking.', 'Rebuilt the motion.', 'Cut 80% of the map\'s layers.'] },
      { tag: 'The app', claim: 'The rest of the screens.', phones: ['heard/screen-welcome.png', 'heard/screen-home.png', 'heard/screen-map.png', 'heard/screen-block.png'] },
    ],
    outcome: 'Entered in Civic by Design 2026, product track.',
    more: ['heard/cover.jpg', 'heard/heard-2.png', 'heard/heard-3.png', 'heard/heard-4.png'],
  },

  dishcover: {
    kind: 'ux',
    hook: 'From dorm to dish.',
    sub: 'A recipe and community app for students who want to cook food from other cultures. The redesign won the 2026 European Product Design Awards.',
    reel: { img: 'dishcover/redesign/cover-image-1.jpg', bg: '#3a2a20' },
    part: [['Role', 'UI designer'], ['Team', '5 people'], ['Context', 'UXDG 101 at SCAD'], ['Tools', 'Figma']],
    did: ['Designed UI across all four sections.', 'Cleaned up screens and fixed inconsistencies.', 'Refined the visual design with the team for the award version.'],
    beats: [
      { tag: 'Research', claim: '72% of students eat alone.', desc: 'Surveys and shadowing across five SCAD dining halls. No single place held recipes, communities and events.',
        nums: [['84%', 'wanted to try food from other cultures'], ['75%', 'didn\'t know where to start'], ['36+', 'surveys, plus 10+ contextual inquiries']] },
      { tag: 'Structure', claim: 'Students sorted it into four.', desc: '10+ participants card-sorted the features. Home, Community, Recipe and Profile became the navigation.', img: 'dishcover/redesign/categories.jpg', phone: true },
      { tag: 'Process', claim: 'Sketch, greyscale, color, test.', cards: [
        ['Lo-fi', 'Paper sketches of browsing, booking and the recipe globe.'],
        ['Mid-fi', 'Greyscale Figma frames. Feedback led to the tab bar and a simpler onboarding.'],
        ['Hi-fi', 'A warm palette, cultural photography and the full brand.'],
        ['Testing', 'Two rounds of moderated testing.'] ] },
      { tag: 'Testing', claim: 'Testing moved the numbers.', nums: [['20 → 83', 'Net Promoter Score'], ['77.5 → 90', 'System Usability Scale'], ['8 / 10', 'Expert heuristic evaluation']] },
      { tag: 'Solution', claim: 'Recipes from every culture.', desc: 'Instructions, videos and a cookbook of your own.', img: 'dishcover/redesign/aa-correct-cookbook-page.jpg', phone: true },
      { tag: 'Outcome', claim: 'Then it won.', desc: 'After the class, the team refined it and entered the 2026 European Product Design Awards. It was named a winner.', img: 'dishcover/epda-2026-winner.jpg' },
      { tag: 'The app', claim: 'The award version.', phones: ['dishcover/redesign/aacorrect-homepage.jpg', 'dishcover/redesign/aacorrect-profile-page.jpg', 'dishcover/redesign/aa-correct-cookbook-page-1.jpg', 'dishcover/redesign/categories-1.jpg'] },
      { tag: 'Before', claim: 'The first version.', phones: ['dishcover/home.png', 'dishcover/cookbook.png', 'dishcover/profile.png', 'dishcover/taco-page.png', 'dishcover/globe-to-track-what-all-recpies-u-have-made.png', 'dishcover/badges-earned-page.png'] },
    ],
    outcome: 'Winner, European Product Design Awards 2026.',
    more: ['dishcover/redesign/project-images1-1.jpg', 'dishcover/redesign/slide-4-3-1-1.jpg'],
  },

  cogniva: {
    kind: 'ux',
    hook: 'A robot that helps residents find each other.',
    sub: 'An AI companion for nursing homes that learns a resident\'s interests, memories and routines. Our team of four won a $2,000 scholarship.',
    reel: { img: 'cogniva/4.jpg', bg: '#4b4b4b' },
    part: [['Role', 'UI design, identity, prototype, pitch'], ['Team', '4 people'], ['Context', 'SCAD StartUp competition'], ['Tools', 'Figma, Canva']],
    did: ['Designed the product UI in Figma.', 'Named it and built its identity.', 'Built a cardboard prototype for the judges.', 'Pitched it.'],
    beats: [
      { tag: 'Problem', claim: 'Staff don\'t have time for company.', desc: 'One in three seniors feel chronically lonely, and isolation harms mental and physical health. Care staff are stretched too thin to sit and talk.',
        nums: [['1 in 4', 'seniors feel isolated in nursing homes'], ['3 in 4', 'homes report critical staff shortages']] },
      { tag: 'Solution', claim: 'Three ways to connect.', desc: 'Cogniva learns what each resident loves, then uses it three ways. Pick a mode and answer it the way a resident would.', widget: 'cogniva-modes' },
      { tag: 'Identity', claim: 'Warm, but clinical enough.', desc: 'The name, the palette and the type, for healthcare. Friendly enough for residents, calm enough for a care home.', img: 'cogniva/10.jpg' },
    ],
    outcome: 'An honorary $2,000 scholarship from the SCAD StartUp judges.',
    more: ['cogniva/1.jpg', 'cogniva/2.jpg', 'cogniva/11.jpg'],
  },

  forsyth: {
    kind: 'design',
    hook: 'One park, ten sketches, one pattern.',
    sub: 'A pattern system grown from the plants of Forsyth Park in Savannah, coloured in a triadic scheme and tested on light and dark grounds.',
    reel: { img: 'forsyth/triadic.jpg', bg: '#fdf6ec' },
    part: [['Role', 'Research, drawing, pattern and colour'], ['Course', 'FOUN 112, colour theory at SCAD'], ['Tools', 'Affinity Designer and Photoshop'], ['Year', '2026']],
    did: ['Sketched ten plant studies in Forsyth Park.', 'Turned them into five motifs and chose one.', 'Built the repeat on a double grid.', 'Coloured it in a triadic scheme, on light and dark.'],
    beats: [
      { tag: 'Research', claim: 'Ten sketches from one park.', desc: 'I walked Forsyth Park and drew what grows there: hydrangea clusters, bark rings, Spanish moss, magnolia veins, agapanthus pods. Each one reduced to simple geometry.', img: 'forsyth/sketches.jpg' },
      { tag: 'Motifs', claim: 'Five motifs. One made it.', desc: 'The studies became five candidate motifs. The final one brings the hydrangea, magnolia and agapanthus together into a single balanced mark.', img: 'forsyth/mocks.jpg' },
      { tag: 'Colour', claim: 'The same repeat, a different mood.', desc: 'The motif sits on a double grid so it repeats without seams. Then the colour does the work: warm and festive on cream, sharp and electric on black.', pairs: [['Triadic, on light and dark', 'forsyth/grid-light.jpg'], ['The final, on black and on orange', 'forsyth/final-grid.jpg']] },
      { tag: 'Final', claim: 'Triadic, in full.', desc: 'Red, green and gold from the triadic scheme, at full size. The scale changes how the motif reads: up close it is a flower, from across the room it is a rhythm.', img: 'forsyth/triadic.jpg' },
    ],
    outcome: 'One motif that holds up on light and on dark, from up close and from across a room.',
    more: ['forsyth/unit-light.jpg', 'forsyth/unit-dark.jpg'],
  },

  buko: {
    kind: 'design',
    hook: 'Puro Buko, Puro Sarap.',
    sub: 'A packaging brief: Buko Break is a Philippine coconut-chocolate candy shaped like billiard balls. I researched it, designed its pack and label, then modelled and animated it in Blender.',
    reel: { video: 'buko/animation.mp4', poster: 'buko/poster.jpg' },
    part: [['Role', 'Research, label design, 3D modelling and animation'], ['Course', 'FOUN 112, colour theory at SCAD'], ['Tools', 'Blender, Photoshop'], ['Year', '2026']],
    did: ['Built moodboards for three candy cultures.', 'Shot real packaging in stores for research.', 'Sketched ten concepts and chose one.', 'Designed the label, then modelled, textured and animated it in Blender.'],
    beats: [
      { tag: 'Research', claim: 'Three candy cultures.', desc: 'Moodboards for the Philippines, Japan and Thailand: the snacks, the colours, the festivals and the way each one packages a treat.', pairs: [['Philippines', 'buko/mood-philippines.jpg'], ['Japan', 'buko/mood-japan.jpg'], ['Thailand', 'buko/mood-thailand.jpg']] },
      { tag: 'Field work', claim: 'A scavenger hunt in real shops.', desc: 'I went looking at how real candy and snack packs get your attention on a crowded shelf: novelty shapes, loud type and characters.', pairs: [['Southern pantry', 'buko/hunt-1.jpg'], ['Loud type', 'buko/hunt-2.jpg'], ['Colour blocking', 'buko/hunt-3.jpg'], ['The tin as the gift', 'buko/hunt-4.jpg'], ['Toys that dispense', 'buko/hunt-5.jpg'], ['Characters', 'buko/hunt-6.jpg']] },
      { tag: 'Ideas', claim: 'Ten concepts, one break.', desc: 'Ten sketched products, from coconut-shell boxes to a palm-tree sleeve. The one that stuck: coconut-chocolate candies shaped as billiard balls, stacked in a tube with an 8-ball cap.', pairs: [['Concepts', 'buko/sketch-1.jpg'], ['Concepts', 'buko/sketch-2.jpg'], ['Concepts', 'buko/sketch-4.jpg'], ['Concepts', 'buko/sketch-6.jpg'], ['The chosen concept', 'buko/sketch-chosen.jpg']] },
      { tag: 'Label', claim: 'From version one to final.', desc: 'The first label had the parts. The final tightened the type, gave the name a cue ball for its O, and let the coconut, the price burst and the village skyline sit together.', pairs: [['Version 1', 'buko/label-v1.jpg'], ['Final', 'buko/label-final.jpg']] },
      { tag: 'Blender', claim: 'Modelled, textured, lit.', desc: 'The tube, the 8-ball cap and every billiard-ball candy built and textured in Blender, then staged on a pool table before the final scene.', pairs: [['The billiard table scene', 'buko/blender-1.jpg'], ['The tube', 'buko/blender-tube.jpg'], ['A candy, textured', 'buko/blender-ball.jpg'], ['Laying out the shot', 'buko/blender-3.jpg'], ['Lighting and nodes', 'buko/blender-4.jpg']] },
      { tag: 'Final', claim: 'The break.', desc: 'The finished render: the tube in tropical light, palm shadows behind it, as the candies break out like a rack on the table.', img: 'buko/render.jpg' },
      { tag: 'Play it', claim: 'Take the first shot.', desc: 'The candies are billiard balls, so rack them and break. Drag back from the white ball and let go.', widget: 'buko-break' },
    ],
    outcome: 'A culture, a label and a pack you can watch break open.',
    more: ['buko/blender-2.jpg', 'buko/sketch-3.jpg', 'buko/sketch-5.jpg'],
  },

  ecgc: {
    kind: 'film',
    hook: 'I voice the lead.',
    sub: 'Kavir Acharya, the main character of Extra Credit Ghost Club, an animated show now in production.',
    part: [['Role', 'Voice actor'], ['Character', 'Kavir Acharya, the lead'], ['Status', 'In production']],
    did: ['Built Kavir\'s voice, tone and range.', 'Recorded the lead across episodes.', 'Worked with the team on direction and delivery.'],
    beats: [],
    outcome: 'In production, and listed on IMDb.',
    more: [],
  },

  zeal: {
    kind: 'brand',
    hook: 'Brand for a Gen Z non-profit.',
    sub: 'I joined ZEAL as a designer and was running its design team within the year.',
    reel: { img: 'zeal/zeal-logo.jpg', bg: '#0c182e' },
    part: [['Role', 'Head of graphic design'], ['When', 'Nov 2023 to Nov 2024'], ['Team', 'Me and two junior designers'], ['Tools', 'Canva Pro']],
    did: ['Built the identity.', 'Ran the campaigns.', 'Mentored two junior designers.'],
    beats: [
      { tag: 'Brief', claim: 'It had to feel real.', desc: 'Gen Z has grown up being marketed to. Everything had to feel authentic, raw and on purpose.', img: 'zeal/post-4.jpg' },
      { tag: 'Campaigns', claim: 'One look, five pillars.', desc: 'Mental health, communication, self-presentation, academia and Gen Z taboos.', cards: [['Mental health', '', 'zeal/post-1.jpg'], ['Self-presentation', '', 'zeal/post-2.jpg'], ['Academia', '', 'zeal/post-3.jpg']] },
    ],
    outcome: 'Head of graphic design within a year of joining.',
    more: [],
  },

  rov: {
    kind: 'brand',
    hook: 'The studio\'s site, and everything with its name on it.',
    sub: 'I design and maintain Range of View Studios\' website, and make its graphics for screen and print.',
    reel: { img: 'rov/rov-logo.png', bg: '#0b0f11' },
    part: [['Role', 'Web and graphic designer'], ['Status', 'Ongoing'], ['Where', 'Savannah, GA'], ['Tools', 'Figma']],
    did: ['Build and maintain the site.', 'Make the visual assets.', 'Keep the brand consistent.', 'Help set the creative direction.'],
    beats: [],
    outcome: 'Ongoing, at rovstudios.com.',
    more: [],
  },

  revelation: {
    kind: 'brand',
    hook: 'Seeing through it.',
    sub: 'A collage about government oppression, and the moment you notice what was hidden. Made for Design Thinking at SCAD.',
    reel: { img: 'design thinking project/revelation.jpg', bg: '#14110c' },
    part: [['Made for', 'Design Thinking, SCAD'], ['When', 'Fall 2025'], ['Medium', 'Digital collage'], ['Tools', 'Photoshop']],
    did: ['Picked the theme and the imagery.', 'Built every layer and mask by hand.', 'Set the type to carry the idea.'],
    beats: [
      { tag: 'Idea', claim: 'Control hides in plain sight.', desc: 'Found imagery is stacked and torn so the system covers the picture, then a tear lets you see through it. That tear is the revelation.' },
      { tag: 'Craft', claim: 'No templates. No presets.', desc: 'Every layer, mask, blend mode and type treatment was made from scratch in Photoshop. Each piece is there to carry meaning, not just to fill space.' },
    ],
    outcome: 'Revelation: becoming aware of something long hidden.',
    more: [],
  },
};
