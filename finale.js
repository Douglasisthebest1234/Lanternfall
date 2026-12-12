"use strict";
// =====================================================================
//  LANTERNFALL — Marquee's Grand Finale (after the Forgeworks)
//  The Crucible -> Hearth Hotel -> Backstage -> The Grand Stage -> Lantern Path
//  Marquee wants a human's light to power his NOVA CORE, so he can shine
//  through the Great Door and become a star on the Surface.
//  The fight runs on RATINGS: dodge well, pose for the camera, play to
//  the crowd. Fill the meter and the whole Hollowdeep phones in, and he
//  realizes he never needed your light at all.
//  Loaded after forge.js. finaleInit() is called from index.html.
// =====================================================================
// Tiles:  { conveyor pushing left   } conveyor pushing right
const FINALE_ROOMS = {
  crucible: {
    name: 'The Crucible', song: 'crucible', theme: 'forge', left: 'forgeexit', right: 'hotel', entryY: 7,
    map: [
      "####################",
      "#pppppppppppppppppp#",
      "#..}}}}}}}}}}}}}...#",
      "#..LLLLLLLLLLLLL...#",
      "#..LLLLLLLLLLLLL...#",
      "....{{{{{{{{{{{{....",
      "....{{{{{{{{{{{{....",
      "....{{{{{{{{{{{{....",
      "....{{{{{{{{{{{{....",
      "....{{{{{{{{{{{{....",
      "#..LLLLLLLLLLLLL...#",
      "#..LLLLLLLLLLLLL...#",
      "#..................#",
      "#pppppppppppppppppp#",
      "####################"],
    objects: [
      { type: 'sign', x: 1, y: 12, text: ['"THE CRUCIBLE. The beating heart of the Forgeworks."', '"The belts carry lantern-glass to the furnace. Please do not ride the belts."', '(Someone has written "the top belt is faster" underneath.)'] },
      { type: 'item', x: 18, y: 12, item: 'Glowburger', flag: 'item_glowburger_c' },
    ]
  },
  hotel: {
    name: 'The Hearth Hotel', song: 'hotel', theme: 'hotel', left: 'crucible', right: 'backstage', entryY: 7,
    map: [
      "####################",
      "####################",
      "##................##",
      "#..................#",
      "#..................#",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "#..................#",
      "#..................#",
      "##................##",
      "####################",
      "####################"],
    objects: [
      { type: 'furn', kind: 'fountain', x: 9, y: 3, text: ['* (A fountain shaped like Marquee. Water comes out of his bow tie.)', '* (A plaque reads: "DONATED BY MARQUEE, TO MARQUEE, FOR MARQUEE.")'] },
      { type: 'furn', kind: 'none', x: 10, y: 3 },
      { type: 'npc', kind: 'bellhop', name: 'Ding', x: 4, y: 3, voice: 900, talk: [
        ['* Welcome to the Hearth Hotel! I\'m Ding, the bellhop!', '* Every room has a view of the furnace. Every room has a poster of Marquee. Every room.'],
        ['* The Grand Stage is through the back. Tonight is the big show!', '* ...Every night is the big show.']] },
      { type: 'npc', kind: 'chef', name: 'Sizzle', x: 15, y: 3, voice: 500, onTalk: () => openShop(SHOP_SIZZLE) },
      { type: 'furn', kind: 'table', x: 4, y: 10, text: ['* (A little table with a lantern on it. The tablecloth has a quill stitched into the corner.)'] },
      { type: 'furn', kind: 'table', x: 15, y: 10, text: ['* (A table for two. A RESERVED sign says "MARQUEE + MARQUEE".)'] },
      { type: 'save', x: 9, y: 11 },
    ]
  },
  backstage: {
    name: 'Backstage', song: 'forge', theme: 'forge', left: 'hotel', right: 'grandstage', entryY: 7,
    map: [
      "####################",
      "####################",
      "####################",
      "##................##",
      "#..................#",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "#..................#",
      "##................##",
      "####################",
      "####################",
      "####################"],
    objects: [
      { type: 'furn', kind: 'mirror', x: 4, y: 3, text: ['* (A dressing-room mirror ringed with little lanterns.)', '* (Taped to the corner: a crayon drawing of Marquee and Quill. It says "MY FIRST FAN".)'] },
      { type: 'furn', kind: 'rack', x: 7, y: 3, text: ['* (A rack of capes. Red velvet. Redder velvet. Reddest velvet.)'] },
      { type: 'furn', kind: 'blueprint', x: 12, y: 3, text: ['* (A blueprint: "NOVA CORE. Fuel: ONE (1) HUMAN LIGHT. Result: BRIGHT ENOUGH TO SHINE THROUGH THE GREAT DOOR.")', '* (Someone has drawn a very big star next to it.)'] },
      { type: 'save', x: 16, y: 4 },
    ]
  },
  grandstage: {
    name: 'The Grand Stage', song: null, theme: 'stage', left: 'backstage', right: 'path', entryY: 7, stage: true,
    map: [
      "####################",
      "####################",
      "##CCCCCCCCCCCCCCCC##",
      "##gggggggggggggggg##",
      "##gggggggggggggggg##",
      "#..................#",
      "....................",
      "....................",
      "....................",
      "#..................#",
      "#..................#",
      "##................##",
      "####################",
      "####################",
      "####################"],
    objects: []
  },
};
Object.assign(STORY_ROOMS, FINALE_ROOMS);
STORY_ROOMS.forgeexit.right = 'crucible';
ENCOUNTERS.crucible = ['bellows', 'fusebug'];
SPK.Ding = 900; SPK.Sizzle = 500;

