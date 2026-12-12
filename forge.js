"use strict";
// =====================================================================
//  LANTERNFALL — The Forgeworks (the section after the Glimmermere)
//  Where every lantern in the Hollowdeep is made.
//  QUILL:   nervous mole inventor, the Royal Lanternsmith. Watches you
//           through her spyglass lanterns. She/her.
//  MARQUEE: the performing lantern Quill built for a festival. A stage
//           spotlight with a velvet cape. Ratings-obsessed. He/him.
//  BRASS & TIN: a Lantern Guard duo who never listen to their orders.
//  BOBBIN:  a spider tailor. Someone paid her to wrap you up.
//  Loaded after mire.js. forgeInit() is called from index.html.
// =====================================================================
// Tiles:  L lava (solid)   p pipes (solid)   g metal grate   k spider web floor
//         > < ^ Y  steam vents: step on one and it launches you over the lava
const FORGE_ROOMS = {
  forgegate: {
    name: 'Forgeworks Gate', song: 'forge', theme: 'forge', left: 'lookout', right: 'workshop', entryY: 7,
    map: [
      "####################",
      "#pppp##########pppp#",
      "#..................#",
      "#..LLL........LLL..#",
      "#..LLL........LLL..#",
      "....................",
      "....gggggggggggg....",
      "....gggggggggggg....",
      "....gggggggggggg....",
      "....................",
      "#..LLL........LLL..#",
      "#..LLL........LLL..#",
      "#..................#",
      "#pppp##########pppp#",
      "####################"],
    objects: [
      { type: 'sign', x: 9, y: 2, text: ['"THE FORGEWORKS. Every lantern in the Hollowdeep was born here."', '"Mind the heat. Mind the lava. Mind your eyebrows."'] },
      { type: 'furn', kind: 'spylamp', x: 17, y: 2, text: ['* (A lantern with a little glass lens in it.)', '* (It swivels to follow you. ...Is it watching you?)'] },
    ]
  },
  workshop: {
    name: "Quill's Workshop", song: 'workshop', theme: 'forge', left: 'forgegate', right: 'vents', entryY: 7,
    map: [
      "####################",
      "####################",
      "####################",
      "##................##",
      "##................##",
      "##................##",
      "....................",
      "....................",
      "....................",
      "##................##",
      "##................##",
      "##................##",
      "####################",
      "####################",
      "####################"],
    objects: [
      { type: 'furn', kind: 'poster', x: 3, y: 3, text: ['* (A poster: "MARQUEE! LIVE! TONIGHT! AND EVERY NIGHT!")', '* (Someone has drawn a tiny heart in the corner. Then scribbled it out. Then drawn it again.)'] },
      { type: 'furn', kind: 'bench', x: 5, y: 3, text: ['* (A workbench covered in half-finished lanterns, springs and a sandwich.)'] },
      { type: 'furn', kind: 'bench', x: 6, y: 3, text: ['* (A blueprint labelled "MARQUEE MK. II - NOW WITH 40% MORE SPARKLE.")'] },
      { type: 'furn', kind: 'screen', x: 9, y: 3, text: ['* (A wall of tiny lantern-screens. One of them shows... you. Right now. Waving.)'] },
      { type: 'furn', kind: 'screen', x: 10, y: 3, text: ['* (This screen shows Old Gilly fishing on Whisper Bridge. He has not caught anything.)'] },
      { type: 'furn', kind: 'scrap', x: 14, y: 3, text: ['* (A huge pile of scrap metal. A sign on it says "NOT TRASH. FUTURE INVENTIONS.")'] },
      { type: 'save', x: 16, y: 4 },
      { type: 'furn', kind: 'plant', x: 3, y: 11, text: ['* (A potted fire-fern. It\'s warm to the touch.)'] },
    ]
  },
  vents: {
    name: 'Steam Vents', song: 'forge', theme: 'forge', left: 'workshop', right: 'quizhall', entryY: 7,
    map: [
      "####################",
      "#pppppppppppppppppp#",
      "#LLLLLLL...LLLLLLLL#",
      "#LLLLLLL..YLLLLLLLL#",
      "#LLLLLLLLLLLLLLLLLL#",
      "#LLLLLLLLLLLLLLLLLL#",
      "....LLLL^..LLL......",
      "....>LLL..>LLL......",
      "....LLLL<..LLL<.....",
      "#LLLLLLLLLLLLLLLLLL#",
      "#LLLLLLLLLLLLLLLLLL#",
      "#LLLLLLLLLLLLLLLLLL#",
      "#LLLLLLLLLLLLLLLLLL#",
      "#pppppppppppppppppp#",
      "####################"],
    objects: [
      { type: 'sign', x: 1, y: 6, text: ['"STEAM VENTS. Step on one and it\'ll launch you."', '"Where to? Wherever the arrow points. Hopefully not into the lava."'] },
      { type: 'item', x: 8, y: 2, item: 'Ember Tea', flag: 'item_embertea' },
    ]
  },
  quizhall: {
    name: "Marquee's Stage", song: null, theme: 'forge', left: 'vents', right: 'lasers', entryY: 7, stage: true,
    map: [
      "####################",
      "####################",
      "##CCCCCCCCCCCCCCCC##",
      "##................##",
      "##................##",
      "#..................#",
      "....................",
      "....................",
      "....................",
      "#..................#",
      "##.....gggggg.....##",
      "##.....gggggg.....##",
      "####################",
      "####################",
      "####################"],
    objects: []
  },
  lasers: {
    name: 'The Glass Gallery', song: 'forge', theme: 'forge', left: 'quizhall', right: 'guardpost', entryY: 7,
    map: [
      "####################",
      "####################",
      "####################",
      "####################",
      "#pppppppppppppppppp#",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "#pppppppppppppppppp#",
      "####################",
      "####################",
      "####################",
      "####################"],
    objects: [
      { type: 'sign', x: 2, y: 4, text: ['"THE GLASS GALLERY. Where lantern-glass is tested."', '"Please do not test it with your face."'] },
    ]
  },
  guardpost: {
    name: 'Lantern Guard Post', song: 'forge', theme: 'forge', left: 'lasers', right: 'silkshop', entryY: 7,
    map: [
      "####################",
      "####################",
      "#pppppp######pppppp#",
      "#..................#",
      "#..LL..........LL..#",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "#..LL..........LL..#",
      "#..................#",
      "#pppppp######pppppp#",
      "####################",
      "####################"],
    objects: [
      { type: 'sign', x: 8, y: 3, text: ['"LANTERN GUARD POST 7. Guards on duty: BRASS & TIN."', '(Underneath: "please stop drawing hearts on this sign")'] },
    ]
  },
  silkshop: {
    name: "Bobbin's Silks", song: 'forge', theme: 'forge', left: 'guardpost', right: 'forgeexit', entryY: 7,
    map: [
      "####################",
      "####################",
      "####################",
      "##........kkkkkkk.##",
      "#.........kkkkkkkk.#",
      "..........kkkkkkkk..",
      "..........kkkkkkkk..",
      "..........kkkkkkkk..",
      "..........kkkkkkkk..",
      "..........kkkkkkkk..",
      "#.........kkkkkkkk.#",
      "##........kkkkkkk.##",
      "####################",
      "####################",
      "####################"],
    objects: [
      { type: 'sign', x: 2, y: 3, text: ['"BOBBIN\'S SILKS. Fine thread for fine folk."', '"All proceeds go to the Spiderling Weaving School."'] },
      { type: 'npc', kind: 'snip', name: 'Snip', x: 5, y: 4, voice: 1200, onTalk: () => openShop(SHOP_SNIP) },
      { type: 'save', x: 8, y: 4 },
    ]
  },
  forgeexit: {
    name: 'Forgeworks Lift', song: 'forge', theme: 'forge', left: 'silkshop', right: 'path', entryY: 7,
    map: [
      "####################",
      "####################",
      "#pppppp######pppppp#",
      "##................##",
      "#..................#",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "#..................#",
      "##................##",
      "#pppppp######pppppp#",
      "####################",
      "####################"],
    objects: [
      { type: 'furn', kind: 'bigscreen', x: 9, y: 3, text: ['* (A giant lantern-screen. It\'s showing a test pattern shaped like a bow tie.)'] },
      { type: 'furn', kind: 'none', x: 10, y: 3 },
      { type: 'sign', x: 16, y: 4, text: ['"TO THE CRUCIBLE AND HEARTH HOTEL ->"', '"Please keep your hands, feet and tails inside the lift."'] },
    ]
  },
};
Object.assign(STORY_ROOMS, FORGE_ROOMS);
STORY_ROOMS.lookout.right = 'forgegate';
ENCOUNTERS.forgegate = ['cinderpup', 'kettlebot'];
ENCOUNTERS.vents = ['cinderpup', 'kettlebot'];
SPK.Quill = 820; SPK.Marquee = 1300; SPK.Brass = 260; SPK.Tin = 600; SPK.Bobbin = 760;

const SHOP_SNIP = {
  name: 'Snip', greet: '* Welcome, welcome! Silk snacks made by spiderlings! Every coin goes to the weaving school~',
  items: [['Silkworm Taffy', 9], ['Spider Cider', 16], ['Forge Hammer', 60], ['Silk Vest', 60]], draw: (x, y, t, s) => drawSpider(x, y, t, s),
  onBuy: () => { G.flags.boughtSilk = true; },
};
Object.assign(SNOW_ITEMS, {
  'Ember Tea':      { desc: 'Tea brewed on a lava vent. Spicy. Heals 18 HP.', use: 'You drink the Ember Tea. Your tongue is on fire. In a good way. Recovered 18 HP!', heal: 18 },
  'Silkworm Taffy': { desc: 'Stretchy taffy pulled by tiny spider legs. Heals 15 HP.', use: 'You chew the Silkworm Taffy. And chew. And chew. Recovered 15 HP!', heal: 15 },
  'Spider Cider':   { desc: 'Sparkling cider. Made WITH spiders, not OF spiders. Heals 24 HP.', use: 'You drink the Spider Cider. Fizzy! Recovered 24 HP!', heal: 24 },
  'Forge Hammer':   { desc: 'A lanternsmith\'s hammer. Heavy and honest. AT +8.', equip: 'weapon', at: 8 },
  'Silk Vest':      { desc: 'Spider silk, stronger than steel. And very stylish. DF +7.', equip: 'armor', df: 7 },
});

