"use strict";
// =====================================================================
//  LANTERNFALL — Rimefall: the Featherstone owls
//  TALON: loud, dramatic snowy owl who wants to join the Lantern Guard.
//  DOZY:  her sleepy little brother. Owl puns. Secretly looking out for you.
//  Loaded after battle.js and story.js, before the main script.
// =====================================================================

// ---------------------------------------------------------------------
//  ROOMS
// ---------------------------------------------------------------------
const SNOW_ROOMS = {
  snowwood: {
    name: 'Rimefall Woods', song: 'snow', theme: 'snow', left: 'basement', right: 'sentry', entryY: 7,
    map: [
      "####################",
      "PPPPPPPPPPPPPPPPPPPP",
      "PPPPPPPPPPPPPPPPPPPP",
      "PPP..PPPPPPPP..PPPPP",
      "PP..........P....PPP",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "PP.....PP.........PP",
      "PPP..PPPPPP...PPPPPP",
      "PPPPPPPPPPPPPPPPPPPP",
      "PPPPPPPPPPPPPPPPPPPP",
      "####################"],
    objects: [
      { type: 'sign', x: 3, y: 4, text: ['"RIMEFALL WOODS. Mind the ice. Mind the owls. Mostly mind the ice."'] },
    ]
  },
  sentry: {
    name: "Dozy's Station", song: 'snow', theme: 'snow', left: 'snowwood', right: 'iceslide', entryY: 7,
    map: [
      "####################",
      "PPPPPPPPPPPPPPPPPPPP",
      "PPPPPPPPPPPPPPPPPPPP",
      "PP................PP",
      "P..................P",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "P..................P",
      "PP................PP",
      "PPPPPPPPPPPPPPPPPPPP",
      "PPPPPPPPPPPPPPPPPPPP",
      "####################"],
    objects: [
      { type: 'furn', kind: 'booth', x: 9, y: 3, text: ['* (A little wooden sentry booth. There\'s a pillow inside. And a second pillow.)'] },
      { type: 'furn', kind: 'none', x: 10, y: 3 },
      { type: 'sign', x: 7, y: 3, text: ['"COCOA - 3G. Honor system. (Please be honorable.)"'] },
    ]
  },
  iceslide: {
    name: 'Slippery Pond', song: 'snow', theme: 'snow', left: 'sentry', right: 'memory', entryY: 7,
    map: [
      "####################",
      "####################",
      "###iiiiiiiiiiiiii###",
      "###iiiiiiiiiiiiii...",
      "###iiiiiiiiiiiiii###",
      "###iiiiiiiiiiiiii###",
      "...iiiiiiiiiiiiii###",
      "...iiiiiiiiiiiiii###",
      "...iiiiiiiiiiiiii###",
      "###iiiiiiiiiiiiii###",
      "###iiiiiiiiiiiiii###",
      "###iiiiiiiiiiiiii###",
      "###iiiiiiiiiiiiii###",
      "####################",
      "####################"],
    objects: [
      { type: 'sign', x: 1, y: 5, text: ['"TALON\'S UNSOLVABLE ICE MAZE."', '(Underneath, in smaller handwriting: "it is very solvable. -d")', '(Once you start sliding on ice, you can\'t stop until you hit something.)'] },
      { type: 'furn', kind: 'rock', x: 12, y: 7 }, { type: 'furn', kind: 'rock', x: 16, y: 4 },
      { type: 'furn', kind: 'rock', x: 6, y: 4 }, { type: 'furn', kind: 'rock', x: 8, y: 10 },
      { type: 'furn', kind: 'rock', x: 14, y: 9 }, { type: 'furn', kind: 'rock', x: 9, y: 5 },
    ]
  },
  memory: {
    name: "Talon's Lantern Test", song: 'owls', theme: 'snow', left: 'iceslide', right: 'rimefall', entryY: 7, gateFlag: 'memDone',
    map: [
      "####################",
      "####################",
      "####################",
      "##................##",
      "##................##",
      "##................##",
      ".................G..",
      ".................G..",
      ".................G..",
      "##................##",
      "##................##",
      "##................##",
      "####################",
      "####################",
      "####################"],
    objects: [
      { type: 'flamp', x: 7, y: 3, idx: 0 }, { type: 'flamp', x: 9, y: 3, idx: 1 },
      { type: 'flamp', x: 11, y: 3, idx: 2 }, { type: 'flamp', x: 13, y: 3, idx: 3 },
      { type: 'furn', kind: 'bell', x: 5, y: 4 },
    ]
  },
  rimefall: {
    name: 'Rimefall', song: 'rime', theme: 'snow', left: 'memory', right: 'talonfield', entryY: 7,
    doors: { '4,3': '* (A sign on the door: "BUNSLEY\'S SUPPLIES - Back door. Please use the counter.")',
             '14,3': '* (A sign on the door: "TALON & DOZY. NO VISITORS. EXCEPT FRIENDS. FRIENDS ARE VERY WELCOME.")' },
    map: [
      "####################",
      "#.RRRRR....RRRRRR..#",
      "#.RRRRR....RRRRRR..#",
      "#.HWOWH....HWHOHW..#",
      "#..................#",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "#..................#",
      "#...iiiiiii........#",
      "#...iiiiiii........#",
      "#..................#",
      "####################"],
    objects: [
      { type: 'npc', kind: 'rabbit', name: 'Bunsley', x: 6, y: 4, voice: 650, onTalk: () => openShop(SHOP_BUNSLEY) },
      { type: 'save', x: 9, y: 4 },
      { type: 'npc', kind: 'penguin', name: 'Pom', x: 13, y: 8, voice: 950,
        talk: [['* Talon says she\'s gonna capture a human and join the Lantern Guard!', '* ...Wait. Are YOU a human?', '* Cool!!! Can I watch?'], ['* Dozy gave me a cocoa for free once. He said it was a "hoot." I don\'t get it.']] },
      { type: 'npc', kind: 'walrus', name: 'Old Tusk', x: 12, y: 11, voice: 160,
        talk: [['* Heh. Them Featherstone kids.', '* The big one practices her evil laugh at the pond every morning. Scares the fish.', '* The little one sleeps right through it. Every time.'], ['* Ice is just water that\'s decided to stay still for a while. Respect that.']] },
      { type: 'sign', x: 17, y: 10, text: ['"RIMEFALL. Warm hearts, cold toes."'] },
    ]
  },
  talonfield: {
    name: 'Frostfog Clearing', song: null, theme: 'snow', left: 'rimefall', right: 'path', entryY: 7,
    map: [
      "####################",
      "PPPPPPPPPPPPPPPPPPPP",
      "PPPPPPPPPPPPPPPPPPPP",
      "PPPP............PPPP",
      "PP................PP",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "PP................PP",
      "PPPP............PPPP",
      "PPPPPPPPPPPPPPPPPPPP",
      "PPPPPPPPPPPPPPPPPPPP",
      "####################"],
    objects: []
  },
};
Object.assign(STORY_ROOMS, SNOW_ROOMS);
STORY_ROOMS.basement.right = 'snowwood';
ENCOUNTERS.snowwood = ['snowmite', 'mittenbeast'];
ENCOUNTERS.sentry = ['snowmite', 'mittenbeast'];