const SHOP_SIZZLE = {
  name: 'Sizzle', greet: '* FSSSH! Welcome to the Hearth Grill! Everything is flame-broiled. Including me.',
  items: [['Glowburger', 15], ['Starfry', 8], ['Encore Soda', 25], ['Stage Cape', 80]], draw: (x, y, t, s) => drawChef(x - 16, y - 32, t, s),
};
Object.assign(SNOW_ITEMS, {
  'Glowburger':  { desc: 'A burger that glows faintly. Don\'t think about why. Heals 25 HP.', use: 'You eat the Glowburger. You glow a little. Recovered 25 HP!', heal: 25 },
  'Starfry':     { desc: 'Fries cut into little stars. Heals 12 HP.', use: 'You eat the Starfry. Crunchy and fabulous. Recovered 12 HP!', heal: 12 },
  'Encore Soda': { desc: 'So fizzy it applauds when you open it. Heals 35 HP.', use: 'You drink the Encore Soda. It gives you a standing ovation. Recovered 35 HP!', heal: 35 },
  'Stage Cape':  { desc: 'A velvet cape. Makes every entrance dramatic. DF +9.', equip: 'armor', df: 9 },
  'Star Pin':    { desc: 'Marquee\'s autograph, on a pin. It sparkles when you\'re kind. DF +12.', equip: 'armor', df: 12 },
});

const FINALE_SONGS = {
  crucible: { bpm: 132, legato: 0.7, bass: [40, 40, 43, 38], bassEvery: 2, arp: true,
    lead: [64,0,67,0,71,0,67,64, 62,0,0,64,67,0,0,0, 64,0,67,0,72,0,71,67, 69,0,0,0,0,0,0,0] },
  hotel: { bpm: 100, wave: 'triangle', legato: 1.4, bass: [48, 45, 41, 43], arp: true,
    lead: [76,0,74,72,0,74,76,0, 79,0,77,0,76,0,74,0, 72,0,74,76,0,72,69,0, 71,0,0,0,0,0,0,0] },
  finale: { bpm: 168, legato: 0.75, bass: [45, 45, 48, 48, 50, 50, 52, 47], bassEvery: 2, arp: true,
    lead: [81,0,81,79,81,0,84,0, 83,0,81,0,79,0,76,0, 77,0,77,76,77,0,81,0, 79,0,0,0,76,0,0,0,
           81,0,84,0,88,0,86,84, 83,0,81,0,79,81,83,0, 84,0,83,81,79,0,76,79, 81,0,0,0,0,0,0,0] },
};
function finaleInit() {
  Object.assign(SONGS, FINALE_SONGS);
  THEMES.hotel = { floor: '#4a2a2e', floor2: '#542f33', wall: '#1e0e12', wallHi: '#3a1a20' };
  THEMES.stage = { floor: '#241a2a', floor2: '#2a1f30', wall: '#0e0a12', wallHi: '#1e1624' };
  ROOMS.path.left = 'grandstage';
  const i = ROOM_ORDER.indexOf('forgeexit');
  ROOM_ORDER.splice(i + 1, 0, 'crucible', 'hotel', 'backstage', 'grandstage');
}

// ---------------------------------------------------------------------
//  room entry / per-frame
// ---------------------------------------------------------------------
function finaleEnter(id) {
  const f = G.flags;
  if (id === 'hotel') {
    if (!f.dinnerDone) objs.push(quillObj(5, 10, { onTalk: dinnerAsk }));
    if (f.guardsDone && !f.guardsGone) {
      objs.push({ type: 'npc', kind: 'brass', name: 'Brass', x: 13, y: 9, talk: [['* We asked the captain what her orders were!', '* She said "protect the kid." ...Oops.'], ['* We\'re on vacation now. Guard vacation. It\'s like guarding, but with snacks.']] });
      objs.push({ type: 'npc', kind: 'tin', name: 'Tin', x: 14, y: 9, talk: [['* ...the snacks are very good.'], ['* ...brass cried at the fountain earlier.', '* ...don\'t tell him i told you.']] });
    }
  }
  if (id === 'backstage' && f.bobbinDone && !f.bobbinGone) objs.push({ type: 'npc', kind: 'bobbin', name: 'Bobbin', x: 9, y: 9, voice: 760, talk: [
    ['* Ahuhu~ Fancy seeing you here, dearie.', '* I\'m here to collect. My client still owes me for "costume alterations."', '* ...Between you and me? The stitching on his cape is TERRIBLE. Do give him a hard time~'],
    ['* Go on, then. The show won\'t start without its star~']] });
  if (id === 'grandstage') {
    if (!f.marqueeDone) { objs.push(marqueeObj(10, 3)); Audio2.play(SONGS.marquee); }
    else Audio2.play(SONGS.forge);
    if (f.marqueeSpared && !f.marqueeLeft) objs.push(marqueeObj(10, 3, { talk: [['* DARLING! My first tour stop is Rimefall. Then the Glimmermere. Then EVERYWHERE!', '* ...Thank you. For the show.']] }));
  }
}
function finaleStep() {
  const f = G.flags, id = G.room;
  if (id === 'crucible') conveyorStep();
  if (id === 'crucible' && !f.cr_call && G.x > 2 * T) { crucibleCall(); return true; }
  if (id === 'backstage' && !f.bs_intro && G.x > 3 * T) { backstageScene(); return true; }
  if (id === 'grandstage' && !f.marqueeDone && !f.marqueeScene && G.x > 5 * T) { finaleScene(); return true; }
  return false;
}
function conveyorStep() {
  if (G.slide || dlg || cutLock) return;
  const ch = tileAt(Math.floor(G.x / T), Math.floor(G.y / T));
  const dx = ch === '{' ? -1.6 : ch === '}' ? 2.2 : 0;
  if (dx && boxFree(G.x + dx, G.y)) G.x += dx;
}