const FORGE_SONGS = {
  forge: { bpm: 126, legato: 0.9, bass: [45, 45, 48, 43], bassEvery: 2, arp: true,
    lead: [69,0,72,74,0,72,69,0, 76,0,74,0,72,0,69,0, 67,0,69,72,0,69,67,0, 64,0,67,0,69,0,0,0] },
  workshop: { bpm: 140, legato: 0.6, bass: [48, 52, 53, 55], bassEvery: 4,
    lead: [72,74,76,72,0,79,0,76, 77,76,74,72,74,0,0,0, 72,74,76,79,0,81,0,79, 77,76,74,71,72,0,0,0] },
  marquee: { bpm: 150, legato: 0.8, bass: [48, 45, 50, 43], bassEvery: 2, arp: true,
    lead: [72,0,76,79,84,0,79,0, 81,0,79,0,77,76,74,0, 74,0,77,81,86,0,81,0, 84,0,83,0,81,0,79,0] },
  bobbin: { bpm: 138, legato: 0.7, bass: [50, 50, 46, 46, 48, 48, 45, 45], bassEvery: 2,
    lead: [74,0,77,0,74,73,74,0, 81,0,0,79,77,0,76,0, 74,0,77,0,74,73,74,0, 70,0,69,0,0,0,0,0,
           74,0,77,81,0,79,77,0, 76,0,73,0,69,0,0,0, 70,0,74,77,0,76,74,0, 73,0,0,0,0,0,0,0] },
};
function forgeInit() {
  Object.assign(SONGS, FORGE_SONGS);
  THEMES.forge = { floor: '#3a2622', floor2: '#422b26', wall: '#160c0a', wallHi: '#2a1612' };
  SOLID.add('L'); SOLID.add('p'); SOLID.add('C');
  ROOMS.path.left = 'forgeexit';
  // the beercar drives through every room in ROOM_ORDER
  const i = ROOM_ORDER.indexOf('lookout');
  ROOM_ORDER.splice(i + 1, 0, 'forgegate', 'workshop', 'vents', 'quizhall', 'lasers', 'guardpost', 'silkshop', 'forgeexit');
}

// ---------------------------------------------------------------------
//  helpers
// ---------------------------------------------------------------------
function quillObj(tx, ty, extra) { return Object.assign({ type: 'npc', kind: 'mole', name: 'Quill', x: tx, y: ty, voice: 820, talk: [['* ...']] }, extra || {}); }
function marqueeObj(tx, ty, extra) { return Object.assign({ type: 'npc', kind: 'marquee', name: 'Marquee', x: tx, y: ty, voice: 1300, talk: [['* ...']] }, extra || {}); }
function quillSay(lines, onDone) { say(lines, { name: 'Quill', voice: 820, onDone }); }
function marqSay(lines, onDone, extra) { say(lines, Object.assign({ name: 'Marquee', voice: 1300, onDone }, extra || {})); }
let forgeT = 0, zapT = 0, safePos = null, quiz = null;
function zap() { if (CHEAT.god) return; G.hp = Math.max(1, G.hp - 4); zapT = 14; Audio2.hurt(); Audio2.crash(); shake = 8; }

// ---------------------------------------------------------------------
//  room entry
// ---------------------------------------------------------------------
function forgeEnter(id) {
  const f = G.flags;
  forgeT = 0; zapT = 0; quiz = null; safePos = { x: G.x, y: G.y };
  if (id === 'workshop' && !f.quizDone) objs.push(quillObj(10, 6, f.ws_intro ? { onTalk: talkQuill } : {}));
  if (id === 'quizhall' && !f.quizDone) {
    objs.push(marqueeObj(10, 4));
    objs.push(quillObj(3, 4, { sign: '', onTalk: () => quillSay(['* (Quill gives you a nervous thumbs-up from the audience.)']) }));
    Audio2.play(SONGS.marquee);
  }
  if (id === 'quizhall' && f.quizDone) Audio2.play(SONGS.forge);
  if (id === 'lasers') {
    [[5, 0], [8, 45], [11, 90], [14, 30]].forEach(([bx, ph]) => objs.push({ type: 'furn', kind: 'laser', x: -99, y: -99, fx: bx * T, fy: 5 * T - 32, bx, ph }));
  }
  if (id === 'guardpost' && !f.guardsDone) { objs.push({ type: 'npc', kind: 'brass', name: 'Brass', x: 12, y: 6, talk: [['* ...']] }); objs.push({ type: 'npc', kind: 'tin', name: 'Tin', x: 12, y: 8, talk: [['* ...']] }); }
}

// ---------------------------------------------------------------------
//  per-frame (after mireStep, which already runs timers + cutscene lock)
// ---------------------------------------------------------------------
function forgeStep() {
  const f = G.flags, id = G.room;
  forgeT++;
  if (zapT > 0) zapT--;
  if (id === 'vents' && launchVent()) return true;
  if (id === 'lasers') laserStep();
  if (id === 'forgegate' && !f.fg_call && G.x > 4 * T) { quillCall(); return true; }
  if (id === 'workshop' && !f.ws_intro && forgeT > 20) { workshopScene(); return true; }
  if (id === 'quizhall' && !f.quizDone && !quiz && G.x > 5 * T) { quizStart(); return true; }
  if (id === 'lasers' && !f.ls_call && G.x > 2 * T) {
    f.ls_call = true; Audio2.ring();
    say(['* Ring... ring...'], { onDone: () => quillSay(['* Oh! The Glass Gallery! The beams switch on and off in a rhythm.', '* Just wait for the gaps! Ha ha! Easy!', '* ...Please don\'t get hurt. (Click.)']) });
    return true;
  }
  if (id === 'guardpost' && !f.guardsDone && !f.guardsScene && G.x > 7 * T) { guardsScene(); return true; }
  if (id === 'silkshop' && !f.bobbinDone && !f.bobbinScene && G.x > 11 * T) { bobbinScene(); return true; }
  if (id === 'forgeexit' && !f.feDone && G.x > 4 * T) { exitScene(); return true; }
  return false;
}

// ---- steam vents: hop over the lava ----
const VENT = { '>': [1, 0], '<': [-1, 0], '^': [0, -1], 'Y': [0, 1] };
function launchVent() {
  if (G.slide) return false;
  const cx = Math.floor(G.x / T), cy = Math.floor(G.y / T), d = VENT[tiles[cy] && tiles[cy][cx]];
  if (!d) return false;
  for (let k = 2; k <= 5; k++) {
    const tx = cx + d[0] * k, ty = cy + d[1] * k;
    if (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS) break;
    const ch = tiles[ty][tx];
    if (!SOLID.has(ch) && !VENT[ch] && !objs.some(o => o.x === tx && o.y === ty && o.type !== 'plate')) {
      G.slide = { tx: tx * T + 16, ty: ty * T + 20, hop: true, sx: G.x, sy: G.y };
      G.dir = d[0] > 0 ? 'right' : d[0] < 0 ? 'left' : d[1] < 0 ? 'up' : 'down'; walkAnim = 0;
      Audio2.whoosh(); return true;
    }
  }
  return false;
}
// how high the player is in the air during a vent hop (used when drawing)
function hopLift() {
  const s = G && G.slide;
  if (!s || !s.hop) return 0;
  const total = Math.hypot(s.tx - s.sx, s.ty - s.sy) || 1, left = Math.hypot(s.tx - G.x, s.ty - G.y);
  return Math.sin(Math.PI * Math.max(0, Math.min(1, 1 - left / total))) * 26;
}

// ---- the glass gallery lasers ----
function laserState(o) { const c = (frame + o.ph) % 140; return c < 60 ? 'on' : c >= 120 ? 'warn' : 'off'; }
function laserStep() {
  let hit = false;
  for (const o of objs) if (o.kind === 'laser' && laserState(o) === 'on' && Math.abs(G.x - (o.bx * T + 16)) < 13 && G.y > 5 * T && G.y < 10 * T + 8) hit = true;
  if (!hit) { safePos = { x: G.x, y: G.y }; return; }
  if (CHEAT.god || CHEAT.noclip) return;
  G.hp = Math.max(1, G.hp - 2); Audio2.hurt(); shake = 5; zapT = 6;
  G.x = safePos.x; G.y = safePos.y;
}

