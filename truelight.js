"use strict";
// =====================================================================
//  LANTERNFALL — TRUE PACIFIST: The Undervault
//  Unlocked by a pacifist run where you also had dinner with Quill.
//  After everyone relights the Great Lantern, something stirs beneath it.
//  The Great Lantern was never just dimming. It was holding something
//  down: THE UNLIT, the hungry dark that has been eating the Hollowdeep's
//  lights since the Great Dimming. It doesn't hate anyone. It's cold.
//  You fight it in the dark, with only your own light to see by,
//  and Wick fights at your side.
//  Loaded after endgame.js. trueInit() is called from index.html.
// =====================================================================
const TRUE_ROOMS = {
  vault1: {
    name: 'The Undervault', song: 'vault', theme: 'vault', left: null, right: 'vault2', entryY: 7, dark: 120,
    map: [
      "####################",
      "####################",
      "####################",
      "##................##",
      "#..................#",
      "#...................",
      "#...................",
      "#...................",
      "#...................",
      "#...................",
      "#..................#",
      "##................##",
      "####################",
      "####################",
      "####################"],
    objects: [
      { type: 'furn', kind: 'vstairs', x: 1, y: 7, onTalk: () => vaultTravel('throne', 10 * T, 9 * T + 20), text: [] },
      { type: 'furn', kind: 'journal', x: 5, y: 3, text: ['* (A dusty journal. Two kinds of handwriting: one careful, one very loopy.)',
        '"It came up from below the year the lanterns started going out. It doesn\'t attack. It just... gets close. And the light goes away."'] },
      { type: 'furn', kind: 'journal', x: 10, y: 3, text: ['"We tried everything. Fire. Walls. Spells. Nothing works. It is always so, so cold."',
        '"Pell says we should try talking to it. I said you can\'t talk to the dark. I wish I had listened."'] },
      { type: 'furn', kind: 'journal', x: 15, y: 3, text: ['"We built the Great Lantern on top of the vault. Its light holds the dark down here."',
        '"It will hold for a long time. But the dark is patient, and the Great Lantern gets a little dimmer every year."', '"...We never told anyone. Forgive us."'] },
      { type: 'save', x: 9, y: 10 },
    ]
  },
  vault2: {
    name: 'The Faded Hall', song: 'vault', theme: 'vault', left: 'vault1', right: 'vault3', entryY: 7, dark: 110,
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
      { type: 'sign', x: 2, y: 4, text: ['(Scratched into the wall:) "the faded live here. lanterns that went out but didn\'t stop."', '"be kind to them. they don\'t remember their names."'] },
    ]
  },
  vault3: {
    name: 'The Old Generators', song: 'vault', theme: 'vault', left: 'vault2', right: 'vaultcore', entryY: 7, dark: 100,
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
      { type: 'sign', x: 3, y: 3, text: ['"EMERGENCY LANTERNS. Light all three to open the deep door."', '(Someone has added: "please don\'t. -H")'] },
      { type: 'furn', kind: 'vlamp', x: 5, y: 3, id: 0 },
      { type: 'furn', kind: 'vlamp', x: 10, y: 11, id: 1 },
      { type: 'furn', kind: 'vlamp', x: 14, y: 3, id: 2 },
    ]
  },
  vaultcore: {
    name: 'The Deep', song: null, theme: 'vault', left: 'vault3', right: null, entryY: 7, dark: 140,
    map: [
      "####################",
      "####################",
      "####################",
      "####################",
      "##................##",
      "...................#",
      "...................#",
      "...................#",
      "...................#",
      "...................#",
      "##................##",
      "####################",
      "####################",
      "####################",
      "####################"],
    objects: []
  },
};
Object.assign(STORY_ROOMS, TRUE_ROOMS);
Object.assign(SNOW_ITEMS, {
  'Shared Light': { desc: 'A little bit of everyone\'s light, in a jar. Heals 50 HP.', use: 'You open the jar. It smells like cocoa and candle smoke and the sea. Recovered 50 HP!', heal: 50 },
});
const TRUE_SONGS = {
  vault: { bpm: 64, wave: 'triangle', legato: 3.5, bass: [36, 37, 36, 34],
    lead: [60,0,0,0,63,0,0,0, 62,0,0,0,0,0,0,0, 60,0,0,0,58,0,0,0, 55,0,0,0,0,0,0,0] },
  unlit: { bpm: 120, wave: 'triangle', legato: 1.6, bass: [38, 38, 41, 41, 34, 34, 36, 36], bassEvery: 2, arp: true,
    lead: [74,0,0,77,0,0,81,0, 79,0,77,0,74,0,0,0, 72,0,0,74,0,0,77,0, 76,0,0,0,0,0,0,0,
           74,0,77,81,0,84,0,81, 79,0,77,0,76,0,74,0, 77,0,76,74,0,72,0,69, 74,0,0,0,0,0,0,0] },
  truelight: { bpm: 92, wave: 'triangle', legato: 2.2, bass: [41, 45, 48, 43, 41, 45, 43, 48], arp: true,
    lead: [77,0,81,0,84,0,88,86, 84,0,81,0,79,0,0,0, 77,0,81,0,84,0,86,84, 81,0,0,0,0,0,0,0,
           81,0,84,0,89,0,88,86, 84,0,81,0,84,0,86,0, 88,0,86,84,81,0,79,81, 77,0,0,0,0,0,0,0] },
};
function trueInit() {
  Object.assign(SONGS, TRUE_SONGS);
  THEMES.vault = { floor: '#1a1e2a', floor2: '#1e2230', wall: '#08080e', wallHi: '#14141e' };
  ROOM_ORDER.push('vault1', 'vault2', 'vault3', 'vaultcore');
}
const trueReady = () => G.flags.dinnerDone && endRoute() === 'pacifist';
function vaultTravel(id, x, y) { Audio2.whoosh(); startFade(() => enterRoom(id, x, y)); }