// ---------------------------------------------------------------------
//  SCENES
// ---------------------------------------------------------------------
function crucibleCall() {
  const f = G.flags; f.cr_call = true; Audio2.ring();
  say(['* Ring... ring...'], { onDone: () => quillSay(['* H-hi! You\'re in the Crucible! Where all the glass gets melted!',
    '* The belts in the middle push you backwards. The top belt pushes you forwards. So, um. Take the top one!',
    '* Past here is the Hearth Hotel. If you\'re hungry... I-I could buy you dinner? There\'s something I need to tell you.',
    '* (Click.)']) });
}
function dinnerAsk() {
  say(['* Oh! You came! Do you... want to sit down? For a minute?'], { name: 'Quill', voice: 820, choices: ['Sit down', 'Not now'], onChoice: c => {
    if (c === 1) return quillSay(['* O-oh. That\'s okay! I\'ll be right here. Being normal. At a table.']);
    dinnerScene();
  } });
}
function dinnerScene() {
  const f = G.flags; f.dinnerDone = true; cutLock = true; walkAnim = 0;
  const lines = ['* So. Um. The thing I need to tell you.',
    '* Marquee was built for the festival. That part was true. But I gave him one more thing.',
    '* A dream. I told him about the Surface. About the sun, and the crowds, and how people up there would love him.',
    '* And he decided he needed to be BRIGHTER. Bright enough to shine through the Great Door.',
    '* There\'s only one light in the Hollowdeep that bright. Yours.',
    '* He wants to put it in a NOVA CORE. I-I don\'t think he understands what that would do to you.',
    '* He\'s not bad! He just... really, really wants people to love him.',
    '* ...I know how that feels.'];
  if (f.pellGone || f.talonGone || f.lureGone) lines.push('* ...I watched everything, on the spyglasses. Everything you did.', '* I\'m still here. I don\'t know if that\'s brave or silly.');
  if (isRummage()) lines.push('* Also you\'ve eaten four of the bread rolls. That\'s fine! It\'s fine.');
  lines.push('* If you face him... maybe don\'t fight him? Give him a SHOW. Make the audience love him.', '* Thanks for listening. Dinner\'s on me! I-I\'ll see you at the Grand Stage.');
  G.hp = G.maxhp;
  quillSay(lines, () => {
    say(['* (You feel full. HP fully restored.)'], { onDone: () => { const q = findK('mole'); if (q) flyTo(q, W + 60, oY(q) + 24, null, 3.5); cutLock = false; } });
  });
}
function backstageScene() {
  const f = G.flags; f.bs_intro = true; Audio2.crash();
  marqSay(['* (A speaker crackles.)', '* DARLING! I CAN SEE YOU ON THE BACKSTAGE CAMERA!',
    '* DON\'T MIND THE BLUEPRINTS. THOSE ARE... PROPS. FOR THE SHOW.', '* COME TO THE STAGE WHEN YOU\'RE READY. THE WHOLE HOLLOWDEEP IS WATCHING!']);
}
function finaleScene() {
  const f = G.flags; f.marqueeScene = true; cutLock = true; walkAnim = 0; G.dir = 'up';
  const geno = rummageRoute() === 'genocide';
  const lines = geno
    ? ['* OH. IT\'S YOU.', '* I HAD A WHOLE SHOW PLANNED. LIGHTS. MUSIC. A STUDIO AUDIENCE.', '* THE AUDIENCE STOPPED SHOWING UP, DARLING. ONE BY ONE.',
       '* I KNOW WHERE THEY WENT.', '* SO TONIGHT, THERE\'S NO SCRIPT. NO RATINGS.', '* JUST ME, PROTECTING WHATEVER LIGHTS ARE LEFT.']
    : ['* LADIES! GENTLEMEN! MONSTERS OF ALL SHAPES AND WATTAGES!', '* WELCOME... TO THE GRAND FINALE!!!',
       '* TONIGHT, OUR HUMAN CONTESTANT WILL GIVE THE PERFORMANCE OF A LIFETIME!', '* ...BY GIVING ME THEIR LIGHT!',
       '* WITH IT, MY NOVA CORE WILL BURN BRIGHT ENOUGH TO SHINE THROUGH THE GREAT DOOR!', '* THE SURFACE WILL SEE ME! THE WHOLE WORLD WILL LOVE ME!',
       '* DON\'T WORRY, DARLING. YOU\'LL BE PART OF THE ACT.', '* NOW... LIGHTS!!! CAMERA!!!'];
  if (isRummage() && !geno) lines.push('* ...WAIT, ARE YOU A RACCOON? THE NETWORK DIDN\'T TELL ME THE CONTESTANT WAS A RACCOON. ...THE RATINGS WILL BE INCREDIBLE.');
  marqSay(lines, () => {
    Audio2.boom(); shake = 12; f.nova = true;
    marqSay([geno ? '* ...LET\'S GET THIS OVER WITH.' : '* ACTION!!!'], () => { cutLock = false; startEncounter('marquee', { after: marqueeAfter }); });
  });
}
function marqueeAfter(res) {
  const f = G.flags, m = findK('marquee');
  f.marqueeDone = true; f.nova = false;
  if (res === 'killed') {
    f.marqueeGone = true; if (m) objs = objs.filter(o => o !== m);
    cutLock = true;
    say(['* (The spotlight flickers.)', '* (It goes out.)'], { voice: 200, onDone: () => {
      const q = spawnAt(quillObj(0, 0), -40, 7 * T);
      flyTo(q, 8 * T, 7 * T, () => quillSay(['* Marquee? I saw the signal cut out, I—', '* ...', '* Oh.', '* ...Please just go.'],
        () => { flyTo(q, -60, oY(q) + 24, null, 2); cutLock = false; }), 4);
    } });
    return;
  }
  f.marqueeSpared = true; cutLock = true;
  const gift = G.items.length < 8 ? (G.items.push('Star Pin'), true) : false;
  marqSay(['* ...', '* EIGHT THOUSAND CALLERS. EIGHT THOUSAND, DARLING.', '* ALL THIS TIME I THOUGHT I HAD TO BE THE BRIGHTEST LIGHT IN THE WORLD.',
    '* TURNS OUT I JUST HAD TO BE A GOOD SHOW FOR THE PEOPLE WHO WERE ALREADY WATCHING.', '* KEEP YOUR LIGHT, HUMAN. YOU WEAR IT BETTER THAN I EVER COULD.',
    '* ...HERE. AN AUTOGRAPH. MY FIRST ONE THAT ISN\'T FOR MYSELF.'].concat(gift ? ['* (You got the Star Pin.)'] : []), () => {
    const q = spawnAt(quillObj(0, 0), -40, 7 * T);
    flyTo(q, 8 * T, 7 * T, () => convo([
      ['Quill', ['* Marquee! You\'re okay! I saw the ratings! Everyone was watching! EVERYONE!']],
      ['Marquee', ['* QUILL, DARLING. I\'M CANCELLING THE NOVA CORE.', '* I THINK I\'LL DO A TOUR INSTEAD. OF THE HOLLOWDEEP. FOR THE PEOPLE WHO ALREADY LOVE ME.']],
      ['Quill', ['* ...That\'s the best idea you\'ve ever had.']],
      ['Marquee', ['* I KNOW, DARLING. I HAVE ALL THE BEST IDEAS.', '* HUMAN! THE GREAT DOOR IS JUST BEYOND LANTERN PATH. BREAK A LEG!']],
      ['Quill', ['* (He means good luck. Please don\'t break your leg.)']]], () => { flyTo(q, 5 * T, 4 * T, null, 3); cutLock = false; }), 4);
  });
}