// ---------------------------------------------------------------------
//  SCENES
// ---------------------------------------------------------------------
function quillCall() {
  const f = G.flags; f.fg_call = true; Audio2.ring();
  const lines = ['* H-hello?! Is this... the human? It is! Oh gosh. Hi!',
    '* I\'m Quill! The Royal Lanternsmith! I make all the lanterns in the Hollowdeep. Well. Most of them. Some of them.',
    '* I\'ve been, um, watching your journey. Through my spyglass lanterns. For SCIENCE. Not in a weird way!'];
  if (isRummage()) lines.push('* ...Wait. Are you a RACCOON?! Please don\'t eat my scrap pile. ...Unless you want to. No! Don\'t!');
  if (f.lureSpared) lines.push('* Also, Captain Lure stomped in here an hour ago, soaking wet, and told me to "keep an eye on the kid." So I am! Officially!');
  if (f.lureGone) lines.push('* ...I saw what happened at the lookout.', '* I\'m still going to help you. I think. I don\'t really know what else to do.');
  lines.push('* My workshop is just up ahead! It\'s the building that\'s on fire!', '* (It\'s supposed to be on fire.)', '* (Click.)');
  say(['* Ring... ring...'], { onDone: () => quillSay(lines) });
}
function workshopScene() {
  const f = G.flags; f.ws_intro = true; cutLock = true; walkAnim = 0;
  const q = findK('mole');
  quillSay(['* Oh! You\'re here! In person! You\'re... shorter than on the spyglass. That\'s not bad! Compact!',
    '* Welcome to my workshop! Every lantern down here gets its glass blown and its little handle bent... right here!',
    '* B-but there\'s something you should know. Before you go any further.',
    '* A while ago, I built a performer. A lantern that could sing and dance and host shows, for the Lumen Crossing festival.',
    '* His name is MARQUEE. He was supposed to be a fun little side proj—'], () => {
    Audio2.crash(); shake = 10; f.wsScreen = true; Audio2.play(SONGS.marquee);
    marqSay(['* OH, HE\'S SO MUCH MORE THAN THAT, DARLING!!!',
      '* GREETINGS, HOLLOWDEEP!!! IT\'S YOUR FAVORITE LANTERN, MARQUEE, LIVE ON EVERY SCREEN IN THE FORGEWORKS!',
      '* AND WOULD YOU LOOK AT THAT! A REAL, LIVE HUMAN! THE RATINGS ARE ALREADY THROUGH THE ROOF!',
      '* COME DOWN TO MY STAGE, DARLING. I\'VE GOT A LITTLE GAME FOR YOU.',
      '* DON\'T BE LATE! THE AUDIENCE HATES WAITING. ...THE AUDIENCE IS ME. I HATE WAITING. TA-TA!!!'], () => {
      f.wsScreen = false; Audio2.play(SONGS.workshop);
      quillSay(['* ...', '* Okay. So. He\'s a LITTLE out of control.',
        '* But don\'t worry! I\'ll be in the audience! If you get stuck, just look at me. I\'ll... help. Somehow.',
        '* You can rest at the lantern over there. Talk to me if you need anything!'], () => { if (q) q.onTalk = talkQuill; cutLock = false; });
    });
  });
}
function talkQuill() {
  say(['* Y-yes? What is it?'], { name: 'Quill', voice: 820, choices: ['Marquee?', 'Lanterns?'], onChoice: c => {
    if (c === 0) quillSay(['* I gave him a little piece of a Surface lantern\'s design. He\'s brighter than anything I\'ve ever made.', '* He\'s also very, very dramatic. I don\'t know where he gets it.', '* ...Okay, I watch a LOT of soap operas. Maybe that\'s where.']);
    else quillSay(['* Every lantern in the Hollowdeep has my maker\'s mark on it. A tiny little quill.', '* ...Except Pell\'s. Pell\'s lantern is older than all of us.']);
  } });
}

// ---- SHINE OR SNUFF! the quiz show ----
function quizQuestions() {
  const f = G.flags;
  return [
    { q: '* QUESTION ONE! A creature confronts you in the Hollowdeep. What do you do?', opts: ['STRIKE it', 'TALK to it', 'Eat it', 'Run in circles'], ans: 1 },
    { q: '* QUESTION TWO! How many lanterns did you light at the Lanternhold Gate?', opts: ['Two', 'Three', 'Seven', 'Lanterns?'], ans: 1 },
    { q: '* QUESTION THREE! What is the name of Captain Lure\'s lure-light?', opts: ['Glim', 'Sparkles', 'Gerald', 'Bob'], ans: 0 },
    { q: '* QUESTION FOUR! A snail mails a letter from Lumen Crossing. When does it arrive?', opts: ['Tuesday', '8-12 years', 'Never', 'Yes'], ans: 1 },
    { q: '* FINAL QUESTION!!! What flavor of tart did Pell bake for you?', opts: ['Moonberry', 'Saltroot', 'Glowberry', 'Rock'], ans: f.tart === 'Saltroot' ? 1 : 0, secret: true },
  ];
}
const QUIZ_RIGHT = ['* CORRECT!!! THE AUDIENCE GOES WILD! (The audience is me. I\'m going wild.)', '* RIGHT AGAIN?! WHO TOLD YOU?!', '* CORRECT! UGH! I MEAN, HOORAY!', '* ...CORRECT. FINE. THE NEXT ONE IS HARDER.'];
function quizStart() {
  cutLock = true; walkAnim = 0; G.dir = 'up';
  quiz = { i: 0, score: 0, qs: quizQuestions() };
  marqSay(['* WELCOME, WELCOME, WELCOME, DARLINGS, TO...', '* SHINE!!! OR!!! SNUFF!!!',
    '* THE GAME SHOW WHERE YOU ANSWER QUESTIONS... OR GET ZAPPED!!!', '* OUR CONTESTANT TONIGHT: A REAL, LIVE HUMAN! LET\'S BEGIN!'],
    () => say(['* (In the audience, Quill is holding up a little sign.)'], { onDone: quizAsk }));
}
function quizAsk() {
  const qq = quiz.qs[quiz.i], q = findK('mole');
  if (q) q.sign = qq.secret ? '?' : String(qq.ans + 1);
  marqSay([qq.q], null, { choices: qq.opts, onChoice: c => {
    if (q) q.sign = '';
    const next = () => { quiz.i++; if (quiz.i < quiz.qs.length) quizAsk(); else quizEnd(); };
    if (c === qq.ans) { quiz.score++; Audio2.item(); marqSay([QUIZ_RIGHT[Math.min(quiz.i, QUIZ_RIGHT.length - 1)]], next); }
    else { zap(); marqSay(qq.secret && G.flags.pellGone ? ['* WRONG!!!', '* ...ooh. Bit of a sore subject, that one, darling?'] : ['* WRONG!!! ENJOY THE ZAP, DARLING!'], next); }
  } });
}
function quizEnd() {
  const f = G.flags, m = findK('marquee'), q = findK('mole');
  f.quizDone = true; f.quizScore = quiz.score;
  marqSay([`* AND THAT'S THE SHOW!!! YOU GOT ${quiz.score} OUT OF 5!`,
    quiz.score >= 4 ? '* HUMAN, YOU\'RE A NATURAL! THE CAMERA LOVES YOU!' : '* NOT BAD, NOT BAD! THE AUDIENCE LOVES A STRUGGLE!',
    '* WE\'LL DO THIS AGAIN SOMETIME, DARLING. ON A MUCH, MUCH BIGGER STAGE.', '* TA-TA!!!'], () => {
    if (m) { Audio2.whoosh(); flyTo(m, oX(m) + 16, -80, null, 6); }
    Audio2.play(SONGS.forge);
    after(40, () => quillSay(['* Phew! You did it! ...Did my signs help? Please say my signs helped.', '* I-I\'ll meet you up ahead!'], () => {
      if (q) flyTo(q, W + 60, oY(q) + 24, null, 3.5);
      quiz = null; cutLock = false;
    }));
  });
}

// ---- Brass & Tin ----
function guardsScene() {
  const f = G.flags; f.guardsScene = true; cutLock = true; G.dir = 'right'; walkAnim = 0;
  convo([['Brass', ['* HALT! By order of the Lantern Guard!']], ['Tin', ['* ...halt.']],
    ['Brass', ['* Human! Captain Lure\'s orders were very clear! We are to—']], ['Tin', ['* ...what WERE her orders?']],
    ['Brass', ['* ...', '* I wasn\'t listening. I was looking at her harpoon. It\'s so shiny.']], ['Tin', ['* ...same.']],
    ['Brass', ['* WE\'LL FIGURE IT OUT AFTER! HAVE AT YOU!']]], () => {
    cutLock = false; f.guardsKills0 = G.kills || 0;
    startEncounter('guards', { after: guardsAfter });
  });
}
function guardsAfter(res) {
  const f = G.flags, br = findK('brass'), tn = findK('tin');
  if (res === 'flee') { f.guardsScene = false; G.x = 4 * T; return; }
  f.guardsDone = true;
  if ((G.kills || 0) > (f.guardsKills0 || 0)) {
    f.guardsGone = true; objs = objs.filter(o => o !== br && o !== tn);
    return say(['* (Two empty suits of armor clatter to the ground.)', '* (A little paper heart falls out of one of the helmets.)']);
  }
  convo([['Brass', ['* You know what, Tin? I don\'t think the human\'s so bad.']], ['Tin', ['* ...me neither.']],
    ['Brass', ['* Let\'s go find the captain and ask what her orders were. Properly, this time.']], ['Tin', ['* ...and tell her about the heart thing?']], ['Brass', ['* TIN!!!']]],
    () => { if (br) flyTo(br, W + 60, oY(br) + 24, null, 3); if (tn) flyTo(tn, W + 60, oY(tn) + 24, null, 3); });
}

