"use strict";
// =====================================================================
//  LANTERNFALL — The Glimmermere: Captain Lure of the Lantern Guard
//  LURE: an anglerfish knight. Her glowing lure ("Glim") is her lantern.
//        The Great Lantern under Lumen Crossing is dying, and a Surface
//        light could keep it burning for a hundred years. Yours.
//  POM:  the penguin kid from Rimefall. Lure's biggest fan.
//  Loaded after snow.js, before the main script. mireInit() is called
//  from index.html once SONGS / THEMES / SOLID / ROOMS exist.
// =====================================================================

// Tiles added here:  r tall reeds (walkable, you can hide in them)
//                    b boardwalk   m glowshroom (solid)
//                    e w n s  rushing current (carries you east/west/north/south)
const MIRE_ROOMS = {
  mireshore: {
    name: 'Glimmermere Shore', song: 'mire', theme: 'marsh', left: 'talonfield', right: 'reeds', entryY: 7,
    map: [
      "####################",
      "##mm#####mm#####mm##",
      "#m......m....m....m#",
      "#..................#",
      "#.......~~~~.......#",
      "........~~~~........",
      "....................",
      "....................",
      "....................",
      "........~~~~........",
      "#.......~~~~.......#",
      "#..................#",
      "#m....m......m....m#",
      "##mm#####mm#####mm##",
      "####################"],
    objects: [
      { type: 'save', x: 3, y: 3 },
      { type: 'sign', x: 5, y: 3, text: ['"THE GLIMMERMERE. Where the lost lights drift."', '(Someone has added: "AND WHERE THE LANTERN GUARD PATROLS. BEHAVE.")'] },
      { type: 'furn', kind: 'lily', x: 10, y: 3, text: ['* (A whisperlily. It repeats the last thing it heard.)', '* "...is this thing working? Hello? HELLO?"'] },
      { type: 'furn', kind: 'lily', x: 6, y: 11, text: ['* (A whisperlily.)', '* "I wish the lanterns would stay lit. Just one more year."'] },
      { type: 'furn', kind: 'lily', x: 15, y: 11, text: ['* (A whisperlily.)', '* "...Glim, quit flickering. I need you bright tomorrow."'] },
      { type: 'furn', kind: 'booth', x: 12, y: 3, text: ['* (Another sentry booth. There\'s snow on the roof.)', '* (There is no snow anywhere near here. Someone brought it from home.)'] },
      { type: 'furn', kind: 'none', x: 13, y: 3 },
    ]
  },
  reeds: {
    name: 'The Whispering Reeds', song: 'mire', theme: 'marsh', left: 'mireshore', right: 'currents', entryY: 7,
    map: [
      "####################",
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~~~~~~~~.....~~~~",
      "~~~~~~~~~~~.....~~~~",
      "~~~~~~~~~~~~~~~~~~~~",
      "....rrrrrrrrrrrr....",
      "....rrrrrrrrrrrr....",
      "....rrrrrrrrrrrr....",
      "....rrrrrrrrrrrr....",
      "....rrrrrrrrrrrr....",
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~~~~~~~~~~~~~~~~~",
      "mm~~~~~~~~~~~~~~~~mm",
      "mmmm~~~~~~~~~~~~mmmm",
      "####################"],
    objects: [
      { type: 'sign', x: 17, y: 5, text: ['"REEDWAY. Good for hiding. Bad for finding lost shoes."'] },
      { type: 'furn', kind: 'lily', x: 1, y: 9, text: ['* (A whisperlily.)', '* "One light. That\'s all it would take."'] },
    ]
  },
  currents: {
    name: 'The Rushing Channels', song: 'mire', theme: 'marsh', left: 'reeds', right: 'archive', entryY: 7,
    map: [
      "####################",
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~~~....~~~~~~~~~~",
      "~swwww....~~~~~~~~~~",
      "~s~~~~~n~~~~~~~~~~~~",
      "....eeen~~~~~~~~....",
      "....~~~~~~~~~~~.....",
      "....wwwwwwwwwww.....",
      "....~~~~~~~~~~~.....",
      "....eeees~~~~~~.....",
      "~~~n~~~~s~~~~~~n~~~~",
      "~~~n~~~....~~~~n~~~~",
      "~~~nwww....eeeen~~~~",
      "~~~~~~~....~~~~~~~~~",
      "####################"],
    objects: [
      { type: 'sign', x: 3, y: 6, text: ['"The currents of the Glimmermere always know where they\'re going."', '"Follow the arrows. Never swim against them."'] },
      { type: 'sign', x: 8, y: 2, text: ['(Scratched into a rock:)', '"TALON WAS HERE. TALON IS NOT LOST. TALON IS EXPLORING."'] },
      { type: 'item', x: 10, y: 13, item: 'Kelp Roll', flag: 'item_kelp' },
    ]
  },
  archive: {
    name: 'Hall of Drowned Lanterns', song: 'archive', theme: 'marsh', left: 'currents', right: 'boardwalk', entryY: 7, floaters: true,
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
      "#~~~~~~~~~~~~~~~~~~#",
      "#~~~~~~~~~~~~~~~~~~#",
      "####################",
      "####################"],
    objects: [
      { type: 'sign', x: 3, y: 3, text: ['"THE HALL OF DROWNED LANTERNS."', '"When a lantern goes out, we bring it here, so it is not alone in the dark."'] },
      { type: 'sign', x: 7, y: 3, text: ['"Before the Door was sealed, Surface folk would come down and leave their lights burning for us."', '"A Surface light, they say, never goes out on its own."'] },
      { type: 'sign', x: 11, y: 3, text: ['"When the Great Dimming began, the Surface sealed the Door. They were afraid the dark would follow them up."', '"...We were never the dark. We were only the ones left in it."'] },
      { type: 'sign', x: 15, y: 3, text: ['"The Great Lantern beneath Lumen Crossing is the last of the old lights."', '"When it goes out, so do we. Keep it burning."'] },
      { type: 'furn', kind: 'dlamp', x: 5, y: 3, text: ['* (A cold, empty lantern. A paper tag reads: "For Mira, who loved the rain.")'] },
      { type: 'furn', kind: 'dlamp', x: 9, y: 3, text: ['* (A cold, empty lantern. The tag reads: "Grandpa Tusk. Kept it lit 90 years. Rest now.")'] },
      { type: 'furn', kind: 'dlamp', x: 13, y: 3, text: ['* (A cold, empty lantern. The tag is blank.)', '* (Somehow that\'s the saddest one.)'] },
      { type: 'furn', kind: 'candle', x: 3, y: 10, text: ['* (A single candle, still burning among the dead lanterns.)', '* (You could swear its flame just turned to look at you.)'] },
      { type: 'furn', kind: 'lily', x: 17, y: 10, text: ['* (A whisperlily.)', '* "I\'m gonna be in the Lantern Guard when I grow up! Just like Captain Lure!"', '* (It sounds a lot like Pom.)'] },
      { type: 'npc', kind: 'crab', name: 'Clatter', x: 16, y: 5, voice: 1100, onTalk: () => openShop(SHOP_CLATTER) },
    ]
  },
  boardwalk: {
    name: 'Lurelight Boardwalk', song: 'mire', theme: 'marsh', left: 'archive', right: 'lookout', entryY: 7,
    map: [
      "####################",
      "mmm#mmmm####mmmm#mmm",
      "....................",
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~~~~~~~~~~~~~~~~~",
      "bbbbbbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbbbbbbbb",
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~~~~~~~~~~~~~~~~~",
      "~~~~~~~~~~~~~~~~~~~~",
      "mm~~~~mm~~~~~~mm~~mm",
      "####################"],
    objects: []
  },
  lookout: {
    name: "Lure's Lookout", song: null, theme: 'cliff', left: 'boardwalk', right: 'path', entryY: 7,
    map: [
      "####################",
      "####################",
      "##mm############mm##",
      "#..................#",
      "#..................#",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "#..................#",
      "#..................#",
      "####################",
      "####################",
      "####################"],
    objects: [
      { type: 'save', x: 2, y: 4 },
      { type: 'furn', kind: 'barrel', x: 16, y: 4, onTalk: () => talkBarrel() },
      { type: 'sign', x: 4, y: 3, text: ['"LANTERN GUARD LOOKOUT. From here you can see every light in the Glimmermere."', '"There used to be more."'] },
    ]
  },
};
Object.assign(STORY_ROOMS, MIRE_ROOMS);
STORY_ROOMS.talonfield.right = 'mireshore';
ENCOUNTERS.mireshore = ['bubblegill', 'reedle'];
ENCOUNTERS.reeds = ['bubblegill', 'reedle'];

const SHOP_CLATTER = {
  name: 'Clatter', greet: '* Click click! Welcome to Clatter\'s! Everything is waterproof. Even the prices.', draw: drawCrab,
  items: [['Kelp Roll', 10], ['Glowmilk', 18], ['Old Oar', 45], ['Rain Poncho', 45]],
};
Object.assign(SNOW_ITEMS, {
  'Kelp Roll':   { desc: 'Rice and kelp, rolled tight. Heals 12 HP.', use: 'You eat the Kelp Roll. Salty and satisfying. Recovered 12 HP!', heal: 12 },
  'Glowmilk':    { desc: 'Milk that glows faintly. Don\'t ask from what. Heals 20 HP.', use: 'You drink the Glowmilk. Your teeth glow for a second. Recovered 20 HP!', heal: 20 },
  'Old Oar':     { desc: 'A heavy oar with a cracked blade. AT +5.', equip: 'weapon', at: 5 },
  'Rain Poncho': { desc: 'A bright yellow poncho. Nothing gets through. DF +5.', equip: 'armor', df: 5 },
});
SPK.Lure = 380; SPK.Pom = 950;