const SHOP_BUNSLEY = {
  name: 'Bunsley', greet: '* Welcome to Bunsley\'s! Everything\'s warm. Except the snow.',
  items: [['Hot Cocoa', 4], ['Frostcake', 8], ['Sturdy Branch', 20], ['Knit Mittens', 25]],
};
const SNOW_ITEMS = {
  'Hot Cocoa':     { desc: 'Cocoa so warm it hugs you from the inside. Heals 6 HP.', use: 'You drink the Hot Cocoa. Your toes un-freeze. Recovered 6 HP!', heal: 6 },
  'Frostcake':     { desc: 'A frosty cake shaped like a snowflake. Heals 12 HP.', use: 'You eat the Frostcake. Brain freeze! Worth it. Recovered 12 HP!', heal: 12 },
  'Twig':          { desc: 'A twig you found when you fell. AT +0.', equip: 'weapon', at: 0 },
  'Patched Scarf': { desc: 'Your old scarf. Smells like home. DF +0.', equip: 'armor', df: 0 },
  'Sturdy Branch': { desc: 'A good, sturdy branch. AT +3.', equip: 'weapon', at: 3 },
  'Knit Mittens':  { desc: 'Cozy mittens knitted by Bunsley\'s grandma. DF +3.', equip: 'armor', df: 3 },
};
function atkStat() { return (G.at || 10) + ((ITEMS[G.weapon || 'Twig'] || {}).at || 0); }
function defStat() { return (G.df || 10) + ((ITEMS[G.armor || 'Patched Scarf'] || {}).df || 0); }
function equipItem(name, idx) {
  const it = ITEMS[name], slot = it.equip;
  const old = G[slot] || (slot === 'weapon' ? 'Twig' : 'Patched Scarf');
  G[slot] = name; G.items[idx] = old; Audio2.item();
  return `* You ${slot === 'weapon' ? 'take up' : 'put on'} the ${name}.`;
}

// ---------------------------------------------------------------------
//  SHOP
// ---------------------------------------------------------------------
let shop = null;
function openShop(def) { shop = { def, sel: 0, msg: def.greet }; Audio2.select(); }
function updateShop() {
  const n = shop.def.items.length + 1;
  if (P('up')) { shop.sel = (shop.sel + n - 1) % n; Audio2.move(); }
  if (P('down')) { shop.sel = (shop.sel + 1) % n; Audio2.move(); }
  if (P('cancel')) { shop = null; return; }
  if (P('ok')) {
    if (shop.sel === n - 1) { shop = null; Audio2.move(); return; }
    const [name, price] = shop.def.items[shop.sel];
    if (G.gold < price) { shop.msg = '* Oh dear, not enough gold. Come back later, hon!'; Audio2.hurt(); }
    else if (G.items.length >= 8) { shop.msg = '* Your pockets are full! Use something first.'; Audio2.hurt(); }
    else { G.gold -= price; G.items.push(name); shop.msg = `* One ${name}! Thank you kindly!`; Audio2.item(); if (shop.def.onBuy) shop.def.onBuy(name); }
  }
}
function drawShop() {
  drawBox(20, 16, W - 40, 150);
  ctx.font = '13px ' + FONT; ctx.textBaseline = 'top'; ctx.fillStyle = '#ffd84a'; ctx.fillText(shop.def.name, 44, 34);
  ctx.fillStyle = '#fff'; wrap(shop.msg, W - 100).forEach((l, i) => ctx.fillText(l, 44, 62 + i * 24));
  (shop.def.draw || drawRabbit)(W - 110, 70, frame, 2);
  drawBox(20, 176, 380, 288); drawBox(408, 176, W - 428, 288);
  ctx.font = '13px ' + FONT;
  shop.def.items.concat([['Leave', null]]).forEach(([name, price], i) => {
    ctx.fillStyle = '#fff'; ctx.fillText(price === null ? name : `${price}G - ${name}`, 70, 204 + i * 36);
    if (i === shop.sel) drawHeartCursor(42, 204 + i * 36);
  });
  ctx.font = '11px ' + FONT;
  ctx.fillText(`GOLD: ${G.gold}`, 428, 200); ctx.fillText(`SPACE: ${G.items.length}/8`, 428, 222);
  const sel = shop.def.items[shop.sel];
  if (sel) { const it = ITEMS[sel[0]]; wrap(it.desc, W - 470).forEach((l, i) => ctx.fillText(l, 428, 262 + i * 20)); }
}

// ---------------------------------------------------------------------
//  ICE SLIDING (tile based, Talon's pond and Rimefall's frozen pond)
// ---------------------------------------------------------------------
function tileFreeForSlide(tx, ty) {
  if (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS) return false;
  if (SOLID.has(tiles[ty][tx])) return false;
  return !objs.some(o => o.x === tx && o.y === ty && o.type !== 'plate');
}
function tryStartSlide(dx, dy) {
  const cx = Math.floor(G.x / T), cy = Math.floor(G.y / T);
  if (tiles[cy] === undefined || tiles[cy][cx] !== 'i') return false;
  let x = cx, y = cy;
  while (tileFreeForSlide(x + dx, y + dy)) { x += dx; y += dy; if (tiles[y][x] !== 'i') break; }
  if (x === cx && y === cy) return false;
  G.slide = { tx: x * T + 16, ty: y * T + 20 }; Audio2.whoosh();
  return true;
}
function slideStep() {
  const s = G.slide, dx = s.tx - G.x, dy = s.ty - G.y, d = Math.hypot(dx, dy);
  if (d <= 4.5) { G.x = s.tx; G.y = s.ty; G.slide = null; return; }
  G.x += dx / d * 4.5; G.y += dy / d * 4.5;
}

// ---------------------------------------------------------------------
//  SCENES
// ---------------------------------------------------------------------
function owl(kind, tx, ty, extra) {
  const base = kind === 'talon' ? { name: 'Talon', voice: 900 } : { name: 'Dozy', voice: 300 };
  return Object.assign({ type: 'npc', kind, x: tx, y: ty, talk: [['* ...']] }, base, extra || {});
}
const SPK = { Talon: 900, Dozy: 300 };
// conversation: [[speaker, [lines]], ...]
function convo(parts, done, i = 0) {
  if (i >= parts.length) { if (done) done(); return; }
  const [who, lines] = parts[i];
  say(lines, { name: who || null, voice: SPK[who] || 520, onDone: () => convo(parts, done, i + 1) });
}
function findOwl(kind) { return objs.find(o => o.kind === kind); }
function flyOff(o, dir = 1, speed = 4) { if (o) flyTo(o, dir > 0 ? W + 60 : -60, (o.fy !== undefined ? o.fy : o.y * T) + 24, null, speed); }