// ---------------------------------------------------------------------
//  THE FIGHT: RATINGS
// ---------------------------------------------------------------------
const RATINGS_GOAL = 8000;
function phoneCalls() {
  const f = G.flags, c = [];
  if (!f.pellGone) c.push('PELL: "Little one! You\'re on the TELEVISION! I\'m so proud!"');
  if (!f.talonGone) c.push('TALON: "FINALLY, SOMETHING WORTH WATCHING! ...I mean. It\'s fine."');
  if (f.lureSpared) c.push('LURE: "HEY! You\'re doing great, punk! KEEP DODGING!"');
  if (f.guardsDone && !f.guardsGone) c.push('BRASS & TIN: "WE LOVE YOU MARQUEE!" "...we love you."');
  if (f.bobbinDone && !f.bobbinGone) c.push('BOBBIN: "Ahuhu~ Still terrible stitching. Still a wonderful show~"');
  c.push('QUILL: "M-Marquee! It\'s me! I\'ve watched every single episode!"');
  return c;
}
const MQ_LINES = ['DARLING, SMILE! YOU\'RE ON CAMERA!', 'THE AUDIENCE LOVES A GOOD DODGE! LET\'S SEE ONE!',
  'MORE SPARKLE! MORE DRAMA! MORE ME!', 'DID YOU KNOW I HAVE FORTY-SEVEN CAPES? THIS IS MY FIGHTING CAPE.',
  'THE RATINGS ARE CLIMBING, DARLING! DON\'T STOP NOW!', 'WHAT A PERFORMANCE! ...FROM ME, OBVIOUSLY.',
  'HOLD STILL! I NEED YOUR LIGHT FOR THE BIG FINISH!', 'WHY ARE THEY CHEERING FOR YOU?! THIS IS MY SHOW!'];
function marqueePattern(b) {
  const f = G.flags, geno = rummageRoute() === 'genocide';
  if (b.turn === 1) { b.ratings = b.ratings || 0; b.hits = 0; }
  else if (!geno) {
    // the crowd reacts to your last dodge
    const gain = b.hits === 0 ? 900 : b.hits <= 2 ? 400 : 100;
    b.ratings += gain + (G.hp < G.maxhp * 0.3 ? 400 : 0);
  }
  b.hits = 0; b.lastPose = b.posedThisTurn; b.posedThisTurn = false;
  const order = ['spotlights', 'confetti', 'kickline', 'micSwing', 'starBurst', 'ratingsChart', 'kickline', 'spotlights', 'starBurst', 'grandFinale'];
  let pat = order[(b.turn - 1) % order.length];
  if (geno) { b.talkText = ['...', 'NO AUDIENCE. NO ENCORE.', 'THEY WERE MY FANS, YOU KNOW.', 'I\'LL KEEP THE LIGHTS ON AS LONG AS I CAN.'][Math.min(b.turn - 1, 3)]; return pat; }
  if (b.ratings >= RATINGS_GOAL || b.turn >= 16) {
    b.ratings = Math.max(b.ratings, RATINGS_GOAL);
    if (!b.calls) b.calls = phoneCalls();
    if (b.callI === undefined) b.callI = 0;
    if (b.callI < b.calls.length) { b.talkText = (b.callI ? '' : 'THE PHONES?! ') + b.calls.slice(b.callI, b.callI + 2).join(' '); b.callI += 2; if (b.callI >= b.calls.length) b.spareable = true; return 'calmCalls'; }
    b.spareable = true; b.talkText = '...THEY ALL CALLED. FOR ME?'; return 'calmCalls';
  }
  b.talkText = MQ_LINES[Math.min(b.turn - 1, MQ_LINES.length - 1)];
  return pat;
}
function drawRatings(b) {
  if (rummageRoute() === 'genocide' || b.phase === 'dying') return;
  const x = 470, y = 30, w = 150, k = Math.min(1, (b.ratings || 0) / RATINGS_GOAL);
  ctx.fillStyle = '#000'; ctx.fillRect(x - 4, y - 4, w + 8, 34);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(x - 4, y - 4, w + 8, 34);
  ctx.font = '10px ' + FONT; ctx.textBaseline = 'top'; ctx.fillStyle = '#ffd84a'; ctx.fillText('RATINGS ' + Math.min(RATINGS_GOAL, b.ratings || 0), x, y);
  ctx.fillStyle = '#3a2a40'; ctx.fillRect(x, y + 14, w, 10);
  const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#ff6a8a'); g.addColorStop(1, '#ffd84a');
  ctx.fillStyle = g; ctx.fillRect(x, y + 14, w * k, 10);
  if (k >= 1 && frame % 20 < 10) { ctx.fillStyle = '#fff'; ctx.fillText('ON AIR!', x + 94, y); }
  // glow of the nova core around Marquee
  const r = 70 + Math.sin(frame / 10) * 6;
  const gg = ctx.createRadialGradient(320, 120, 10, 320, 120, r);
  gg.addColorStop(0, 'rgba(255,240,180,0.0)'); gg.addColorStop(0.7, 'rgba(255,200,120,0.08)'); gg.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = gg; ctx.fillRect(320 - r, 120 - r, r * 2, r * 2);
}
const _finaleHurt = hurtPlayer;
hurtPlayer = function (dmg) { if (B && B.e && B.e.id === 'marquee') B.hits = (B.hits || 0) + 1; return _finaleHurt(dmg); };