const MIRE_SONGS = {
  mire: { bpm: 84, wave: 'triangle', legato: 2.2, bass: [40, 43, 45, 38], arp: true,
    lead: [64,0,0,67,71,0,0,69, 67,0,64,0,62,0,0,0, 64,0,0,67,72,0,71,0, 69,0,0,0,0,0,0,0,
           64,0,0,67,71,0,74,0, 72,0,71,0,69,0,67,0, 66,0,67,0,69,0,71,0, 64,0,0,0,0,0,0,0] },
  archive: { bpm: 60, wave: 'triangle', legato: 4, bass: [40, 45, 43, 38],
    lead: [76,0,0,0,0,0,74,0, 71,0,0,0,0,0,0,0, 72,0,0,0,0,0,71,0, 67,0,0,0,0,0,0,0] },
  chase: { bpm: 168, legato: 0.6, bass: [40, 40, 43, 45], bassEvery: 2,
    lead: [64,0,64,67,0,64,70,0, 69,0,67,0,64,0,62,0, 64,0,64,67,0,64,71,0, 72,0,71,0,69,0,67,0] },
  lure: { bpm: 176, legato: 0.65, bass: [40, 40, 43, 43, 45, 45, 47, 47], bassEvery: 2,
    lead: [76,0,76,0,79,0,76,74, 0,76,0,72,0,71,0,69, 71,0,72,0,74,0,76,0, 79,0,0,81,79,0,76,0,
           76,0,76,0,83,0,81,79, 0,78,0,76,0,74,0,71, 72,0,74,0,76,0,79,0, 76,0,74,0,71,0,0,0] },
  lureSad: { bpm: 62, wave: 'triangle', legato: 3.5, bass: [40, 36, 38, 35],
    lead: [71,0,0,0,69,0,67,0, 66,0,0,0,64,0,0,0, 67,0,0,0,66,0,64,0, 63,0,0,0,0,0,0,0] },
};

// called by index.html after its globals exist
function mireInit() {
  Object.assign(SONGS, MIRE_SONGS);
  THEMES.marsh = { floor: '#1d3540', floor2: '#213b47', wall: '#0b141c', wallHi: '#15263a' };
  THEMES.cliff = { floor: '#4a4248', floor2: '#524950', wall: '#1c171e', wallHi: '#2c2430' };
  SOLID.add('m');
  ROOMS.path.left = 'lookout';
  // the beercar drives through every room in ROOM_ORDER — put the Glimmermere in its path
  const i = ROOM_ORDER.indexOf('talonfield');
  ROOM_ORDER.splice(i + 1, 0, 'mireshore', 'reeds', 'currents', 'archive', 'boardwalk', 'lookout');
  const tallow = ROOMS.path.objects.find(o => o.name === 'Tallow');
  if (tallow) {
    tallow.talk[0][0] = '* Whoa. You came through Rimefall AND the Glimmermere? And nobody caught you?';
    tallow.talk[0][1] = '* Talon\'s been trying to catch a human for YEARS. And Captain Lure NEVER misses!';
  }
}

// ---------------------------------------------------------------------
//  Little helpers: timers, cutscene lock, objects
// ---------------------------------------------------------------------
let mtimers = [], cutLock = false, spot = null, chase = null, bw = null;
function after(n, cb) { mtimers.push({ n, cb }); }
const findK = k => objs.find(o => o.kind === k);
function oX(o) { return o.fx !== undefined ? o.fx : o.x * T; }
function oY(o) { return o.fy !== undefined ? o.fy : o.y * T; }
function spawnAt(o, fx, fy) { o.fx = fx; o.fy = fy; o.x = -99; o.y = -99; objs.push(o); return o; }
function pomObj(tx, ty, extra) { return Object.assign({ type: 'npc', kind: 'penguin', name: 'Pom', x: tx, y: ty, voice: 950, talk: [['* ...']] }, extra || {}); }
function lureObj(tx, ty, extra) { return Object.assign({ type: 'npc', kind: 'lure', name: 'Lure', x: tx, y: ty, voice: 380, talk: [['* ...']] }, extra || {}); }
function lureSay(lines, onDone) { say(lines, { name: 'Lure', voice: 380, onDone }); }
function pomSay(lines, onDone) { say(lines, { name: 'Pom', voice: 950, onDone }); }

// ---------------------------------------------------------------------
//  Room entry
// ---------------------------------------------------------------------
function mireEnter(id) {
  const f = G.flags;
  mtimers = []; cutLock = false; spot = null; chase = null; bw = null;
  // walked away from a collapsed Lure
  if (id !== 'lookout' && f.lureDown && !f.lureSpared && !f.lureLeft) f.lureLeft = true;
  if (id === 'mireshore') {
    if (!f.talonGone) objs.push(owl('dozy', 14, 3, { onTalk: talkDozyMire }));
    else { const b = objs.find(o => o.kind === 'booth'); if (b) b.text = ['* (The booth is empty. A note is pinned to the pillow.)', '* "gone home. -d"']; }
  }
  if (id === 'reeds' && !f.reedDone) {
    objs.push(lureObj(13, 2));
    if (f.talonDone && !f.talonGone) objs.push(owl('talon', 11, 3));
  }
  if (id === 'currents' && f.reedDone && !f.boardDone)
    objs.push(pomObj(18, 8, { talk: [['* Hiya! Took you long enough!', '* How did I get here? I swam, duh! Penguins, remember?', '* You should try it! ...Actually, don\'t. You\'d sink like a rock.', '* Captain Lure went that way! Come on!'],
                                      ['* Follow the arrows in the water! That\'s what my mom says. About everything.']] }));
  if (id === 'boardwalk' && !f.boardDone) bw = { stage: 0 };
  if (id === 'lookout') {
    if (!f.lureDone) objs.push(lureObj(14, 7));
    else if (f.lureDown && !f.lureSpared && !f.lureLeft) objs.push(lureObj(12, 7, { down: true, onTalk: talkLureDown }));
    if (f.lureDone) Audio2.play(f.lureDown && !f.lureSpared && !f.lureLeft ? SONGS.lureSad : SONGS.mire);
  }
}

// ---------------------------------------------------------------------
//  Per-frame triggers (called from storyStep). true = swallow the frame.
// ---------------------------------------------------------------------
function mireStep() {
  const f = G.flags, id = G.room;
  for (const tm of mtimers.slice()) if (--tm.n <= 0) { mtimers.splice(mtimers.indexOf(tm), 1); tm.cb(); }
  if (spot) moveSpot();
  if (chase) updateChase();
  if (cutLock) return true;
  if (id === 'currents' && pushCurrent()) return true;
  if (id === 'mireshore' && !f.pomMet && G.x > 5 * T) { pomIntro(); return true; }
  if (id === 'reeds' && !f.reedDone && G.x > 8 * T) { reedScene(); return true; }
  if (id === 'boardwalk' && bw) {
    if (bw.stage === 0 && G.x > 3 * T) { chaseStart(); return true; }
    if (bw.stage === 2 && G.x > 15 * T) { chaseEnd(); return true; }
  }
  if (id === 'lookout' && !f.lureDone && !f.lureScene && G.x > 7 * T) { lureScene(); return true; }
  return false;
}

// ---- rushing currents: carried tile by tile until you reach still ground ----
const CUR = { e: [1, 0], w: [-1, 0], n: [0, -1], s: [0, 1] };
function pushCurrent() {
  const cx = Math.floor(G.x / T), cy = Math.floor(G.y / T);
  const d = CUR[tiles[cy] && tiles[cy][cx]];
  if (!d || !tileFreeForSlide(cx + d[0], cy + d[1])) { G.onCurrent = false; return false; }
  G.slide = { tx: (cx + d[0]) * T + 16, ty: (cy + d[1]) * T + 20 };
  G.dir = d[0] > 0 ? 'right' : d[0] < 0 ? 'left' : d[1] < 0 ? 'up' : 'down'; walkAnim = 0;
  if (!G.onCurrent) Audio2.whoosh();
  G.onCurrent = true;
  return true;
}