let mem = null; // lantern test state
function snowEnter(id) {
  const f = G.flags;
  G.disguise = false;
  if (id === 'sentry') {
    objs.push(owl('dozy', 11, 3, { onTalk: talkDozyStation }));
  }
  if (id === 'memory') {
    if (!f.memDone) objs.push(owl('talon', 15, 4, { onTalk: () => say(['* HUMAN! RING THE BELL TO BEGIN THE TEST! HOO-HAH!'], { name: 'Talon', voice: 900 }) }));
    objs.push(owl('dozy', 3, 10, { sleeping: true, talk: [['* zzz... (Dozy is asleep standing up.)', '* zzz... hoo... zzz...']] }));
    for (const o of objs) if (o.type === 'flamp') o.onTalk = pressFrostLamp;
    const bell = objs.find(o => o.kind === 'bell'); if (bell) bell.onTalk = ringBell;
    mem = null;
  }
  if (id === 'talonfield') {
    if (!f.talonDone) objs.push(owl('talon', 13, 7, { onTalk: () => startTalonScene() }));
    Audio2.play(f.talonDone ? SONGS.snow : SONGS.owls);
  }
}
function snowStep() {
  const f = G.flags, id = G.room;
  if (id === 'snowwood' && !f.sw_done && G.x > 7 * T) {
    f.sw_done = true; G.dir = 'right'; walkAnim = 0;
    Audio2.crack(); shake = 8;
    say(['* (CRACK!)', '* (Something snapped a branch right above you.)'], { onDone: () => {
      const d = owl('dozy', 12, -2); d.fx = 12 * T; d.fy = -60; objs.push(d);
      flyTo(d, 12 * T + 16, 5 * T + 24, () => {
        convo([
          ['Dozy', ['* hoo... hoo\'s this?', '* ...sorry. owl joke. i\'m contractually obligated.', '* name\'s dozy. i\'m a sentry. i do most of my sentry-ing with my eyes closed.',
                    '* you\'re a human, huh? neat. my big sister talon would LOVE to meet you.', '* she\'s been trying to catch a human for years. it\'d make her whole year.',
                    '* ...speak of the owl. quick. stand very still and pretend you\'re a snowman.']],
        ], () => {
          G.disguise = true; Audio2.whoosh();
          const t = owl('talon', 21, 6); t.fx = W + 40; t.fy = 6 * T; objs.push(t);
          Audio2.play(SONGS.owls);
          flyTo(t, 15 * T + 16, 6 * T + 24, () => convo([
            ['Talon', ['* DOZY! THERE YOU ARE! YOU ARE SUPPOSED TO BE AT YOUR STATION!']],
            ['Dozy', ['* i am at my station. my station is wherever i\'m napping.']],
            ['Talon', ['* THAT IS NOT HOW STATIONS WORK!!!', '* ALSO! HAVE YOU SEEN ANY HUMANS? MY FEATHERS ARE TINGLING. ONE IS NEARBY. I CAN FEEL IT.']],
            ['Dozy', ['* nope. just this snowman.']],
            ['Talon', ['* ...', '* THAT IS AN EXCELLENT SNOWMAN. SO LIFELIKE. GOOD WORK, BROTHER!', '* NOW I MUST GO PREPARE MY PUZZLES! THEY WILL BE MAGNIFICENT! HOO-HAH!']],
          ], () => {
            flyOff(t, 1, 5);
            convo([['Dozy', ['* ...ok. you can stop being a snowman now.', '* do me a favor? play along with her puzzles. she\'s worked real hard on them.',
                             '* i\'ll be at my station up ahead. probably asleep. hoo knows.']]],
              () => { G.disguise = false; flyOff(d, 1, 3); Audio2.play(SONGS.snow); });
          }), 5);
        });
      }, 4);
    } });
    return true;
  }
  if (id === 'sentry' && !f.st_done && G.x > 5 * T) {
    f.st_done = true; G.dir = 'right'; walkAnim = 0;
    const t = owl('talon', 21, 7); t.fx = W + 40; t.fy = 7 * T; objs.push(t);
    Audio2.play(SONGS.owls);
    flyTo(t, 14 * T + 16, 6 * T + 24, () => convo([
      ['Talon', ['* DOZY! I HAVE FINISHED MY PUZZLES! THEY ARE PERFECT! ALSO SLIGHTLY ICY!', '* ...', '* WAIT.', '* DOZY. DOZY! IS THAT... A HUMAN?!']],
      ['Dozy', ['* nah. that\'s a very short snowman.']],
      ...(isRummage() ? [['Talon', ['* SINCE WHEN DO SNOWMEN HAVE STRIPY TAILS?!']], ['Dozy', ['* it\'s a fashion snowman. very trendy.']]] : []),
      ['Talon', ['* THE SNOWMAN AGAIN?! ...HOLD ON.', '* SNOWMEN DO NOT BLINK.', '* IT BLINKED. DOZY, IT BLINKED!!!', '* AHEM!!!',
                 '* HUMAN! I, THE TERRIFIC TALON, FUTURE CAPTAIN OF THE LANTERN GUARD, SHALL CAPTURE YOU!',
                 '* BUT FIRST... YOU MUST FACE MY PUZZLES! THEY ARE EXTREMELY DIFFICULT! HOO-HAH!!!']],
    ], () => {
      flyOff(t, 1, 5);
      convo([['Dozy', ['* told ya. she\'s having the best day.', '* hey, want some cocoa before you go? just talk to me.']]], () => Audio2.play(SONGS.snow));
    }), 5);
    return true;
  }
  if (id === 'memory' && !f.mem_intro && G.x > 2 * T) {
    f.mem_intro = true;
    convo([['Talon', ['* HUMAN! YOU SURVIVED THE ICE MAZE! ...AS EXPECTED OF MY NEMESIS!', '* THIS IS MY GREATEST PUZZLE: THE LANTERN TEST!',
                      '* WHEN YOU RING THAT BELL, THESE FROST LANTERNS WILL GLOW IN A SECRET ORDER.', '* THEN YOU MUST TOUCH THEM IN THE SAME ORDER! RING THE BELL WHEN YOU ARE READY!']]]);
    return true;
  }
  if (mem && mem.flash && mem.flash.t > 0) mem.flash.t--;
  if (id === 'memory' && mem && mem.showing) {
    mem.t++;
    const k = Math.floor(mem.t / 50);
    mem.lit = mem.t % 50 < 36 && k < mem.seq.length ? mem.seq[k] : -1;
    if (mem.lit >= 0 && mem.t % 50 === 1) Audio2.blip(500 + mem.lit * 140);
    if (k >= mem.seq.length) { mem.showing = false; mem.lit = -1; say(['* (Now touch the frost lanterns in the same order.)']); }
    return true;
  }
  if (id === 'talonfield' && !f.talonDone && !f.talonScene && G.x > 6 * T) { startTalonScene(); return true; }
  return false;
}
function talkDozyStation(o) {
  const puns = ['* what do you call an owl who does magic tricks? hoodini.', '* why do owls never get wet in the rain? they\'re always on the hoot-side.',
                '* i\'d tell you a joke about snow, but you might flake on me.', '* my sister says i\'m a night owl. i say i\'m an all-day owl. sleep doesn\'t check the clock.'];
  say(['* hey, kid. what\'s up?'], { name: 'Dozy', voice: 300, choices: ['Cocoa (3G)', 'Chat'], onChoice: c => {
    if (c === 0) {
      if (G.gold < 3) return say(['* no gold, huh? ...eh, have one anyway. don\'t tell talon.'], { name: 'Dozy', voice: 300, onDone: giveCocoa });
      G.gold -= 3; giveCocoa();
    } else say([puns[Math.floor(Math.random() * puns.length)]], { name: 'Dozy', voice: 300 });
  } });
}
function giveCocoa() {
  if (G.items.length >= 8) return say(['* your pockets are full. guess you\'ll have to drink it later. ...or not.'], { name: 'Dozy', voice: 300 });
  G.items.push('Hot Cocoa'); Audio2.item(); say(['* (You got a Hot Cocoa.)']);
}
function ringBell() {
  if (G.flags.memDone) return say(['* (The bell is silent. The test is over.)']);
  if (mem && mem.showing) return;
  Audio2.ring();
  mem = { seq: Array.from({ length: 4 }, () => Math.floor(Math.random() * 4)), input: [], showing: true, t: 0, lit: -1, fails: (mem && mem.fails) || 0 };
}
function pressFrostLamp(o) {
  if (G.flags.memDone) return say(['* (The frost lantern glows softly.)']);
  if (!mem || mem.showing) return say(['* (A frost lantern. Ring the bell first.)']);
  mem.input.push(o.idx); mem.flash = { idx: o.idx, t: 20 }; Audio2.blip(500 + o.idx * 140);
  const i = mem.input.length - 1;
  if (mem.input[i] !== mem.seq[i]) {
    mem.fails++; const seq = mem.seq; const fails = mem.fails; mem = { fails, seq: [], input: [] };
    Audio2.hurt();
    if (fails >= 3) return convo([['Talon', ['* WRONG AGAIN!!!', '* ...', '* YOU KNOW WHAT? A TRUE KNIGHT IS GENEROUS TO HER NEMESIS.', '* I SHALL OPEN THE GATE MYSELF! YOU ARE WELCOME! HOO-HAH!']]], memSolved);
    return convo([['Talon', fails === 2
      ? ['* WRONG!!! ...OK, A HINT, BECAUSE I AM KIND: THE FIRST ONE WAS LANTERN NUMBER ' + (seq[0] + 1) + '!', '* RING THE BELL TO TRY AGAIN!']
      : ['* WRONG!!! HOO-HAH! MY PUZZLE IS TOO POWERFUL!', '* RING THE BELL TO TRY AGAIN!']]]);
  }
  if (mem.input.length === mem.seq.length) {
    convo([['Talon', ['* WHAT?! YOU SOLVED IT?!', '* ...I MEAN, OF COURSE YOU DID! ONLY MY TRUE NEMESIS COULD!', '* ONWARD TO RIMEFALL! I WILL BE WAITING! HOO-HAH!']]], memSolved);
  }
}
function memSolved() {
  G.flags.memDone = true; openGate(); Audio2.gate(); mem = null;
  flyOff(findOwl('talon'), 1, 5);
}

