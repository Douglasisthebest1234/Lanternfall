"use strict";
// =====================================================================
//  LANTERNFALL — The End: Hollin's Lodge, the Hall of Embers, the Great Lantern
//  HOLLIN: the old elk king who keeps the Great Lantern. Candles in his
//          antlers. Decreed that a human light would rekindle it. Tired.
//  DOZY:   judges you in the Hall of Embers. On a genocide run, he fights.
//  WICK:   the Great Lantern's last spark. Hollin and Pell lit him to keep
//          the lantern company. He can't feel warmth, so he wants ALL of it.
//  Endings: PACIFIST (no kills), NEUTRAL, GENOCIDE (10+ kills or 3+ bosses).
//  Loaded after finale.js. endgameInit() is called from index.html.
// =====================================================================
// Tiles:  I golden pillar (solid)
const END_ROOMS = {
  lodge: {
    name: "Hollin's Lodge", song: 'lodge', theme: 'castle', left: 'bridge', right: 'emberhall', entryY: 7,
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
      { type: 'furn', kind: 'hearth', x: 9, y: 2, text: ['* (A big stone hearth. The fire is very small, and very carefully kept.)'] },
      { type: 'furn', kind: 'none', x: 10, y: 2 },
      { type: 'furn', kind: 'portrait', x: 5, y: 2, text: ['* (A painting: a tall elk with candles in his antlers, a moth holding a bell...)', '* (...and between them, a tiny candle with a big smile.)'] },
      { type: 'furn', kind: 'journal', x: 3, y: 4, text: ['* (A journal, written in careful handwriting.)', '"Day 1. The Great Lantern dimmed again today. Pell says we should be patient. I am trying."',
        '"Day 40. We lit a candle from its last spark, to keep it company. Pell named him Wick. He smiles all the time."'] },
      { type: 'furn', kind: 'journal', x: 16, y: 4, text: ['"Day 200. Wick asked me why the fire doesn\'t feel warm to him. I didn\'t know what to say."',
        '"Day 211. Wick ran away. Pell left soon after. She said I cared more about the lantern than about the people it was for."', '"...She was right."'] },
      { type: 'furn', kind: 'journal', x: 16, y: 10, text: ['"Day 9000. A Surface light could keep the Great Lantern burning for a hundred years."',
        '"So I made a decree. The first human to come here will give theirs."', '"I hope no one ever comes."'] },
      { type: 'furn', kind: 'chair', x: 7, y: 3, text: ['* (A big armchair, worn into the shape of a very tall elk.)'] },
      { type: 'furn', kind: 'chair', x: 12, y: 3, text: ['* (A smaller chair. Dusty. There\'s a bell-shaped dent in the cushion.)'] },
      { type: 'item', x: 3, y: 11, item: 'Royal Tart', flag: 'item_royaltart' },
      { type: 'save', x: 9, y: 11 },
    ]
  },
  emberhall: {
    name: 'Hall of Embers', song: null, theme: 'castle', left: 'lodge', right: 'throne', entryY: 7, golden: true,
    map: [
      "####################",
      "####################",
      "####################",
      "####################",
      "##I...I...I...I...##",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "##I...I...I...I...##",
      "####################",
      "####################",
      "####################",
      "####################"],
    objects: []
  },
  throne: {
    name: 'The Great Lantern', song: null, theme: 'castle', left: 'emberhall', right: 'door', entryY: 7,
    map: [
      "####################",
      "####################",
      "#..................#",
      "#..................#",
      "#..................#",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "#..................#",
      "#..................#",
      "#..................#",
      "####################",
      "####################"],
    objects: [
      { type: 'furn', kind: 'greatlantern', x: 9, y: 2, text: ['* (The Great Lantern. The last of the old lights.)', '* (It flickers, like it\'s trying very hard.)'] },
      { type: 'furn', kind: 'none', x: 10, y: 2 }, { type: 'furn', kind: 'none', x: 9, y: 3 }, { type: 'furn', kind: 'none', x: 10, y: 3 },
      { type: 'furn', kind: 'candles', x: 3, y: 3, text: ['* (A little garden of candles. Each one has a name scratched into it.)'] },
      { type: 'furn', kind: 'candles', x: 16, y: 3, text: ['* (More candles. One of them says "PELL". It\'s the only one that\'s never been lit.)'] },
      { type: 'furn', kind: 'candles', x: 3, y: 11, text: ['* (A candle with a tiny smiley face carved into it. Its wick is burnt black.)'] },
      { type: 'furn', kind: 'candles', x: 16, y: 11, text: ['* (A candle shaped like an owl. It looks sleepy.)'] },
    ]
  },
};
Object.assign(STORY_ROOMS, END_ROOMS);
SPK.Hollin = 180; SPK.Wick = 1100; SPK.Pell = 700;
Object.assign(SNOW_ITEMS, {
  'Royal Tart': { desc: 'A tart from the king\'s kitchen. Moonberry AND saltroot. Heals 40 HP.', use: 'You eat the Royal Tart. It tastes like two people who used to bake together. Recovered 40 HP!', heal: 40 },
});
const END_SONGS = {
  lodge: { bpm: 76, wave: 'triangle', legato: 2.6, bass: [45, 41, 43, 40], arp: true,
    lead: [69,0,72,0,76,0,74,72, 71,0,0,0,69,0,0,0, 67,0,71,0,74,0,72,71, 69,0,0,0,0,0,0,0] },
  embers: { bpm: 60, wave: 'triangle', legato: 4, bass: [38, 41, 36, 40],
    lead: [74,0,0,0,0,0,72,0, 69,0,0,0,0,0,0,0, 67,0,0,0,0,0,69,0, 65,0,0,0,0,0,0,0] },
  hollin: { bpm: 96, legato: 1.3, bass: [38, 38, 41, 41, 36, 36, 40, 40], bassEvery: 2,
    lead: [62,0,65,0,69,0,67,65, 64,0,0,62,64,0,0,0, 62,0,65,0,70,0,69,67, 69,0,0,0,0,0,0,0,
           74,0,72,0,70,0,69,0, 67,0,65,0,64,0,62,0, 65,0,64,62,61,0,64,0, 62,0,0,0,0,0,0,0] },
  dozyboss: { bpm: 150, legato: 0.7, bass: [40, 40, 43, 43, 45, 45, 38, 38], bassEvery: 2, arp: true,
    lead: [64,0,0,67,0,64,71,0, 69,0,67,0,64,0,62,0, 64,0,0,67,0,69,72,0, 71,0,69,0,67,0,0,0] },
  lastflame: { bpm: 176, legato: 0.7, bass: [45, 45, 46, 46, 48, 48, 44, 44], bassEvery: 2, arp: true,
    lead: [81,0,80,81,0,84,0,81, 80,0,77,0,76,0,74,0, 76,0,77,80,0,81,0,84, 83,0,80,0,77,0,0,0,
           81,0,84,88,0,86,84,0, 83,0,80,0,76,0,0,0, 77,0,80,84,0,83,80,77, 81,0,0,0,0,0,0,0] },
  sunrise: { bpm: 84, wave: 'triangle', legato: 2.4, bass: [48, 43, 45, 41], arp: true,
    lead: [72,0,76,0,79,0,84,0, 83,0,79,0,76,0,0,0, 77,0,81,0,84,0,83,81, 79,0,0,0,0,0,0,0,
           76,0,79,0,84,0,88,0, 86,0,84,0,83,0,79,0, 81,0,79,77,76,0,74,0, 72,0,0,0,0,0,0,0] },
};
function endgameInit() {
  Object.assign(SONGS, END_SONGS);
  THEMES.castle = { floor: '#c8b48a', floor2: '#bea880', wall: '#3a2e22', wallHi: '#54442f' };
  SOLID.add('I');
  ROOMS.bridge.right = 'lodge';
  ROOMS.door.left = 'throne';
  const i = ROOM_ORDER.indexOf('door');
  ROOM_ORDER.splice(i, 0, 'lodge', 'emberhall', 'throne');
}