// ---------------------------------------------------------------------
//  SCENE: Pom catches up (Glimmermere Shore)
// ---------------------------------------------------------------------
function pomIntro() {
  const f = G.flags; f.pomMet = true; cutLock = true; G.dir = 'left'; walkAnim = 0;
  const p = spawnAt(pomObj(0, 0), -40, Math.max(5 * T, Math.min(9 * T, G.y - 28)));
  const mid = f.talonGone
    ? ['* Everyone in Rimefall is acting weird. Talon didn\'t come home last night.', '* And Dozy won\'t tell any jokes. Not even the owl ones.', '* ...Anyway!']
    : ['* Talon told the WHOLE TOWN you two are friends now! She made a speech! It was forty minutes long!'];
  pomSay(['* HEY!!! HUMAN!!! WAIT UP!!!'], () => flyTo(p, G.x - 44, G.y - 2, () => {
    pomSay(['* Huff... huff... I followed you all the way from Rimefall!'].concat(mid, [
      '* Guess what? This is the Glimmermere! Captain Lure patrols here!',
      '* She\'s the head of the whole Lantern Guard! She can throw a harpoon across a whole lake!',
      '* One time she punched a waterfall and it went BACKWARDS!', '* I\'m gonna go find her! Come on!!']),
      () => { flyTo(p, W + 60, G.y - 2, null, 3.5); cutLock = false; });
  }, 3.5));
}

function talkDozyMire() {
  say(['* oh. hey, kid. fancy meeting you here.'], { name: 'Dozy', voice: 300, choices: ['Chat', 'Lure?'], onChoice: c => {
    if (c === 0) say(['* yeah, i\'ve got a station here too. two stations. double the naps.', '* that\'s called efficiency.'], { name: 'Dozy', voice: 300 });
    else say(['* captain lure? she runs the lantern guard. tough as an old anchor.',
              '* she\'s not a bad fish. she just thinks the whole hollowdeep is hers to carry.',
              '* ...kinda like someone else i know. bigger. louder. has a cape.',
              '* if she ever corners you, don\'t rush it. hang in there.',
              '* she\'s an anglerfish. deep water fish. out here in the open air...',
              '* ...she runs out of breath eventually. hoo knew.'], { name: 'Dozy', voice: 300 });
  } });
}

// ---------------------------------------------------------------------
//  SCENE: hiding in the reeds
// ---------------------------------------------------------------------
const TALON_REPORT = [
  ['Talon', ['* C-CAPTAIN LURE! TALON FEATHERSTONE, REPORTING FOR DUTY!', '* ...I MEAN, NOT DUTY. I AM NOT IN THE GUARD. YET. JUST REPORTING!']],
  ['Lure', ['* Talon. You sent word there was a human in Rimefall.']],
  ['Talon', ['* I DID! I MEAN... THERE WAS! WE HAD A MAGNIFICENT BATTLE!', '* AND THEN WE BECAME FRIENDS. AND THEN THE HUMAN WENT THIS WAY. ...OOPS.']],
  ['Lure', ['* ...You let it go.']],
  ['Talon', ['* CAPTAIN, THE HUMAN IS KIND! THEY NEVER EVEN TRIED TO HURT ME!', '* SURELY THERE IS ANOTHER WAY TO—']],
  ['Lure', ['* There isn\'t, Talon.', '* Every year another lantern goes out. The Great Lantern under Lumen Crossing is all we have left, and it\'s dimming.',
            '* A light from the Surface could keep it burning for a hundred years.', '* One light. That\'s all it would take.']],
  ['Talon', ['* ...']],
  ['Lure', ['* Go home, Talon. I\'ll take care of this myself.']],
  ['Talon', ['* ...YES, CAPTAIN.']],
];
const LURE_GRIEF = [
  [null, ['* (Captain Lure is standing on the dock, holding something red and torn.)', '* (It\'s Talon\'s cape.)']],
  ['Lure', ['* She sent word the second she spotted you. So proud of herself.', '* "I FOUND ONE, CAPTAIN! I WILL BRING IT TO YOU MYSELF!"', '* I told her to wait for me.', '* ...She never could wait for anything.']],
  ['Lure', ['* I know you\'re out there, human.', '* I was going to take your light to keep the Hollowdeep burning.', '* Now I\'m taking it for her.']],
];
function reedScene() {
  const f = G.flags; f.reedDone = true; cutLock = true; G.dir = 'up'; walkAnim = 0;
  Audio2.stop();
  const lu = findK('lure'), tal = findK('talon'), gone = !!f.talonGone;
  const sweep = () => say(['* (A beam of cold, blue light sweeps out over the reeds...)'], { onDone: () => {
    spot = { x: oX(lu) + 5, y: oY(lu) + 50, path: [[5 * T, 6 * T, 3], [15 * T, 8 * T, 3], [7 * T, 9 * T, 3], [G.x + 28, G.y - 14, 1.4]], cb: () => after(50, () =>
      say(['* (The light stops right beside you.)', '* (You can hear Lure breathing.)', '* (...)'], { onDone: () => after(40, () => {
        spot = null;
        lureSay(gone ? ['* ...Not here.', '* Not yet.'] : ['* ...Hm.', '* Must have been a fish.'], () => {
          Audio2.whoosh(); flyTo(lu, oX(lu) + 16, -80, null, 5);
          after(60, pomPop);
        });
      }) })) };
  } });
  if (tal) convo(TALON_REPORT, () => { flyOff(tal, -1, 2); after(70, sweep); });
  else convo(LURE_GRIEF, () => after(30, sweep));
}
function pomPop() {
  const f = G.flags;
  const p = spawnAt(pomObj(0, 0), G.x + 18, G.y - 28); Audio2.blip(1200);
  const lines = f.talonGone
    ? ['* ...H-hey. It\'s me.', '* Captain Lure looked really, really sad.', '* Was that... Talon\'s cape?', '* ...', '* I\'m sure Talon\'s fine. She\'s probably just exploring. Yeah.', '* ...Come on. Let\'s go.']
    : ['* YO!!! Did you SEE that?! That was CAPTAIN LURE!', '* She looked RIGHT AT US! I almost fainted! In a cool way!',
       '* Wait... why were YOU hiding? Is she looking for you?', '* Are you, like, her RIVAL?! That\'s SO COOL. I\'m gonna watch EVERYTHING!', '* Come on, she went east!'];
  pomSay(lines, () => { flyTo(p, W + 60, p.fy + 24, null, 3.5); cutLock = false; Audio2.play(SONGS.mire); });
}
function moveSpot() {
  if (!spot.path.length) return;
  const [tx, ty, sp] = spot.path[0], dx = tx - spot.x, dy = ty - spot.y, d = Math.hypot(dx, dy);
  if (d <= sp) {
    spot.x = tx; spot.y = ty; spot.path.shift();
    if (!spot.path.length && spot.cb) { const cb = spot.cb; spot.cb = null; cb(); }
  } else { spot.x += dx / d * sp; spot.y += dy / d * sp; }
}