// ---------------------------------------------------------------------
//  TALON'S CHALLENGE
// ---------------------------------------------------------------------
function startTalonScene() {
  const f = G.flags; if (f.talonScene) return;
  f.talonScene = true; G.dir = 'right'; walkAnim = 0;
  const lines = f.talonCaptured
    ? ['* HUMAN! YOU ESCAPED MY GUEST IGLOO! VERY IMPRESSIVE!', '* ...I LEFT THE DOOR OPEN. BUT STILL!', '* ROUND ' + (f.talonCaptured + 1) + '! HOO-HAH!']
    : ['* HUMAN! YOU HAVE SOLVED MY PUZZLES. YOU HAVE WALKED MY SNOW. YOU HAVE PROBABLY EATEN A FROSTCAKE.', '* I, THE TERRIFIC TALON, ADMIT IT... YOU ARE QUITE IMPRESSIVE.',
       '* BUT THE LANTERN GUARD NEEDS A HERO! AND A HERO NEEDS A CAPTURED HUMAN!', '* PREPARE YOURSELF! HOO-HAH!!!'];
  if (f.talonCaptured >= 2) {
    return convo([['Talon', ['* HUMAN... YOU KEEP COMING BACK.', '* DO YOU... WANT TO SKIP THE FIGHT? I WOULD NOT MIND. I AM ALSO A LITTLE TIRED.']]], () =>
      say(['* Skip the fight?'], { choices: ['Skip it', 'Fight!'], onChoice: c => c === 0 ? talonAfter('spared') : convo([['Talon', ['* THAT IS THE SPIRIT! HOO-HAH!']]], () => startEncounter('talon', { after: talonAfter }))
      }));
  }
  convo([['Talon', lines]], () => startEncounter('talon', { after: talonAfter }));
}
function talonAfter(res) {
  const f = G.flags, t = findOwl('talon');
  if (res === 'captured') {
    f.talonCaptured = (f.talonCaptured || 0) + 1; f.talonScene = false;
    G.hp = G.maxhp; G.x = 2 * T; G.y = 7 * T + 20; G.dir = 'right';
    return say(['* (You wake up in a little igloo. Someone tucked a blanket around you and left a plate of frost-crumble.)'], { onDone: () =>
      convo([['Talon', ['* HOO-HAH! YOU HAVE BEEN CAPTURED!', '* ...THE LANTERN GUARD IS NOT ANSWERING MY CALLS. SO YOU MAY GO. FOR NOW.', '* I WILL BE WAITING IN THE CLEARING! COME BACK WHEN YOU ARE READY!']]]) });
  }
  f.talonDone = true;
  if (res === 'killed') {
    f.talonGone = true;
    if (t) objs = objs.filter(o => o !== t);
    return convo([['Talon', ['* ...OH.', '* THAT ONE... REALLY STUNG.', '* DOZY... PLEASE TELL DOZY I WAS VERY, VERY BRAVE.']], [null, ['* (Talon\'s feathers scatter across the snow.)']]],
      () => { Audio2.play(SONGS.dim); const d = owl('dozy', 20, 7); d.fx = W + 40; d.fy = 7 * T; objs.push(d);
        flyTo(d, 15 * T, 7 * T + 24, () => say(['* ...', '* (Dozy doesn\'t say anything. He just watches you go.)'], { onDone: () => flyOff(d, 1, 2) }), 2); });
  }
  if (!G.items.includes('Frostcake') && G.items.length < 8) G.items.push('Frostcake');
  Audio2.play(SONGS.owls);
  convo([['Talon', ['* ...HUMAN. YOU NEVER EVEN TRIED TO CAPTURE ME BACK.', '* IS THIS... WHAT HAVING A FRIEND FEELS LIKE?',
                    '* VERY WELL! I, THE TERRIFIC TALON, HEREBY DECLARE YOU MY FRIEND! HOO-HAH!',
                    '* THE WAY EAST IS THROUGH THE TREES. IF ANYONE BOTHERS YOU, TELL THEM TALON SENT YOU!', '* (TAKE THIS FROSTCAKE FOR THE ROAD!)', '* (You got a Frostcake.)']]],
    () => {
      flyOff(t, -1, 5);
      const d = owl('dozy', 20, 8); d.fx = W + 40; d.fy = 8 * T; objs.push(d);
      flyTo(d, 15 * T + 16, 8 * T + 24, () => convo([['Dozy', [
        '* hey. thanks for being nice to my sister.', '* so, uh. i should tell you something.',
        '* there\'s a moth in the lanternhold. she and i trade letters. by snail. very, very slow snail.',
        '* her last letter said: "a little one may come through. please look after them."',
        '* ...so i\'ve been keeping an eye on you. mostly a closed one. but still.',
        '* go on. the lanterns are waiting. hoo knows what\'s out there.']]], () => { flyOff(d, 1, 3); Audio2.play(SONGS.snow); }), 3);
    });
}