// ---------------------------------------------------------------------
//  ROUTE
// ---------------------------------------------------------------------
const BOSS_FLAGS = ['pellGone', 'talonGone', 'lureGone', 'bobbinGone', 'marqueeGone'];
function endRoute() {
  const k = G.kills || 0, bosses = BOSS_FLAGS.filter(b => G.flags[b]).length;
  if (k === 0) return 'pacifist';
  if (k >= 10 || bosses >= 3) return 'genocide';
  return 'neutral';
}
// everyone who could still come when you call
function friendList() {
  const f = G.flags, L = [];
  if (!f.pellGone) L.push({ id: 'Pell', kind: 'moth', line: '* PELL: "Little one! Hold on! I\'m right here!"' });
  if (!f.talonGone) L.push({ id: 'Talon', kind: 'talon', line: '* TALON: "HOO-HAH! THE GREAT TALON HAS ARRIVED! UNHAND MY FRIEND!"' });
  if (!f.dozyGone) L.push({ id: 'Dozy', kind: 'dozy', line: '* DOZY: "hey, wick. long time no see. ...put the kid down, buddy."' });
  if (!f.lureGone) L.push({ id: 'Lure', kind: 'lure', line: '* LURE: "NOBODY touches my punk! Glim, LIGHT HIM UP!"' });
  L.push({ id: 'Quill', kind: 'mole', line: '* QUILL: "I-I rerouted every lantern in the Forgeworks! TAKE THAT!"' });
  if (f.marqueeDone && !f.marqueeGone) L.push({ id: 'Marquee', kind: 'marquee', line: '* MARQUEE: "DARLING! YOU CALLED! AND I ALWAYS ANSWER MY FANS!"' });
  return L;
}

// ---------------------------------------------------------------------
//  room entry / per-frame
// ---------------------------------------------------------------------
function endEnter(id) {
  const f = G.flags;
  if (id === 'emberhall') {
    Audio2.play(SONGS.embers);
    if (!f.judged && !f.dozyGone) objs.push(owl('dozy', 14, 7, { talk: [['* ...']] }));
  }
  if (id === 'throne') {
    if (!f.hollinDone) { objs.push({ type: 'npc', kind: 'hollin', name: 'Hollin', x: 10, y: 5, voice: 180, talk: [['* ...']] }); Audio2.play(SONGS.lodge); }
    else Audio2.play(f.lanternOut ? null : SONGS.lodge);
    if (f.hollinSpared && f.finalDone) objs.push({ type: 'npc', kind: 'hollin', name: 'Hollin', x: 12, y: 5, voice: 180, talk: [
      f.lanternOut ? ['* ...It\'s dark now.', '* Go, child. There is nothing left for you here.'] : ['* The Great Lantern has never burned so brightly.', '* All this time, I thought it needed one light. It needed all of them.', '* The Great Door is open. Go home, child.']] });
    if (f.wickSpared && f.finalDone) objs.push({ type: 'npc', kind: 'wick', name: 'Wick', x: 7, y: 5, face: 'smile', talk: [['* ...hee hee.', '* It\'s weird. I keep feeling warm. I don\'t know what to do with it.', '* ...Thanks. I guess.']] });
  }
}
function endStep() {
  const f = G.flags, id = G.room;
  if (id === 'emberhall' && !f.judged && !f.dozyGone && G.x > 9 * T) { judgment(); return true; }
  if (id === 'throne' && !f.hollinDone && !f.hollinScene && G.x > 5 * T) { hollinScene(); return true; }
  return false;
}

// ---------------------------------------------------------------------
//  THE HALL OF EMBERS
// ---------------------------------------------------------------------
function dozySay(lines, onDone, extra) { say(lines, Object.assign({ name: 'Dozy', voice: 300, onDone }, extra || {})); }
function judgment() {
  const f = G.flags, route = endRoute(), k = G.kills || 0;
  cutLock = true; walkAnim = 0; G.dir = 'right';
  const spared = ['pellSpared', 'talonDone', 'lureSpared', 'bobbinDone', 'marqueeSpared'].filter(x => f[x] && !f[x.replace(/Spared|Done/, 'Gone')]).length;
  const open = ['* hey, kid.', '* this is the hall of embers. every light that ever went out down here... ends up as a little ember on these walls.',
    '* so before you go see the king, somebody\'s gotta take a look at yours.', `* LV ${G.lv}. ${k} ${k === 1 ? 'light' : 'lights'} put out. ${spared} big ones spared.`];
  if (isRummage()) open.push('* ...and one raccoon. that\'s new. i\'m not putting that in the official record.');
  open.push(...memDozy(route));
  if (route === 'pacifist') {
    dozySay(open.concat(['* zero.', '* you walked all the way here and didn\'t hurt a single soul.',
      '* talon won\'t stop talking about you. pell writes you letters she never sends. even lure smiles now. it\'s terrifying.',
      '* the king\'s not a bad guy, kid. he\'s just tired. tired people make bad decrees.', '* go show him there\'s another way. i\'ve got a feeling you\'re good at that.',
      '* ...owl be seeing you.']), () => { f.judged = true; const d = findK('dozy'); if (d) flyTo(d, W + 60, oY(d) + 24, null, 3); cutLock = false; });
  } else if (route === 'neutral') {
    dozySay(open.concat(['* not great. not the worst i\'ve seen, either.', '* every one of those lights had someone who loved it. you know that, right?',
      '* but you also let a lot of folks walk away. that counts for something.', '* there\'s still one choice left at the end. make it a good one.', '* ...see ya, kid.']),
      () => { f.judged = true; const d = findK('dozy'); if (d) flyTo(d, W + 60, oY(d) + 24, null, 3); cutLock = false; });
  } else {
    Audio2.stop();
    const lines = open.concat(['* ...', '* yeah. i figured.']);
    if (f.talonGone) lines.push('* she wanted to be in the lantern guard, you know. talon. she practiced her salute every morning.', '* she said you\'d be her best friend.');
    lines.push('* the king won\'t stop you. he\'s old, and he\'s tired, and he already lost everyone.', '* so this is it. i\'m the last one.',
      '* i\'m not much of a fighter. i\'m mostly a napper.', '* but somebody\'s gotta be the last light in this hallway.', '* let\'s go, kid.');
    dozySay(lines, () => { cutLock = false; ENEMIES.dozyboss.def = 6; startEncounter('dozyboss', { after: dozyAfter }); });
  }
}
function dozyAfter(res) {
  const f = G.flags, d = findK('dozy');
  f.judged = true;
  if (res === 'killed') {
    f.dozyGone = true; if (d) objs = objs.filter(o => o !== d);
    say(['* ...welp.', '* guess that\'s it, then.', '* hey, talon... i tried. i really...', '* (Dozy\'s lantern goes out.)'], { voice: 300 });
  } else if (res === 'spared') {
    f.dozyTruce = true;
    dozySay(['* ...huh.', '* you actually took it.', '* okay. a deal\'s a deal. go on through.', '* ...but i\'ll be watching, kid. owl-ways.'], () => { if (d) flyTo(d, W + 60, oY(d) + 24, null, 3); });
  }
}