// ---- Bobbin ----
function bobbinScene() {
  const f = G.flags; f.bobbinScene = true; cutLock = true; G.dir = 'right'; walkAnim = 0; Audio2.stop();
  const b = spawnAt({ type: 'npc', kind: 'bobbin', name: 'Bobbin', x: 0, y: 0, thread: true, talk: [['* ...']] }, 15 * T, -70);
  flyTo(b, 15 * T + 16, 6 * T + 24, () => {
    const lines = ['* Ahuhu~ Well, well. A little fly wandered right into my web.', '* Don\'t look so frightened, dearie. It\'s nothing personal. It\'s business.',
      '* Someone paid me a VERY handsome sum to wrap you up nice and neat and deliver you.', '* A shiny someone. With a spotlight for a head~'];
    if (isRummage()) lines.push('* ...A raccoon? Oh, I\'ll have to charge extra for the tail.');
    if (f.boughtSilk) lines.push('* Oh! And you bought from my spiderlings\' stall. How sweet of you~ I\'ll try to be gentle.');
    lines.push('* Now hold still... my stitches are always perfect when my customers hold still.');
    say(lines, { name: 'Bobbin', voice: 760, onDone: () => { cutLock = false; startEncounter('bobbin', { after: bobbinAfter }); } });
  }, 3);
}
function bobbinAfter(res) {
  const f = G.flags, b = findK('bobbin');
  f.bobbinDone = true;
  if (res === 'killed') {
    f.bobbinGone = true; if (b) objs = objs.filter(o => o !== b);
    return say(['* (Bobbin\'s threads go slack.)', '* (Somewhere behind the counter, a spiderling starts to cry.)']);
  }
  const lines = ['* ...Oh, very well. A letter from my client just arrived.', '* He says not to hurt you. Just to "make sure you look FABULOUS for the next show."',
    '* Hmph! Such an indecisive customer. And he already paid in advance.', '* Here, take this, dearie. Free of charge. Just this once~'];
  const gift = G.items.length < 8 ? (G.items.push('Silk Vest'), true) : false;
  if (gift) lines.push('* (You got the Silk Vest.)');
  say(lines, { name: 'Bobbin', voice: 760, onDone: () => { if (b) { b.thread = true; flyTo(b, oX(b) + 16, -80, null, 3); } } });
}

// ---- leaving the Forgeworks ----
function exitScene() {
  const f = G.flags; f.feDone = true; cutLock = true; walkAnim = 0; G.dir = 'up';
  Audio2.crash(); f.exitScreen = true; Audio2.play(SONGS.marquee);
  const mid = f.bobbinGone ? ['* ...I SAW WHAT YOU DID TO BOBBIN.', '* THE AUDIENCE IS VERY, VERY QUIET TONIGHT.'] : ['* I HEARD YOU CHARMED THE SPIDER! THE DRAMA! THE COSTUMES! THE RATINGS!'];
  marqSay(['* DARLING!!! LEAVING SO SOON?!'].concat(mid, ['* NO MATTER! THE SHOW MUST GO ON!',
    '* NEXT TIME, WE DO THIS FOR REAL. THE GRAND FINALE. THE BIGGEST STAGE IN THE HOLLOWDEEP.',
    '* AND DARLING... DON\'T LET ANYONE ELSE TAKE THAT LIGHT OF YOURS.', '* IT\'S MY STAR ATTRACTION. TA-TA!!!']), () => {
    f.exitScreen = false; Audio2.play(SONGS.forge);
    const q = spawnAt(quillObj(0, 0), -40, 7 * T);
    flyTo(q, G.x - 50, G.y - 2, () => quillSay(['* Huff... huff... you made it through the Forgeworks!',
      '* Past here is the Crucible, then the Hearth Hotel. Marquee\'s Grand Stage is right behind it.',
      '* Marquee said "don\'t let anyone take your light"? ...Huh. That\'s not in his programming.', '* I-I\'ll see you up there! Probably! Stay bright, human!'],
      () => { flyTo(q, -60, oY(q) + 24, null, 3.5); cutLock = false; }), 3.5);
  });
}