// ---------------------------------------------------------------------
//  The tremor under the Great Lantern (runs instead of the pacifist ending)
// ---------------------------------------------------------------------
function trueIntro() {
  const f = G.flags; f.trueStarted = true; cutLock = true;
  Audio2.stop(); Audio2.boom(); shake = 14; f.lanternFlicker = 90;
  convo([
    ['Quill', ['* W-wait! Everyone stop! My readings just went crazy!', '* Something under the Great Lantern just... MOVED.']],
    ['Dozy', ['* uh. that\'s not good.']],
    ['Hollin', ['* ...No. Not now. Not after all of this.']],
    ['Pell', ['* Hollin. It\'s time to tell them.']],
    ['Hollin', ['* There is a vault beneath the Great Lantern. Pell and I sealed it, long ago.', '* Something lives down there. Something that eats light.',
      '* The Great Lantern was never just dimming. It has been holding that thing down, all this time.', '* And now that it burns so brightly... I think it woke up.']],
    ['Wick', ['* Hee hee... I know the way down. I used to hide there, when I was little.', '* It\'s really, really cold.', '* ...I\'ll come with you, friend. For real this time.']],
    ['Talon', ['* AND WE WILL BE RIGHT HERE! GUARDING THE STAIRS! VERY BRAVELY!']],
    ['Quill', ['* T-take this! I put a little of everyone\'s light in a jar!']]], () => {
    if (G.items.length < 8) G.items.push('Shared Light');
    say(['* (You got the Shared Light.)', '* (A stairway has opened behind the Great Lantern.)'], { onDone: () => { addVaultStairs(); cutLock = false; } });
  });
}
function addVaultStairs() { if (!objs.some(o => o.kind === 'vstairs')) objs.push({ type: 'furn', kind: 'vstairs', x: 10, y: 4, onTalk: () => vaultTravel('vault1', 2 * T + 16, 7 * T + 20) }); }