// ---------------------------------------------------------------------
//  KING HOLLIN
// ---------------------------------------------------------------------
function hollinSay(lines, onDone, extra) { say(lines, Object.assign({ name: 'Hollin', voice: 180, onDone }, extra || {})); }
function hollinScene() {
  const f = G.flags, route = endRoute();
  f.hollinScene = true; cutLock = true; walkAnim = 0; G.dir = 'right';
  let lines = ['* ...Ah. So someone came after all.', '* I am Hollin. I keep the Great Lantern.',
    '* Every year it dims a little more. Every year, another town in the Hollowdeep goes dark.',
    '* A light from the Surface could keep it burning for a hundred years. So I made a decree.', '* The first human to reach this room would give theirs.',
    '* I am sorry, child. I have been sorry for a very long time.'];
  if (route === 'pacifist') lines.push('* ...They tell me you haven\'t hurt a single soul down here.', '* Pell wrote to me. Pell hasn\'t written to me in years.', '* I wish that changed anything.');
  if (route === 'genocide') lines = ['* ...I know what you\'ve done.', '* Every light that went out, I felt it. Here.', '* Dozy was the last one. I felt that too.', '* I am too old to run, and too tired to forgive you.', '* Let us finish th—'];
  if (f.pellGone && route !== 'genocide') lines.push('* ...Pell\'s cottage went dark a while ago. I felt that one too.');
  lines.push(...memHollin(route));
  if (route !== 'genocide') lines.push('* Raise your light, child.');
  hollinSay(lines, () => { cutLock = false; Audio2.stop(); startEncounter('hollin', { after: hollinAfter }); });
}
function hollinAfter(res) {
  const f = G.flags, h = findK('hollin');
  f.hollinDone = true;
  if (res === 'killed') { f.hollinGone = true; if (h) objs = objs.filter(o => o !== h); }
  else f.hollinSpared = true;
  cutLock = true;
  if (res === 'interrupted' || (res !== 'killed' && endRoute() === 'pacifist')) return friendsBurst();
  const first = f.hollinGone ? ['* (The candles in the old king\'s antlers go out, one by one.)'] : ['* ...', '* I can\'t do it. I could never do it.', '* Forgive an old fool, child.'];
  say(first, { name: f.hollinGone ? null : 'Hollin', voice: f.hollinGone ? 200 : 180, onDone: wickScene });
}
function wickScene() {
  const f = G.flags, route = endRoute(), h = findK('hollin');
  const w = { type: 'npc', kind: 'wick', name: 'Wick', x: 10, y: 4, face: 'smile', talk: [['* ...']] };
  objs.push(w); Audio2.wickLaugh();
  if (route === 'genocide') {
    w.face = 'shock';
    return say(['* W-wait! Wait wait wait!', '* Hee... hee hee... it\'s me! Your best friend! Remember?!',
      '* You and me, we\'re the same! We don\'t feel anything! That\'s why we\'re so strong!', '* ...You\'re not stopping. Why aren\'t you stopping?',
      '* P-please. I don\'t want to go out.'], { name: 'Wick', voice: 1100, choices: ['Snuff him', 'Let him go'], onChoice: c => {
      if (c === 0) { f.wickGone = true; objs = objs.filter(o => o !== w); Audio2.crack(); G.kills = (G.kills || 0) + 1; }
      else { flyTo(w, W + 60, oY(w) + 24, null, 5); f.wickFled = true; }
      f.lanternOut = true; f.finalDone = true; Audio2.stop();
      say(['* (The Great Lantern sputters.)', '* (Without its last spark, it flickers once... and goes out.)', '* (Somewhere to the east, the Great Door grinds open.)'], { voice: 200, onDone: () => { cutLock = false; } });
    } });
  }
  const lines = ['* Hee hee hee hee!', '* Wow, friend! You did all the hard work for me!'];
  if (route === 'pacifist') lines.splice(1, 1, '* Aww, look at that! Everybody came! Everybody\'s lights, all in one room!', '* That makes this SO much easier.');
  else if (f.hollinGone) lines.push('* You even finished the old man off! Now NOBODY\'S keeping the Great Lantern...', '* ...except ME.');
  else lines.push('* You were gonna let him go? Hee hee. That\'s SO like you.', '* Let me help!');
  lines.push('* You know what I am? I\'m the Great Lantern\'s last spark.', '* Hollin and Pell lit me to keep it company. Wasn\'t that sweet?',
    '* But I can\'t FEEL anything. Not warmth. Not love. NOTHING.', '* So I\'m going to take ALL of it. Every light in the Hollowdeep.', '* Maybe THEN I\'ll feel something.',
    '* Starting with the big one!');
  say(lines, { name: 'Wick', voice: 1100, onDone: () => {
    if (route === 'neutral' && h) {
      // like it or not, Wick snuffs the old king out
      Audio2.crack(); shake = 8; f.hollinGone = true; f.hollinSnuffed = true; f.hollinSpared = false; objs = objs.filter(o => o !== h);
      say(['* (Wick flicks a spark at Hollin.)', '* (The candles in the old king\'s antlers go out, one by one.)', '* Hee hee hee! Oops!'], { voice: 200 });
    } else if (h) h.down = true;
    if (route === 'pacifist') f.friendsDim = true;
    flyTo(w, 10 * T, 2 * T + 10, () => {
      objs = objs.filter(o => o !== w); f.wickFused = true; Audio2.boom(); shake = 16;
      after(50, () => {
        say(['* (The Great Lantern turns a sickly purple.)', '* (Something enormous unfolds from inside it.)'], { voice: 200, onDone: () => {
          w.face = 'evil';
          say((route === 'pacifist' ? ['* (Every one of your friends\' lights is pulled into the Great Lantern.)', '* (They go quiet and grey.)'] : []).concat(['* HEE HEE HEE HEE HEE!!!', '* HOWDY, FRIEND! THIS IS WHAT A REAL LIGHT FEELS LIKE!', route === 'pacifist' ? '* AND LOOK! I\'VE GOT ALL YOUR FRIENDS IN HERE TOO!' : '* NOW HOLD STILL. YOU\'RE NEXT!']), { name: 'Wick', voice: 1100, onDone: () => {
            buildFlameActs(); cutLock = false; startEncounter('lastflame', { after: lastAfter });
          } });
        } });
      });
    }, 2);
  } });
}
function lastAfter(res) {
  const f = G.flags, route = endRoute();
  f.wickFused = false; f.finalDone = true; cutLock = true;
  if (res === 'killed') {
    f.wickGone = true;
    return say(['* (Wick\'s flames collapse in on themselves.)', '* NO... NO, I DON\'T WANT TO GO OU—', '* (The light pours back into the Great Lantern. It burns steady and gold.)',
      '* (Somewhere to the east, the Great Door grinds open.)'], { voice: 200, onDone: () => { Audio2.play(SONGS.lodge); cutLock = false; } });
  }
  f.wickSpared = true;
  const w = { type: 'npc', kind: 'wick', name: 'Wick', x: 7, y: 5, face: 'shock', talk: [['* ...']] }; objs.push(w);
  say(['* (Wick shrinks back down into a tiny candle.)', '* ...Why didn\'t you snuff me out?', '* I was going to take everything. Everyone\'s light.',
    '* ...Why does it feel warm in here? Is that... is that YOU?'], { name: 'Wick', voice: 1100, onDone: () => {
    w.face = 'smile';
    if (route !== 'pacifist') return say(['* (The light pours back into the Great Lantern. It burns steady and gold.)', '* (Somewhere to the east, the Great Door grinds open.)'],
      { voice: 200, onDone: () => { Audio2.play(SONGS.lodge); cutLock = false; } });
    friendsScene();
  } });
}
// pacifist: everyone comes, and the Great Lantern is lit by all of them together
function friendsScene() {
  const f = G.flags, fr = friendList(), h = findK('hollin');
  f.friendsDim = false; if (h) h.down = false;
  if (!f.friendsHere) fr.forEach((p, i) => { const o = spawnAt({ type: 'npc', kind: p.kind, name: p.id, x: 0, y: 0, talk: [['* ...']] }, -60 - i * 40, 9 * T); flyTo(o, 3 * T + i * 2 * T, 9 * T, null, 3); });
  Audio2.play(SONGS.sunrise);
  after(140, () => convo([
    ['Pell', ['* Little one! Oh, thank goodness.', '* ...Hollin. It\'s been a long time.']],
    ['Hollin', ['* Pell. You came.']],
    ['Talon', ['* WE ALL CAME! THE HUMAN CALLED, AND WE ANSWERED! THAT IS WHAT FRIENDS DO!']],
    ['Quill', ['* The Great Lantern... it\'s not dimming anymore. Everyone\'s lights are in it. ALL of them.']],
    ['Hollin', ['* All this time, I thought it needed one bright light.', '* It needed all of them. Together.', '* ...What a fool I\'ve been.']],
    ['Wick', ['* ...Hee hee. Hey, Pell. Hey, Hollin.', '* I think I feel warm.']],
    ['Pell', ['* Oh, Wick. Welcome home.']],
    ['Hollin', ['* Child. The Great Door is open.', '* And this time, I think we should all walk through it together.']]],
    () => { if (trueReady()) return trueIntro(); f.endRoute = 'pacifist'; Audio2.stop(); startFade(() => { state = 'ending'; endT = 0; Audio2.play(SONGS.sunrise); }); }));
}