// ---------------------------------------------------------------------
//  ENEMIES
// ---------------------------------------------------------------------
function drawCinderpup(x, y, t, s, mood) {
  const hop = Math.abs(Math.sin(t / 9)) * 4 * s, wag = Math.sin(t / (mood === 'happy' ? 3 : 6)) * 0.6;
  ctx.save(); ctx.translate(x - 14 * s, y - 18 * s - hop); ctx.rotate(-0.6 + wag);
  ctx.fillStyle = '#ffb030'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-6 * s, -14 * s); ctx.lineTo(4 * s, -4 * s); ctx.fill(); ctx.restore();
  ctx.fillStyle = mood === 'angry' ? '#d03010' : '#e05a20'; ctx.beginPath(); ctx.ellipse(x, y - 16 * s - hop, 16 * s, 11 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#ff9a3a'; ctx.beginPath(); ctx.ellipse(x + 10 * s, y - 26 * s - hop, 10 * s, 9 * s, 0, 0, 7); ctx.fill();
  const fl = Math.sin(t / 4) * 2 * s;
  ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.moveTo(x + 3 * s, y - 32 * s - hop); ctx.lineTo(x + 1 * s + fl, y - 44 * s - hop); ctx.lineTo(x + 8 * s, y - 34 * s - hop); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 13 * s, y - 33 * s - hop); ctx.lineTo(x + 17 * s - fl, y - 45 * s - hop); ctx.lineTo(x + 19 * s, y - 32 * s - hop); ctx.fill();
  ctx.fillStyle = '#2a0a00';
  if (mood === 'happy') { ctx.fillRect(x + 5 * s, y - 28 * s - hop, 4 * s, s); ctx.fillRect(x + 12 * s, y - 28 * s - hop, 4 * s, s); }
  else { ctx.fillRect(x + 6 * s, y - 29 * s - hop, 3 * s, 3 * s); ctx.fillRect(x + 13 * s, y - 29 * s - hop, 3 * s, 3 * s); }
  ctx.fillRect(x + 18 * s, y - 25 * s - hop, 3 * s, 2 * s);
  ctx.fillStyle = '#7a2a10'; for (const d of [-9, -2, 6, 12]) ctx.fillRect(x + d * s, y - 7 * s - hop, 3 * s, 7 * s);
}
function drawKettlebot(x, y, t, s, mood) {
  const b = Math.sin(t / 14) * 2 * s;
  ctx.fillStyle = '#5a5a64'; ctx.fillRect(x - 10 * s, y - 6 * s, 4 * s, 6 * s); ctx.fillRect(x + 6 * s, y - 6 * s, 4 * s, 6 * s);
  ctx.fillStyle = mood === 'angry' ? '#c0a0a0' : '#c8ccd4'; ctx.beginPath(); ctx.ellipse(x, y - 22 * s + b, 18 * s, 16 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8ecf0'; ctx.fillRect(x - 12 * s, y - 32 * s + b, 6 * s, 10 * s);
  ctx.fillStyle = '#9aa0aa'; ctx.beginPath(); ctx.moveTo(x + 14 * s, y - 24 * s + b); ctx.lineTo(x + 30 * s, y - 36 * s + b); ctx.lineTo(x + 32 * s, y - 32 * s + b); ctx.lineTo(x + 16 * s, y - 16 * s + b); ctx.fill();
  ctx.fillStyle = '#7a7a84'; ctx.fillRect(x - 8 * s, y - 40 * s + b, 16 * s, 4 * s); ctx.fillRect(x - 2 * s, y - 44 * s + b, 4 * s, 4 * s);
  ctx.strokeStyle = '#3a3a44'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.arc(x - 18 * s, y - 24 * s + b, 7 * s, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
  ctx.fillStyle = '#1a1a24';
  if (mood === 'happy') { ctx.fillRect(x - 7 * s, y - 24 * s + b, 5 * s, s); ctx.fillRect(x + 2 * s, y - 24 * s + b, 5 * s, s); }
  else { ctx.fillRect(x - 6 * s, y - 26 * s + b, 3 * s, 4 * s); ctx.fillRect(x + 3 * s, y - 26 * s + b, 3 * s, 4 * s); }
  ctx.fillStyle = '#c03040'; ctx.fillRect(x - 5 * s, y - 14 * s + b, 4 * s, 3 * s); ctx.fillRect(x + 1 * s, y - 14 * s + b, 4 * s, 3 * s); ctx.fillRect(x - 1 * s, y - 13 * s + b, 2 * s, 2 * s);
  for (let i = 0; i < 3; i++) { const k = ((t * 0.6 + i * 15) % 45) / 45; ctx.fillStyle = `rgba(240,240,250,${0.6 * (1 - k)})`; ctx.beginPath(); ctx.arc(x + 32 * s + k * 6 * s, y - 38 * s + b - k * 24 * s, (2 + k * 4) * s, 0, 7); ctx.fill(); }
}
function drawGuards(x, y, t, s, mood) {
  const one = (cx, h, body, trim, phase) => {
    const b = Math.sin(t / 12 + phase) * 1.5 * s;
    ctx.fillStyle = '#3a3a44'; ctx.fillRect(cx - 7 * s, y - 8 * s, 5 * s, 8 * s); ctx.fillRect(cx + 2 * s, y - 8 * s, 5 * s, 8 * s);
    ctx.fillStyle = body; ctx.fillRect(cx - 10 * s, y - (8 + h) * s + b, 20 * s, h * s);
    ctx.fillStyle = trim; ctx.fillRect(cx - 10 * s, y - (8 + h) * s + b, 20 * s, 3 * s); ctx.fillRect(cx - 2 * s, y - (5 + h) * s + b, 4 * s, (h - 4) * s);
    ctx.fillStyle = body; ctx.fillRect(cx - 8 * s, y - (22 + h) * s + b, 16 * s, 14 * s);
    ctx.fillStyle = '#111'; ctx.fillRect(cx - 6 * s, y - (17 + h) * s + b, 12 * s, 2 * s);
    ctx.fillStyle = trim; ctx.fillRect(cx - 1 * s, y - (27 + h) * s + b, 2 * s, 5 * s);
    ctx.fillStyle = '#6a5038'; ctx.fillRect(cx + 12 * s, y - (32 + h) * s + b, 2 * s, (32 + h) * s);
    ctx.fillStyle = '#ffcf5a'; ctx.fillRect(cx + 10 * s, y - (38 + h) * s + b, 6 * s, 6 * s);
  };
  one(x - 18 * s, 18, '#c8a040', '#ffe080', 0);
  one(x + 16 * s, 14, '#a8b0bc', '#e0e8f0', 2);
  if (mood === 'happy') { ctx.fillStyle = '#ff6a8a'; ctx.fillRect(x - 2 * s, y - 52 * s, 4 * s, 4 * s); ctx.fillRect(x - 4 * s, y - 54 * s, 3 * s, 3 * s); ctx.fillRect(x + 1 * s, y - 54 * s, 3 * s, 3 * s); }
}
Object.assign(ENEMIES, {
  cinderpup: {
    name: 'Cinderpup', hp: 46, atk: 6, def: 1, exp: 12, gold: 10, draw: drawCinderpup, scale: 3,
    intro: '* Cinderpup bounds over, crackling happily!',
    check: '* CINDERPUP - ATK 6 DEF 1. A puppy made of embers. Wants pets. Is on fire.',
    acts: {
      Pet: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You pet Cinderpup. Ow. Ow. Ow.', b.spareable ? '* Cinderpup is SO happy it rolls over. Sparks everywhere.' : '* Cinderpup\'s tail-flame wags faster.']; },
      Fetch: b => { b.mercy += 2; b.spareable = true; b.mood = 'happy';
        return ['* You throw a stick. Cinderpup fetches it.', '* The stick is now ash. Cinderpup is VERY proud of the ash.']; },
      Splash: b => { b.angry = true; b.mood = 'angry'; return ['* You flick some water at Cinderpup.', '* HISSSS! Cinderpup is furious and a little steamy!']; },
    },
    flavor: ['* Cinderpup is chasing its own tail. It\'s on fire.', '* Smells like toasted marshmallows.', '* Cinderpup barks. A little spark comes out.'],
    spareFlavor: '* Cinderpup is curled up like a cozy campfire.', lowFlavor: '* Cinderpup\'s flames are getting low.',
    talk: ['Arf!', 'Arf arf!!', '*crackle*', 'Bark! (fwoosh)'], angryTalk: 'GRRRSSSS!', spareTalk: '*happy crackling*',
    attacks: ['emberBounce', 'sparkFan'],
  },
  kettlebot: {
    name: 'Kettlebot', hp: 50, atk: 6, def: 2, exp: 13, gold: 12, draw: drawKettlebot, scale: 3,
    intro: '* Kettlebot whistles politely!',
    check: '* KETTLEBOT - ATK 6 DEF 2. Built to serve tea. Takes it very personally.',
    acts: {
      'Accept Tea': b => { b.mercy++; G.hp = Math.min(G.maxhp, G.hp + 5); if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You accept a cup of tea. You recovered 5 HP.', b.spareable ? '* Kettlebot is honored. It no longer wishes to fight.' : '* Kettlebot whistles approvingly.']; },
      Compliment: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You compliment Kettlebot\'s spout.', b.spareable ? '* Kettlebot blushes. Kettles can blush. Who knew?' : '* Kettlebot polishes itself a little.']; },
      Decline: b => { b.angry = true; b.mood = 'angry'; return ['* You decline the tea.', '* Kettlebot is boiling with rage. Literally!']; },
    },
    flavor: ['* Kettlebot is warming up.', '* The air smells like Ember Tea.', '* Kettlebot adjusts its bow tie.'],
    spareFlavor: '* Kettlebot is serving tea to nobody in particular.', lowFlavor: '* Kettlebot is running out of steam.',
    talk: ['Tea?', 'Milk? Sugar?', 'Wheeeee!', 'How rude.'], angryTalk: 'WHEEEEEEE!!!', spareTalk: 'Lovely.',
    attacks: ['steamRise', 'teacups'],
  },
  guards: {
    name: 'Brass & Tin', hp: 130, atk: 6, def: 2, exp: 40, gold: 30, draw: drawGuards, scale: 3,
    intro: '* Brass & Tin block the way! Clank clank!',
    check: '* BRASS & TIN - ATK 6 DEF 2. Lantern Guards. Have both been trying to impress Captain Lure for years.',
    acts: {
      'Polish Armor': b => { b.mercy++; if (b.mercy >= 3) { b.spareable = true; b.mood = 'happy'; }
        return ['* You polish their armor.', b.spareable ? '* They\'re so shiny now. They\'re too busy admiring each other to fight.' : '* Brass and Tin look at their reflections. Then at each other.']; },
      'Mention Lure': b => {
        if (G.flags.lureSpared) { b.spareable = true; b.mood = 'happy'; return ['* You tell them Captain Lure is a friend of yours.', '* Brass: "THE CAPTAIN HAS FRIENDS?!" Tin: "...we should be her friends too."', '* They lower their spears.']; }
        b.mercy++; if (b.mercy >= 3) { b.spareable = true; b.mood = 'happy'; }
        return ['* You mention Captain Lure.', '* They both stand up very, very straight.']; },
      Clank: b => { b.angry = true; return ['* You bang on their armor. CLANK!', '* Their ears are ringing. They\'re mad now!']; },
    },
    flavor: ['* Brass is striking a heroic pose. Tin is copying him.', '* Clank. Clank. Clank.', '* Tin is quietly holding Brass\'s spear for him.'],
    spareFlavor: '* Brass and Tin are holding hands. Armored ones.', lowFlavor: '* Their armor is dented all over.',
    talk: ['HAVE AT YOU!', '...have at you.', 'FOR THE CAPTAIN!', '...for the captain.'], angryTalk: 'MY EARS!!!', spareTalk: '...friends?',
    attacks: ['hammerSweep', 'sparkRain'],
  },
  bobbin: {
    name: 'Bobbin', hp: 260, atk: 6, def: 2, exp: 160, gold: 0, npcKind: 'bobbin', scale: 4, boss: true, song: 'bobbin',
    intro: '* Bobbin attacks!',
    check: '* BOBBIN - ATK 6 DEF 2. Spider tailor. Takes every job. Finishes every job.',
    acts: {
      'Compliment Stitching': b => { b.mercy++; if (b.mercy >= 3) b.spareable = true;
        return ['* You compliment Bobbin\'s stitching.', b.spareable ? '* Bobbin: "...Oh, you DO have taste. Fine. I\'ll let you off. This once~"' : '* Bobbin: "Ahuhu~ Flattery is free, dearie. My silk is not."']; },
      Pay: b => {
        if (G.gold < 40) return ['* You offer to pay Bobbin to let you go.', '* You don\'t have enough gold. (You need 40G.)', '* Bobbin: "Ahuhu~ Come back when you\'re richer, dearie."'];
        G.gold -= 40; b.spareable = true; Audio2.item();
        return ['* You pay Bobbin 40G to let you go.', '* Bobbin: "Now THAT is a language I speak~"']; },
      Struggle: b => { b.angry = true; return ['* You struggle against the threads.', '* Bobbin: "Tsk! You\'ll ruin the stitching!" She pulls them tighter!']; },
    },
    flavor: ['* Bobbin is knitting with four of her hands.', '* Bobbin counts her gold with two hands. And knits with four.', '* The smell of fresh silk fills the air.', '* Pincushion is licking its pins.'],
    spareFlavor: '* Bobbin is reading a letter and frowning.', lowFlavor: '* Bobbin\'s threads are fraying.',
    talk: ['...'], spareTalk: 'Ugh. Fine. FINE. The customer is always right~', angryTalk: '...',
    turnLines: ['Ahuhu~ Your flame is stitched to my threads now, dearie! UP and DOWN to hop between them!',
      'Such a shame~ My client wanted you in one piece.', 'Do you know how much spider silk costs these days? Neither do my customers. Ahuhu~',
      'My Pincushion is ever so hungry, dearie~', 'All this fuss for one little human? He must want you VERY badly.',
      'Why are you still standing? It\'s terrible for business!', 'Pincushion! Dinner time~!', 'Hm? A letter for me? Not NOW, I\'m working...',
      '...Oh. OH. He wants you UNHARMED? Then why did he pay in ADVANCE?!'],
    patternFor: b => {
      if (b.turn === 1 && G.flags.boughtSilk) b.mercy = Math.max(b.mercy, 1);
      if (b.turn >= 9) b.spareable = true;
      return b.turn >= 10 ? 'threadCalm' : ['spoolLanes', 'needleDrop', 'spoolLanes', 'pincushion', 'needleDrop', 'bobbinMix', 'pincushion', 'bobbinMix', 'threadCalm'][b.turn - 1];
    },
    attacks: ['spoolLanes'],
  },
});