function drawBellows(x, y, t, s, mood) {
  const sq = Math.sin(t / 10) * 6 * s;
  ctx.fillStyle = '#6a4228'; ctx.fillRect(x - 22 * s, y - 50 * s - sq, 44 * s, 8 * s); ctx.fillRect(x - 22 * s, y - 10 * s, 44 * s, 8 * s);
  ctx.fillStyle = mood === 'angry' ? '#a03a2a' : '#8a5a3a';
  for (let i = 0; i < 4; i++) { const yy = y - 42 * s - sq + i * (32 * s + sq) / 4; ctx.fillRect(x - 18 * s + (i % 2) * 3 * s, yy, 36 * s - (i % 2) * 6 * s, (32 * s + sq) / 4); }
  ctx.fillStyle = '#c8a040'; ctx.fillRect(x + 22 * s, y - 30 * s, 16 * s, 6 * s);
  ctx.fillStyle = '#fff'; ctx.fillRect(x - 10 * s, y - 34 * s, 7 * s, 7 * s); ctx.fillRect(x + 4 * s, y - 34 * s, 7 * s, 7 * s);
  ctx.fillStyle = '#111'; ctx.fillRect(x - 8 * s, y - 32 * s, 3 * s, 3 * s); ctx.fillRect(x + 6 * s, y - 32 * s, 3 * s, 3 * s);
  if (mood === 'happy') { ctx.fillStyle = '#111'; ctx.fillRect(x - 6 * s, y - 22 * s, 12 * s, 2 * s); }
}
function drawFusebug(x, y, t, s, mood) {
  const b = Math.sin(t / 6) * 3 * s;
  ctx.fillStyle = 'rgba(200,220,255,0.6)'; const fl = Math.sin(t) * 4 * s;
  ctx.fillRect(x - 24 * s, y - 40 * s + b - fl, 18 * s, 8 * s); ctx.fillRect(x + 6 * s, y - 40 * s + b - fl, 18 * s, 8 * s);
  ctx.fillStyle = mood === 'angry' ? '#c03030' : '#2a2a34'; ctx.beginPath(); ctx.ellipse(x, y - 28 * s + b, 12 * s, 15 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffd84a'; ctx.fillRect(x - 8 * s, y - 24 * s + b, 16 * s, 4 * s); ctx.fillRect(x - 8 * s, y - 16 * s + b, 16 * s, 4 * s);
  ctx.strokeStyle = '#c8c8d0'; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(x, y - 43 * s + b); ctx.quadraticCurveTo(x + 8 * s, y - 56 * s + b, x + 4 * s, y - 62 * s + b); ctx.stroke();
  if (t % 10 < 6) { ctx.fillStyle = '#fff6a0'; ctx.beginPath(); ctx.arc(x + 4 * s, y - 63 * s + b, 3 * s, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#fff'; ctx.fillRect(x - 7 * s, y - 34 * s + b, 4 * s, 4 * s); ctx.fillRect(x + 3 * s, y - 34 * s + b, 4 * s, 4 * s);
}
Object.assign(ENEMIES, {
  bellows: {
    name: 'Bellows', hp: 60, atk: 7, def: 2, exp: 16, gold: 14, draw: drawBellows, scale: 3,
    intro: '* Bellows wheezes into the fight!',
    check: '* BELLOWS - ATK 7 DEF 2. Keeps the furnace breathing. Very out of breath.',
    acts: {
      Breathe: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You breathe in slowly with Bellows. In... and out...', b.spareable ? '* Bellows feels calm for the first time in years.' : '* Bellows wheezes a little less.']; },
      Squeeze: b => { b.angry = true; b.mood = 'angry'; return ['* You squeeze Bellows. FWOOOSH!', '* Bellows is extremely offended.']; },
    },
    flavor: ['* Bellows is huffing and puffing.', '* Smells like a campfire.', '* Bellows pauses to catch its breath. It doesn\'t catch it.'],
    spareFlavor: '* Bellows is breathing peacefully.', lowFlavor: '* Bellows is wheezing badly.',
    talk: ['*wheeze*', 'Fwoosh.', 'Hhhhhh.'], angryTalk: 'FWOOOOSH!', spareTalk: '...ahhh.',
    attacks: ['steamRise', 'sparkFan'],
  },
  fusebug: {
    name: 'Fusebug', hp: 54, atk: 7, def: 2, exp: 16, gold: 14, draw: drawFusebug, scale: 3,
    intro: '* Fusebug buzzes in, fizzing!',
    check: '* FUSEBUG - ATK 7 DEF 2. Its fuse is always lit. Gets nervous easily.',
    acts: {
      'Calm Down': b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You tell Fusebug everything is going to be okay.', b.spareable ? '* Fusebug\'s fuse burns down to a tiny, happy glow.' : '* Fusebug\'s fuse fizzes a little slower.']; },
      'Blow Out': b => { b.mercy += 2; b.spareable = true; b.mood = 'happy'; return ['* You blow out Fusebug\'s fuse.', '* Fusebug is SO relieved. It no longer wants to fight.']; },
    },
    flavor: ['* Fusebug is fizzing anxiously.', '* You hear a tiny hiss.', '* Fusebug checks its fuse. Then checks it again.'],
    spareFlavor: '* Fusebug is buzzing contentedly.', lowFlavor: '* Fusebug\'s fuse is almost out.',
    talk: ['Bzzt!', 'Fzzzz...', 'Is it hot in here?'], angryTalk: 'BZZZZT!', spareTalk: 'phew.',
    attacks: ['sparkRain', 'starBurst'],
  },
  marquee: {
    name: 'Marquee', hp: 420, atk: 7, def: 2, exp: 220, gold: 0, npcKind: 'marquee', scale: 4, boss: true, song: 'finale',
    intro: '* Marquee takes center stage!',
    check: '* MARQUEE - ATK 7 DEF 2. A star in his own mind. The ratings are everything to him.',
    acts: {
      Pose: b => {
        if (rummageRoute() === 'genocide') return ['* You strike a pose.', '* There\'s nobody left to see it.'];
        const tired = b.lastPose; const g = tired ? 200 : 800; b.ratings = (b.ratings || 0) + g; b.posedThisTurn = true;
        return ['* You strike a dramatic pose for the camera!', tired ? '* The audience has seen this one already. Ratings +200.' : `* The audience goes wild! Ratings +${g}.`]; },
      'Play Along': b => {
        if (rummageRoute() === 'genocide') return ['* You play along.', '* Marquee doesn\'t laugh.'];
        b.ratings = (b.ratings || 0) + 500;
        return [pick(['* You pretend to faint when Marquee twirls his cape.', '* You applaud Marquee\'s last attack.', '* You ask Marquee for his autograph mid-fight.']), '* Marquee is DELIGHTED. Ratings +500.']; },
      Heckle: b => { b.ratings = Math.max(0, (b.ratings || 0) - 1000); b.angry = true;
        return ['* You boo Marquee.', '* MARQUEE: "HOW DARE YOU! ON LIVE TELEVISION!" Ratings -1000.']; },
    },
    flavor: ['* Marquee is posing for a camera only he can see.', '* The stage lights are blinding.', '* Marquee checks his reflection in your eyes.', '* The audience is chanting. (It\'s a recording.)'],
    spareFlavor: '* Marquee is staring at the phones in disbelief.', lowFlavor: '* Marquee\'s lens is cracked.',
    talk: ['...'], turnLines: ['...'], spareTalk: '...THEY ALL CALLED. FOR ME?', angryTalk: 'BOO ME?! ON MY OWN SHOW?!',
    patternFor: marqueePattern, drawExtra: drawRatings,
    attacks: ['spotlights'],
  },
});

// ---------------------------------------------------------------------
//  PATTERNS (showbiz)
// ---------------------------------------------------------------------
Object.assign(PATTERNS, {
  spotlights: { w: 230, h: 160, run(b, t, sp) {
    if (t === 5 || t === 80) shot(b, t === 5 ? b.box.x + 30 : b.box.x + b.box.w - 30, b.box.y + 30, 0, 0, { kind: 'spot', r: 18, life: 240, upd: o => {
      const a = Math.atan2(b.soul.y - o.y, b.soul.x - o.x), v = 0.9 * sp; o.vx += (Math.cos(a) * v - o.vx) * 0.04; o.vy += (Math.sin(a) * v - o.vy) * 0.04; } });
    if (t % 50 === 30) PATTERNS.sparkFan.run(b, 10, sp * 0.8);
  } },
  confetti: { w: 220, h: 150, run(b, t, sp) {
    if (t % 5 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 1.6 * sp, { kind: 'confetti', r: 4, c: Math.floor(Math.random() * 4), ph: Math.random() * 6, upd: o => { o.x += Math.sin(o.age / 8 + o.ph) * 1.2; } });
  } },
  kickline: { w: 230, h: 150, run(b, t, sp) {
    if (t % 48 === 6) { const L = Math.floor(t / 48) % 2 === 0, gap = Math.floor(Math.random() * 4);
      for (let i = 0; i < 5; i++) if (i !== gap) shot(b, L ? b.box.x - 14 : b.box.x + b.box.w + 14, b.box.y + 15 + i * (b.box.h - 30) / 4, (L ? 2.3 : -2.3) * sp, 0, { kind: 'leg', r: 9, flip: !L }); }
  } },
  micSwing: { w: 230, h: 160, run(b, t, sp) {
    if (t === 2) for (const side of [0, 1]) shot(b, 0, 0, 0, 0, { kind: 'mic', r: 9, life: 260, side, upd: o => {
      const px = b.box.x + b.box.w / 2, py = b.box.y - 40, ang = Math.sin(o.age / 30 * sp + o.side * Math.PI) * 1.1, L = 150;
      o.x = px + Math.sin(ang) * L; o.y = py + Math.cos(ang) * L; o.vx = 0; o.vy = 0; o.px = px; o.py = py; } });
    if (t % 60 === 40) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 2 * sp, { kind: 'confetti', r: 4, c: 1, ph: 0 });
  } },
  starBurst: { w: 220, h: 160, run(b, t, sp) {
    if (t % 55 === 5) { const x = b.box.x + 30 + Math.random() * (b.box.w - 60), y = b.box.y + 30 + Math.random() * (b.box.h - 60);
      shot(b, x, y, 0, 0, { kind: 'starwarn', harmless: true, life: 30, upd: o => { if (o.age === 28) for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; shot(b, o.x, o.y, Math.cos(a) * 2.3 * sp, Math.sin(a) * 2.3 * sp, { kind: 'spark', r: 4 }); } } }); }
  } },
  ratingsChart: { w: 240, h: 150, run(b, t, sp) {
    if (t % 45 === 5) { const col = Math.floor(Math.random() * 6), cw = b.box.w / 6, h = 40 + Math.random() * 70;
      for (let y = 0; y < h; y += 12) shot(b, b.box.x + cw * (col + 0.5), b.box.y + b.box.h + 8 + y, 0, -1.2 * sp, { kind: 'bar', r: 7, life: 140, stop: b.box.y + b.box.h - h + y, upd: o => { if (o.y < o.stop) { o.y = o.stop; o.vy = 0; } } }); }
    if (t % 30 === 20) shot(b, b.box.x - 10, b.box.y + 14 + Math.random() * (b.box.h - 28), 2.4 * sp, 0, { kind: 'spark', r: 4 });
  } },
  grandFinale: { w: 240, h: 160, run(b, t, sp) {
    PATTERNS.confetti.run(b, t + 2, sp * 0.8);
    if (t % 70 === 10) PATTERNS.kickline.run(b, 6, sp);
    if (t === 5) PATTERNS.spotlights.run(b, 5, sp);
  } },
  calmCalls: { w: 200, h: 140, run(b, t) {
    if (t % 30 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 0.7, { kind: 'confetti', r: 4, c: Math.floor(Math.random() * 4), ph: 0, harmless: true });
  } },
});
function drawFinaleBullet(o) {
  switch (o.kind) {
    case 'spot': {
      const g = ctx.createRadialGradient(o.x, o.y, 2, o.x, o.y, o.r + 6);
      g.addColorStop(0, 'rgba(255,250,210,0.95)'); g.addColorStop(0.7, 'rgba(255,240,160,0.6)'); g.addColorStop(1, 'rgba(255,240,160,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o.x, o.y, o.r + 6, 0, 7); ctx.fill(); return true; }
    case 'confetti': ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.age / 6); ctx.fillStyle = o.harmless ? ['#ff6a8a', '#7ad0ff', '#ffd84a', '#8aff8a'][o.c] + '88' : ['#ff6a8a', '#7ad0ff', '#ffd84a', '#8aff8a'][o.c]; ctx.fillRect(-4, -2, 8, 4); ctx.restore(); return true;
    case 'leg': {
      ctx.save(); ctx.translate(o.x, o.y); if (o.flip) ctx.scale(-1, 1); ctx.rotate(Math.sin(o.age / 4) * 0.5);
      ctx.fillStyle = '#2a2a34'; ctx.fillRect(-14, -3, 18, 6); ctx.fillStyle = '#c03040'; ctx.fillRect(4, -5, 8, 10); ctx.fillStyle = '#fff'; ctx.fillRect(-16, -4, 4, 8);
      ctx.restore(); return true; }
    case 'mic':
      ctx.strokeStyle = '#3a3a44'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(o.px, o.py); ctx.lineTo(o.x, o.y); ctx.stroke();
      ctx.fillStyle = '#5a5a64'; ctx.fillRect(o.x - 3, o.y - 14, 6, 12);
      ctx.fillStyle = '#c8ccd4'; ctx.beginPath(); ctx.arc(o.x, o.y, 9, 0, 7); ctx.fill();
      ctx.fillStyle = '#8a8e96'; for (let i = -1; i <= 1; i++) ctx.fillRect(o.x - 6, o.y + i * 4 - 1, 12, 1); return true;
    case 'starwarn': {
      const k = o.age / 30; ctx.strokeStyle = `rgba(255,216,74,${0.3 + 0.5 * k})`; ctx.lineWidth = 2;
      ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 6 : 14; ctx.lineTo(o.x + Math.cos(a) * r, o.y + Math.sin(a) * r); } ctx.closePath(); ctx.stroke(); return true; }
    case 'bar': ctx.fillStyle = '#ff6a8a'; ctx.fillRect(o.x - 12, o.y - 6, 24, 12); ctx.fillStyle = '#ffb0c0'; ctx.fillRect(o.x - 12, o.y - 6, 24, 2); return true;
  }
  return false;
}