// ---------------------------------------------------------------------
//  ENEMIES
// ---------------------------------------------------------------------
function drawHollin(px, py, t, down) {
  const bob = down ? 10 : Math.round(Math.sin(t / 18) * 1.5);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px - 2, py + 28, 36, 5);
  ctx.fillStyle = '#5a2a6a'; ctx.beginPath(); ctx.moveTo(px + 4, py + 30); ctx.lineTo(px + 8, py + 2 + bob); ctx.lineTo(px + 24, py + 2 + bob); ctx.lineTo(px + 28, py + 30); ctx.fill(); // robe
  ctx.fillStyle = '#c8a040'; ctx.fillRect(px + 15, py + 4 + bob, 2, 26); ctx.fillRect(px + 6, py + 4 + bob, 20, 2);
  ctx.fillStyle = '#8a6040'; ctx.fillRect(px + 10, py - 14 + bob, 12, 18); ctx.fillRect(px + 12, py - 4 + bob, 8, 8); // head + snout
  ctx.fillStyle = '#3a2418'; ctx.fillRect(px + 14, py + 1 + bob, 4, 2);
  ctx.fillStyle = '#111'; ctx.fillRect(px + 12, py - 9 + bob, 2, down ? 1 : 2); ctx.fillRect(px + 18, py - 9 + bob, 2, down ? 1 : 2);
  ctx.strokeStyle = '#d8c8a0'; ctx.lineWidth = 2; ctx.beginPath(); // antlers
  ctx.moveTo(px + 11, py - 13 + bob); ctx.lineTo(px + 2, py - 26 + bob); ctx.lineTo(px - 4, py - 30 + bob); ctx.moveTo(px + 5, py - 22 + bob); ctx.lineTo(px + 2, py - 32 + bob);
  ctx.moveTo(px + 21, py - 13 + bob); ctx.lineTo(px + 30, py - 26 + bob); ctx.lineTo(px + 36, py - 30 + bob); ctx.moveTo(px + 27, py - 22 + bob); ctx.lineTo(px + 30, py - 32 + bob); ctx.stroke();
  const out = G.flags.hollinGone;
  for (const [cx, cy] of [[-4, -30], [2, -32], [30, -32], [36, -30]]) {
    ctx.fillStyle = '#efe4c8'; ctx.fillRect(px + cx - 1, py + cy - 5 + bob, 3, 5);
    if (!out && !down) { ctx.fillStyle = (t + cx) % 20 < 10 ? '#ffd84a' : '#ff9a3a'; ctx.fillRect(px + cx - 1, py + cy - 9 + bob, 3, 4); }
  }
}
Object.assign(ENEMIES, {
  hollin: {
    name: 'Hollin', hp: 480, atk: 6, def: 3, exp: 300, gold: 0, npcKind: 'hollin', scale: 3, boss: true, song: 'hollin',
    intro: '* Hollin raises his antlers. Every candle flares.',
    check: '* HOLLIN - ATK 6 DEF 3. Keeper of the Great Lantern. He doesn\'t want to do this.',
    acts: {
      Talk: b => {
        if (endRoute() === 'genocide') return ['* You try to talk.', '* Hollin isn\'t listening anymore.'];
        if (endRoute() === 'neutral') return ['* You try to talk to Hollin.', '* Hollin: "Words won\'t change what has to happen, child."'];
        b.mercy++; if (b.mercy >= 6) b.spareable = true;
        return [pick(['* You tell Hollin about the friends you made on the way here.', '* You tell Hollin you don\'t want to fight.', '* You ask Hollin about the candles in his antlers.']),
          b.spareable ? '* Hollin\'s candles flicker. He lowers his antlers.' : '* Hollin\'s attacks hesitate, just for a moment.']; },
      'Mention Pell': b => {
        if (G.flags.pellGone) return ['* You mention Pell.', '* Hollin closes his eyes. "Don\'t."'];
        if (endRoute() === 'genocide') return ['* You mention Pell.', '* Hollin doesn\'t answer.'];
        if (endRoute() === 'neutral') return ['* You mention Pell.', '* Hollin flinches. "...She would be ashamed of both of us."'];
        b.mercy += 2; if (b.mercy >= 6) b.spareable = true;
        return ['* You tell Hollin that Pell is worried about him.', '* Hollin: "...She still bakes the tarts too long, doesn\'t she?"', b.spareable ? '* Hollin lowers his antlers.' : '* He smiles, a little.']; },
    },
    flavor: ['* Hollin\'s candles crackle softly.', '* The Great Lantern flickers behind him.', '* Hollin looks very, very tired.', '* Smells like candle smoke and old books.'],
    spareFlavor: '* Hollin isn\'t fighting back anymore.', lowFlavor: '* Hollin is breathing hard.',
    talk: ['...'], spareTalk: '...I can\'t. I never could.', angryTalk: '...',
    turnLines: ['Forgive me, child.', 'I lit my first candle when I was smaller than you.', 'Every light down here has a name. I know all of them.',
      'Pell used to say I loved the lantern more than the people. Perhaps she was right.', 'Why don\'t you fight back?', 'You remind me of someone. A little candle that smiled too much.',
      'I am so tired of being the one who decides.', 'Please. Let this be over.', 'I... I can\'t keep doing this.', 'I can\'t.'],
    oneShot: () => endRoute() === 'genocide',
    patternFor: b => {
      const r = endRoute();
      if (r === 'pacifist' && b.turn >= 3) { b.talkText = 'Forgive me, child. I have to—'; return 'friendsBurst'; }
      if (r === 'neutral' && b.hp < b.max * 0.3) { b.spareable = true; b.talkText = '...Go on, then. Finish it. Or don\'t.'; }
      return ['emberRing', 'antlerSweep', 'hearthRain', 'candleRows', 'emberRing', 'kingFinal', 'antlerSweep', 'hearthRain', 'kingFinal', 'candleRows'][(b.turn - 1) % 10]; },
    attacks: ['emberRing'],
  },
  dozyboss: {
    name: 'Dozy', hp: 520, atk: 8, def: 6, exp: 400, gold: 0, npcKind: 'dozy', scale: 4, boss: true, song: 'dozyboss',
    intro: '* Dozy lifts his lantern. He doesn\'t look sleepy anymore.',
    check: '* DOZY - ATK 8 DEF 2. The last owl in Rimefall. He\'s wide awake.',
    acts: { Talk: b => b.turn === 16 ? ['* You think about the truce.', '* Dozy is waiting for your answer.'] : ['* You try to talk to Dozy.', '* "nah. we\'re past that, kid."'] },
    overlay: drawLanternDark,
    // his lantern keeps him standing until it runs out of oil (turn 21)
    minHp: b => b.turn < 21 ? Math.round(b.max * 0.12) : 0,
    flavor: ['* Dozy\'s lantern is the only light in the hall.', '* The embers on the walls are watching.', '* Dozy yawns. It doesn\'t look real.', '* A single feather drifts down.'],
    lowFlavor: '* Dozy\'s lantern is flickering.', spareFlavor: '* ...', talk: ['...'], spareTalk: '...', angryTalk: '...',
    turnLines: ['...'],
    patternFor: dozyPattern,
    attacks: ['featherFall'],
  },
  lastflame: {
    name: 'Wick', hp: 900, atk: 7, def: 3, exp: 0, gold: 0, draw: drawLastFlame, scale: 1, boss: true, song: 'lastflame',
    intro: '* WICK, THE LAST FLAME, blocks the way!',
    check: '* WICK - ATK 7 DEF 3. Swallowed the Great Lantern. Still can\'t feel a thing.',
    acts: {},
    flavor: ['* The Great Lantern is screaming.', '* Wax drips from the ceiling.', '* Wick is laughing. It doesn\'t sound happy.', '* You can feel every light in the Hollowdeep inside him.'],
    spareFlavor: '* Wick\'s flames are small and flickering.', lowFlavor: '* Wick is melting.',
    talk: ['...'], spareTalk: '...why does it feel warm?', angryTalk: '...',
    turnLines: ['...'],
    patternFor: lastPattern, drawExtra: drawFriendLights,
    attacks: ['waxDrip'],
  },
});
function buildFlameActs() {
  const e = ENEMIES.lastflame; e.acts = {};
  for (const p of friendList()) e.acts['Call ' + p.id] = b => {
    b.called = b.called || [];
    if (b.called.includes(p.id)) return [`* You call for ${p.id}.`, `* ${p.id} is already here, holding on with you.`];
    b.called.push(p.id); G.hp = Math.min(G.maxhp, G.hp + 8); Audio2.save();
    return [`* You call out for ${p.id}...`, p.line, `* ${p.id}'s light pulls free of Wick! You recovered 8 HP.`];
  };
  e.acts['Hold On'] = () => { G.hp = Math.min(G.maxhp, G.hp + 4); return ['* You hold on to your light.', '* It feels warm. You recovered 4 HP.']; };
}
function lastPattern(b) {
  const n = friendList().length, c = (b.called || []).length;
  b.flameSp = 1 - c / (n + 2) * 0.55;
  if (c >= n && b.turn >= Math.max(5, n + 1)) { b.spareable = true; b.talkText = c >= n + 0 && b.turn > n + 2 ? 'stop... stop being nice to me...' : 'why... why are they all HELPING you?!'; return 'flameCalm'; }
  b.talkText = ['HEE HEE HEE! LOOK HOW BRIGHT I AM!', 'CALL FOR HELP ALL YOU WANT! NOBODY\'S COMING!', 'THIS IS EVERY LIGHT IN THE HOLLOWDEEP, FRIEND!',
    'WHY ARE THEY ANSWERING?! THEY\'RE SUPPOSED TO BE MINE!', 'I STILL CAN\'T FEEL ANYTHING! WHY CAN\'T I FEEL ANYTHING?!', 'GIVE ME YOUR LIGHT!!!', 'HEE... HEE HEE...'][Math.min(b.turn - 1, 6)];
  if (c > 0 && b.turn > 2 && b.turn % 3 === 0) b.talkText = 'GIVE THEM BACK!!!';
  return ['waxDrip', 'flamePillars', 'lanternOrbit', 'candleVolley', 'flamePillars', 'ashFall', 'lanternOrbit', 'lastFinal'][(b.turn - 1) % 8];
}
function drawLastFlame(x, y, t, s, mood) {
  const sp = B ? (B.flameSp || 1) : 1, big = 0.6 + sp * 0.4;
  // melted wax body
  ctx.fillStyle = '#5a3a6a';
  ctx.beginPath(); ctx.moveTo(x - 110 * big, y); for (let i = 0; i <= 10; i++) ctx.lineTo(x - 110 * big + i * 22 * big, y - 30 - Math.abs(Math.sin(t / 20 + i)) * 20); ctx.lineTo(x + 110 * big, y); ctx.fill();
  for (let i = 0; i < 6; i++) { const dx = (i - 2.5) * 34 * big, k = ((t + i * 23) % 80) / 80; ctx.fillStyle = '#7a5a8a'; ctx.fillRect(x + dx, y - 30, 6, 10 + k * 30); }
  // lanterns he swallowed, orbiting
  for (let i = 0; i < 8; i++) { const a = t / 40 + i / 8 * Math.PI * 2, lx = x + Math.cos(a) * 140 * big, ly = y - 100 + Math.sin(a) * 40;
    ctx.fillStyle = '#2a2a33'; ctx.fillRect(lx - 7, ly - 9, 14, 16); ctx.fillStyle = i < (B && B.called ? B.called.length : 0) ? '#3a3040' : '#c060ff'; ctx.fillRect(lx - 5, ly - 7, 10, 11); }
  drawWick(x, y - 10, 5.2 * big, mood === 'happy' || (B && B.spareable) ? 'shock' : 'evil', t);
  const g = ctx.createRadialGradient(x, y - 150 * big, 10, x, y - 150 * big, 120);
  g.addColorStop(0, 'rgba(200,100,255,0.35)'); g.addColorStop(1, 'rgba(200,100,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - 120, y - 270, 240, 240);
}
function drawFriendLights(b) {
  const c = b.called || [];
  c.forEach((id, i) => { const a = frame / 30 + i / Math.max(1, c.length) * Math.PI * 2, x = 70 + Math.cos(a) * 30, y = 120 + Math.sin(a) * 30;
    const g = ctx.createRadialGradient(x, y, 1, x, y, 14); g.addColorStop(0, 'rgba(255,240,180,0.95)'); g.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 14, y - 14, 28, 28); });
  if (c.length) { ctx.font = '10px ' + FONT; ctx.fillStyle = '#ffd84a'; ctx.textBaseline = 'top'; ctx.fillText('FRIENDS ' + c.length + '/' + friendList().length, 30, 30); }
}