// ---------------------------------------------------------------------
//  SCENE: the harpoon chase on the boardwalk  (keep moving!)
// ---------------------------------------------------------------------
function chaseStart() {
  bw.stage = 1; cutLock = true; G.dir = 'up'; walkAnim = 0; Audio2.stop();
  const lu = spawnAt(lureObj(0, 0), Math.min(16 * T, G.x + 3 * T), -70);
  Audio2.whoosh();
  flyTo(lu, lu.fx + 16, 2 * T + 22, () => {
    shake = 8; Audio2.crash();
    lureSay(['* There you are.', '* Hold still, kid. This\'ll be over quick.'], () => {
      say(['* (Harpoons will strike wherever the red rings appear. Keep moving!)'], { onDone: () => {
        bw.stage = 2; cutLock = false; chase = { t: 0 }; Audio2.play(SONGS.chase);
      } });
    });
  }, 6);
}
function updateChase() {
  chase.t++;
  const lu = findK('lure');
  if (lu && !lu.flight) { const want = Math.max(T, Math.min(17 * T, G.x - 16)); lu.fx += Math.max(-2.6, Math.min(2.6, want - lu.fx)); }
  if (chase.t % 50 === 20) {
    const dx = down.has('right') ? 1 : down.has('left') ? -1 : 0, dy = down.has('down') ? 1 : down.has('up') ? -1 : 0;
    const cx = Math.max(T, Math.min(W - T, G.x + dx * 46)), cy = Math.max(6 * T + 10, Math.min(9 * T - 8, G.y - 2 + dy * 24));
    objs.push({ type: 'furn', kind: 'htarget', x: -99, y: -99, fx: cx - 16, fy: cy - 16, cx, cy, life: 42 });
    Audio2.blip(300);
  }
  for (const o of objs.slice()) {
    if (o.kind === 'htarget' && --o.life <= 0) {
      o.kind = 'hstuck'; o.life = 70;
      if (Math.hypot(G.x - o.cx, G.y - 2 - o.cy) < 20 && !CHEAT.god) { G.hp = Math.max(1, G.hp - 3); Audio2.hurt(); shake = 7; }
      else Audio2.slash();
    } else if (o.kind === 'hstuck' && --o.life <= 0) objs = objs.filter(x => x !== o);
  }
}
function chaseEnd() {
  bw.stage = 3; chase = null; cutLock = true; G.dir = 'right'; walkAnim = 0;
  objs = objs.filter(o => o.kind !== 'htarget' && o.kind !== 'hstuck');
  Audio2.stop();
  const lu = findK('lure');
  const p = spawnAt(pomObj(0, 0), W + 40, 7 * T);
  flyTo(p, 17 * T + 16, 7 * T + 24, () => {
    pomSay(['* YO!!! Did you SEE that?!', '* Captain Lure was throwing harpoons RIGHT AT YOU! She NEVER misses! ...Well, she missed you. Like, a LOT.',
            '* I KNEW it! You\'re her RIVAL! That\'s why you were hiding in the reeds!', '* Okay okay okay, I\'m gonna watch the whole fight from right he—'], () => {
      Audio2.crack(); shake = 10; p.kind = 'pomdangle'; p.fx = 17 * T; p.fy = 8 * T;
      say(['* (CRACK!)', '* (The old boards snap under Pom\'s feet!)'], { onDone: () =>
        pomSay(['* W-WHOA!!! I\'m slipping!!!', '* The current\'s way too fast here! I can\'t swim in this!! HELP!!!'], () => {
          if (lu) { Audio2.whoosh(); flyTo(lu, G.x - 70, G.y - 2, null, 6); }
          after(40, () => say(['* (Pom is hanging off the edge of the boardwalk.)', '* (Behind you, Captain Lure lands on the boards.)'],
            { choices: ['Help Pom', 'Stay back'], onChoice: c => c === 0 ? boardHelp(p, lu) : boardStay(p, lu) }));
        }) });
    });
  }, 4);
}
function boardHelp(p, lu) {
  G.flags.boardHelped = true;
  say(['* (You run over, grab Pom\'s flipper, and pull with everything you\'ve got.)', '* (...Pom is back on the boards!)'], { onDone: () => {
    p.kind = 'penguin'; p.fy = 7 * T; Audio2.item();
    convo([[null, ['* (Captain Lure slowly lowers her harpoon.)', '* (Her lure-light flickers, like it isn\'t sure what to do.)']], ['Lure', ['* ...', '* Get that kid home.']]], () => {
      if (lu) { Audio2.whoosh(); flyTo(lu, oX(lu) + 16, -80, null, 5); }
      after(50, () => pomSay(['* Th-th-thanks...', '* You saved me! Even with Captain Lure RIGHT THERE!', '* ...Hey. Why is Captain Lure after you, anyway?',
        '* (You explain about your light.)', '* ...She wants to TAKE it? But... it\'s YOURS.', '* ...',
        '* I think I\'m gonna go home now. I gotta think about some stuff.', '* Be careful, okay? See ya, human!'], () => boardEnd(p)));
    });
  } });
}
function boardStay(p, lu) {
  G.flags.boardStayed = true;
  const rescue = () => {
    p.kind = 'penguin'; p.fy = 7 * T; Audio2.item();
    convo([[null, ['* (Captain Lure hauls Pom up with one fin.)']], ['Lure', ['* Careful, kid. These boards are older than I am.']],
           ['Lure', ['* ...And you just stood there.']], [null, ['* (She doesn\'t even look at you as she leaps away.)']]], () => {
      if (lu) { Audio2.whoosh(); flyTo(lu, oX(lu) + 16, -80, null, 5); }
      after(50, () => pomSay(['* C-Captain Lure saved me...!', '* She\'s so cool...', '* ...', '* You didn\'t help, though.', '* ...I\'m gonna go home.'], () => boardEnd(p)));
    });
  };
  if (lu) { Audio2.whoosh(); flyTo(lu, 16 * T + 8, 7 * T + 24, rescue, 7); } else rescue();
}
function boardEnd(p) {
  flyTo(p, -60, p.fy + 24, null, 3.5);
  G.flags.boardDone = true; bw = null; cutLock = false; Audio2.play(SONGS.mire);
}

// ---------------------------------------------------------------------
//  SCENE: Lure's Lookout — the confrontation
// ---------------------------------------------------------------------
function lureScene() {
  const f = G.flags; f.lureScene = true; cutLock = true; G.dir = 'right'; walkAnim = 0;
  let lines;
  if (f.talonGone) lines = ['* So. You came.', '* No speeches this time.', '* I promised Talon I\'d be the one to bring you in.', '* I keep my promises.', '* COME ON!!!'];
  else {
    lines = ['* So. You came anyway.', '* Funny. Everyone in the Hollowdeep keeps telling me about you.',
             '* Talon says you\'re her best friend. Dozy says you\'re "not bad." The penguin kid won\'t stop talking about you.'];
    if (f.boardHelped) lines.push('* And I saw what you did on the boardwalk. ...I\'m not going to pretend I didn\'t.');
    if (f.boardStayed) lines.push('* And then I saw you on the boardwalk. You just stood there.');
    if (!f.pellGone) lines.push('* Even Pell wrote to me. "Please, let the little one go." Her handwriting was shaking.');
    if (isRummage()) lines.push('* ...Also, why does everyone keep mentioning a raccoon with a bag of garbage?', '* ...Oh. That\'s you.');
    lines.push('* But none of them have to stand up here every night and watch the Great Lantern get dimmer.', '* I do.',
               '* I was born after the Dimming started, kid. I\'ve never seen this place properly lit. Not once.',
               '* And then you drop out of the sky, burning brighter than anything down here...',
               '* I\'m sorry. I really am. But it\'s your light, or all of ours.', '* ...ENOUGH TALK! Come on! Show me how bright you burn!!!');
  }
  convo([['Lure', lines]], () => { cutLock = false; startEncounter('lure', { after: lureAfter }); });
}
function lureAfter(res) {
  const f = G.flags, lu = findK('lure');
  f.lureDone = true;
  if (res === 'killed') {
    f.lureGone = true; if (lu) lu.down = true;
    Audio2.play(SONGS.dim);
    convo([['Lure', ['* ...Heh.', '* So that\'s... how bright you burn.', '* Guess I wasn\'t... strong enough... to carry it after all...', '* Glim... stay lit... just a little... longer...']],
           [null, ['* (Lure\'s lure-light flickers...)', '* (...and goes out.)']]], () => { if (lu) objs = objs.filter(o => o !== lu); });
    return;
  }
  f.lureDown = true;
  if (lu) { lu.down = true; lu.onTalk = talkLureDown; }
  Audio2.play(SONGS.lureSad);
  convo([[null, ['* (Lure staggers back...)', '* (Her harpoon slips out of her fins and clatters across the rock.)']],
         ['Lure', ['* hhh... hhk...', '* ...too... dry... up here...']],
         [null, ['* (Lure collapses. Her gills are cracked and dry. She\'s struggling to breathe.)']]]);
}
function talkBarrel() {
  const f = G.flags;
  if (!f.lureDown || f.lureSpared || f.lureLeft) return say(['* (A rain barrel, full of cold, clean water.)']);
  if (f.haveWater) return say(['* (Your hands are already full of water.)']);
  say(['* (A rain barrel, full to the brim with cold, clean water.)'], { choices: ['Scoop some', 'Leave it'], onChoice: c => {
    if (c === 0) { f.haveWater = true; Audio2.item(); say(['* (You cup as much water as your hands can hold.)', '* (Better not spill it.)']); }
  } });
}
function talkLureDown(o) {
  const f = G.flags;
  if (!f.haveWater) return say(['* (Lure is gasping for air. Her gills are dry and cracked.)', '* (She needs water. Fast.)']);
  f.haveWater = false; f.lureSpared = true; cutLock = true;
  say(['* (You pour the water over Lure\'s gills.)'], { onDone: () => {
    o.down = false; Audio2.save();
    convo([['Lure', ['* ...hhh... HAH... hah...', '* ...You. You could\'ve walked away.', '* You could\'ve finished it, even.',
                     '* ...Why would you help the fish who tried to take your light?', '* ...', '* Don\'t answer that. I don\'t think I want to know.',
                     '* Go. Before I get my breath back and change my mind.']],
           [null, ['* (Lure staggers to her feet... and dives off the edge of the cliff.)']]], () => {
      flyTo(o, oX(o) + 16, H + 80, null, 5); Audio2.whoosh();
      after(50, () => say(['* (...SPLASH!)'], { onDone: () => { cutLock = false; Audio2.play(SONGS.mire); } }));
    });
  } });
}