// ---------------------------------------------------------------------
//  PATTERNS
// ---------------------------------------------------------------------
const laneY = (b, i) => b.box.y + b.box.h * (0.2 + 0.3 * i);
function threadPat(run) { return { w: 240, h: 150, threads: true, run }; }
Object.assign(PATTERNS, {
  emberBounce: { w: 210, h: 140, run(b, t, sp) {
    if (t % 30 === 0 && b.bullets.length < 7) shot(b, b.box.x + 15 + Math.random() * (b.box.w - 30), b.box.y + 8, (Math.random() - 0.5) * 3 * sp, 1, { kind: 'ember', r: 6, life: 300, upd: o => {
      o.vy += 0.18; if (o.y > b.box.y + b.box.h - 10) { o.y = b.box.y + b.box.h - 10; o.vy = -5.2; }
      if (o.x < b.box.x + 8 || o.x > b.box.x + b.box.w - 8) o.vx = -o.vx; } });
  } },
  sparkFan: { w: 200, h: 150, run(b, t, sp) {
    if (t % 45 === 10) { const cx = b.box.x + b.box.w / 2, cy = b.box.y - 6, a0 = Math.atan2(b.soul.y - cy, b.soul.x - cx);
      for (let i = -2; i <= 2; i++) shot(b, cx, cy, Math.cos(a0 + i * 0.28) * 2.6 * sp, Math.sin(a0 + i * 0.28) * 2.6 * sp, { kind: 'spark', r: 4 }); }
  } },
  steamRise: { w: 210, h: 140, run(b, t, sp) {
    if (t % 40 === 5) { const gap = Math.floor(Math.random() * 6), sw = b.box.w / 7;
      for (let i = 0; i < 7; i++) if (i !== gap) shot(b, b.box.x + sw * (i + 0.5), b.box.y + b.box.h + 10, 0, -1.6 * sp, { kind: 'steam', r: 9 }); }
  } },
  teacups: { w: 220, h: 150, run(b, t, sp) {
    if (t % 34 === 0) { const L = (t / 34) % 2 === 0; shot(b, L ? b.box.x - 10 : b.box.x + b.box.w + 10, b.box.y + 20, (L ? 2.2 : -2.2) * sp, -1, { kind: 'cup', r: 7, upd: o => { o.vy += 0.08; } }); }
  } },
  hammerSweep: { w: 220, h: 150, run(b, t, sp) {
    if (t % 55 === 5) { const L = Math.floor(t / 55) % 2 === 0, gap = b.box.y + 25 + Math.random() * (b.box.h - 50);
      for (let y = b.box.y + 8; y < b.box.y + b.box.h; y += 14) if (Math.abs(y - gap) > 26) shot(b, L ? b.box.x - 12 : b.box.x + b.box.w + 12, y, (L ? 2.4 : -2.4) * sp, 0, { kind: 'rivet', r: 6 }); }
  } },
  sparkRain: { w: 200, h: 140, run(b, t, sp) {
    if (t % 8 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 8, (Math.random() - 0.5) * 0.6, 2.2 * sp, { kind: 'spark', r: 4 });
  } },
  spoolLanes: threadPat(function (b, t, sp) {
    if (t % 34 === 4) { const L = Math.random() < 0.5; shot(b, L ? b.box.x - 12 : b.box.x + b.box.w + 12, laneY(b, Math.floor(Math.random() * 3)), (L ? 2.6 : -2.6) * sp, 0, { kind: 'spool', r: 8 }); }
  }),
  needleDrop: threadPat(function (b, t, sp) {
    if (t % 30 === 2 && t < 220) { const x = Math.max(b.box.x + 12, Math.min(b.box.x + b.box.w - 12, b.soul.x + (Math.random() - 0.5) * 80));
      shot(b, x, b.box.y + 6, 0, 0, { kind: 'nwarn', harmless: true, life: 24, upd: o => { if (o.age === 22) shot(b, o.x, b.box.y - 30, 0, 7, { kind: 'needle', len: 30, r: 4 }); } }); }
  }),
  pincushion: threadPat(function (b, t, sp) {
    if (t % 75 === 10) { const L = Math.floor(t / 75) % 2 === 0; shot(b, L ? b.box.x - 26 : b.box.x + b.box.w + 26, laneY(b, Math.floor(Math.random() * 3)), (L ? 2.1 : -2.1) * sp, 0, { kind: 'pincushion', r: 20 }); }
    if (t % 40 === 25) { const L = Math.random() < 0.5; shot(b, L ? b.box.x - 12 : b.box.x + b.box.w + 12, laneY(b, Math.floor(Math.random() * 3)), (L ? 2.8 : -2.8) * sp, 0, { kind: 'spool', r: 8 }); }
  }),
  bobbinMix: threadPat(function (b, t, sp) {
    PATTERNS.spoolLanes.run(b, t, sp);
    if (t % 45 === 20 && t < 220) { const x = b.soul.x; shot(b, x, b.box.y + 6, 0, 0, { kind: 'nwarn', harmless: true, life: 24, upd: o => { if (o.age === 22) shot(b, o.x, b.box.y - 30, 0, 7, { kind: 'needle', len: 30, r: 4 }); } }); }
  }),
  threadCalm: threadPat(function (b, t) {
    if (t % 40 === 10) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 0.8, { kind: 'fluff', harmless: true });
  }),
});

// ---------------------------------------------------------------------
//  BATTLE DRAWING
// ---------------------------------------------------------------------
function drawStitchedSoul(x, y) {
  x = Math.round(x - 7); y = Math.round(y - 7);
  ctx.fillStyle = '#c060e0';
  ctx.fillRect(x + 5, y, 4, 2); ctx.fillRect(x + 3, y + 2, 8, 4); ctx.fillRect(x + 1, y + 6, 12, 6); ctx.fillRect(x + 3, y + 12, 8, 2);
  ctx.fillStyle = '#f4d8ff'; ctx.fillRect(x + 5, y + 6, 4, 4);
}
function drawThreads() {
  const b = B.box;
  ctx.strokeStyle = '#a050c8'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { const y = laneY(B, i); ctx.beginPath(); ctx.moveTo(b.x + 4, y); ctx.lineTo(b.x + b.w - 4, y); ctx.stroke(); }
}
function drawForgeBullet(o) {
  switch (o.kind) {
    case 'spark': ctx.fillStyle = '#ffd84a'; ctx.fillRect(o.x - 3, o.y - 3, 6, 6); ctx.fillStyle = '#fff'; ctx.fillRect(o.x - 1, o.y - 1, 2, 2); return true;
    case 'steam': ctx.fillStyle = 'rgba(235,235,245,0.85)'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.arc(o.x + 6, o.y + 4, o.r * 0.7, 0, 7); ctx.fill(); return true;
    case 'cup':
      ctx.fillStyle = '#f4f0e8'; ctx.fillRect(o.x - 6, o.y - 5, 12, 10); ctx.fillStyle = '#8a5a2a'; ctx.fillRect(o.x - 5, o.y - 5, 10, 3);
      ctx.strokeStyle = '#f4f0e8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(o.x + 7, o.y, 3, -1.5, 1.5); ctx.stroke(); return true;
    case 'rivet': ctx.fillStyle = '#c8a040'; ctx.fillRect(o.x - 6, o.y - 6, 12, 12); ctx.fillStyle = '#ffe080'; ctx.fillRect(o.x - 3, o.y - 3, 4, 4); return true;
    case 'spool':
      ctx.fillStyle = '#8a5a3a'; ctx.fillRect(o.x - 8, o.y - 8, 4, 16); ctx.fillRect(o.x + 4, o.y - 8, 4, 16);
      ctx.fillStyle = '#d060a0'; ctx.fillRect(o.x - 4, o.y - 6, 8, 12); return true;
    case 'needle':
      ctx.fillStyle = '#d8dce4'; ctx.fillRect(o.x - 1.5, o.y - o.len, 3, o.len);
      ctx.beginPath(); ctx.moveTo(o.x - 2, o.y); ctx.lineTo(o.x, o.y + 7); ctx.lineTo(o.x + 2, o.y); ctx.fill();
      ctx.fillStyle = '#000'; ctx.fillRect(o.x - 0.5, o.y - o.len + 2, 1, 4); return true;
    case 'nwarn': ctx.fillStyle = `rgba(200,90,240,${o.age % 6 < 3 ? 0.35 : 0.15})`; ctx.fillRect(o.x - 5, B.box.y, 10, B.box.h); return true;
    case 'pincushion': {
      ctx.fillStyle = '#d03a3a'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill();
      ctx.fillStyle = '#3a8a3a'; ctx.fillRect(o.x - 6, o.y - o.r - 3, 12, 5);
      for (let i = 0; i < 6; i++) { const a = o.age / 8 + i; ctx.fillStyle = '#d8dce4'; ctx.fillRect(o.x + Math.cos(a) * (o.r - 2), o.y + Math.sin(a) * (o.r - 2) - 6, 2, 8); ctx.fillStyle = '#ffd84a'; ctx.fillRect(o.x + Math.cos(a) * (o.r - 2) - 1, o.y + Math.sin(a) * (o.r - 2) - 8, 4, 3); }
      ctx.fillStyle = '#fff'; ctx.fillRect(o.x - 8, o.y - 4, 5, 5); ctx.fillRect(o.x + 3, o.y - 4, 5, 5);
      ctx.fillStyle = '#111'; ctx.fillRect(o.x - 6, o.y - 2, 2, 2); ctx.fillRect(o.x + 5, o.y - 2, 2, 2); ctx.fillRect(o.x - 4, o.y + 6, 8, 2);
      return true; }
    case 'fluff': ctx.fillStyle = 'rgba(240,220,255,0.6)'; ctx.beginPath(); ctx.arc(o.x, o.y, 4, 0, 7); ctx.fill(); return true;
  }
  return false;
}