// ---------------------------------------------------------------------
//  room entry / per-frame
// ---------------------------------------------------------------------
function trueEnter(id) {
  const f = G.flags;
  if (id === 'throne' && f.trueStarted && !f.trueDone) {
    addVaultStairs();
    friendList().forEach((p, i) => objs.push({ type: 'npc', kind: p.kind, name: p.id, x: 3 + i * 2, y: 10, talk: [[p.id === 'Talon' ? '* HOO-HAH! THE STAIRS ARE VERY SAFE! I HAVE BEEN GUARDING THEM FOR AGES!' : p.id === 'Dozy' ? '* be careful down there, kid.' : '* We\'re right here. Go on.']] }));
    if (!objs.some(o => o.kind === 'hollin')) objs.push({ type: 'npc', kind: 'hollin', name: 'Hollin', x: 13, y: 6, voice: 180, talk: [['* Be careful, child. And... thank you.']] });
  }
  if (id.startsWith('vault') && !f.trueDone) {
    if (id === 'vault1') objs.push({ type: 'npc', kind: 'wick', name: 'Wick', x: 4, y: 8, face: 'smile', talk: [['* Hee hee. It\'s so dark down here.', '* I used to come here when I wanted to feel like I wasn\'t the coldest thing in the world.'], ['* Read the journals. Pell\'s handwriting is the loopy one.']] });
    if (id === 'vault3') for (const o of objs) if (o.kind === 'vlamp') { o.lit = !!(f.vlamps && f.vlamps[o.id]); o.onTalk = () => lightVLamp(o); }
    if (id === 'vault3' && !vlampsDone()) for (let y = 5; y <= 9; y++) objs.push({ type: 'furn', kind: 'vbar', x: 19, y, text: ['* (A wall of cold, black mist. It won\'t let you through.)'] });
    if (id === 'vaultcore') Audio2.stop();
  }
}
function trueStep() {
  const f = G.flags, id = G.room;
  if (id === 'vault1' && !f.v1_intro && G.x > 3 * T) { f.v1_intro = true; say(['* (Your light is the only light down here.)', '* (Somewhere far ahead, something breathes in.)'], { voice: 200 }); return true; }
  if (id === 'vault2' && !f.faded1 && G.x > 6 * T) { f.faded1 = true; walkAnim = 0; say(['* (Something shuffles out of the dark.)'], { voice: 200, onDone: () => startEncounter('faded') }); return true; }
  if (id === 'vault2' && !f.faded2 && G.x > 13 * T) { f.faded2 = true; walkAnim = 0; say(['* (Something hums in the dark. It sounds like a lullaby with half the notes missing.)'], { voice: 200, onDone: () => startEncounter('hushling') }); return true; }
  if (id === 'vaultcore' && !f.unlitDone && !f.unlitScene && G.x > 6 * T) { unlitScene(); return true; }
  return false;
}
const vlampsDone = () => G.flags.vlamps && G.flags.vlamps.filter(Boolean).length >= 3;
function lightVLamp(o) {
  const f = G.flags; f.vlamps = f.vlamps || [false, false, false];
  if (o.lit) return say(['* (The old lantern burns steadily.)']);
  o.lit = true; f.vlamps[o.id] = true; Audio2.click();
  const n = f.vlamps.filter(Boolean).length;
  if (n < 3) return say([`* (You light the old lantern. ${n} of 3.)`, n === 2 ? '* (The black mist by the door shudders.)' : '* (The dark around it pulls back, just a little.)']);
  Audio2.gate();
  objs = objs.filter(x => x.kind !== 'vbar');
  say(['* (You light the last lantern.)', '* (The black mist by the door pulls apart.)', '* (From the deep, a voice that is mostly silence says: "...WARM?")'], { voice: 200 });
}