// ---------------------------------------------------------------------
//  PATTERNS
// ---------------------------------------------------------------------
const fsp = (b, sp) => sp * (b.flameSp || 1);
function warnCol(b, x, w, then) { shot(b, x, b.box.y + 4, 0, 0, { kind: 'cwarn', w, harmless: true, life: 30, upd: o => { if (o.age === 28) then(o.x); } }); }
Object.assign(PATTERNS, {
  // Hollin
  emberRing: { w: 220, h: 170, run(b, t, sp) {
    if (t % 75 === 5) { const cx = b.box.x + b.box.w / 2, cy = b.box.y + b.box.h / 2, gap = Math.floor(Math.random() * 18);
      for (let i = 0; i < 18; i++) if (Math.abs(i - gap) > 1 && Math.abs(i - gap) < 17) { const a = i / 18 * Math.PI * 2; shot(b, cx + Math.cos(a) * 130, cy + Math.sin(a) * 130, -Math.cos(a) * 1.3 * sp, -Math.sin(a) * 1.3 * sp, { kind: 'ember', r: 6, free: false, life: 160 }); } }
  } },
  antlerSweep: { w: 230, h: 150, run(b, t, sp) {
    if (t % 50 === 5) { const L = Math.floor(t / 50) % 2 === 0, gap = Math.floor(Math.random() * 5);
      for (let i = 0; i < 6; i++) if (i !== gap) shot(b, L ? b.box.x - 12 : b.box.x + b.box.w + 12, b.box.y + 12 + i * (b.box.h - 24) / 5, (L ? 2.2 : -2.2) * sp, Math.sin(i) * 0.3, { kind: 'kflame', r: 7 }); }
  } },
  hearthRain: { w: 210, h: 150, run(b, t, sp) {
    if (t % 12 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 8, (Math.random() - 0.5) * 0.8, 1.5 * sp, { kind: 'ember', r: 7 });
  } },
  candleRows: { w: 220, h: 150, run(b, t, sp) {
    if (t % 42 === 5) { const gap = Math.floor(Math.random() * 6), cw = b.box.w / 7;
      for (let i = 0; i < 7; i++) if (i !== gap && i !== gap + 1) shot(b, b.box.x + cw * (i + 0.5), b.box.y + b.box.h + 14, 0, -1.7 * sp, { kind: 'candle', r: 8 }); }
  } },
  kingFinal: { w: 230, h: 170, run(b, t, sp) { PATTERNS.hearthRain.run(b, t, sp * 0.8); if (t % 75 === 5) PATTERNS.emberRing.run(b, 5, sp * 0.9); } },
  // Dozy
  featherFall: { w: 220, h: 160, run(b, t, sp) {
    if (t % 7 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 1.9 * sp, { kind: 'feather', r: 4, ph: Math.random() * 6, upd: o => { o.x += Math.sin(o.age / 7 + o.ph) * 1.8; } });
  } },
  moonbeam: { w: 230, h: 160, run(b, t, sp) {
    if (t % 26 === 2 && t < 230) { const x = Math.max(b.box.x + 10, Math.min(b.box.x + b.box.w - 10, b.soul.x + (Math.random() - 0.5) * 70));
      warnCol(b, x, 12, xx => shot(b, xx, b.box.y - 40, 0, 13, { kind: 'moonbeam', len: 200, r: 5 })); }
  } },
  hootRing: { w: 220, h: 170, run(b, t, sp) {
    if (t % 45 === 5) { const cx = b.box.x + b.box.w / 2, cy = b.box.y + b.box.h / 2, gap = Math.random() * Math.PI * 2;
      for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; if (Math.abs(((a - gap + 9.42) % 6.28) - 3.14) < 0.5) continue; shot(b, cx, cy, Math.cos(a) * 1.8 * sp, Math.sin(a) * 1.8 * sp, { kind: 'hoot', r: 4 }); } }
  } },
  owlSwoop: { w: 230, h: 160, run(b, t, sp) {
    if (t % 40 === 5) { const L = Math.random() < 0.5, y = Math.max(b.box.y + 16, Math.min(b.box.y + b.box.h - 16, b.soul.y));
      shot(b, b.box.x + b.box.w / 2, y, 0, 0, { kind: 'rwarn', harmless: true, life: 26, upd: o => { if (o.age === 24) shot(b, L ? b.box.x - 20 : b.box.x + b.box.w + 20, o.y, (L ? 6 : -6) * sp, 0, { kind: 'owl', r: 13, flip: !L }); } }); }
  } },
  dozyFinal: { w: 230, h: 170, run(b, t, sp) { PATTERNS.featherFall.run(b, t + 3, sp * 0.8); if (t % 45 === 10) PATTERNS.owlSwoop.run(b, 5, sp); if (t % 60 === 30) PATTERNS.hootRing.run(b, 5, sp * 0.8); } },
  // Wick, the Last Flame
  waxDrip: { w: 220, h: 160, run(b, t, sp) {
    if (t % 14 === 0) shot(b, b.box.x + 10 + Math.random() * (b.box.w - 20), b.box.y - 6, 0, 1.2, { kind: 'wax', r: 5, upd: o => { o.vy += 0.06 * fsp(b, sp);
      if (o.y > b.box.y + b.box.h - 12 && !o.pool) { o.pool = true; o.vy = 0; o.vx = 0; o.y = b.box.y + b.box.h - 9; o.life = o.age + 50; o.r = 8; } } });
  } },
  flamePillars: { w: 230, h: 160, run(b, t, sp) {
    if (t % 34 === 4 && t < 230) { const x = b.box.x + 15 + Math.random() * (b.box.w - 30);
      warnCol(b, x, 16, xx => shot(b, xx, b.box.y + b.box.h + 20, 0, -10 * fsp(b, sp), { kind: 'pillar', len: 170, r: 6 })); }
  } },
  lanternOrbit: { w: 220, h: 170, run(b, t, sp) {
    if (t === 2) for (let i = 0; i < 8; i++) shot(b, 0, 0, 0, 0, { kind: 'plantern', r: 7, life: 245, i, upd: o => {
      const cx = b.box.x + b.box.w / 2, cy = b.box.y + b.box.h / 2, R = 70 - Math.sin(o.age / 40) * 45, a = o.age / 35 * fsp(b, sp) + o.i / 8 * Math.PI * 2;
      o.x = cx + Math.cos(a) * R; o.y = cy + Math.sin(a) * R; o.vx = 0; o.vy = 0; } });
  } },
  candleVolley: { w: 230, h: 160, run(b, t, sp) {
    if (t % 22 === 0) { const L = Math.floor(t / 22) % 2 === 0, x = L ? b.box.x - 10 : b.box.x + b.box.w + 10, y = b.box.y + 10 + Math.random() * (b.box.h - 20), a = Math.atan2(b.soul.y - y, b.soul.x - x);
      shot(b, x, y, Math.cos(a) * 3 * fsp(b, sp), Math.sin(a) * 3 * fsp(b, sp), { kind: 'vcandle', r: 6, ang: a }); }
  } },
  ashFall: { w: 220, h: 160, run(b, t, sp) {
    if (t % 6 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, (Math.random() - 0.5) * 0.6, 1.7 * fsp(b, sp), { kind: 'ash', r: 4, dim: true });
  } },
  lastFinal: { w: 240, h: 170, run(b, t, sp) { PATTERNS.waxDrip.run(b, t, sp); if (t % 34 === 4) PATTERNS.flamePillars.run(b, 4, sp); if (t % 44 === 0) PATTERNS.candleVolley.run(b, 0, sp); } },
  flameCalm: { w: 200, h: 140, run(b, t) { if (t % 25 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 0.8, { kind: 'ash', r: 3, harmless: true }); } },
});
function drawEndBullet(o) {
  switch (o.kind) {
    case 'kflame': ctx.fillStyle = '#efe4c8'; ctx.fillRect(o.x - 3, o.y - 2, 6, 10); ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.ellipse(o.x, o.y - 6, 4, 6 + Math.sin(o.age / 3), 0, 0, 7); ctx.fill(); return true;
    case 'candle': case 'vcandle':
      ctx.save(); ctx.translate(o.x, o.y); if (o.ang !== undefined) ctx.rotate(o.ang + Math.PI / 2);
      ctx.fillStyle = o.kind === 'vcandle' ? '#b080d0' : '#efe4c8'; ctx.fillRect(-4, -4, 8, 16); ctx.fillStyle = o.kind === 'vcandle' ? '#e080ff' : '#ffb030'; ctx.beginPath(); ctx.ellipse(0, -9, 4, 6, 0, 0, 7); ctx.fill(); ctx.restore(); return true;
    case 'feather':
      ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(Math.sin(o.age / 7 + o.ph) * 0.6); ctx.fillStyle = '#e8ecf4'; ctx.beginPath(); ctx.ellipse(0, 0, 3, 8, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#9aa0b0'; ctx.fillRect(-0.5, -8, 1, 16); ctx.restore(); return true;
    case 'cwarn': ctx.fillStyle = `rgba(255,255,255,${o.age % 6 < 3 ? 0.3 : 0.12})`; ctx.fillRect(o.x - o.w / 2, B.box.y, o.w, B.box.h); return true;
    case 'rwarn': ctx.fillStyle = `rgba(200,220,255,${o.age % 6 < 3 ? 0.3 : 0.12})`; ctx.fillRect(B.box.x, o.y - 12, B.box.w, 24); return true;
    case 'moonbeam': ctx.fillStyle = 'rgba(200,220,255,0.5)'; ctx.fillRect(o.x - 7, o.y - o.len, 14, o.len); ctx.fillStyle = '#fff'; ctx.fillRect(o.x - 3, o.y - o.len, 6, o.len); return true;
    case 'hoot': ctx.strokeStyle = '#c8d8ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(o.x, o.y, 4, 0, 7); ctx.stroke(); return true;
    case 'owl': {
      ctx.save(); ctx.translate(o.x, o.y); if (o.flip) ctx.scale(-1, 1); const fl = Math.sin(o.age / 2) * 6;
      ctx.fillStyle = '#6a6a7a'; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(4, -4 - fl); ctx.lineTo(14, 0); ctx.lineTo(4, 4 + fl); ctx.fill();
      ctx.fillStyle = '#ffd84a'; ctx.fillRect(8, -3, 3, 3); ctx.restore(); return true; }
    case 'wax': ctx.fillStyle = o.pool ? '#8a6aa0' : '#c8a8e0'; if (o.pool) ctx.fillRect(o.x - 9, o.y - 3, 18, 6); else { ctx.beginPath(); ctx.arc(o.x, o.y, 5, 0, 7); ctx.fill(); ctx.fillRect(o.x - 2, o.y - 9, 4, 6); } return true;
    case 'pillar': {
      ctx.fillStyle = 'rgba(200,100,255,0.45)'; ctx.fillRect(o.x - 10, o.y, 20, o.len);
      ctx.fillStyle = '#f0c0ff'; ctx.fillRect(o.x - 4, o.y, 8, o.len); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(o.x, o.y, 8, 12, 0, 0, 7); ctx.fill(); return true; }
    case 'plantern': ctx.fillStyle = '#2a2a33'; ctx.fillRect(o.x - 7, o.y - 9, 14, 17); ctx.fillStyle = '#c060ff'; ctx.fillRect(o.x - 5, o.y - 6, 10, 11); return true;
    case 'ash': {
      const d = Math.hypot(o.x - B.soul.x, o.y - B.soul.y), a = o.dim ? Math.max(0.12, 1 - d / 70) : 0.5;
      ctx.fillStyle = `rgba(220,200,240,${a})`; ctx.fillRect(o.x - 3, o.y - 3, 6, 6); return true; }
  }
  return false;
}

// ---------------------------------------------------------------------
//  OVERWORLD DRAWING
// ---------------------------------------------------------------------
function drawEndTile(ch, x, y, th, t) {
  if (ch !== 'I') return false;
  const px = x * T, py = y * T;
  ctx.fillStyle = (x + y) % 2 ? th.floor : th.floor2; ctx.fillRect(px, py, T, T);
  ctx.fillStyle = '#8a6a3a'; ctx.fillRect(px + 8, py - 40, 16, 72); ctx.fillStyle = '#c8a050'; ctx.fillRect(px + 10, py - 40, 4, 72);
  ctx.fillStyle = '#5a4428'; ctx.fillRect(px + 4, py - 46, 24, 8); ctx.fillRect(px + 4, py + 26, 24, 6);
  return true;
}
function drawEndNPC(o, px, py, t) {
  if (o.kind !== 'hollin') return false;
  drawHollin(px, py, t, o.down); return true;
}
function drawEndFurn(o, px, py, t) {
  const f = G.flags;
  switch (o.kind) {
    case 'hearth':
      ctx.fillStyle = '#6a6a74'; ctx.fillRect(px - 4, py - 10, 72, 42); ctx.fillStyle = '#1a1010'; ctx.fillRect(px + 14, py + 6, 36, 26);
      ctx.fillStyle = (t >> 3) % 2 ? '#ffb030' : '#ff8a20'; ctx.beginPath(); ctx.moveTo(px + 26, py + 32); ctx.lineTo(px + 32, py + 16 + Math.sin(t / 5) * 2); ctx.lineTo(px + 38, py + 32); ctx.fill();
      return true;
    case 'portrait':
      ctx.fillStyle = '#c8a040'; ctx.fillRect(px + 2, py - 8, 28, 30); ctx.fillStyle = '#3a2a4a'; ctx.fillRect(px + 5, py - 5, 22, 24);
      ctx.fillStyle = '#8a6040'; ctx.fillRect(px + 7, py + 2, 5, 14); ctx.fillStyle = '#d8c8a0'; ctx.fillRect(px + 20, py + 4, 5, 10); ctx.fillStyle = '#efe4c8'; ctx.fillRect(px + 14, py + 10, 4, 6); ctx.fillStyle = '#ffd84a'; ctx.fillRect(px + 15, py + 7, 2, 3);
      return true;
    case 'journal':
      ctx.fillStyle = '#5e3f26'; ctx.fillRect(px + 12, py + 12, 8, 18); ctx.fillRect(px + 4, py + 6, 24, 8);
      ctx.fillStyle = '#f4ecd8'; ctx.fillRect(px + 6, py + 2, 20, 8); ctx.fillStyle = '#8a7a60'; ctx.fillRect(px + 15, py + 2, 2, 8);
      return true;
    case 'chair':
      ctx.fillStyle = '#7a3a4a'; ctx.fillRect(px + 4, py - 6, 24, 20); ctx.fillRect(px + 2, py + 12, 28, 12); ctx.fillStyle = '#5e3f26'; ctx.fillRect(px + 4, py + 24, 4, 6); ctx.fillRect(px + 24, py + 24, 4, 6);
      return true;
    case 'candles':
      for (let i = 0; i < 5; i++) { const cx = px + 2 + i * 6, h = 8 + (i * 7) % 10; ctx.fillStyle = '#efe4c8'; ctx.fillRect(cx, py + 26 - h, 4, h);
        if (!f.lanternOut && (i + x0(o)) % 2 === 0) { ctx.fillStyle = (t + i * 5) % 16 < 8 ? '#ffd84a' : '#ff9a3a'; ctx.fillRect(cx, py + 21 - h, 4, 4); } }
      return true;
    case 'greatlantern': {
      const cx = px + 32, cy = py + 20, out = f.lanternOut, fused = f.wickFused;
      const col = out ? null : fused ? 'rgba(200,90,255,' : 'rgba(255,220,130,';
      if (col) { const r = 110 + Math.sin(t / 15) * 8, g = ctx.createRadialGradient(cx, cy, 10, cx, cy, r); g.addColorStop(0, col + '0.55)'); g.addColorStop(1, col + '0)'); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
      ctx.fillStyle = '#2a2018'; ctx.fillRect(cx - 4, py - 40, 8, 20); ctx.fillRect(cx - 30, py - 22, 60, 8); ctx.fillRect(cx - 30, py + 50, 60, 10);
      ctx.fillStyle = '#3a2e22'; ctx.fillRect(cx - 26, py - 14, 52, 64);
      ctx.fillStyle = out ? '#14100c' : fused ? '#a050e0' : (t >> 4) % 3 ? '#ffd88a' : '#ffcf5a'; ctx.fillRect(cx - 20, py - 8, 40, 52);
      ctx.fillStyle = '#2a2018'; ctx.fillRect(cx - 2, py - 8, 4, 52); ctx.fillRect(cx - 20, py + 16, 40, 3);
      return true; }
  }
  return false;
}
const x0 = o => o.x;
function drawEndOverlay() {
  if (room && room.golden) {
    for (let i = 0; i < 5; i++) { const sx = 40 + i * 140; ctx.fillStyle = 'rgba(255,220,140,0.10)'; ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + 40, 0); ctx.lineTo(sx + 120, H); ctx.lineTo(sx + 60, H); ctx.fill(); }
    for (let i = 0; i < 20; i++) { const ex = hash(i, 71) * W, ey = ((hash(i, 72) * H - frame * 0.3) % H + H) % H; ctx.fillStyle = `rgba(255,${150 + Math.floor(hash(i, 73) * 80)},60,0.7)`; ctx.fillRect(ex, ey, 2, 2); }
  }
  if (G.room === 'throne' && G.flags.lanternOut) { ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 0, W, H); }
}