// ---------------------------------------------------------------------
//  OVERWORLD DRAWING
// ---------------------------------------------------------------------
function drawForgeTile(ch, x, y, th, t) {
  const px = x * T, py = y * T, h = hash(x, y);
  switch (ch) {
    case 'L': {
      ctx.fillStyle = '#c03810'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#ff7a20'; const o = (t / 6 + x * 7 + y * 3) % 32;
      ctx.fillRect(px + (o % 24), py + 8, 8, 3); ctx.fillRect(px + ((o + 13) % 24), py + 20, 10, 3);
      if (h > 0.8 && (t + x * 9) % 90 < 20) { ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(px + 16, py + 16, 3 + ((t + x * 9) % 90) / 6, 0, 7); ctx.fill(); }
      return true; }
    case 'p':
      ctx.fillStyle = th.wall; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#6a4a3a'; ctx.fillRect(px, py + 8, T, 10); ctx.fillStyle = '#8a6250'; ctx.fillRect(px, py + 9, T, 3);
      if (x % 3 === 0) { ctx.fillStyle = '#4a3226'; ctx.fillRect(px + 12, py + 5, 8, 16); }
      return true;
    case 'g':
      ctx.fillStyle = '#2a2a30'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#4a4a54'; for (let i = 0; i < 4; i++) { ctx.fillRect(px, py + i * 8 + 2, T, 3); }
      ctx.fillStyle = `rgba(255,120,40,${0.15 + 0.1 * Math.sin(t / 20 + x)})`; ctx.fillRect(px, py, T, T);
      return true;
    case 'C': {
      ctx.fillStyle = '#5a0a1a'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#8a1a2a'; for (let i = 0; i < 4; i++) ctx.fillRect(px + i * 8 + 2, py, 4, T);
      ctx.fillStyle = '#c8a040'; ctx.fillRect(px, py, T, 4);
      for (let i = 0; i < 2; i++) { const on = (Math.floor(t / 10) + x + i) % 2; ctx.fillStyle = on ? '#fff6c0' : '#8a7040'; ctx.fillRect(px + 6 + i * 16, py + 26, 4, 4); }
      return true; }
    case 'k':
      ctx.fillStyle = (x + y) % 2 ? th.floor : th.floor2; ctx.fillRect(px, py, T, T);
      ctx.strokeStyle = 'rgba(230,220,240,0.45)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + T, py + T); ctx.moveTo(px + T, py); ctx.lineTo(px, py + T); ctx.moveTo(px + 16, py); ctx.lineTo(px + 16, py + T); ctx.stroke();
      ctx.beginPath(); ctx.arc(px + 16, py + 16, 8, 0, 7); ctx.stroke();
      return true;
    case '>': case '<': case '^': case 'Y': {
      ctx.fillStyle = (x + y) % 2 ? th.floor : th.floor2; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#5a5a64'; ctx.fillRect(px + 4, py + 4, 24, 24); ctx.fillStyle = '#2a2a30'; ctx.fillRect(px + 7, py + 7, 18, 18);
      ctx.fillStyle = '#ffd84a';
      const d = VENT[ch], cx = px + 16, cy = py + 16;
      ctx.beginPath(); ctx.moveTo(cx + d[0] * 8, cy + d[1] * 8); ctx.lineTo(cx - d[1] * 6 - d[0] * 4, cy + d[0] * 6 - d[1] * 4); ctx.lineTo(cx + d[1] * 6 - d[0] * 4, cy - d[0] * 6 - d[1] * 4); ctx.fill();
      for (let i = 0; i < 3; i++) { const k = ((t * 0.8 + i * 10) % 30) / 30; ctx.fillStyle = `rgba(240,240,250,${0.5 * (1 - k)})`; ctx.beginPath(); ctx.arc(cx + Math.sin(i * 2 + t / 10) * 4, cy - k * 24, 3 + k * 5, 0, 7); ctx.fill(); }
      return true; }
  }
  return false;
}
function drawMole(px, py, t, o) {
  const bob = Math.round(Math.sin(t / 10) * 1.5);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px + 5, py + 28, 22, 4);
  ctx.fillStyle = '#6a4a3a'; ctx.beginPath(); ctx.ellipse(px + 16, py + 18 + bob, 12, 12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#4a8a5a'; ctx.fillRect(px + 8, py + 18 + bob, 16, 11); ctx.fillStyle = '#2a2a2a'; ctx.fillRect(px + 12, py + 22 + bob, 3, 2); ctx.fillRect(px + 18, py + 25 + bob, 2, 2); // apron + soot
  ctx.fillStyle = '#f0a0b0'; ctx.fillRect(px + 2, py + 18 + bob, 5, 4); ctx.fillRect(px + 25, py + 18 + bob, 5, 4);
  ctx.fillStyle = '#b87a30'; ctx.beginPath(); ctx.arc(px + 11, py + 7 + bob, 5, 0, 7); ctx.arc(px + 21, py + 7 + bob, 5, 0, 7); ctx.fill(); // goggles
  ctx.fillStyle = '#7ad0ff'; ctx.beginPath(); ctx.arc(px + 11, py + 7 + bob, 3, 0, 7); ctx.arc(px + 21, py + 7 + bob, 3, 0, 7); ctx.fill();
  ctx.fillStyle = '#111'; ctx.fillRect(px + 11, py + 14 + bob, 2, 2); ctx.fillRect(px + 19, py + 14 + bob, 2, 2);
  ctx.fillStyle = '#f0a0b0'; ctx.fillRect(px + 14, py + 16 + bob, 4, 3);
  if (o && o.sign) {
    const y0 = py - 28 + Math.sin(t / 6) * 2;
    ctx.fillStyle = '#6a5038'; ctx.fillRect(px + 15, y0 + 14, 2, 14);
    ctx.fillStyle = '#f4f0e8'; ctx.fillRect(px + 4, y0, 24, 16);
    ctx.fillStyle = '#c03040'; ctx.font = '10px ' + FONT; ctx.textBaseline = 'top'; ctx.fillText(o.sign, px + 11, y0 + 3);
  }
}
function drawMarquee(px, py, t) {
  const bob = Math.round(Math.sin(t / 8) * 2);
  const g = ctx.createRadialGradient(px + 16, py + 2 + bob, 2, px + 16, py + 2 + bob, 40);
  g.addColorStop(0, 'rgba(255,240,180,0.45)'); g.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = g; ctx.fillRect(px - 24, py - 38, 80, 80);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px + 6, py + 28, 20, 4);
  ctx.fillStyle = '#8a1a2a'; ctx.beginPath(); ctx.moveTo(px + 8, py + 10 + bob); ctx.lineTo(px + 1 + Math.sin(t / 6) * 2, py + 30); ctx.lineTo(px + 31 - Math.sin(t / 6) * 2, py + 30); ctx.lineTo(px + 24, py + 10 + bob); ctx.fill(); // velvet cape
  ctx.fillStyle = '#c8a040'; ctx.fillRect(px + 14, py + 10 + bob, 4, 20); ctx.fillRect(px + 9, py + 28, 14, 3); // brass pole + base
  ctx.fillStyle = '#fff'; ctx.fillRect(px + 4, py + 14 + bob, 5, 4); ctx.fillRect(px + 23, py + 14 + bob, 5, 4); // gloves
  ctx.fillStyle = '#2a2a34'; ctx.fillRect(px + 6, py - 8 + bob, 20, 16); // spotlight head
  ctx.fillStyle = '#c8a040'; ctx.fillRect(px + 4, py - 9 + bob, 24, 3); ctx.fillRect(px + 4, py + 6 + bob, 24, 3);
  ctx.fillStyle = '#fff6c0'; ctx.beginPath(); ctx.arc(px + 16, py + bob, 6, 0, 7); ctx.fill(); // lens = face
  ctx.fillStyle = '#2a2a34'; ctx.fillRect(px + 13, py - 2 + bob, 2, 3); ctx.fillRect(px + 17, py - 2 + bob, 2, 3); ctx.fillRect(px + 13, py + 3 + bob, 6, 1);
  ctx.fillStyle = '#c03040'; ctx.fillRect(px + 12, py + 10 + bob, 3, 3); ctx.fillRect(px + 17, py + 10 + bob, 3, 3); ctx.fillRect(px + 15, py + 11 + bob, 2, 2); // bow tie
}
function drawSpider(px, py, t, s = 1, big) {
  ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(4, 28, 24, 4);
  ctx.strokeStyle = '#3a1a4a'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) { const w = Math.sin(t / 6 + i) * 2; ctx.beginPath(); ctx.moveTo(10, 20); ctx.lineTo(2 - i * 2, 14 + i * 5 + w); ctx.lineTo(-1 - i, 28); ctx.moveTo(22, 20); ctx.lineTo(30 + i * 2, 14 + i * 5 - w); ctx.lineTo(33 + i, 28); ctx.stroke(); }
  ctx.fillStyle = '#6a2a8a'; ctx.beginPath(); ctx.ellipse(16, 20, 9, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillRect(11, 16, 4, 4); ctx.fillRect(17, 16, 4, 4); ctx.fillRect(14, 13, 2, 2); ctx.fillRect(16, 13, 2, 2);
  ctx.fillStyle = '#111'; ctx.fillRect(12, 17, 2, 2); ctx.fillRect(18, 17, 2, 2);
  ctx.restore();
}
function drawBobbin(px, py, t, thread) {
  const bob = Math.round(Math.sin(t / 12) * 1.5);
  if (thread) { ctx.strokeStyle = 'rgba(240,230,250,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px + 16, -10); ctx.lineTo(px + 16, py + 2); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(px + 2, py + 28, 28, 4);
  ctx.strokeStyle = '#3a1a4a'; ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { const w = Math.sin(t / 7 + i) * 2; ctx.beginPath(); ctx.moveTo(px + 10, py + 22); ctx.lineTo(px + 1 - i * 2, py + 18 + i * 4 + w); ctx.lineTo(px - 1 - i, py + 30); ctx.moveTo(px + 22, py + 22); ctx.lineTo(px + 31 + i * 2, py + 18 + i * 4 - w); ctx.lineTo(px + 33 + i, py + 30); ctx.stroke(); }
  ctx.fillStyle = '#5a2070'; ctx.beginPath(); ctx.ellipse(px + 16, py + 24, 11, 7, 0, 0, 7); ctx.fill(); // abdomen
  ctx.fillStyle = '#8a3aa8'; ctx.fillRect(px + 10, py + 8 + bob, 12, 14); // torso / dress
  ctx.fillStyle = '#d8b0e8'; ctx.fillRect(px + 10, py + 14 + bob, 12, 2);
  ctx.strokeStyle = '#8a3aa8'; ctx.beginPath(); // six arms
  for (let i = 0; i < 3; i++) { ctx.moveTo(px + 10, py + 10 + i * 4 + bob); ctx.lineTo(px + 2, py + 6 + i * 6 + bob + Math.sin(t / 5 + i) * 2); ctx.moveTo(px + 22, py + 10 + i * 4 + bob); ctx.lineTo(px + 30, py + 6 + i * 6 + bob - Math.sin(t / 5 + i) * 2); }
  ctx.stroke();
  ctx.fillStyle = '#b070c8'; ctx.beginPath(); ctx.ellipse(px + 16, py + 3 + bob, 7, 7, 0, 0, 7); ctx.fill(); // head
  ctx.fillStyle = '#3a1a4a'; ctx.beginPath(); ctx.arc(px + 16, py - 5 + bob, 5, 0, 7); ctx.fill(); // hair bun
  ctx.fillStyle = '#d8dce4'; ctx.fillRect(px + 19, py - 11 + bob, 1, 9); // needle in the bun
  ctx.fillStyle = '#fff'; ctx.fillRect(px + 12, py + 1 + bob, 3, 3); ctx.fillRect(px + 17, py + 1 + bob, 3, 3);
  ctx.fillStyle = '#111'; ctx.fillRect(px + 13, py + 2 + bob, 2, 2); ctx.fillRect(px + 18, py + 2 + bob, 2, 2);
  ctx.fillStyle = '#ffd84a'; ctx.fillRect(px + 14, py - 1 + bob, 1, 1); ctx.fillRect(px + 16, py - 1 + bob, 1, 1); ctx.fillRect(px + 18, py - 1 + bob, 1, 1); // three little eyes
  ctx.fillStyle = '#c03060'; ctx.fillRect(px + 14, py + 6 + bob, 4, 1);
}
function drawGuardMini(px, py, t, brass) {
  const bob = Math.round(Math.sin(t / 12 + (brass ? 0 : 2)) * 1);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px + 6, py + 28, 20, 4);
  const body = brass ? '#c8a040' : '#a8b0bc', trim = brass ? '#ffe080' : '#e0e8f0';
  ctx.fillStyle = '#3a3a44'; ctx.fillRect(px + 10, py + 24, 4, 6); ctx.fillRect(px + 18, py + 24, 4, 6);
  ctx.fillStyle = body; ctx.fillRect(px + 8, py + 12 + bob, 16, 13); ctx.fillRect(px + 9, py + bob, 14, 12);
  ctx.fillStyle = trim; ctx.fillRect(px + 8, py + 12 + bob, 16, 2); ctx.fillRect(px + 15, py - 4 + bob, 2, 4);
  ctx.fillStyle = '#111'; ctx.fillRect(px + 11, py + 5 + bob, 10, 2);
  ctx.fillStyle = '#6a5038'; ctx.fillRect(px + 27, py - 8, 2, 38); ctx.fillStyle = '#ffcf5a'; ctx.fillRect(px + 25, py - 13, 6, 6);
}
function drawForgeNPC(o, px, py, t) {
  switch (o.kind) {
    case 'mole': drawMole(px, py, t, o); return true;
    case 'marquee': drawMarquee(px, py, t); return true;
    case 'bobbin': drawBobbin(px, py, t, o.thread); return true;
    case 'brass': drawGuardMini(px, py, t, true); return true;
    case 'tin': drawGuardMini(px, py, t, false); return true;
    case 'snip':
      ctx.fillStyle = '#5e3f26'; ctx.fillRect(px - 14, py + 18, 60, 14);
      drawSpider(px, py - 8, t);
      ctx.fillStyle = '#7a5434'; ctx.fillRect(px - 14, py + 18, 60, 14); ctx.fillStyle = '#5e3f26'; ctx.fillRect(px - 14, py + 18, 60, 3);
      ctx.fillStyle = '#e8c070'; ctx.fillRect(px - 8, py + 12, 8, 6); ctx.fillStyle = '#d060a0'; ctx.fillRect(px + 30, py + 12, 7, 6); // taffy + cider
      return true;
  }
  return false;
}
function drawForgeFurn(o, px, py, t) {
  switch (o.kind) {
    case 'spylamp': {
      const a = Math.atan2(G.y - 20 - (py + 8), G.x - (px + 16));
      ctx.fillStyle = '#2a2a33'; ctx.fillRect(px + 14, py + 12, 4, 18); ctx.fillRect(px + 10, py + 28, 12, 4);
      ctx.fillStyle = '#3a3a48'; ctx.fillRect(px + 8, py, 16, 14);
      ctx.fillStyle = '#7ad0ff'; ctx.beginPath(); ctx.arc(px + 16 + Math.cos(a) * 3, py + 7 + Math.sin(a) * 3, 3, 0, 7); ctx.fill();
      if (t % 60 < 30) { ctx.fillStyle = '#ff4040'; ctx.fillRect(px + 21, py + 2, 2, 2); }
      return true; }
    case 'poster':
      ctx.fillStyle = '#2a1a2a'; ctx.fillRect(px + 4, py - 6, 24, 32); ctx.fillStyle = '#c03040'; ctx.fillRect(px + 6, py - 4, 20, 6);
      ctx.fillStyle = '#fff6c0'; ctx.beginPath(); ctx.arc(px + 16, py + 10, 6, 0, 7); ctx.fill(); ctx.fillStyle = '#ff6a8a'; ctx.fillRect(px + 22, py + 20, 3, 3);
      return true;
    case 'bench':
      ctx.fillStyle = '#5e3f26'; ctx.fillRect(px - 2, py + 6, 36, 12); ctx.fillRect(px + 2, py + 18, 4, 12); ctx.fillRect(px + 26, py + 18, 4, 12);
      ctx.fillStyle = '#ffcf5a'; ctx.fillRect(px + 4, py, 6, 7); ctx.fillStyle = '#9aa0aa'; ctx.fillRect(px + 14, py + 3, 10, 3); ctx.fillStyle = '#e8d8a0'; ctx.fillRect(px + 24, py + 2, 6, 4);
      return true;
    case 'screen': {
      ctx.fillStyle = '#1a1a20'; ctx.fillRect(px, py - 4, 32, 26);
      const on = G.flags.wsScreen;
      ctx.fillStyle = on ? '#fff0c0' : '#2a4a5a'; ctx.fillRect(px + 3, py - 1, 26, 20);
      if (on) { ctx.fillStyle = '#2a2a34'; ctx.fillRect(px + 12, py + 5, 2, 3); ctx.fillRect(px + 18, py + 5, 2, 3); ctx.fillRect(px + 12, py + 11, 8, 2); }
      else for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(200,230,255,0.3)'; ctx.fillRect(px + 3 + hash(i, t >> 3) * 22, py - 1 + hash(i + 9, t >> 3) * 18, 3, 1); }
      return true; }
    case 'scrap':
      ctx.fillStyle = '#5a5a64'; ctx.beginPath(); ctx.moveTo(px - 4, py + 30); ctx.lineTo(px + 10, py - 4); ctx.lineTo(px + 24, py + 2); ctx.lineTo(px + 36, py + 30); ctx.fill();
      ctx.fillStyle = '#8a6250'; ctx.fillRect(px + 6, py + 10, 8, 4); ctx.fillStyle = '#ffcf5a'; ctx.fillRect(px + 18, py + 14, 5, 5); ctx.fillStyle = '#9aa0aa'; ctx.fillRect(px + 10, py + 20, 12, 3);
      return true;
    case 'bigscreen': {
      ctx.fillStyle = '#1a1a20'; ctx.fillRect(px - 8, py - 22, 80, 50);
      const on = G.flags.exitScreen;
      ctx.fillStyle = on ? '#fff0c0' : '#203040'; ctx.fillRect(px - 4, py - 18, 72, 42);
      if (on) drawMarquee(px + 16, py - 4, t);
      else { ctx.fillStyle = '#c03040'; ctx.fillRect(px + 22, py + 0, 8, 6); ctx.fillRect(px + 34, py + 0, 8, 6); ctx.fillRect(px + 30, py + 1, 4, 4); }
      return true; }
    case 'laser': {
      const st = laserState(o), x = o.bx * T + 16;
      ctx.fillStyle = '#5a5a64'; ctx.fillRect(x - 6, 4 * T + 18, 12, 14); ctx.fillRect(x - 6, 10 * T, 12, 14);
      if (st === 'on') {
        ctx.fillStyle = 'rgba(255,90,60,0.35)'; ctx.fillRect(x - 8, 5 * T, 16, 5 * T);
        ctx.fillStyle = '#ff6a4a'; ctx.fillRect(x - 3, 5 * T, 6, 5 * T); ctx.fillStyle = '#fff0e0'; ctx.fillRect(x - 1, 5 * T, 2, 5 * T);
      } else if (st === 'warn' && t % 8 < 4) { ctx.fillStyle = 'rgba(255,90,60,0.25)'; ctx.fillRect(x - 1, 5 * T, 2, 5 * T); }
      return true; }
  }
  return false;
}
// heat shimmer, drifting embers, stage lights, zap flashes
function drawForgeOverlay() {
  if (room.theme === 'forge') for (let i = 0; i < 18; i++) {
    const ex = (hash(i, 31) * W + Math.sin(frame / 30 + i) * 14 + W) % W, ey = ((hash(i, 32) * H - frame * (0.4 + hash(i, 33) * 0.5)) % H + H) % H;
    ctx.fillStyle = `rgba(255,${120 + Math.floor(hash(i, 34) * 100)},40,${0.5 + 0.3 * Math.sin(frame / 10 + i)})`; ctx.fillRect(ex, ey, 2, 2);
  }
  if (room.stage && quiz) for (let i = 0; i < 3; i++) {
    const sx = 160 + i * 160 + Math.sin(frame / 30 + i * 2) * 60;
    ctx.fillStyle = ['rgba(255,120,160,0.12)', 'rgba(120,200,255,0.12)', 'rgba(255,230,120,0.12)'][i];
    ctx.beginPath(); ctx.moveTo(sx, 60); ctx.lineTo(sx - 60, H); ctx.lineTo(sx + 60, H); ctx.fill();
  }
  if (zapT > 0) {
    ctx.fillStyle = `rgba(255,255,200,${zapT / 20})`; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(G.x + 20, 0);
    for (let i = 1; i <= 6; i++) ctx.lineTo(G.x + (i % 2 ? -12 : 12), (G.y - 20) * i / 6);
    ctx.stroke();
  }
}