// ---------------------------------------------------------------------
//  THE UNLIT
// ---------------------------------------------------------------------
function unlitScene() {
  const f = G.flags; f.unlitScene = true; cutLock = true; walkAnim = 0; G.dir = 'right';
  const w = { type: 'npc', kind: 'wick', name: 'Wick', x: 4, y: 8, face: 'shock', talk: [['* ...']] }; objs.push(w);
  f.unlitShow = 0;
  const grow = () => { f.unlitShow = Math.min(1, (f.unlitShow || 0) + 0.02); if (f.unlitShow < 1) after(1, grow); };
  grow();
  unlitSay(['* ...', '* LIGHT.', '* SO MUCH LIGHT. ALL AT ONCE. UP ABOVE.', '* I HAVE BEEN SO COLD, FOR SO LONG.',
    '* EVERY LANTERN I TOUCH GOES OUT. I DO NOT MEAN IT. I ONLY WANT TO BE CLOSE TO THEM.', '* YOU ARE VERY BRIGHT, SMALL ONE.', '* PLEASE. LET ME HOLD YOUR LIGHT. JUST FOR A LITTLE WHILE.'], {
    onDone: () => convo([['Wick', ['* Hey. ...I know that feeling.', '* Wanting to feel warm so bad you\'d take everyone\'s light to do it.', '* It doesn\'t work. Trust me. I tried.']],
      ['Wick', ['* Friend? I\'m gonna help you this time. Hee hee. Let\'s show it.']]], () => {
      cutLock = false; startEncounter('unlit', { after: unlitAfter });
    }) });
}
function unlitAfter(res) {
  const f = G.flags; f.unlitDone = true; cutLock = true;
  if (res === 'killed') {
    f.unlitGone = true;
    return say(['* (The dark comes apart like smoke.)', '* (It doesn\'t make a sound.)', '* (Without it, the Undervault is very bright... and very empty.)'], { voice: 200, onDone: () => trueFinish() });
  }
  unlitSay(['* ...', '* IT IS WARM.', '* YOU GAVE ME SOME. YOU DID NOT EVEN MAKE ME ASK AGAIN.',
    '* ...I THINK I UNDERSTAND NOW. I DO NOT NEED TO TAKE THE LIGHT.', '* I CAN STAND NEXT TO IT.', '* THE DARK IS WHAT LETS YOU SEE THE STARS, YOU KNOW. I WOULD LIKE TO DO THAT.'], {
    onDone: () => convo([['Wick', ['* Hee hee... look at that. It\'s smiling. I think.']], ['Wick', ['* Come on, friend. Everyone\'s waiting upstairs.']]], () => { f.unlitFriend = true; trueFinish(); }) });
}
function trueFinish() {
  const f = G.flags;
  f.trueDone = true; f.endRoute = f.unlitGone ? 'pacifist' : 'true';
  try { if (!f.unlitGone) localStorage.setItem('lanternfall_true_v1', '1'); } catch (e) {}
  Audio2.stop(); startFade(() => { state = 'ending'; endT = 0; Audio2.play(SONGS[f.endRoute === 'true' ? 'truelight' : 'sunrise']); });
}