// ---------------------------------------------------------------------
//  ENDINGS
// ---------------------------------------------------------------------
function endingLines() {
  const f = G.flags, r = f.endRoute || 'neutral', L = [];
  if (r === 'true') {
    L.push('TRUE ENDING', '', 'Everyone walked through the Great Door together.', 'The Great Lantern stayed behind, burning gold. It doesn\'t dim anymore.',
      'Pell and Hollin bake together again. The tarts are still a little burnt.', 'Talon is a Lantern Guard now. Lure is very proud. She won\'t say it.',
      'Dozy finally gets to sleep in.', 'Marquee\'s first Surface show sold out. Quill built him a new cape.',
      'Wick says he feels warm almost every day now.', 'And at night, when the lanterns go down,', 'the Unlit spreads out over the sky, so everyone can see the stars.',
      '', 'THE END', 'thank you for playing LANTERNFALL');
    return L;
  }
  if (r === 'genocide') {
    L.push('The Great Lantern went out.', 'One by one, the little lights of the Hollowdeep followed.', 'Nobody was left to notice.');
    if (f.wickFled) L.push('Somewhere in the dark, a small candle is still running.');
    if (f.dozyTruce) L.push('Dozy kept his word. He never told anyone which way you went.');
    if (isRummage()) L.push('The raccoon\'s bag was very, very heavy.');
    if (f.lastLight) L.push('THE UNLIT: "NOW THERE IS ONLY DARK."');
    L.push('', 'THE END...?');
    return L;
  }
  if (r === 'pacifist') L.push('Everyone walked through the Great Door together.', 'For the first time in a thousand years, the Hollowdeep saw the sun.', '');
  else L.push('You walked through the Great Door alone.', 'Behind you, the Hollowdeep carried on without you.', '');
  L.push(f.pellGone ? 'Pell\'s cottage stayed dark.' : r === 'pacifist' ? 'Pell opened a bakery on the Surface. The tarts are still a little burnt.' : 'Pell still rings her Glowbell some evenings, hoping you\'ll answer.');
  L.push(f.talonGone ? 'Dozy keeps a single white feather on his windowsill.' : 'Talon joined the Lantern Guard at last. Lure makes her do push-ups.');
  L.push(f.lureGone ? 'Pom still waits on the boardwalk for a captain who isn\'t coming.' : 'Captain Lure teaches Pom to swim. Pom is terrible at it. Pom loves it.');
  L.push(f.marqueeGone ? 'Quill doesn\'t build performers anymore.' : 'Marquee\'s tour sold out everywhere. Quill runs the lights.');
  L.push(f.bobbinGone ? 'The spiderlings\' weaving school closed.' : 'Bobbin opened a second shop. Prices doubled.');
  L.push(f.hollinSnuffed ? 'Nobody sits in the big armchair now. Wick still says it was an accident.' : f.hollinGone ? 'Nobody sits in the big armchair now.' : 'Hollin and Pell bake together again. Badly.');
  L.push(f.wickGone ? 'Nobody missed Wick. Except, maybe, Hollin.' : f.wickSpared ? 'Wick stays by the Great Lantern. Some nights he says he feels warm.' : '');
  if (r === 'pacifist' && f.unlitGone) L.push('Without the Unlit, the nights on the Surface are very bright. Nobody can see the stars.');
  if (r === 'pacifist' && !f.dinnerDone) L.push('(Something still sleeps under the Great Lantern. Maybe Quill would know...)');
  L.push('', r === 'pacifist' ? 'THE END' : `THE END   (${G.kills || 0} ${(G.kills || 0) === 1 ? 'light' : 'lights'} put out)`);
  return L.filter((l, i, a) => l || a[i - 1]);
}
const END_LINE_GAP = 70;
function endingLen() { return 120 + endingLines().length * END_LINE_GAP + 60; }
function drawRouteEnding() {
  const f = G.flags, r = f.endRoute || 'neutral', lines = endingLines();
  if (r === 'genocide') { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); if (f.lastLight && endT > 200) drawUnlit(W / 2, 380, Math.min(1, (endT - 200) / 120), endT); }
  else {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    if (r === 'true') { g.addColorStop(0, '#0a0a2a'); g.addColorStop(0.55, '#3a2a6a'); g.addColorStop(1, '#ff9a6a'); }
    else if (r === 'pacifist') { g.addColorStop(0, '#ffb070'); g.addColorStop(0.5, '#ff8a6a'); g.addColorStop(1, '#3a2a4a'); }
    else { g.addColorStop(0, '#3a2a5a'); g.addColorStop(0.6, '#8a4a6a'); g.addColorStop(1, '#1a1a2a'); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (r === 'true') for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,255,230,${0.4 + 0.5 * Math.sin(endT / 20 + i)})`; ctx.fillRect(hash(i, 91) * W, hash(i, 92) * 300, 2, 2); }
    const sunY = r === 'pacifist' || r === 'true' ? 430 - Math.min(40, endT / 10) : 420;
    ctx.fillStyle = r === 'pacifist' ? '#fff0a0' : '#ff9a6a'; ctx.beginPath(); ctx.arc(W / 2, sunY, 40, 0, 7); ctx.fill();
    ctx.fillStyle = '#1a1420'; ctx.fillRect(0, 400, W, 80);
    if (r === 'pacifist' || r === 'true') { const fr = friendList().concat(r === 'true' ? [{ kind: 'hollin' }, { kind: 'wick' }] : []); fr.forEach((p, i) => drawNPC(Object.assign({ x: i, y: 0, pop: 99 }, p), W / 2 - (fr.length + 1) * 24 + i * 48 + (i >= fr.length / 2 ? 48 : 0), 370, endT)); }
    drawPlayer(W / 2, 400, 'up', 0, 1.2);
  }
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  lines.forEach((l, i) => {
    const a = Math.min(1, Math.max(0, (endT - 120 - i * END_LINE_GAP) / 40)); if (a <= 0) return;
    ctx.globalAlpha = a; const last = i === lines.length - 1;
    ctx.font = (last ? '16px ' : '11px ') + FONT; ctx.fillStyle = r === 'genocide' ? (l.startsWith('THE UNLIT') ? '#c8a8ff' : '#c02020') : last || l === 'THE END' || l === 'TRUE ENDING' ? '#ffd84a' : '#fff';
    ctx.fillText(l, W / 2, 24 + i * 22);
  });
  ctx.globalAlpha = 1;
  if (endT > endingLen() && frame % 60 < 40) { ctx.font = '10px ' + FONT; ctx.fillStyle = '#ccc'; ctx.fillText(memEndPrompt(), W / 2, 455); }
  ctx.textAlign = 'left';
  return true;
}

// ---------------------------------------------------------------------
//  ROUTE-SPECIFIC FINALES
// ---------------------------------------------------------------------
// pacifist: your friends burst in and stop the fight with Hollin
function friendsBurst() {
  const f = G.flags, fr = friendList();
  f.hollinSpared = true; f.friendsHere = true; Audio2.crash(); shake = 8;
  fr.forEach((p, i) => { const o = spawnAt({ type: 'npc', kind: p.kind, name: p.id, x: 0, y: 0, talk: [['* ...']] }, -60 - i * 40, 9 * T); flyTo(o, 3 * T + i * 2 * T, 9 * T, null, 4); });
  after(90, () => convo([
    ['Pell', ['* STOP!!!', '* Hollin, put your antlers DOWN this instant!']],
    ['Hollin', ['* ...Pell?']],
    ['Talon', ['* HOO-HAH! THE GREAT TALON AND FRIENDS HAVE ARRIVED TO STOP THIS FIGHT!']],
    ['Dozy', ['* sorry we\'re late, kid. talon got us lost.']],
    ['Talon', ['* IT WAS A VERY CONFUSING HALLWAY!']],
    ['Quill', ['* ...It was one straight hallway.']],
    ['Hollin', ['* All of you... came here. For one human?']],
    ['Pell', ['* No, you old fool. For our friend.']]], wickScene));
}
// Dozy, the genocide final boss: three phases, a truce, and a last stand
function dozyPattern(b) {
  const e = b.e;
  if (b.turn === 1) e.def = 6;
  const L = ['let\'s get this over with.', 'you know, i used to think you could still turn it around.', 'talon taught me this one. she called it "the hoot of justice."',
    'every ember on these walls had a name.', 'you\'re not even having fun, are you? you\'re just... doing it.', 'pell made us cocoa once. back when we were little.',
    'you could just stop. you know that, right?', 'heh. still here, huh.', 'okay. no more warm-ups.', 'this one\'s for talon.',
    'she practiced her salute every single morning. did you know that?', 'i\'m getting really tired, kid.', 'the embers are getting brighter. they\'re all watching.',
    'you hit like you\'ve done this before. ...you have, haven\'t you.', 'okay. listen.'];
  if (b.turn <= 15) {
    b.talkText = L[b.turn - 1];
    if (b.hp <= Math.round(b.max * 0.12)) b.talkText = '(Dozy staggers. His lantern flares, and he gets back up.) ' + b.talkText;
    if (b.turn === 9) b.angry = true; // phase 2: faster and meaner
    return [, 'featherFall', 'moonbeam', 'hootRing', 'owlSwoop', 'moonbeam', 'featherFall', 'hootRing', 'dozyFinal',
      'talonDive', 'owlSwoop', 'moonbeam', 'talonDive', 'hootRing', 'dozyFinal', 'talonDive'][b.turn];
  }
  if (b.turn === 16) { b.spareable = true; b.talkText = '...truce? you spare me, i let you through. nobody else has to go out. what do you say?'; return 'dozyCalm'; }
  b.spareable = false;
  if (b.turn === 17) { b.talkText = '...yeah. figured. okay. lights out.'; b.dozyDark = true; return 'lanternDark'; }
  if (b.turn < 21) { b.dozyDark = true; b.talkText = ['can you even see? i can\'t really either.', 'just a little longer...', 'c\'mon, lantern. stay lit. please.'][b.turn - 18]; return b.turn === 20 ? 'lanternDark2' : 'lanternDark'; }
  // his lantern runs out of oil: his guard drops and the fight can end
  b.dozyDark = false; b.angry = false; e.def = -30;
  b.talkText = b.turn === 21 ? '...huh. outta oil.' : '...';
  return 'dozyTired';
}
// the last stand: the box goes dark, lit only by Dozy's swinging lantern
function drawLanternDark(b) {
  if (!b.dozyDark || (b.phase !== 'dodge' && b.phase !== 'talk')) return;
  const bx = b.box, lx = bx.x + bx.w / 2 + Math.sin(frame / 35) * bx.w * 0.38, ly = bx.y + bx.h * 0.4 + Math.cos(frame / 23) * bx.h * 0.25, r = 62;
  // darkness on the overlay canvas, with soft holes for the lantern and your own little flame
  dctx.globalCompositeOperation = 'source-over'; dctx.clearRect(0, 0, 640, 480);
  dctx.fillStyle = 'rgba(4,4,12,0.97)'; dctx.fillRect(bx.x + 4, bx.y + 4, bx.w - 8, bx.h - 8);
  dctx.globalCompositeOperation = 'destination-out';
  holeAt(lx, ly, r); holeAt(b.soul.x, b.soul.y, 22);
  dctx.globalCompositeOperation = 'source-over';
  ctx.save(); ctx.drawImage(darkCv, 0, 0);
  ctx.fillStyle = '#ffcf5a'; ctx.fillRect(lx - 4, ly - 5, 8, 9); ctx.fillStyle = '#2a2a33'; ctx.fillRect(lx - 1, ly - 12, 2, 7);
  ctx.restore();
}
Object.assign(PATTERNS, {
  friendsBurst: { w: 200, h: 140, run(b, t) { if (t === 40) { Audio2.crash(); b.result = 'interrupted'; Audio2.stop(); endBattle(); } } },
  talonDive: { w: 230, h: 170, run(b, t, sp) {
    if (t % 32 === 4) { const x = Math.max(b.box.x + 14, Math.min(b.box.x + b.box.w - 14, b.soul.x + (Math.random() - 0.5) * 40));
      warnCol(b, x, 24, xx => shot(b, xx, b.box.y - 20, 0, 7 * sp, { kind: 'owl', r: 12, flip: false })); }
    if (t % 10 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 1.4 * sp, { kind: 'feather', r: 4, ph: Math.random() * 6, upd: o => { o.x += Math.sin(o.age / 7 + o.ph) * 1.5; } });
  } },
  lanternDark: { w: 230, h: 170, run(b, t, sp) { PATTERNS.featherFall.run(b, t, sp * 0.9); if (t % 26 === 2 && t < 230) PATTERNS.moonbeam.run(b, 2, sp); } },
  lanternDark2: { w: 240, h: 170, run(b, t, sp) { PATTERNS.lanternDark.run(b, t, sp); if (t % 45 === 5) PATTERNS.hootRing.run(b, 5, sp * 0.8); if (t % 32 === 4) PATTERNS.talonDive.run(b, 4, sp * 0.9); } },
  dozyTired: { w: 200, h: 140, run(b, t) { if (t % 50 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 0.9, { kind: 'feather', r: 4, ph: 0, harmless: true }); } },
  dozyCalm: { w: 200, h: 140, run(b, t) { if (t % 40 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 0.7, { kind: 'feather', r: 4, ph: 0, harmless: true }); } },
});