// ---------------------------------------------------------------------
//  ENEMIES & PATTERNS
// ---------------------------------------------------------------------
function drawSnowmite(x, y, t, s, mood) {
  const hop = Math.abs(Math.sin(t / 10)) * 6 * s;
  ctx.fillStyle = '#e8f0ff'; ctx.beginPath(); ctx.ellipse(x, y - 14 * s - hop, 16 * s, 13 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#c8d8f0'; ctx.beginPath(); ctx.ellipse(x + 5 * s, y - 10 * s - hop, 9 * s, 6 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a4a66'; for (const d of [-1, 1]) { ctx.fillRect(x + d * 10 * s - s, y - 4 * s - hop, 2 * s, 5 * s); ctx.fillRect(x + d * 4 * s - s, y - 3 * s - hop, 2 * s, 5 * s); }
  ctx.fillStyle = '#1a2a44';
  if (mood === 'happy') { ctx.fillRect(x - 7 * s, y - 18 * s - hop, 4 * s, s); ctx.fillRect(x + 3 * s, y - 18 * s - hop, 4 * s, s); }
  else { ctx.fillRect(x - 6 * s, y - 19 * s - hop, 3 * s, 3 * s); ctx.fillRect(x + 3 * s, y - 19 * s - hop, 3 * s, 3 * s); }
  ctx.fillStyle = '#8ab4ff'; ctx.fillRect(x - 3 * s, y - 30 * s - hop, 2 * s, 5 * s); ctx.fillRect(x + 2 * s, y - 31 * s - hop, 2 * s, 6 * s);
}
function drawMitten(x, y, t, s, mood) {
  const sway = Math.sin(t / 14) * 0.15;
  ctx.save(); ctx.translate(x, y - 24 * s); ctx.rotate(sway);
  ctx.fillStyle = mood === 'angry' ? '#c03030' : '#d04848';
  ctx.beginPath(); ctx.ellipse(0, -4 * s, 14 * s, 18 * s, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-14 * s, 2 * s, 6 * s, 9 * s, -0.5, 0, 7); ctx.fill();
  ctx.fillStyle = '#f0e8d8'; ctx.fillRect(-14 * s, 12 * s, 28 * s, 8 * s);
  ctx.fillStyle = '#fff'; for (let i = 0; i < 3; i++) ctx.fillRect(-8 * s + i * 7 * s, -12 * s + (i % 2) * 4 * s, 3 * s, 3 * s);
  ctx.fillStyle = '#2a1010';
  if (mood === 'happy') { ctx.fillRect(-6 * s, -2 * s, 4 * s, s); ctx.fillRect(3 * s, -2 * s, 4 * s, s); }
  else { ctx.fillRect(-5 * s, -4 * s, 3 * s, 3 * s); ctx.fillRect(3 * s, -4 * s, 3 * s, 3 * s); }
  ctx.fillStyle = '#e0c060'; ctx.fillRect(10 * s, 18 * s, 2 * s, 10 * s); // dangling yarn
  ctx.restore();
}
Object.assign(ENEMIES, {
  snowmite: {
    name: 'Snowmite', hp: 34, atk: 5, def: 1, exp: 7, gold: 6, draw: drawSnowmite, scale: 3,
    intro: '* Snowmite hops out of a snowdrift!',
    check: '* SNOWMITE - ATK 5 DEF 1. A tiny snow creature. Gets cold easily. Ironically.',
    acts: {
      Shiver: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You shiver along with Snowmite.', b.spareable ? '* Snowmite feels understood. It stops attacking.' : '* Snowmite chitters. It seems relieved someone else is cold too.']; },
      Warm: b => { b.angry = true; return ['* You hold your flame close to Snowmite.', '* Snowmite starts melting a little and PANICS!']; },
    },
    flavor: ['* Snowmite is hopping in place to stay warm.', '* Snowmite\'s little legs are chattering.', '* It smells like fresh snow.'],
    spareFlavor: '* Snowmite has settled into a cozy snowdrift.', lowFlavor: '* Snowmite is looking slushy.',
    talk: ['brrr...', 'chk chk chk', 'cold cold cold', 'snow is home'], angryTalk: 'MELTING!! MELTING!!', spareTalk: '...cozy...',
    attacks: ['flurry', 'snowRing'],
  },
  mittenbeast: {
    name: 'Mittenbeast', hp: 44, atk: 5, def: 1, exp: 9, gold: 8, draw: drawMitten, scale: 3,
    intro: '* Mittenbeast reaches out for you!',
    check: '* MITTENBEAST - ATK 5 DEF 1. A lost mitten looking for a hand to hold. Any hand.',
    acts: {
      'Hold Hand': b => { b.spareable = true; b.mood = 'happy'; b.angry = false; return ['* You hold Mittenbeast\'s... hand? It\'s very warm.', '* Mittenbeast is overjoyed. It has finally found a hand.']; },
      Wave: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; } return ['* You wave at Mittenbeast.', b.spareable ? '* Mittenbeast waves back. It\'s happy just to be noticed.' : '* Mittenbeast waves back, a bit unsure.']; },
      Clap: b => { b.angry = true; b.mood = 'angry'; return ['* You clap your hands together.', '* Mittenbeast is JEALOUS. Your hands have each other!']; },
    },
    flavor: ['* Mittenbeast is looking for its other half.', '* Yarn is unravelling from Mittenbeast\'s cuff.', '* Mittenbeast flexes its thumb.'],
    spareFlavor: '* Mittenbeast is warm and content.', lowFlavor: '* Mittenbeast is coming apart at the seams.',
    talk: ['hand? HAND??', 'so lonely...', 'hold... me...', 'where is my pair'], angryTalk: 'SHOW-OFF!!', spareTalk: 'we fit...',
    attacks: ['mittenSwipe', 'yarn'],
  },
  talon: {
    name: 'Talon', hp: 200, atk: 5, def: 2, exp: 180, gold: 0, npcKind: 'talon', scale: 4, boss: true, gravity: true, capture: true,
    intro: '* Talon blocks the way with great drama!',
    check: '* TALON - ATK 5 DEF 2. Wants to join the Lantern Guard more than anything in the world.',
    acts: {
      Compliment: b => ['* You tell Talon her cape is magnificent.', '* Talon: OBVIOUSLY!!! ...THANK YOU. I MADE IT MYSELF.'],
      Hoot: b => ['* You hoot.', '* Talon hoots back on reflex. She looks a little embarrassed.'],
    },
    flavor: ['* Talon strikes a heroic pose.', '* Talon\'s cape flutters dramatically. There is no wind.', '* Talon is daydreaming about the Lantern Guard.', '* Smells like frost-crumble.'],
    spareFlavor: '* Talon is out of breath. And out of snow.', lowFlavor: '* Talon is wobbling, but still posing.',
    talk: ['...'], spareTalk: '...SPARE ME? I MEAN... I SPARE YOU! YES! WHAT I SAID!', angryTalk: '...',
    turnLines: ['HOO-HAH! I HAVE FROSTED YOUR FLAME! NOW IT IS HEAVY, AND YOU MUST HOP!', 'SOON I WILL JOIN THE LANTERN GUARD! EVERYONE WILL SALUTE ME!',
      'DOZY WILL FINALLY STOP NAPPING AT WORK! ...PROBABLY!', 'I WILL HAVE SO MANY FRIENDS! ...NOT THAT I NEED THEM. I HAVE DOZY.',
      'YOU ARE QUITE GOOD AT HOPPING, HUMAN.', 'WHY ARE YOU STILL STANDING?! MY ICICLES ARE VERY POINTY!', 'FINE!!! YOU LEAVE ME NO CHOICE!',
      'BEHOLD!!! THE AVALANCHE OF ABSOLUTE ZERO!!!'],
    patternFor: b => { if (b.turn >= 8) { b.spareable = true; return 'snowflake'; } return b.turn % 2 ? 'talonSpikes' : 'talonMix'; },
    attacks: ['talonSpikes'],
  },
});
const floorY = b => b.box.y + b.box.h - 11;
Object.assign(PATTERNS, {
  flurry: { w: 200, h: 140, run(b, t, sp) {
    if (t % Math.round(7 / sp) === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 8, 0, 1.6 * sp, { kind: 'snow', ph: Math.random() * 6, upd: o => { o.x += Math.sin(o.age / 9 + o.ph) * 1.8; } });
  } },
  snowRing: { w: 180, h: 160, run(b, t, sp) {
    if (t % 50 === 5) { const cx = b.soul.x, cy = b.soul.y, n = 12, off = Math.random() * 6;
      for (let i = 0; i < n; i++) { const a = off + i / n * Math.PI * 2; shot(b, cx + Math.cos(a) * 120, cy + Math.sin(a) * 120, -Math.cos(a) * 1.5 * sp, -Math.sin(a) * 1.5 * sp, { kind: 'snow', life: 160 }); } }
  } },
  mittenSwipe: { w: 230, h: 150, run(b, t, sp) {
    if (t % 45 === 0) { const L = (t / 45) % 2 === 0, y = b.box.y + 20 + Math.random() * (b.box.h - 40);
      shot(b, L ? b.box.x - 20 : b.box.x + b.box.w + 20, y, (L ? 2.2 : -2.2) * sp, 0, { kind: 'mitten', r: 11, y0: y, upd: o => { o.y = o.y0 + Math.sin(o.age / 12) * 22; } }); }
  } },
  yarn: { w: 190, h: 150, run(b, t, sp) {
    if (t % 70 === 1 && b.bullets.length < 5) { const a = Math.random() * Math.PI * 2;
      shot(b, b.box.x + 20 + Math.random() * (b.box.w - 40), b.box.y + 15, Math.cos(a) * 2.2 * sp, Math.abs(Math.sin(a)) * 2 * sp + 0.6, { kind: 'yarn', r: 7, life: 400, upd: o => {
        const bx = b.box; if (o.x < bx.x + 10 || o.x > bx.x + bx.w - 10) o.vx = -o.vx; if (o.y < bx.y + 10 || o.y > bx.y + bx.h - 10) o.vy = -o.vy; } }); }
  } },
  talonSpikes: { w: 270, h: 140, run(b, t, sp) {
    if (t % 48 === 6) { const L = Math.floor(t / 48) % 2 === 1, n = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) shot(b, L ? b.box.x - 10 - i * 13 : b.box.x + b.box.w + 10 + i * 13, floorY(b) + 2, L ? 3 : -3, 0, { kind: 'spike', r: 6 }); }
  } },
  talonMix: { w: 270, h: 150, run(b, t, sp) {
    if (t % 64 === 10) { const L = Math.floor(t / 64) % 2 === 0; shot(b, L ? b.box.x - 14 : b.box.x + b.box.w + 14, floorY(b) - 2, L ? 2.3 : -2.3, 0, { kind: 'snowball', r: 10, upd: o => { o.spin = (o.spin || 0) + o.vx / 10; } }); }
    if (t % 34 === 20) shot(b, b.box.x + 15 + Math.random() * (b.box.w - 30), b.box.y - 12, 0, 2.8, { kind: 'icicle', r: 5 });
  } },
  snowflake: { w: 200, h: 140, run(b, t) {
    if (t === 30) shot(b, b.box.x - 10, b.box.y + 30, 0.9, 0.15, { kind: 'flake', r: 9, harmless: true, life: 400 });
  } },
});