// ---------------------------------------------------------------------
//  ENEMIES
// ---------------------------------------------------------------------
function drawBubblegill(x, y, t, s, mood) {
  const by = y - 24 * s + Math.sin(t / 12) * 3 * s;
  ctx.fillStyle = '#2e8aa8'; ctx.beginPath(); ctx.moveTo(x - 14 * s, by); ctx.lineTo(x - 26 * s, by - 9 * s - Math.sin(t / 6) * 2 * s); ctx.lineTo(x - 26 * s, by + 9 * s + Math.sin(t / 6) * 2 * s); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 6 * s, by - 10 * s); ctx.lineTo(x + 2 * s, by - 18 * s); ctx.lineTo(x + 6 * s, by - 10 * s); ctx.fill();
  ctx.fillStyle = mood === 'angry' ? '#3a9ab8' : '#4ab0c8'; ctx.beginPath(); ctx.ellipse(x, by, 16 * s, 12 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#a8e8f0'; ctx.beginPath(); ctx.ellipse(x + 2 * s, by + 5 * s, 9 * s, 5 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 6 * s, by - 3 * s, 5 * s, 0, 7); ctx.fill();
  ctx.fillStyle = '#10203a';
  if (mood === 'happy') ctx.fillRect(x + 3 * s, by - 3 * s, 6 * s, 1.5 * s);
  else { ctx.beginPath(); ctx.arc(x + 7 * s, by - 3 * s, 2.5 * s, 0, 7); ctx.fill(); }
  if (mood === 'angry') { ctx.fillRect(x + 1 * s, by - 10 * s, 9 * s, 2 * s); }
  ctx.strokeStyle = '#10203a'; ctx.lineWidth = s; ctx.beginPath(); ctx.arc(x + 14 * s, by + 2 * s, 2 * s, 0, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(200,245,255,0.8)';
  for (let i = 0; i < 3; i++) { const k = ((t * 0.5 + i * 18) % 54) / 54; ctx.beginPath(); ctx.arc(x + 17 * s + Math.sin(k * 6 + i) * 3 * s, by - k * 34 * s, (1.5 + k * 3) * s, 0, 7); ctx.stroke(); }
}
function drawReedle(x, y, t, s, mood) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t / 16) * (mood === 'angry' ? 0.25 : 0.12));
  ctx.fillStyle = '#5a8a3a'; ctx.fillRect(-2 * s, -30 * s, 4 * s, 30 * s);
  ctx.fillStyle = '#6aa04a';
  ctx.save(); ctx.translate(-6 * s, -16 * s); ctx.rotate(-0.7 + Math.sin(t / 10) * 0.2); ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 2.5 * s, 0, 0, 7); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(6 * s, -20 * s); ctx.rotate(0.7 - Math.sin(t / 10) * 0.2); ctx.beginPath(); ctx.ellipse(0, 0, 9 * s, 2.5 * s, 0, 0, 7); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#7a4a2a'; ctx.beginPath(); ctx.ellipse(0, -38 * s, 5.5 * s, 10 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#5a8a3a'; ctx.fillRect(-1 * s, -52 * s, 2 * s, 5 * s);
  ctx.fillStyle = '#f0e8c8';
  if (mood === 'happy') { ctx.fillRect(-4 * s, -40 * s, 3 * s, 1 * s); ctx.fillRect(1 * s, -40 * s, 3 * s, 1 * s); }
  else { ctx.fillRect(-4 * s, -42 * s, 2 * s, 3 * s); ctx.fillRect(2 * s, -42 * s, 2 * s, 3 * s); }
  ctx.fillStyle = '#2a1a10'; ctx.fillRect(-1 * s, -35 * s, 2 * s, 2 * s);
  ctx.restore();
}
Object.assign(ENEMIES, {
  bubblegill: {
    name: 'Bubblegill', hp: 42, atk: 5, def: 1, exp: 10, gold: 8, draw: drawBubblegill, scale: 3,
    intro: '* Bubblegill bobs up out of the water!',
    check: '* BUBBLEGILL - ATK 5 DEF 1. Talks only in bubbles. Very sensitive about it.',
    acts: {
      'Blow Bubbles': b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You blow a bubble. Bubblegill blows one back.', b.spareable ? '* You\'ve had a whole conversation. Bubblegill feels understood.' : '* Bubblegill seems intrigued.']; },
      'Hold Breath': b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You hold your breath for as long as you can.', b.spareable ? '* Bubblegill is deeply impressed. It no longer wants to fight.' : '* Bubblegill watches, fascinated.']; },
      Pop: b => { b.angry = true; b.mood = 'angry'; return ['* You pop one of Bubblegill\'s bubbles.', '* That bubble was a WORD. Bubblegill is furious!']; },
    },
    flavor: ['* Bubblegill is blowing bubbles nervously.', '* The air smells like pond water.', '* Bubblegill blinks. It doesn\'t have eyelids, so it just thinks about blinking.'],
    spareFlavor: '* Bubblegill is floating happily.', lowFlavor: '* Bubblegill\'s bubbles are getting smaller.',
    talk: ['blub', 'blub blub?', '(bubble noises)', 'bloop.'], angryTalk: 'BLUB!!!', spareTalk: 'blub <3',
    attacks: ['bubbles', 'bubblePop'],
  },
  reedle: {
    name: 'Reedle', hp: 38, atk: 5, def: 1, exp: 9, gold: 7, draw: drawReedle, scale: 3,
    intro: '* Reedle rustles out of the marsh!',
    check: '* REEDLE - ATK 5 DEF 1. Knows every secret in the Glimmermere. Can\'t keep a single one.',
    acts: {
      Listen: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return b.mercy < 2 ? ['* You lean in and listen.', '* Reedle whispers: "...the captain talks to her lure-light when she thinks no one\'s around..."']
                           : ['* You keep listening.', '* Reedle whispers: "...she named it Glim."', '* Reedle feels heard. It stops attacking.']; },
      Sway: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You sway in the breeze with Reedle.', b.spareable ? '* You\'re perfectly in sync. Reedle is calm.' : '* Reedle sways a little closer.']; },
      Shout: b => { b.angry = true; b.mood = 'angry'; return ['* You SHOUT.', '* Reedle cannot STAND loud noises!']; },
    },
    flavor: ['* Reedle is whispering to itself.', '* Reedle rustles. It sounds like gossip.', '* Somewhere, a frog croaks. Reedle gasps.'],
    spareFlavor: '* Reedle is swaying peacefully.', lowFlavor: '* Reedle is drooping.',
    talk: ['psst...', 'shhh...', 'did you hear...?', 'don\'t tell anyone...'], angryTalk: 'TOO LOUD!!', spareTalk: '...our secret...',
    attacks: ['reedStalks', 'whispers'],
  },
  lure: {
    name: 'Lure', hp: 320, atk: 5, def: 3, exp: 220, gold: 0, npcKind: 'lure', scale: 4, boss: true, song: 'lure',
    intro: '* Captain Lure attacks!',
    check: '* LURE - ATK 5 DEF 3. Captain of the Lantern Guard. Carries every lantern in the Hollowdeep on her back.',
    acts: {
      Plead: b => { b.pleads = (b.pleads || 0) + 1; return [
        ['* You tell Lure you just want to go home.', '* Lure: "SO DID EVERYONE WHO FELL BEFORE YOU!"'],
        ['* You tell Lure you want to help the Hollowdeep too.', '* Lure hesitates for half a second.'],
        ['* You ask Lure if there\'s another way.', '* Lure: "...If there was, don\'t you think I\'d have found it?!"'],
        ['* You tell Lure she doesn\'t have to carry everything alone.', '* Lure\'s grip on her harpoon loosens. Just a little.'],
      ][Math.min(3, b.pleads - 1)]; },
      Challenge: b => { b.angry = true; return ['* You tell Lure to bring it.', '* Lure grins with every single one of her teeth. Her harpoons get faster!']; },
      Shine: b => ['* You hold your light up high.', '* For a moment, Lure just stares at it.', '* ...Then she shakes her head and raises her harpoon.'],
    },
    flavor: ['* Lure twirls her harpoon.', '* Lure\'s lure-light burns fiercely.', '* The smell of seawater fills the air.', '* Lure stamps her fins. The rock shakes.'],
    spareFlavor: '* Lure\'s lure-light is flickering. Her gills are bone dry. She can barely stand.', lowFlavor: '* Lure is breathing hard.',
    talk: ['...'], spareTalk: '...hhh... so... dry...', angryTalk: '...',
    turnLines: ['TIDEBOUND! YOUR LIGHT STAYS PUT NOW! TURN YOUR SHUTTER WITH THE ARROW KEYS AND BLOCK, IF YOU CAN!',
      'NOT BAD! BUT I\'M JUST GETTING WARMED UP!', 'I\'VE TRAINED EVERY DAY SINCE I COULD HOLD A HARPOON!', 'THE GUARD... THE CROSSING... THEY ALL NEED THIS!',
      'WHY... WON\'T YOU... JUST FALL?!', '...hah... it\'s dry up here... DOESN\'T MATTER!', 'I\'M NOT... GOING TO LOSE... TO A KID!',
      '...my gills... burning...', 'ONE... MORE... VOLLEY!!!', 'THE TIDE... COMES IN... ALL AT ONCE!!!', '...hhh... can\'t... breathe...'],
    patternFor: b => {
      if (b.turn === 1 && G.flags.talonGone) b.angry = true;
      if (b.turn >= 11) { b.spareable = true; return 'lureWeak'; }
      return ['tide1', 'tide1', 'tide2', 'harpoonRise', 'tide2', 'tideGold', 'harpoonRain', 'tideGold', 'harpoonRise2', 'tideFinal'][b.turn - 1];
    },
    attacks: ['harpoonRise'],
  },
});