// ---------------------------------------------------------------------
//  OVERWORLD DRAWING
// ---------------------------------------------------------------------
function drawFinaleTile(ch, x, y, th, t) {
  if (ch !== '{' && ch !== '}') return false;
  const px = x * T, py = y * T, d = ch === '}' ? 1 : -1;
  ctx.save(); ctx.beginPath(); ctx.rect(px, py, T, T); ctx.clip();
  ctx.fillStyle = '#2a2a30'; ctx.fillRect(px, py, T, T);
  ctx.fillStyle = '#3a3a44'; const o = ((t * (d > 0 ? 2.2 : 1.6) * d) % 16 + 16) % 16;
  for (let i = -1; i < 3; i++) ctx.fillRect(px + i * 16 + o, py + 2, 8, T - 4);
  ctx.fillStyle = d > 0 ? '#ffd84a' : '#ff6a4a';
  const cx = px + 16, cy = py + 16; ctx.beginPath(); ctx.moveTo(cx + d * 6, cy); ctx.lineTo(cx - d * 4, cy - 6); ctx.lineTo(cx - d * 4, cy + 6); ctx.fill();
  ctx.restore();
  return true;
}
function drawChef(px, py, t, s = 1) {
  ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
  const fl = Math.sin(t / 5) * 2;
  ctx.fillStyle = '#ff7a20'; ctx.beginPath(); ctx.moveTo(6, 30); ctx.quadraticCurveTo(2, 12, 10 + fl, 4); ctx.quadraticCurveTo(14, 14, 18, 2 - fl); ctx.quadraticCurveTo(22, 14, 26, 8 + fl); ctx.quadraticCurveTo(30, 20, 26, 30); ctx.fill();
  ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.ellipse(16, 22, 7, 8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.fillRect(8, -6, 16, 8); ctx.beginPath(); ctx.arc(10, -6, 5, 0, 7); ctx.arc(16, -9, 6, 0, 7); ctx.arc(22, -6, 5, 0, 7); ctx.fill();
  ctx.fillStyle = '#2a0a00'; ctx.fillRect(12, 18, 2, 3); ctx.fillRect(18, 18, 2, 3); ctx.fillRect(13, 24, 6, 2);
  ctx.restore();
}
function drawFinaleNPC(o, px, py, t) {
  switch (o.kind) {
    case 'chef':
      drawChef(px, py - 4, t);
      ctx.fillStyle = '#7a5434'; ctx.fillRect(px - 14, py + 18, 60, 14); ctx.fillStyle = '#5e3f26'; ctx.fillRect(px - 14, py + 18, 60, 3);
      ctx.fillStyle = '#c8803a'; ctx.fillRect(px - 8, py + 12, 9, 6); ctx.fillStyle = '#ffd84a'; ctx.fillRect(px + 32, py + 12, 6, 6);
      return true;
    case 'bellhop': {
      const bob = Math.round(Math.sin(t / 10));
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px + 7, py + 28, 18, 4);
      ctx.fillStyle = '#8a1a2a'; ctx.fillRect(px + 9, py + 12 + bob, 14, 16); ctx.fillStyle = '#c8a040'; ctx.fillRect(px + 15, py + 14 + bob, 2, 2); ctx.fillRect(px + 15, py + 19 + bob, 2, 2);
      ctx.fillStyle = '#2a2a33'; ctx.fillRect(px + 10, py + bob, 12, 12); ctx.fillStyle = '#ffcf5a'; ctx.fillRect(px + 12, py + 2 + bob, 8, 8); // lantern head
      ctx.fillStyle = '#2a1a0a'; ctx.fillRect(px + 13, py + 5 + bob, 2, 2); ctx.fillRect(px + 17, py + 5 + bob, 2, 2);
      ctx.fillStyle = '#8a1a2a'; ctx.fillRect(px + 9, py - 4 + bob, 14, 4); ctx.fillStyle = '#c8a040'; ctx.fillRect(px + 9, py - 1 + bob, 14, 1);
      return true; }
  }
  return false;
}
function drawFinaleFurn(o, px, py, t) {
  switch (o.kind) {
    case 'fountain':
      ctx.fillStyle = '#5a5a64'; ctx.fillRect(px - 4, py + 14, 72, 18); ctx.fillStyle = '#4a8ac8'; ctx.fillRect(px, py + 16, 64, 10);
      ctx.fillStyle = '#c8a040'; ctx.fillRect(px + 30, py - 2, 4, 18);
      drawMarquee(px + 16, py - 22, t);
      for (let i = 0; i < 6; i++) { const k = ((t + i * 8) % 48) / 48; ctx.fillStyle = `rgba(150,210,255,${1 - k})`; ctx.fillRect(px + 32 + (i % 2 ? 1 : -1) * k * 22, py - 8 + k * k * 30 - k * 10, 2, 3); }
      return true;
    case 'table':
      ctx.fillStyle = '#e8e0d0'; ctx.fillRect(px - 2, py + 8, 36, 12); ctx.fillStyle = '#c8c0b0'; ctx.fillRect(px - 2, py + 18, 36, 3);
      ctx.fillStyle = '#5e3f26'; ctx.fillRect(px + 14, py + 20, 4, 10); ctx.fillStyle = '#ffcf5a'; ctx.fillRect(px + 13, py, 6, 8);
      return true;
    case 'mirror':
      ctx.fillStyle = '#5e3f26'; ctx.fillRect(px + 2, py - 8, 28, 34); ctx.fillStyle = '#8ab0c8'; ctx.fillRect(px + 6, py - 4, 20, 26);
      for (let i = 0; i < 6; i++) { ctx.fillStyle = (t + i * 10) % 60 < 40 ? '#fff6c0' : '#c8b070'; ctx.fillRect(px + 2 + (i % 2) * 26, py - 6 + Math.floor(i / 2) * 12, 3, 3); }
      ctx.fillStyle = '#f4f0e8'; ctx.fillRect(px + 18, py + 12, 7, 7);
      return true;
    case 'rack':
      ctx.fillStyle = '#9aa0aa'; ctx.fillRect(px, py - 4, 32, 2); ctx.fillRect(px, py - 4, 2, 34); ctx.fillRect(px + 30, py - 4, 2, 34);
      for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#8a1a2a', '#a01a30', '#c01a38', '#6a0a1a'][i]; ctx.fillRect(px + 3 + i * 7, py - 2, 6, 24 + (i % 2) * 4); }
      return true;
    case 'blueprint':
      ctx.fillStyle = '#2a4a8a'; ctx.fillRect(px - 2, py - 6, 36, 28); ctx.strokeStyle = '#c8dcff'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(px + 16, py + 8, 8, 0, 7); ctx.moveTo(px + 2, py + 18); ctx.lineTo(px + 30, py + 18); ctx.stroke();
      ctx.fillStyle = '#ffd84a'; ctx.fillRect(px + 26, py - 4, 4, 4);
      return true;
  }
  return false;
}
function drawFinaleOverlay() {
  if (G.room !== 'grandstage') return;
  const f = G.flags, n = f.nova ? 5 : 3;
  for (let i = 0; i < n; i++) {
    const sx = 100 + i * (440 / (n - 1)) + Math.sin(frame / 25 + i * 2) * 50;
    ctx.fillStyle = ['rgba(255,120,160,0.12)', 'rgba(120,200,255,0.12)', 'rgba(255,230,120,0.14)', 'rgba(160,255,160,0.1)', 'rgba(255,160,90,0.12)'][i];
    ctx.beginPath(); ctx.moveTo(sx, 50); ctx.lineTo(sx - 70, H); ctx.lineTo(sx + 70, H); ctx.fill();
  }
  if (f.nova) { const m = findK('marquee'); if (m) { const g = ctx.createRadialGradient(oX(m) + 16, oY(m), 4, oX(m) + 16, oY(m), 90); g.addColorStop(0, 'rgba(255,250,210,0.5)'); g.addColorStop(1, 'rgba(255,250,210,0)'); ctx.fillStyle = g; ctx.fillRect(oX(m) - 80, oY(m) - 90, 192, 180); } }
}