// ---- Faded enemies (lanterns that went out but didn't stop) ----
function drawFaded(x, y, t, s, mood) {
  const happy = mood === 'happy', bob = Math.sin(t / 16) * 3 * s;
  ctx.fillStyle = happy ? 'rgba(255,220,140,0.25)' : 'rgba(120,120,160,0.2)'; ctx.beginPath(); ctx.arc(x, y - 40 * s + bob, 34 * s, 0, 7); ctx.fill();
  for (let i = 0; i < 3; i++) { const ox = (i - 1) * 16 * s, oy = Math.sin(t / 10 + i) * 4 * s;
    ctx.fillStyle = '#2a2a33'; ctx.fillRect(x + ox - 8 * s, y - 52 * s + oy + bob + Math.abs(i - 1) * 10 * s, 16 * s, 20 * s);
    ctx.fillStyle = happy ? '#ffcf5a' : '#3a3a4a'; ctx.fillRect(x + ox - 5 * s, y - 49 * s + oy + bob + Math.abs(i - 1) * 10 * s, 10 * s, 13 * s); }
  ctx.fillStyle = '#5a5a6a'; for (let i = 0; i < 5; i++) ctx.fillRect(x - 20 * s + i * 9 * s, y - 28 * s + bob, 3 * s, 22 * s + Math.sin(t / 8 + i) * 4 * s);
  ctx.fillStyle = happy ? '#ffd84a' : '#fff'; ctx.fillRect(x - 6 * s, y - 46 * s + bob, 3 * s, 3 * s); ctx.fillRect(x + 4 * s, y - 46 * s + bob, 3 * s, 3 * s);
}
function drawHushling(x, y, t, s, mood) {
  const happy = mood === 'happy', b = Math.sin(t / 20) * 4 * s;
  ctx.fillStyle = happy ? '#d8c8ff' : '#4a4a66'; ctx.beginPath(); ctx.moveTo(x - 26 * s, y); ctx.quadraticCurveTo(x - 30 * s, y - 50 * s + b, x, y - 60 * s + b); ctx.quadraticCurveTo(x + 30 * s, y - 50 * s + b, x + 26 * s, y); ctx.fill();
  ctx.fillStyle = '#1a1a26'; ctx.beginPath(); ctx.ellipse(x, y - 38 * s + b, 12 * s, 7 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = happy ? '#ffd84a' : '#8a8aaa'; for (let i = 0; i < 4; i++) { const k = ((t + i * 20) % 80) / 80; ctx.fillRect(x + 20 * s + k * 30 * s, y - 50 * s - k * 30 * s, 3 * s, 3 * s); } // little notes
}
Object.assign(ENEMIES, {
  faded: {
    name: 'Faded', hp: 120, atk: 5, def: 1, exp: 0, gold: 0, draw: drawFaded, scale: 2.4,
    intro: '* A Faded stumbles out of the dark!',
    check: '* FADED - ATK 5 DEF 1. Three lanterns that went out at the same time, and held on to each other.',
    acts: {
      'Read Names': b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You read the names scratched on its lanterns, one by one.', b.spareable ? '* The Faded\'s lanterns flicker. It remembers who it is.' : '* One of its lanterns flickers.']; },
      'Share Light': b => { b.mercy += 2; b.spareable = true; b.mood = 'happy';
        return ['* You hold your light up to the Faded\'s lanterns.', '* They light up, one by one. The Faded is warm again.']; },
    },
    flavor: ['* The Faded rattles softly.', '* It smells like old smoke.', '* The Faded is looking for something it lost.'],
    spareFlavor: '* The Faded is glowing gently.', lowFlavor: '* The Faded is falling apart.',
    talk: ['...home?', '...cold...', 'name... name...'], spareTalk: '...thank you.', angryTalk: '...',
    attacks: ['ashFall', 'lanternOrbit'],
  },
  hushling: {
    name: 'Hushling', hp: 110, atk: 5, def: 1, exp: 0, gold: 0, draw: drawHushling, scale: 2.4,
    intro: '* A Hushling hums out of the dark!',
    check: '* HUSHLING - ATK 5 DEF 1. Used to sing lullabies to the lanterns. Forgot the second half.',
    acts: {
      Hum: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You hum along with the Hushling.', b.spareable ? '* Together, you remember the second half of the song.' : '* The Hushling\'s song gets a little longer.']; },
      Listen: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You listen to the Hushling\'s lullaby.', '* It hasn\'t had an audience in a very long time.']; },
    },
    flavor: ['* The Hushling is humming something.', '* The notes drift away into the dark.', '* You almost recognize the tune.'],
    spareFlavor: '* The Hushling is singing the whole song.', lowFlavor: '* The Hushling\'s song is breaking up.',
    talk: ['hmm hmm...', 'la... la...', '...'], spareTalk: '♪', angryTalk: '...',
    attacks: ['featherFall', 'hootRing'],
  },
  unlit: {
    name: 'The Unlit', hp: 999, atk: 6, def: 4, exp: 0, gold: 0, draw: (x, y, t, s, mood) => drawUnlitBattle(x, y, t, mood), scale: 1, boss: true, song: 'unlit',
    intro: '* The Unlit fills the room. Your light is the only thing you can see.',
    check: '* THE UNLIT - ATK 6 DEF 4. The dark beneath the Great Lantern. It isn\'t angry. It\'s cold.',
    acts: {
      Shine: b => { b.light = Math.min(150, (b.light || 55) + 22); b.mercy = (b.mercy || 0) + 1;
        return ['* You let your light shine as bright as it can.', '* You can see a little more of the dark around you.']; },
      'Share Light': b => { b.shared = (b.shared || 0) + 1; b.mercy = (b.mercy || 0) + 2;
        return ['* You hold out your light to the Unlit.', b.shared === 1 ? '* It flinches. Then, very slowly, it leans closer.' : b.shared === 2 ? '* A tiny spark appears in the dark. The Unlit doesn\'t know what to do with it.' : '* The spark grows. The Unlit holds it like it\'s made of glass.']; },
      'Ask Wick': b => { G.hp = Math.min(G.maxhp, G.hp + 10); b.light = Math.min(150, (b.light || 55) + 10);
        return ['* WICK: "Hee hee! I got you, friend!"', '* Wick burns brighter at your side. You recovered 10 HP.']; },
    },
    flavor: ['* The dark is very quiet.', '* You can hear the Unlit breathing.', '* Wick is right beside you. He\'s shaking, but he isn\'t leaving.', '* Somewhere above, your friends are waiting.'],
    spareFlavor: '* The Unlit is holding a little light.', lowFlavor: '* The Unlit is fraying at the edges.',
    talk: ['...'], turnLines: ['...'], spareTalk: '...WARM.', angryTalk: '...',
    patternFor: unlitPattern, overlay: drawBattleDark,
    attacks: ['shadowHands'],
  },
});
function unlitPattern(b) {
  if (b.light === undefined) b.light = 55;
  const m = b.mercy || 0, s = b.shared || 0;
  if (s >= 3 && b.turn >= 8) { b.spareable = true; b.talkText = 'IT IS... WARM. IS THIS WHAT YOU FEEL? ALL THE TIME?'; return 'unlitCalm'; }
  const voices = friendList().map(p => p.id);
  b.talkText = ['LET ME HOLD IT. JUST FOR A MOMENT.', 'WHY DOES THE LIGHT RUN FROM ME?', 'EVERY LANTERN I TOUCH GOES OUT. EVERY ONE.',
    'I DO NOT WANT TO BE THE DARK. I WAS NEVER ASKED.', 'THE CANDLE IS WITH YOU. THE CANDLE WAS COLD TOO, ONCE.', 'YOU ARE NOT RUNNING. WHY ARE YOU NOT RUNNING?',
    'I CAN HEAR THEM. UP ABOVE. THEY ARE CALLING YOUR NAME.', 'SO MANY VOICES. SO WARM.'][Math.min(b.turn - 1, 7)];
  if (b.turn >= 7 && voices.length) b.talkText = `(${voices[(b.turn - 7) % voices.length].toUpperCase()}'S VOICE, FROM FAR ABOVE: "${G.name.toUpperCase()}! HOLD ON!")`;
  if (m >= 6 && s < 3) b.talkText += ' ...YOU KEEP HOLDING IT OUT.';
  return ['shadowHands', 'voidOrbs', 'eyeRows', 'unlitSpiral', 'voidOrbs', 'shadowHands', 'eyeRows', 'unlitFinal'][(b.turn - 1) % 8];
}
function drawUnlitBattle(x, y, t, mood) {
  const warm = B && (B.shared || 0), spare = B && B.spareable;
  drawUnlit(x, y - 120, 1, t);
  if (warm) { const r = 8 + warm * 7 + Math.sin(t / 8) * 2, g = ctx.createRadialGradient(x, y - 60, 1, x, y - 60, r * 2.5); g.addColorStop(0, 'rgba(255,230,150,0.95)'); g.addColorStop(1, 'rgba(255,200,90,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - 60 - r * 3, r * 6, r * 6); }
  if (spare) { ctx.fillStyle = 'rgba(255,220,140,0.12)'; ctx.fillRect(0, 0, W, 240); }
  // Wick, beside you
  drawWick(70, 215, 2.2, 'smile', t);
}
// only the light around your flame shows what's in the box
function drawBattleDark(b) {
  if (b.phase !== 'dodge' && b.phase !== 'talk') return;
  const r = (b.light || 55) + Math.sin(frame / 10) * 3, bx = b.box;
  ctx.save(); ctx.beginPath(); ctx.rect(bx.x + 4, bx.y + 4, bx.w - 8, bx.h - 8); ctx.clip();
  ctx.fillStyle = 'rgba(4,2,10,0.96)'; ctx.beginPath(); ctx.rect(bx.x, bx.y, bx.w, bx.h); ctx.arc(b.soul.x, b.soul.y, r, 0, Math.PI * 2, true); ctx.fill('evenodd');
  const g = ctx.createRadialGradient(b.soul.x, b.soul.y, r * 0.6, b.soul.x, b.soul.y, r); g.addColorStop(0, 'rgba(4,2,10,0)'); g.addColorStop(1, 'rgba(4,2,10,0.9)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.soul.x, b.soul.y, r, 0, 7); ctx.fill();
  ctx.restore();
}
Object.assign(PATTERNS, {
  shadowHands: { w: 230, h: 160, run(b, t, sp) {
    if (t % 30 === 5) { const x = b.box.x + 15 + Math.random() * (b.box.w - 30); shot(b, x, b.box.y + b.box.h + 16, 0, -2.4 * sp, { kind: 'hand', r: 9, life: 120, upd: o => { if (o.age === 40) o.vy = 1.8; } }); }
  } },
  voidOrbs: { w: 230, h: 160, run(b, t, sp) {
    if (t % 40 === 10) { const a = Math.random() * Math.PI * 2, cx = b.box.x + b.box.w / 2, cy = b.box.y + b.box.h / 2;
      shot(b, cx + Math.cos(a) * 120, cy + Math.sin(a) * 90, 0, 0, { kind: 'void', r: 10, life: 200, upd: o => { const d = Math.atan2(b.soul.y - o.y, b.soul.x - o.x); o.vx += (Math.cos(d) * 1.4 * sp - o.vx) * 0.03; o.vy += (Math.sin(d) * 1.4 * sp - o.vy) * 0.03; } }); }
  } },
  eyeRows: { w: 230, h: 160, run(b, t, sp) {
    if (t % 36 === 4) { const y = b.box.y + 14 + Math.random() * (b.box.h - 28);
      shot(b, b.box.x + b.box.w / 2, y, 0, 0, { kind: 'rwarn', harmless: true, life: 28, upd: o => { if (o.age === 26) for (let i = 0; i < 4; i++) shot(b, b.box.x - 10 - i * 22, o.y, 5 * sp, 0, { kind: 'void', r: 7 }); } }); }
  } },
  unlitSpiral: { w: 220, h: 170, run(b, t, sp) {
    if (t % 6 === 0) { const cx = b.box.x + b.box.w / 2, cy = b.box.y + b.box.h / 2, a = t / 18; shot(b, cx, cy, Math.cos(a) * 1.7 * sp, Math.sin(a) * 1.7 * sp, { kind: 'void', r: 5 }); }
  } },
  unlitFinal: { w: 240, h: 170, run(b, t, sp) { PATTERNS.shadowHands.run(b, t, sp * 0.9); if (t % 40 === 10) PATTERNS.voidOrbs.run(b, 10, sp * 0.9); if (t % 9 === 0) PATTERNS.unlitSpiral.run(b, t - (t % 6), sp * 0.7); } },
  unlitCalm: { w: 200, h: 140, run(b, t) { if (t % 20 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y + b.box.h + 6, 0, -0.8, { kind: 'mote', r: 3, harmless: true }); } },
});
function drawTrueBullet(o) {
  switch (o.kind) {
    case 'hand': {
      ctx.fillStyle = '#5a3a8a';
      ctx.fillRect(o.x - 6, o.y, 12, 30); ctx.fillRect(o.x - 9, o.y - 8, 18, 10);
      for (let i = 0; i < 4; i++) ctx.fillRect(o.x - 9 + i * 5, o.y - 16 + Math.abs(i - 1.5) * 2, 3, 9);
      return true; }
    case 'void': ctx.fillStyle = '#6a4aaa'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(o.x - 1, o.y - 1, 2, 2); return true;
    case 'mote': ctx.fillStyle = 'rgba(255,230,150,0.8)'; ctx.fillRect(o.x - 2, o.y - 2, 4, 4); return true;
  }
  return false;
}

// ---------------------------------------------------------------------
//  OVERWORLD DRAWING
// ---------------------------------------------------------------------
function drawTrueFurn(o, px, py, t) {
  switch (o.kind) {
    case 'vstairs':
      ctx.fillStyle = '#0a0a10'; ctx.fillRect(px, py, 32, 32);
      for (let i = 0; i < 4; i++) { ctx.fillStyle = `rgb(${60 - i * 12},${50 - i * 10},${40 - i * 8})`; ctx.fillRect(px + i * 3, py + i * 8, 32 - i * 6, 6); }
      if (t % 60 < 40) { ctx.fillStyle = '#ffd84a'; ctx.font = '8px ' + FONT; ctx.textBaseline = 'top'; ctx.fillText('Z', px + 13, py - 10); }
      return true;
    case 'vlamp': {
      ctx.fillStyle = '#3a3a48'; ctx.fillRect(px + 14, py + 10, 4, 20); ctx.fillRect(px + 8, py + 28, 16, 4);
      ctx.fillStyle = '#2a2a33'; ctx.fillRect(px + 7, py - 6, 18, 18);
      ctx.fillStyle = o.lit ? ((t >> 3) % 2 ? '#ffd88a' : '#ffcf5a') : '#14141c'; ctx.fillRect(px + 10, py - 3, 12, 12);
      if (o.lit) { const g = ctx.createRadialGradient(px + 16, py + 3, 2, px + 16, py + 3, 60); g.addColorStop(0, 'rgba(255,220,130,0.35)'); g.addColorStop(1, 'rgba(255,220,130,0)'); ctx.fillStyle = g; ctx.fillRect(px - 44, py - 57, 120, 120); }
      return true; }
    case 'vbar': {
      for (let i = 0; i < 6; i++) { const k = (t / 40 + i / 6) % 1; ctx.fillStyle = `rgba(20,10,30,${0.8 - k * 0.5})`; ctx.beginPath(); ctx.arc(px + 16 + Math.sin(t / 15 + i) * 6, py + 32 - k * 32, 12, 0, 7); ctx.fill(); }
      return true; }
  }
  return false;
}
// lit generator lanterns push back the darkness too
function trueDarkHoles() {
  if (!room || !room.dark) return;
  for (const o of objs) if (o.kind === 'vlamp' && o.lit) holeAt(o.x * T + 16, o.y * T + 4, 90);
}
function drawTrueOverlay() {
  if (G.room === 'vaultcore' && G.flags.unlitScene && !G.flags.unlitDone && state === 'overworld') drawUnlit(W / 2 + 120, 200, G.flags.unlitShow || 0, frame);
  if (G.room === 'throne' && G.flags.lanternFlicker > 0) { G.flags.lanternFlicker--; if (G.flags.lanternFlicker % 20 < 10) { ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, W, H); } }
}