// ---------------------------------------------------------------------
//  PATTERNS
// ---------------------------------------------------------------------
const DIR4 = ['up', 'right', 'down', 'left'];
const DIR_ANG = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 };
function angDir(a) { a = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2); return ['right', 'down', 'left', 'up'][Math.round(a / (Math.PI / 2)) % 4]; }
// a harpoon bolt flying in toward your tidebound light (polar coordinates around the soul)
function bolt(b, dir, spd, gold) {
  shot(b, 0, 0, 0, 0, { kind: 'harpoonB', free: true, ang: DIR_ANG[dir], dist: 230, spd, gold, r: 5, life: 700, upd: o => {
    if (o.turning > 0) { o.ang += o.tstep; o.turning--; }
    else {
      o.dist -= o.spd;
      // gold bolts swing round a quarter turn before they hit
      if (o.gold && !o.turned && o.dist <= 110) { o.turned = true; o.turning = 16; o.tstep = (Math.PI / 2) / 16; Audio2.blip(1600); }
    }
    o.x = b.soul.x + Math.cos(o.ang) * o.dist; o.y = b.soul.y + Math.sin(o.ang) * o.dist;
    if (o.dist <= 26 && o.dist > 10 && !o.turning && angDir(o.ang) === b.shDir) { o.dead = true; b.blockFx = 8; Audio2.blip(1400); }
    if (o.dist <= 2) o.dead = true;
  } });
}
function shieldPat(interval, spd, gold, until) {
  return { w: 70, h: 70, y: 230, shield: true, run(b, t, sp) {
    if (t === 1) b.ns = 24;
    if (t >= b.ns && t <= until) {
      const g = Math.random() < gold;
      bolt(b, DIR4[Math.floor(Math.random() * 4)], spd * sp, g);
      b.ns = t + interval + (g ? 18 : 0);
    }
  } };
}
// long bullets (harpoons, reed stalks) hit along their whole shaft
function capsuleHit(o, s) {
  const tol = 7;
  if (Math.abs(o.vy) >= Math.abs(o.vx)) {
    if (Math.abs(o.x - s.x) > tol) return false;
    const a = o.vy > 0 ? o.y - o.len : o.y - 6, z = o.vy > 0 ? o.y + 6 : o.y + o.len;
    return s.y > a && s.y < z;
  }
  if (Math.abs(o.y - s.y) > tol) return false;
  const a = o.vx > 0 ? o.x - o.len : o.x - 6, z = o.vx > 0 ? o.x + 6 : o.x + o.len;
  return s.x > a && s.x < z;
}
function riseHarpoons(every, speed) {
  return { w: 220, h: 140, run(b, t, sp) {
    if (t % Math.round(every / sp) === 0 && t < 215) {
      const x = Math.max(b.box.x + 12, Math.min(b.box.x + b.box.w - 12, b.soul.x + (Math.random() - 0.5) * 70));
      shot(b, x, b.box.y + b.box.h - 8, 0, 0, { kind: 'hwarn', harmless: true, life: 26, upd: o => {
        if (o.age === 24) shot(b, o.x, b.box.y + b.box.h + 40, 0, -speed, { kind: 'harpoon', len: 50, r: 5 });
      } });
    }
    if (this.side && t % 55 === 30 && t < 210) {
      const L = Math.floor(t / 55) % 2 === 0;
      shot(b, L ? b.box.x - 50 : b.box.x + b.box.w + 50, b.soul.y, L ? 3.6 * sp : -3.6 * sp, 0, { kind: 'harpoon', len: 50, r: 5 });
    }
  } };
}
Object.assign(PATTERNS, {
  bubbles: { w: 200, h: 150, run(b, t, sp) {
    if (t % 14 === 0) shot(b, b.box.x + 10 + Math.random() * (b.box.w - 20), b.box.y + b.box.h + 10, 0, -(0.9 + Math.random() * 0.6) * sp,
      { kind: 'bubble', r: 5 + Math.random() * 5, ph: Math.random() * 6, upd: o => { o.x += Math.sin(o.age / 12 + o.ph) * 0.9; } });
  } },
  bubblePop: { w: 190, h: 150, run(b, t, sp) {
    if (t % 55 === 5) {
      const tx = b.box.x + 30 + Math.random() * (b.box.w - 60), ty = b.box.y + 30 + Math.random() * (b.box.h - 60);
      shot(b, tx, b.box.y + b.box.h + 14, 0, 0, { kind: 'bubble', r: 13, ty, upd: o => {
        o.y += (o.ty - o.y) * 0.05;
        if (o.age === 50) { o.dead = true; Audio2.blip(1200);
          for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; shot(b, o.x, o.y, Math.cos(a) * 2 * sp, Math.sin(a) * 2 * sp, { kind: 'drip', r: 4 }); } }
      } });
    }
  } },
  reedStalks: { w: 220, h: 140, run(b, t, sp) {
    if (t % 24 === 0) shot(b, b.box.x + 12 + Math.random() * (b.box.w - 24), b.box.y + b.box.h + 4, 0, -2.2 * sp, { kind: 'stalk', len: 40, r: 5 });
  } },
  whispers: { w: 220, h: 140, run(b, t, sp) {
    if (t % 30 === 0) { const L = (t / 30) % 2 === 0, y = b.box.y + 18 + Math.random() * (b.box.h - 36);
      shot(b, L ? b.box.x - 14 : b.box.x + b.box.w + 14, y, (L ? 1.9 : -1.9) * sp, 0, { kind: 'shh', r: 7, y0: y, upd: o => { o.y = o.y0 + Math.sin(o.age / 10) * 14; } }); }
  } },
  tide1: shieldPat(40, 3, 0, 165),
  tide2: shieldPat(28, 3.6, 0, 180),
  tideGold: shieldPat(32, 3.4, 0.4, 160),
  tideFinal: shieldPat(18, 4.2, 0.35, 180),
  harpoonRise: riseHarpoons(32, 7),
  harpoonRise2: Object.assign(riseHarpoons(24, 8), { side: true }),
  harpoonRain: { w: 230, h: 140, run(b, t, sp) {
    if (t % 36 === 10 && t < 210) for (let i = 0; i < 4; i++)
      shot(b, b.box.x + 12 + Math.random() * (b.box.w - 24), b.box.y - 10 - i * 18, 0, 2.6 * sp, { kind: 'harpoon', len: 40, r: 5 });
  } },
  lureWeak: { w: 160, h: 120, run(b, t) {
    if (t % 45 === 10) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 6, 0, 1, { kind: 'drip', harmless: true });
  } },
});

// ---------------------------------------------------------------------
//  BATTLE DRAWING: tidebound light, shutter, bullets
// ---------------------------------------------------------------------
function drawTideSoul(x, y) {
  x = Math.round(x - 7); y = Math.round(y - 7);
  ctx.fillStyle = '#3ad0c0';
  ctx.fillRect(x + 5, y, 4, 2); ctx.fillRect(x + 3, y + 2, 8, 4); ctx.fillRect(x + 1, y + 6, 12, 6); ctx.fillRect(x + 3, y + 12, 8, 2);
  ctx.fillStyle = '#d0fff8'; ctx.fillRect(x + 5, y + 6, 4, 4);
}
function drawTideShield() {
  const s = B.soul, a = DIR_ANG[B.shDir || 'up'];
  ctx.strokeStyle = 'rgba(120,220,255,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(s.x, s.y, 24, 0, 7); ctx.stroke();
  ctx.strokeStyle = B.blockFx > 0 ? '#fff' : '#6ae0ff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(s.x, s.y, 24, a - 0.7, a + 0.7); ctx.stroke();
  if (B.blockFx > 0) B.blockFx--;
}
function drawHarpoonShape(x, y, ux, uy, len, head, shaft) {
  ctx.strokeStyle = shaft; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - ux * len, y - uy * len); ctx.stroke();
  ctx.fillStyle = head; ctx.beginPath(); ctx.moveTo(x + ux * 7, y + uy * 7); ctx.lineTo(x - uy * 5, y + ux * 5); ctx.lineTo(x + uy * 5, y - ux * 5); ctx.fill();
}
function drawMireBullet(o) {
  switch (o.kind) {
    case 'harpoonB': drawHarpoonShape(o.x, o.y, -Math.cos(o.ang), -Math.sin(o.ang), 22, o.gold ? '#ffd84a' : '#bfe8ff', o.gold ? '#c09020' : '#5a8ab0'); return true;
    case 'harpoon': { const d = Math.hypot(o.vx, o.vy) || 1; drawHarpoonShape(o.x, o.y, o.vx / d, o.vy / d, o.len, '#d8e4f0', '#7a5a3a'); return true; }
    case 'hwarn':
      ctx.fillStyle = `rgba(255,60,60,${0.15 + (o.age % 6 < 3 ? 0.15 : 0)})`; ctx.fillRect(o.x - 6, B.box.y, 12, B.box.h);
      ctx.fillStyle = '#ff4040'; ctx.font = '12px ' + FONT; ctx.textBaseline = 'top'; ctx.fillText('!', o.x - 5, o.y - 16); return true;
    case 'bubble':
      ctx.strokeStyle = 'rgba(190,240,255,0.9)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.stroke();
      ctx.fillStyle = 'rgba(190,240,255,0.25)'; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(o.x - o.r / 2, o.y - o.r / 2, 2, 2); return true;
    case 'stalk':
      ctx.fillStyle = '#5a8a3a'; ctx.fillRect(o.x - 2, o.y, 4, o.len);
      ctx.fillStyle = '#7a4a2a'; ctx.beginPath(); ctx.ellipse(o.x, o.y, 4, 7, 0, 0, 7); ctx.fill(); return true;
    case 'shh': ctx.fillStyle = '#cfe8c0'; ctx.font = '8px ' + FONT; ctx.textBaseline = 'middle'; ctx.fillText('shh', o.x - 12, o.y); return true;
    case 'drip': ctx.fillStyle = o.harmless ? 'rgba(106,184,255,0.5)' : '#6ab8ff'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); return true;
  }
  return false;
}