// ---------------------------------------------------------------------
//  SPRITES
// ---------------------------------------------------------------------
function drawTalon(px, py, t) {
  const bob = Math.round(Math.sin(t / 16) * 1.5), cape = Math.sin(t / 7) * 2;
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(px + 4, py + 28, 24, 4);
  ctx.fillStyle = '#c0303a'; ctx.beginPath(); ctx.moveTo(px + 6, py + 2 + bob); ctx.lineTo(px - 2 + cape, py + 30); ctx.lineTo(px + 34 - cape, py + 30); ctx.lineTo(px + 26, py + 2 + bob); ctx.fill();
  ctx.fillStyle = '#f4f6fa'; ctx.beginPath(); ctx.ellipse(px + 16, py + 14 + bob, 11, 15, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#9aa4b4'; for (let i = 0; i < 6; i++) ctx.fillRect(px + 10 + (i % 3) * 5, py + 16 + Math.floor(i / 3) * 5 + bob, 2, 2);
  ctx.fillStyle = '#f4f6fa'; ctx.fillRect(px + 7, py - 5 + bob, 4, 6); ctx.fillRect(px + 21, py - 5 + bob, 4, 6);
  ctx.fillStyle = '#ffd84a'; ctx.fillRect(px + 9, py + 3 + bob, 6, 6); ctx.fillRect(px + 17, py + 3 + bob, 6, 6);
  ctx.fillStyle = '#111'; ctx.fillRect(px + 11, py + 5 + bob, 3, 3); ctx.fillRect(px + 18, py + 5 + bob, 3, 3);
  ctx.fillStyle = '#3a3a48'; ctx.fillRect(px + 8, py + 1 + bob, 7, 2); ctx.fillRect(px + 17, py + 1 + bob, 7, 2); // determined brows
  ctx.fillStyle = '#e8a030'; ctx.fillRect(px + 15, py + 9 + bob, 3, 4);
  ctx.fillStyle = '#e8a030'; ctx.fillRect(px + 10, py + 28, 4, 3); ctx.fillRect(px + 18, py + 28, 4, 3);
}
function drawDozy(px, py, t, sleeping) {
  const bob = Math.round(Math.sin(t / 30) * 1);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(px + 6, py + 28, 20, 4);
  ctx.fillStyle = '#7a5a3a'; ctx.beginPath(); ctx.ellipse(px + 16, py + 18 + bob, 10, 12, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#c8a878'; ctx.beginPath(); ctx.ellipse(px + 16, py + 21 + bob, 6, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a6aa0'; ctx.fillRect(px + 7, py + 4 + bob, 18, 6); ctx.fillRect(px + 14, py + bob, 4, 4); // knit cap
  ctx.fillStyle = '#fff'; ctx.fillRect(px + 15, py - 2 + bob, 3, 3);
  ctx.fillStyle = '#ffe9a0'; ctx.fillRect(px + 9, py + 11 + bob, 6, 4); ctx.fillRect(px + 17, py + 11 + bob, 6, 4);
  ctx.fillStyle = '#2a1a10';
  if (sleeping) { ctx.fillRect(px + 9, py + 13 + bob, 6, 1); ctx.fillRect(px + 17, py + 13 + bob, 6, 1); }
  else { ctx.fillRect(px + 9, py + 11 + bob, 6, 2); ctx.fillRect(px + 17, py + 11 + bob, 6, 2); ctx.fillRect(px + 11, py + 13 + bob, 2, 2); ctx.fillRect(px + 19, py + 13 + bob, 2, 2); }
  ctx.fillStyle = '#e8a030'; ctx.fillRect(px + 15, py + 15 + bob, 3, 3);
  ctx.fillStyle = '#e8e0d0'; ctx.fillRect(px + 22, py + 18 + bob, 6, 7); ctx.fillStyle = '#7a4a2a'; ctx.fillRect(px + 23, py + 19 + bob, 4, 2); // mug
  if (sleeping && t % 100 < 70) { ctx.fillStyle = '#aab'; ctx.font = '8px ' + FONT; ctx.fillText('z', px + 26, py - 4 - (t % 100) / 12); }
}
function drawRabbit(px, py, t, s = 1) {
  ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(6, 28, 20, 4);
  ctx.fillStyle = '#e8e0d8'; ctx.fillRect(9, -6, 5, 14); ctx.fillRect(18, -6, 5, 14);
  ctx.fillStyle = '#f0a0b0'; ctx.fillRect(10, -4, 3, 10); ctx.fillRect(19, -4, 3, 10);
  ctx.fillStyle = '#e8e0d8'; ctx.beginPath(); ctx.ellipse(16, 14, 10, 9, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(16, 25, 9, 7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#5a7ab0'; ctx.fillRect(8, 22, 16, 8); // apron
  ctx.fillStyle = '#222'; ctx.fillRect(12, 12, 2, 3); ctx.fillRect(19, 12, 2, 3); ctx.fillStyle = '#f0a0b0'; ctx.fillRect(15, 16, 3, 2);
  ctx.restore();
}
function drawSnowNPC(o, px, py, t) {
  switch (o.kind) {
    case 'talon': drawTalon(px, py, t); return true;
    case 'dozy': drawDozy(px, py, t, o.sleeping); return true;
    case 'rabbit':
      ctx.fillStyle = '#7a5434'; ctx.fillRect(px - 14, py + 18, 60, 14); // shop counter
      drawRabbit(px, py - 6, t); ctx.fillStyle = '#7a5434'; ctx.fillRect(px - 14, py + 18, 60, 14);
      ctx.fillStyle = '#5e3f26'; ctx.fillRect(px - 14, py + 18, 60, 3);
      return true;
    case 'penguin': {
      const w = Math.sin(t / 8) * 2;
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(px + 8, py + 28, 16, 4);
      ctx.fillStyle = '#222833'; ctx.beginPath(); ctx.ellipse(px + 16, py + 18, 9, 12, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#f4f4f4'; ctx.beginPath(); ctx.ellipse(px + 16, py + 21, 6, 8, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#222833'; ctx.fillRect(px + 5, py + 14 + w, 4, 9); ctx.fillRect(px + 23, py + 14 - w, 4, 9);
      ctx.fillStyle = '#fff'; ctx.fillRect(px + 12, py + 9, 3, 3); ctx.fillRect(px + 18, py + 9, 3, 3);
      ctx.fillStyle = '#e8a030'; ctx.fillRect(px + 14, py + 13, 4, 2); ctx.fillRect(px + 11, py + 29, 4, 2); ctx.fillRect(px + 17, py + 29, 4, 2);
      ctx.fillStyle = '#d04848'; ctx.fillRect(px + 9, py + 3, 14, 4); // bobble hat
      return true; }
    case 'walrus':
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(px + 2, py + 28, 28, 4);
      ctx.fillStyle = '#8a6a5a'; ctx.beginPath(); ctx.ellipse(px + 16, py + 18, 15, 12, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#222'; ctx.fillRect(px + 10, py + 11, 2, 2); ctx.fillRect(px + 20, py + 11, 2, 2);
      ctx.fillStyle = '#f4f0e0'; ctx.fillRect(px + 11, py + 18, 3, 9); ctx.fillRect(px + 18, py + 18, 3, 9);
      ctx.fillStyle = '#6a4a3a'; ctx.fillRect(px + 9, py + 15, 14, 4);
      ctx.fillStyle = '#8a6a3a'; ctx.fillRect(px + 28, py - 2, 2, 26); ctx.fillStyle = '#ddd'; ctx.fillRect(px + 30, py - 2, 1, 12);
      return true;
  }
  return false;
}
function drawSnowFurn(o, px, py, t) {
  switch (o.kind) {
    case 'none': return true;
    case 'booth':
      ctx.fillStyle = '#6a4a30'; ctx.fillRect(px - 2, py - 10, 68, 42);
      ctx.fillStyle = '#4a311d'; ctx.fillRect(px + 4, py + 4, 56, 22);
      ctx.fillStyle = '#e8eef8'; ctx.fillRect(px - 6, py - 16, 76, 10); // snowy roof
      ctx.fillStyle = '#c0303a'; ctx.fillRect(px + 8, py - 4, 48, 6);
      ctx.fillStyle = '#fff'; ctx.font = '6px ' + FONT; ctx.textBaseline = 'top'; ctx.fillText('SENTRY', px + 14, py - 4);
      ctx.fillStyle = '#e8e0d0'; ctx.fillRect(px + 10, py + 12, 8, 8); ctx.fillStyle = '#7a4a2a'; ctx.fillRect(px + 11, py + 13, 6, 2);
      return true;
    case 'rock':
      ctx.fillStyle = '#5a6478'; ctx.beginPath(); ctx.ellipse(px + 16, py + 20, 14, 11, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#e8eef8'; ctx.beginPath(); ctx.ellipse(px + 15, py + 12, 10, 4, 0, 0, 7); ctx.fill();
      return true;
    case 'bell': {
      const sw = mem && mem.showing ? Math.sin(t / 3) * 3 : 0;
      ctx.fillStyle = '#4a311d'; ctx.fillRect(px + 4, py - 6, 3, 36); ctx.fillRect(px + 25, py - 6, 3, 36); ctx.fillRect(px + 2, py - 8, 28, 4);
      ctx.fillStyle = '#e0b030'; ctx.beginPath(); ctx.moveTo(px + 16 + sw, py - 2); ctx.lineTo(px + 8 + sw, py + 16); ctx.lineTo(px + 24 + sw, py + 16); ctx.fill();
      ctx.fillRect(px + 13 + sw, py + 16, 6, 3);
      return true; }
  }
  return false;
}
function drawFrostLamp(o, px, py, t) {
  const lit = (mem && mem.lit === o.idx) || (mem && mem.flash && mem.flash.idx === o.idx && mem.flash.t > 0) || G.flags.memDone;
  if (lit) { const g = ctx.createRadialGradient(px + 16, py + 6, 2, px + 16, py + 6, 40); g.addColorStop(0, 'rgba(140,220,255,0.6)'); g.addColorStop(1, 'rgba(140,220,255,0)'); ctx.fillStyle = g; ctx.fillRect(px - 24, py - 34, 80, 80); }
  ctx.fillStyle = '#3a4a66'; ctx.fillRect(px + 14, py + 12, 4, 18); ctx.fillRect(px + 10, py + 28, 12, 4);
  ctx.fillStyle = '#5a6a8a'; ctx.fillRect(px + 8, py - 3, 16, 16);
  ctx.fillStyle = lit ? '#bff0ff' : '#203048'; ctx.fillRect(px + 10, py - 1, 12, 12);
  ctx.fillStyle = '#fff'; ctx.font = '8px ' + FONT; ctx.textBaseline = 'top'; ctx.fillText(String(o.idx + 1), px + 12, py + 16);
}
function drawSnowman(x, y) {
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 11, y - 2, 22, 4);
  ctx.fillStyle = '#f4f8ff'; ctx.beginPath(); ctx.arc(x, y - 10, 11, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x, y - 27, 8, 0, 7); ctx.fill();
  ctx.fillStyle = '#222'; ctx.fillRect(x - 4, y - 30, 2, 2); ctx.fillRect(x + 2, y - 30, 2, 2); ctx.fillRect(x - 1, y - 14, 2, 2); ctx.fillRect(x - 1, y - 8, 2, 2);
  ctx.fillStyle = '#e87a20'; ctx.fillRect(x - 1, y - 27, 6, 2);
  ctx.fillStyle = '#e8a030'; ctx.fillRect(x - 8, y - 21, 16, 3); // your scarf gives it away
}
function drawSnowfall() {
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 70; i++) {
    const x = (hash(i, 11) * W + Math.sin(frame / 40 + i) * 12 + frame * 0.3) % W;
    const y = (hash(i, 12) * H + frame * (0.6 + hash(i, 13) * 0.8)) % H;
    ctx.fillRect(x, y, 2 + (i % 3 === 0 ? 1 : 0), 2 + (i % 3 === 0 ? 1 : 0));
  }
}
// the frosted (heavy) flame in Talon's fight
function drawIceSoul(x, y) {
  x = Math.round(x - 7); y = Math.round(y - 7);
  ctx.fillStyle = '#5ab4ff';
  ctx.fillRect(x + 5, y, 4, 2); ctx.fillRect(x + 3, y + 2, 8, 4); ctx.fillRect(x + 1, y + 6, 12, 6); ctx.fillRect(x + 3, y + 12, 8, 2);
  ctx.fillStyle = '#e0f6ff'; ctx.fillRect(x + 5, y + 6, 4, 4);
}
function drawSnowBullet(o) {
  switch (o.kind) {
    case 'snow': ctx.fillStyle = '#f0f6ff'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); return true;
    case 'mitten': ctx.fillStyle = '#d04848'; ctx.beginPath(); ctx.ellipse(o.x, o.y, o.r, o.r + 3, 0, 0, 7); ctx.fill(); ctx.fillRect(o.x - o.r - 4, o.y - 2, 6, 7); ctx.fillStyle = '#f0e8d8'; ctx.fillRect(o.x - o.r + 2, o.y + o.r - 1, o.r * 2 - 4, 4); return true;
    case 'yarn': ctx.fillStyle = '#e0c060'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); ctx.strokeStyle = '#a08030'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(o.x, o.y, o.r - 3, 0.5, 2.5); ctx.stroke(); return true;
    case 'spike': ctx.fillStyle = '#bfe8ff'; ctx.beginPath(); ctx.moveTo(o.x - 6, o.y + 7); ctx.lineTo(o.x, o.y - 9); ctx.lineTo(o.x + 6, o.y + 7); ctx.fill(); return true;
    case 'icicle': ctx.fillStyle = '#bfe8ff'; ctx.beginPath(); ctx.moveTo(o.x - 5, o.y - 10); ctx.lineTo(o.x + 5, o.y - 10); ctx.lineTo(o.x, o.y + 8); ctx.fill(); return true;
    case 'snowball': ctx.fillStyle = '#f4f8ff'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); ctx.fillStyle = '#c8d8f0'; ctx.fillRect(o.x + Math.cos(o.spin || 0) * 5 - 2, o.y + Math.sin(o.spin || 0) * 5 - 2, 4, 4); return true;
    case 'flake': {
      ctx.strokeStyle = '#e0f4ff'; ctx.lineWidth = 2; ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.age / 30);
      for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.stroke(); }
      ctx.restore(); return true; }
  }
  return false;
}