// ---------------------------------------------------------------------
//  OVERWORLD DRAWING: tiles, NPCs, furniture, overlay
// ---------------------------------------------------------------------
function drawMireTile(ch, x, y, th, t) {
  const px = x * T, py = y * T, h = hash(x, y);
  switch (ch) {
    case 'r':
      ctx.fillStyle = (x + y) % 2 ? '#24402e' : '#284632'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#3a6a3a'; for (let i = 0; i < 3; i++) ctx.fillRect(px + 4 + i * 10 + h * 4, py + 4, 2, 24);
      return true;
    case 'b':
      ctx.fillStyle = '#6a4a30'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = '#56391f'; for (let i = 0; i < 4; i++) ctx.fillRect(px, py + i * 8 + 7, T, 1);
      ctx.fillStyle = '#3a2614'; if (h > 0.7) ctx.fillRect(px + 6 + h * 10, py + 3, 2, 2);
      if (y === 6) { ctx.fillStyle = '#3a2614'; ctx.fillRect(px, py, T, 3); }
      if (y === 8) { ctx.fillStyle = '#3a2614'; ctx.fillRect(px, py + T - 3, T, 3); }
      return true;
    case 'm': {
      ctx.fillStyle = th.floor; ctx.fillRect(px, py, T, T);
      const g = 0.5 + 0.3 * Math.sin(t / 30 + h * 6);
      const grd = ctx.createRadialGradient(px + 16, py + 14, 2, px + 16, py + 14, 22);
      grd.addColorStop(0, `rgba(80,240,220,${g * 0.5})`); grd.addColorStop(1, 'rgba(80,240,220,0)');
      ctx.fillStyle = grd; ctx.fillRect(px - 6, py - 8, 44, 44);
      ctx.fillStyle = '#cfe8e0'; ctx.fillRect(px + 13, py + 16, 6, 14);
      ctx.fillStyle = h > 0.5 ? '#3ac8b8' : '#4ad8e0'; ctx.beginPath(); ctx.ellipse(px + 16, py + 16, 13, 8, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#c8fff8'; ctx.fillRect(px + 9, py + 11, 3, 2); ctx.fillRect(px + 19, py + 10, 3, 2);
      return true; }
    case 'e': case 'w': case 'n': case 's': {
      ctx.fillStyle = '#1e4a80'; ctx.fillRect(px, py, T, T);
      ctx.fillStyle = 'rgba(160,220,255,0.7)';
      const map = { e: (a, b) => [a, b], w: (a, b) => [32 - a, b], s: (a, b) => [b, a], n: (a, b) => [b, 32 - a] }[ch];
      for (let k = 0; k < 2; k++) {
        const off = (t * 0.7 + k * 16) % 32;
        for (const [a, b] of [[off - 3, 13], [off, 16], [off - 3, 19]]) { const [u, v] = map(a, b); if (u >= 0 && u <= 29 && v >= 0 && v <= 29) ctx.fillRect(px + u, py + v - 1, 3, 3); }
      }
      return true; }
  }
  return false;
}
function drawLure(px, py, t, dim) {
  const bob = dim ? 0 : Math.round(Math.sin(t / 14) * 1.5);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px + 3, py + 28, 26, 4);
  // harpoon
  ctx.fillStyle = '#6a5038'; ctx.fillRect(px + 29, py - 14 + bob, 3, 44);
  ctx.fillStyle = '#c8d4e0'; ctx.beginPath(); ctx.moveTo(px + 30.5, py - 24 + bob); ctx.lineTo(px + 26, py - 13 + bob); ctx.lineTo(px + 35, py - 13 + bob); ctx.fill();
  // legs + body
  ctx.fillStyle = '#16304a'; ctx.fillRect(px + 9, py + 24, 5, 6); ctx.fillRect(px + 18, py + 24, 5, 6);
  ctx.fillStyle = '#1f4a6e'; ctx.beginPath(); ctx.ellipse(px + 16, py + 14 + bob, 13, 13, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#16304a'; ctx.beginPath(); ctx.moveTo(px + 10, py + 2 + bob); ctx.lineTo(px + 16, py - 5 + bob); ctx.lineTo(px + 20, py + 2 + bob); ctx.fill(); // head fin
  ctx.beginPath(); ctx.moveTo(px + 3, py + 14 + bob); ctx.lineTo(px - 3, py + 20 + bob); ctx.lineTo(px + 4, py + 21 + bob); ctx.fill(); // side fin
  // chestplate
  ctx.fillStyle = '#aab4c4'; ctx.fillRect(px + 6, py + 18 + bob, 20, 7); ctx.fillStyle = '#d0d8e4'; ctx.fillRect(px + 8, py + 19 + bob, 16, 2);
  ctx.fillStyle = '#3ad0c0'; ctx.fillRect(px + 14, py + 21 + bob, 4, 3); // Lantern Guard crest
  // big underbite jaw
  ctx.fillStyle = '#0c1a2a'; ctx.fillRect(px + 7, py + 11 + bob, 18, 6);
  ctx.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { ctx.fillRect(px + 8 + i * 4, py + 14 + bob, 2, 3); } ctx.fillRect(px + 10, py + 11 + bob, 2, 2); ctx.fillRect(px + 19, py + 11 + bob, 2, 2);
  // eye + brow + scar
  ctx.fillStyle = '#ffe9a0'; ctx.fillRect(px + 17, py + 4 + bob, 7, 6);
  ctx.fillStyle = '#111'; ctx.fillRect(dim ? px + 18 : px + 20, py + (dim ? 7 : 6) + bob, dim ? 5 : 3, dim ? 1 : 3);
  ctx.fillStyle = '#0c1a2a'; ctx.fillRect(px + 16, py + 3 + bob, 9, 2);
  ctx.fillStyle = '#7aa0c0'; ctx.fillRect(px + 10, py + 5 + bob, 1, 5); ctx.fillRect(px + 9, py + 7 + bob, 3, 1);
  // the lure ("Glim")
  ctx.strokeStyle = '#1f4a6e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px + 13, py + 2 + bob); ctx.quadraticCurveTo(px + 13, py - 14 + bob, px + 5, py - 10 + bob); ctx.stroke();
  const a = dim ? (Math.sin(t / 3) > 0.3 ? 0.35 : 0.1) : 0.85 + Math.sin(t / 9) * 0.15;
  const g = ctx.createRadialGradient(px + 5, py - 8 + bob, 1, px + 5, py - 8 + bob, 18);
  g.addColorStop(0, `rgba(170,250,255,${a * 0.6})`); g.addColorStop(1, 'rgba(170,250,255,0)');
  ctx.fillStyle = g; ctx.fillRect(px - 13, py - 26 + bob, 36, 36);
  ctx.fillStyle = `rgba(210,255,255,${Math.min(1, a + 0.2)})`; ctx.beginPath(); ctx.arc(px + 5, py - 8 + bob, 3, 0, 7); ctx.fill();
}
function drawCrab(px, py, t, s = 1) {
  ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
  const c = Math.sin(t / 8) > 0 ? 2 : 0;
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(4, 28, 24, 4);
  ctx.fillStyle = '#a03a2a'; for (let i = 0; i < 3; i++) { ctx.fillRect(3 - i, 22 + i * 2, 6, 2); ctx.fillRect(23 + i, 22 + i * 2, 6, 2); }
  ctx.fillStyle = '#d0503a'; ctx.beginPath(); ctx.ellipse(16, 20, 12, 8, 0, 0, 7); ctx.fill();
  ctx.fillRect(5, 12, 3, 8); ctx.fillRect(24, 12, 3, 8);
  ctx.fillRect(0, 6 - c, 9, 7); ctx.fillRect(23, 6 - c, 9, 7);
  ctx.fillStyle = '#7a2a1a'; ctx.fillRect(3, 9 - c, 6, 1); ctx.fillRect(23, 9 - c, 6, 1);
  ctx.fillStyle = '#d0503a'; ctx.fillRect(11, 6, 2, 8); ctx.fillRect(19, 6, 2, 8);
  ctx.fillStyle = '#fff'; ctx.fillRect(10, 3, 4, 4); ctx.fillRect(18, 3, 4, 4);
  ctx.fillStyle = '#111'; ctx.fillRect(11, 4, 2, 2); ctx.fillRect(19, 4, 2, 2);
  ctx.fillStyle = '#3a6e94'; ctx.fillRect(8, 21, 16, 5); // apron
  ctx.restore();
}
function drawMireNPC(o, px, py, t) {
  switch (o.kind) {
    case 'lure':
      if (o.down) { ctx.save(); ctx.translate(px + 16, py + 20); ctx.rotate(-Math.PI / 2); drawLure(-16, -16, t, true); ctx.restore(); }
      else drawLure(px, py, t, false);
      return true;
    case 'pomdangle': {
      const w = Math.sin(t / 3) * 3;
      ctx.fillStyle = '#16305a'; ctx.fillRect(px + 2, py + 4, 28, 28); // broken boards
      ctx.fillStyle = '#4a311d'; ctx.fillRect(px, py + 4, 4, 6); ctx.fillRect(px + 27, py + 2, 5, 9);
      ctx.save(); ctx.beginPath(); ctx.rect(px - 10, py - 40, 52, 70); ctx.clip();
      ctx.fillStyle = '#222833'; ctx.beginPath(); ctx.ellipse(px + 16, py + 22, 9, 12, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(px + 12, py + 13, 3, 3); ctx.fillRect(px + 18, py + 13, 3, 3);
      ctx.fillStyle = '#e8a030'; ctx.fillRect(px + 14, py + 17, 4, 2);
      ctx.fillStyle = '#d04848'; ctx.fillRect(px + 9, py + 7, 14, 4);
      ctx.restore();
      ctx.fillStyle = '#222833'; ctx.fillRect(px + 3, py + w, 4, 10); ctx.fillRect(px + 25, py - w, 4, 10);
      ctx.strokeStyle = 'rgba(200,240,255,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(px + 16, py + 36, 14 + (t % 30) / 3, 3, 0, 0, 7); ctx.stroke();
      return true; }
    case 'crab':
      ctx.fillStyle = '#5e4a3a'; ctx.fillRect(px - 14, py + 18, 60, 14);
      drawCrab(px, py - 6, t);
      ctx.fillStyle = '#5e4a3a'; ctx.fillRect(px - 14, py + 18, 60, 14); ctx.fillStyle = '#463628'; ctx.fillRect(px - 14, py + 18, 60, 3);
      return true;
  }
  return false;
}
function drawMireFurn(o, px, py, t) {
  switch (o.kind) {
    case 'lily': {
      const g = 0.5 + 0.3 * Math.sin(t / 25 + o.x);
      const grd = ctx.createRadialGradient(px + 16, py + 14, 1, px + 16, py + 14, 20);
      grd.addColorStop(0, `rgba(160,220,255,${g * 0.6})`); grd.addColorStop(1, 'rgba(160,220,255,0)');
      ctx.fillStyle = grd; ctx.fillRect(px - 4, py - 6, 40, 40);
      ctx.fillStyle = '#2f6a40'; ctx.fillRect(px + 15, py + 14, 2, 16); ctx.fillRect(px + 10, py + 22, 6, 2);
      ctx.fillStyle = '#d8eeff'; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + Math.sin(t / 40) * 0.1; ctx.beginPath(); ctx.ellipse(px + 16 + Math.cos(a) * 5, py + 12 + Math.sin(a) * 4, 4, 2.5, a, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#9ad8ff'; ctx.beginPath(); ctx.arc(px + 16, py + 12, 2.5, 0, 7); ctx.fill();
      return true; }
    case 'dlamp':
      ctx.fillStyle = '#22262e'; ctx.fillRect(px + 9, py + 10, 14, 18); ctx.fillRect(px + 7, py + 26, 18, 4);
      ctx.fillStyle = '#10141a'; ctx.fillRect(px + 11, py + 12, 10, 12);
      ctx.fillStyle = '#e8dcb8'; ctx.fillRect(px + 22, py + 16, 6, 5);
      ctx.fillStyle = 'rgba(120,160,200,0.25)'; ctx.fillRect(px + 12, py + 13, 3, 6);
      return true;
    case 'candle': {
      ctx.fillStyle = '#efe4c8'; ctx.fillRect(px + 13, py + 16, 6, 14);
      const f = Math.sin(t / 4);
      const grd = ctx.createRadialGradient(px + 16, py + 10, 1, px + 16, py + 10, 18);
      grd.addColorStop(0, 'rgba(255,170,60,0.4)'); grd.addColorStop(1, 'rgba(255,170,60,0)');
      ctx.fillStyle = grd; ctx.fillRect(px - 2, py - 8, 36, 36);
      ctx.fillStyle = '#ff9a2a'; ctx.beginPath(); ctx.moveTo(px + 16 + f, py + 3); ctx.quadraticCurveTo(px + 21, py + 11, px + 16, py + 15); ctx.quadraticCurveTo(px + 11, py + 11, px + 16 + f, py + 3); ctx.fill();
      if (t % 360 < 24) { ctx.fillStyle = '#3a1a08'; ctx.fillRect(px + 14, py + 9, 1, 1); ctx.fillRect(px + 17, py + 9, 1, 1); } // ...was it looking at you?
      return true; }
    case 'barrel':
      ctx.fillStyle = '#6a4a30'; ctx.fillRect(px + 5, py + 4, 22, 26);
      ctx.fillStyle = '#4a311d'; ctx.fillRect(px + 5, py + 10, 22, 2); ctx.fillRect(px + 5, py + 22, 22, 2);
      ctx.fillStyle = '#3a7ab8'; ctx.fillRect(px + 7, py + 4, 18, 4);
      ctx.fillStyle = '#9ad8ff'; ctx.fillRect(px + 9 + (t >> 4) % 8, py + 5, 4, 1);
      return true;
    case 'htarget': {
      const cx = o.cx, cy = o.cy, k = 1 - o.life / 42;
      ctx.strokeStyle = `rgba(255,60,60,${0.4 + k * 0.6})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 16 - k * 6, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 20, cy); ctx.lineTo(cx - 8, cy); ctx.moveTo(cx + 8, cy); ctx.lineTo(cx + 20, cy);
      ctx.moveTo(cx, cy - 20); ctx.lineTo(cx, cy - 8); ctx.moveTo(cx, cy + 8); ctx.lineTo(cx, cy + 20); ctx.stroke();
      if (o.life < 10) drawHarpoonShape(cx, cy - o.life * 22, 0, 1, 44, '#d8e4f0', '#7a5a3a');
      return true; }
    case 'hstuck':
      ctx.fillStyle = '#7a5a3a'; ctx.fillRect(o.cx - 1, o.cy - 40, 3, 40);
      ctx.strokeStyle = `rgba(255,255,255,${o.life / 70})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(o.cx, o.cy, 8 + (70 - o.life) / 4, 3, 0, 0, 7); ctx.stroke();
      return true;
  }
  return false;
}
// drawn over the player: reed tops (so you can hide), floating lanterns, the search beam, glimmer motes
function drawMireOverlay() {
  const th = room.theme;
  if (th !== 'marsh' && th !== 'cliff' && !spot) return;
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (tiles[y][x] === 'r') {
    const px = x * T, py = y * T, h = hash(x, y);
    for (let i = 0; i < 4; i++) {
      const bx = px + 3 + i * 8 + h * 3, sw = Math.sin(frame / 30 + x + i) * 3;
      ctx.fillStyle = i % 2 ? '#4a8a4a' : '#3a7440';
      ctx.beginPath(); ctx.moveTo(bx, py + 32); ctx.lineTo(bx + 3, py + 32); ctx.lineTo(bx + 1.5 + sw, py - 6 + i * 3); ctx.fill();
    }
  }
  if (room.floaters) for (let i = 0; i < 7; i++) {
    const fx = ((i * 97 + frame * (0.2 + (i % 3) * 0.05)) % (W + 40)) - 20, fy = 11 * T + 10 + (i % 2) * 28 + Math.sin(frame / 20 + i) * 2;
    const lit = i % 3 === 0;
    if (lit) { const g = ctx.createRadialGradient(fx, fy, 1, fx, fy, 18); g.addColorStop(0, 'rgba(255,200,90,0.45)'); g.addColorStop(1, 'rgba(255,200,90,0)'); ctx.fillStyle = g; ctx.fillRect(fx - 18, fy - 18, 36, 36); }
    ctx.fillStyle = '#2a2a33'; ctx.fillRect(fx - 5, fy - 6, 10, 10);
    ctx.fillStyle = lit ? '#ffcf5a' : '#1a1e26'; ctx.fillRect(fx - 3, fy - 4, 6, 6);
  }
  if (spot) {
    const lu = findK('lure');
    if (lu) {
      const ox = oX(lu) + 5, oy = oY(lu) - 8, a = Math.atan2(spot.y - oy, spot.x - ox);
      ctx.fillStyle = 'rgba(190,245,255,0.13)'; ctx.beginPath(); ctx.moveTo(ox, oy);
      ctx.lineTo(spot.x + Math.cos(a + Math.PI / 2) * 40, spot.y + Math.sin(a + Math.PI / 2) * 40);
      ctx.lineTo(spot.x + Math.cos(a - Math.PI / 2) * 40, spot.y + Math.sin(a - Math.PI / 2) * 40); ctx.fill();
    }
    const g = ctx.createRadialGradient(spot.x, spot.y, 4, spot.x, spot.y, 48);
    g.addColorStop(0, 'rgba(210,250,255,0.55)'); g.addColorStop(1, 'rgba(210,250,255,0)');
    ctx.fillStyle = g; ctx.fillRect(spot.x - 48, spot.y - 48, 96, 96);
  }
  if (th === 'marsh') for (let i = 0; i < 26; i++) {
    const mx = (hash(i, 21) * W + Math.sin(frame / 50 + i) * 20 + W) % W;
    const my = ((hash(i, 22) * H - frame * (0.2 + hash(i, 23) * 0.3)) % H + H) % H;
    ctx.fillStyle = `rgba(140,240,255,${0.35 + 0.3 * Math.sin(frame / 15 + i)})`; ctx.fillRect(mx, my, 2, 2);
  }
}
