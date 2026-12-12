"use strict";
// =====================================================================
//  LANTERNFALL — The Lanternhold: Pell's section
//  Pell guides you through her ruins, teaches you, lets you go alone,
//  takes you home... and then won't let you leave.
//  Uses globals from index.html / battle.js (G, T, objs, say, ...).
// =====================================================================

// ---- map helpers ----
function carveMap(fill, holes, ch = '.') {
  const m = Array.from({ length: 15 }, () => fill.repeat(20).split(''));
  for (const [x0, y0, x1, y1] of holes) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) m[y][x] = ch;
  return m.map(r => r.join(''));
}
const STORY_ROOMS = {
  lgate: {
    name: 'Lanternhold Gate', song: 'hold', theme: 'ruin', left: 'hollow', right: 'training', entryY: 7, gateFlag: 'lampGate',
    map: [
      "####################",
      "####################",
      "####################",
      "###..............###",
      "##...............###",
      "##...............###",
      ".................G..",
      ".................G..",
      ".................G..",
      "##...............###",
      "##...............###",
      "###..............###",
      "####################",
      "####################",
      "####################"],
    objects: [
      { type: 'lamp', x: 4, y: 4, id: 'lamp1' },
      { type: 'lamp', x: 10, y: 3, id: 'lamp2' },
      { type: 'lamp', x: 14, y: 10, id: 'lamp3' },
      { type: 'sign', x: 7, y: 3, text: ['"Light the way, and the way will open."'] },
    ]
  },
  training: {
    name: 'Practice Hall', song: 'hold', theme: 'ruin', left: 'lgate', right: 'dimwalk', entryY: 7,
    map: [
      "####################",
      "####################",
      "####################",
      "####################",
      "###..............###",
      "##................##",
      "....................",
      "....................",
      "....................",
      "##................##",
      "###..............###",
      "####################",
      "####################",
      "####################",
      "####################"],
    objects: [
      { type: 'npc', kind: 'post', name: 'Lantern Post', x: 12, y: 7, onTalk: talkPost },
    ]
  },
  dimwalk: {
    name: 'The Dim Walk', song: 'dim', theme: 'ruin', left: 'training', right: 'longhall', entryY: 7, dark: 50,
    map: carveMap('v', [[0, 6, 4, 8], [3, 2, 4, 8], [3, 2, 11, 3], [10, 2, 11, 11], [10, 10, 16, 11], [15, 6, 16, 11], [15, 6, 19, 8]]),
    objects: []
  },
  longhall: {
    name: 'The Long Hall', song: 'hold', theme: 'ruin', left: 'dimwalk', right: 'grove', entryY: 7,
    map: carveMap('#', [[0, 6, 19, 8]]),
    objects: [
      { type: 'furn', kind: 'pillar', x: 4, y: 6 }, { type: 'furn', kind: 'pillar', x: 8, y: 6 },
      { type: 'furn', kind: 'pillar', x: 12, y: 6 }, { type: 'furn', kind: 'pillar', x: 16, y: 6 },
    ]
  },
  grove: {
    name: 'Mossy Grove', song: 'path', theme: 'forest', left: 'longhall', right: 'cottage', entryY: 7,
    map: [
      "####################",
      "####TTTTTTTTTTTT####",
      "##TT,,,,,,,,,,,,TT##",
      "#T,,,,,,,,,,,,,,,,T#",
      "#T,,,,,,,,,,,,,,,,T#",
      ",,,,,,,,,,,,,,,,,,,,",
      ",,,,,,,,,,,,,,,,,,,,",
      ",,,,,,,,,,,,,,,,,,,,",
      ",,,,,,,,,,,,,,,,,,,,",
      ",,,,,,,,,,,,,,,,,,,,",
      "#T,,,,,,,,,,,,,,,,T#",
      "#T,,,,,,,,,,,,,,,,T#",
      "##TT,,,,,,,,,,,,TT##",
      "####TTTTTTTTTTTT####",
      "####################"],
    objects: [
      { type: 'npc', kind: 'shroom', name: 'Snorecap', x: 6, y: 3, voice: 200,
        talk: [['* Zzz... five more... centuries...', '* ...Zzz...'], ['* (Snorecap is sleeping soundly. A tiny lantern-moth is nesting in its cap.)']] },
      { type: 'sign', x: 14, y: 3, text: ['"PELL\'S COTTAGE - just ahead. Please wipe your feet. And your wings."'] },
      { type: 'item', x: 3, y: 11, item: 'Moss Cookie', flag: 'item_cookie' },
    ]
  },
  cottage: {
    name: "Pell's Cottage", song: 'home', theme: 'house', left: 'grove', right: 'basement', entryY: 7,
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
      { type: 'furn', kind: 'shelf', x: 3, y: 3, text: ['* "A Moth\'s Guide to Lamps, Vol. 7." Volumes 1 through 6 are missing.'] },
      { type: 'furn', kind: 'shelf', x: 4, y: 3, text: ['* "Fifty Ways to Greet a Snail." Way #1: Wait.', '* Way #2: Keep waiting.'] },
      { type: 'furn', kind: 'shelf', x: 5, y: 3, text: ['* "Lanterns of the Hollowdeep: A History."', '* "Long ago, every creature kept one lantern lit for someone on the Surface. Some still do."'] },
      { type: 'furn', kind: 'fire', x: 9, y: 3, text: ['* (A warm fire. It crackles like it\'s telling a story.)'] },
      { type: 'furn', kind: 'chair', x: 10, y: 4, text: ['* (A squashy armchair. It\'s covered in moth fluff.)'] },
      { type: 'furn', kind: 'table', x: 6, y: 10, text: ['* (A small table. Someone set two plates.)'] },
      { type: 'item', x: 7, y: 10, item: 'Moonberry Tart', flag: 'item_tart' },
      { type: 'furn', kind: 'bed', x: 15, y: 10, onTalk: () => { G.hp = G.maxhp; Audio2.save(); say(['* (A small bed with a lantern-print quilt. It\'s just your size.)', '* (You take a short nap. HP fully restored.)']); } },
      { type: 'save', x: 16, y: 4 },
      { type: 'furn', kind: 'plant', x: 3, y: 11, text: ['* (A potted glowfern. It glows a little brighter when you say hi.)'] },
    ]
  },
  basement: {
    name: 'Under the Cottage', song: null, theme: 'ruin', left: 'cottage', right: 'path', entryY: 7, dark: 120, gateFlag: 'archOpen',
    map: [
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "..................G.",
      "..................G.",
      "..................G.",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################"],
    objects: []
  },
};

// ---------------------------------------------------------------------
//  Flying NPCs (Pell is a moth: she flies over everything)
// ---------------------------------------------------------------------
function pellObj(tx, ty, extra) {
  return Object.assign({ type: 'npc', kind: 'moth', name: 'Pell', x: tx, y: ty, voice: 700, talk: [['* ...']] }, extra || {});
}
function flyTo(o, px, py, cb, speed = 3) {
  if (o.fx === undefined) { o.fx = o.x * T; o.fy = o.y * T; }
  o.flight = { tx: px - 16, ty: py - 24, cb, speed };
  o.x = -99; o.y = -99;
}
function updateFlyers() {
  for (const o of objs.slice()) {
    if (!o.flight) continue;
    const f = o.flight, dx = f.tx - o.fx, dy = f.ty - o.fy, d = Math.hypot(dx, dy);
    if (d <= f.speed) {
      o.fx = f.tx; o.fy = f.ty; o.flight = null;
      o.x = Math.floor((o.fx + 16) / T); o.y = Math.floor((o.fy + 24) / T);
      if (o.fx < -40 || o.fx > W + 8 || o.fy < -40 || o.fy > H + 8) objs = objs.filter(x => x !== o);
      if (f.cb) f.cb(o);
    } else { o.fx += dx / d * f.speed; o.fy += dy / d * f.speed; }
  }
}
function findPell() { return objs.find(o => o.name === 'Pell'); }
function pellSay(lines, onDone) { say(lines, { name: 'Pell', voice: 700, onDone }); }
function pellLeaveRight(p, speed = 3.5) { if (p) flyTo(p, W + 60, (p.fy !== undefined ? p.fy : p.y * T) + 24, null, speed); }

// ---------------------------------------------------------------------
//  Room entry: place Pell where the story says she is
// ---------------------------------------------------------------------
function storyEnter(id) {
  const f = G.flags;
  if (id === 'lgate' && !f.lg_done) objs.push(pellObj(6, 7));
  if (id === 'training' && !f.tr_done) objs.push(pellObj(8, 5));
  if (id === 'dimwalk' && !f.dw_done) { const p = pellObj(2, 6); p.guide = [[4 * T, 3 * T], [11 * T, 3 * T], [11 * T, 11 * T], [16 * T, 11 * T], [16 * T, 7.5 * T], [W + 60, 7.5 * T]]; p.gi = 0; objs.push(p); }
  if (id === 'longhall' && f.dw_intro) f.dw_done = true;
  if (id === 'longhall' && !f.lh_intro) objs.push(pellObj(3, 7));
  if (id === 'cottage') {
    for (const o of objs) if (o.flag === 'item_tart') o.item = (f.tart || 'Moonberry') + ' Tart';
    if (f.ct_intro && !f.pellDown) objs.push(pellObj(11, 4, { onTalk: talkPellHome }));
  }
  if (id === 'basement' && !f.pellDone) objs.push(pellObj(16, 7, { onTalk: () => startPellScene() }));
  if (id === 'basement' && f.pellDone) Audio2.play(SONGS.dim);
  snowEnter(id);
  mireEnter(id);
  forgeEnter(id);
  finaleEnter(id);
  endEnter(id);
  trueEnter(id);
  storyT = 0;
}
let storyT = 0;

// ---------------------------------------------------------------------
//  Per-frame story triggers. Return true to swallow the frame.
// ---------------------------------------------------------------------
function storyStep() {
  if (lastLightStep()) return true;
  if (snowStep()) return true;
  if (mireStep()) return true;
  if (forgeStep()) return true;
  if (finaleStep()) return true;
  if (endStep()) return true;
  if (trueStep()) return true;
  const f = G.flags, id = G.room, pell = findPell();
  storyT++;
  if (id === 'lgate') {
    if (!f.lg_intro && G.x > 2 * T) {
      f.lg_intro = true;
      pellSay(['* Ah, there you are. Welcome to the Lanternhold, little one. This is my home.',
               '* These old halls are full of puzzles. They\'re simple once you know the trick.',
               '* See those three lanterns? Light every one of them, and the gate will open.',
               '* Go on. Walk up to one and press [Z].'], () => flyTo(pell, 15 * T + 16, 5 * T + 16, null, 2.5));
      return true;
    }
  }
  if (id === 'training' && !f.tr_intro && G.x > 3 * T) {
    f.tr_intro = true;
    pellSay(['* Down here, creatures may jump out and confront you.', '* When that happens, you\'ll find yourself in a CONFRONTATION.',
             '* You could STRIKE them... but I would much rather you TALK. ACT kindly, and most creatures will calm down.',
             '* Once they\'re calm, you can SPARE them. No one needs to get hurt.', '* Why don\'t you practice on that old lantern post?']);
    return true;
  }
  if (id === 'dimwalk' && pell && pell.guide) {
    if (!f.dw_intro && G.x > T) {
      f.dw_intro = true;
      pellSay(['* This hall is very dark, and the floor falls away into nothing.', '* Stay close to my lantern. I\'ll lead you across.']);
      return true;
    }
    if (f.dw_intro && !pell.flight && pell.gi < pell.guide.length) {
      const cx = (pell.fx !== undefined ? pell.fx : pell.x * T) + 16, cy = (pell.fy !== undefined ? pell.fy : pell.y * T) + 24;
      if (Math.hypot(G.x - cx, G.y - cy) < 90) {
        const [wx, wy] = pell.guide[pell.gi++];
        flyTo(pell, wx, wy, pell.gi >= pell.guide.length ? () => { f.dw_done = true; } : null, 2.2);
      }
    }
  }
  if (id === 'longhall') {
    if (!f.lh_intro && G.x > 1.5 * T) {
      f.lh_intro = true;
      pellSay(['* Little one... I must ask something difficult of you.', '* I want you to walk to the end of this hall. By yourself.', '* Forgive me.'],
        () => pellLeaveRight(pell, 4));
      return true;
    }
    if (f.lh_intro && !f.lh_done && G.x > 14.5 * T) {
      f.lh_done = true;
      const p = pellObj(16, 6); p.fx = 16 * T; p.fy = 5.6 * T; objs.push(p);
      flyTo(p, 18 * T, 7 * T + 8, () => {
        G.dir = 'right';
        G.items.length < 8 && G.items.push('Glowbell'); Audio2.item();
        pellSay(['* Ta-da! Sorry, sorry! I was here the whole time.', '* That was a test of your independence. You did wonderfully.',
                 '* I have a few errands to run. Here, take this Glowbell.', '* (You got the Glowbell.)',
                 '* If you need me, ring it. Use it from your ITEMS.', '* Stay in this hall for a while, alright? It\'s not safe to wander alone.'],
          () => pellLeaveRight(p, 4));
      }, 3);
      return true;
    }
  }
  if (id === 'grove' && f.lh_done) {
    if (!f.call1 && storyT > 40) {
      f.call1 = true; Audio2.ring();
      say(['* Ring... ring...'], { onDone: () => say(['* Hello? This is Pell. You haven\'t left the hall, have you?', '* ...Oh. Oh dear. You\'re a curious one.', '* Well! Quick question. Which do you like better... moonberry, or saltroot?'],
        { name: 'Pell', voice: 700, choices: ['Moonberry', 'Saltroot'], onChoice: c => { f.tart = c === 0 ? 'Moonberry' : 'Saltroot'; pellSay(['* Lovely! ...No reason. Bye now!', '* (Click.)']); } }) });
      return true;
    }
    if (f.call1 && !f.call2 && G.x > 12 * T) {
      f.call2 = true; Audio2.ring();
      say(['* Ring... ring...'], { onDone: () => pellSay(['* It\'s me again. You aren\'t allergic to anything, are you?', '* ...Moth dust? No. Of course not. That would be silly.', '* Never mind! (Click.)']) });
      return true;
    }
  }
  if (id === 'cottage' && !f.ct_intro && storyT > 20) {
    f.ct_intro = true;
    const p = pellObj(-1, 6); p.fx = -40; p.fy = 6 * T; objs.push(p);
    flyTo(p, 11 * T + 16, 4 * T + 24, () => {
      p.onTalk = talkPellHome;
      pellSay(['* Oh! You\'re here already? I was going to meet you at the door...', '* Well. Welcome home, little one.',
               '* There\'s a tart on the table, and a little bed in the corner, just for you.', '* Rest as long as you like. Talk to me if you need anything.']);
    }, 3);
    return true;
  }
  if (id === 'basement' && !f.pellDone && pell && G.x > 9 * T) { startPellScene(); return true; }
  return false;
}

// ---------------------------------------------------------------------
//  Lamps, the practice post, home chat
// ---------------------------------------------------------------------
function lightLamp(o) {
  if (G.flags[o.id]) return say(['* (The lantern burns steadily.)']);
  G.flags[o.id] = true; Audio2.item();
  const all = ['lamp1', 'lamp2', 'lamp3'].every(k => G.flags[k]);
  if (!all) return say(['* (You light the lantern. It hums warmly.)']);
  G.flags.lampGate = true; openGate(); shake = 8;
  say(['* (You light the last lantern.)', '* (The gate to the east grinds open!)'], { onDone: () => {
    const p = findPell();
    if (p) pellSay(['* Wonderful! You\'re a natural.', '* Come along now. Follow me.'], () => { G.flags.lg_done = true; pellLeaveRight(p, 3.5); });
  } });
}
function talkPost(o) {
  if (G.flags.tr_done) return say(['* (The lantern post stands there. It looks oddly proud of itself.)']);
  if (!G.flags.tr_intro) return say(['* (An old lantern post with a paper face stuck on it.)']);
  startEncounter('post', { after: practiceDone });
}
function practiceDone(res) {
  G.flags.tr_done = true;
  const p = findPell();
  const lines = {
    talk: ['* Wonderful! You talked it right down.', '* ...Well. It\'s a post. But still! I\'m proud of you.'],
    strike: ['* Oh! ...Well. That is one way to do it.', '* Please be gentler with the ones who are alive.'],
    spare: ['* You let it be. That was very kind of you.'],
    flee: ['* ...You ran away from a lantern post.', '* That\'s... alright! Caution is good. Very good.'],
  }[res] || ['* Well done, little one.'];
  if (p) pellSay(lines.concat(['* The next hall is a little tricky. Come along.']), () => pellLeaveRight(p, 3.5));
}
function talkPellHome(o) {
  say(['* Yes, little one? What is it?'], { name: 'Pell', voice: 700, choices: ['Lanterns?', 'Leave?'], onChoice: c => {
    if (c === 0) pellSay(['* Every lantern down here was lit by someone who cared about someone.', '* I light the ones nobody remembers anymore. Somebody should.']);
    else pellSay(['* ...Leave?', '* ...', '* Stay here. Have some tart. I will be right back.'], () => { G.flags.pellDown = true; pellLeaveRight(o, 5); });
  } });
}
function callPell() {
  const f = G.flags;
  if (f.pellGone) return say(['* (You ring the Glowbell.)', '* (Only silence.)']);
  if (f.pellSpared) return say(['* (You ring the Glowbell.)', '* (No one answers... but far away, you hear the soft sound of wings.)']);
  Audio2.ring();
  const lines = f.ct_intro
    ? ['* Ring... ring...', '* Pell: Hello? You\'re in the house, little one. You could just... walk over.', '* Pell: ...But this is nice too.']
    : ['* Ring... ring...', '* Pell: Hello? Is everything alright?', '* Pell: Just checking in? That\'s sweet. Stay safe!'];
  say(lines, { voice: 700 });
}

// ---------------------------------------------------------------------
//  The confrontation under the cottage
// ---------------------------------------------------------------------
function startPellScene() {
  if (G.flags.pellScene) return;
  G.flags.pellScene = true; G.dir = 'right'; walkAnim = 0;
  pellSay(['* You want to go home. I know.', '* Beyond this arch lies the rest of the Hollowdeep. Wick is out there. Worse things than Wick are out there.',
           '* Others fell before you. Every one of them walked through this arch.', '* Not one of their lights ever came back.',
           '* I won\'t watch it happen again. I am sealing the way.', '* ...You still want to go?', '* Then show me you\'re strong enough to survive out there.'],
    () => startEncounter('pell', { after: pellAfter }));
}
function pellAfter(res) {
  const f = G.flags, p = findPell();
  f.pellDone = true; f.archOpen = true;
  if (res === 'killed') {
    f.pellGone = true;
    if (p) objs = objs.filter(o => o !== p);
    openGate(); Audio2.play(SONGS.dim);
    say(['* (Pell\'s lantern flickers...)', '* ...So you are strong enough, after all.', '* Go, then...', '* ...keep that light of yours... burning...', '* (The lantern goes out.)'], { name: 'Pell', voice: 500 });
    return;
  }
  f.pellSpared = true;
  Audio2.play(SONGS.home);
  pellSay(['* ...', '* You won\'t fight me. Not even once.', '* ...Alright. Alright, little one.',
           '* A lantern kept in a jar is still a lantern. But it isn\'t free.',
           '* Go on, then. But promise me something.', '* When you go through... don\'t come back.', '* Not because I don\'t want you. Because I would never let you leave twice.',
           '* (Pell wraps you in soft, dusty wings for a long moment.)', '* Goodbye, little one. Keep your light burning.'],
    () => { openGate(); Audio2.gate(); if (p) flyTo(p, -60, 7 * T, null, 3); Audio2.stop(); Audio2.play(SONGS.dim); });
}

// ---------------------------------------------------------------------
//  Darkness for dark rooms
// ---------------------------------------------------------------------
const darkCv = document.createElement('canvas'); darkCv.width = 640; darkCv.height = 480;
const dctx = darkCv.getContext('2d');
function holeAt(x, y, r) {
  const g = dctx.createRadialGradient(x, y, r * 0.3, x, y, r);
  g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  dctx.fillStyle = g; dctx.fillRect(x - r, y - r, r * 2, r * 2);
}
function drawDarkness(rPlayer) {
  dctx.globalCompositeOperation = 'source-over';
  dctx.clearRect(0, 0, 640, 480); dctx.fillStyle = 'rgba(2,0,8,0.97)'; dctx.fillRect(0, 0, 640, 480);
  dctx.globalCompositeOperation = 'destination-out';
  holeAt(G.x, G.y - 14, rPlayer + Math.sin(frame / 20) * 3);
  for (const o of objs) {
    const ox = (o.fx !== undefined ? o.fx : o.x * T) + 16, oy = (o.fy !== undefined ? o.fy : o.y * T) + 16;
    if (o.kind === 'moth') holeAt(ox + 10, oy + 6, 120 + Math.sin(frame / 7) * 4);
    if (o.type === 'save') holeAt(ox, oy, 90);
  }
  trueDarkHoles();
  ctx.drawImage(darkCv, 0, 0);
}

// ---------------------------------------------------------------------
//  Extra drawings: lamps, furniture, new NPCs
// ---------------------------------------------------------------------
function drawLamp(o, px, py, t) {
  const lit = G.flags[o.id];
  if (lit) { const g = ctx.createRadialGradient(px + 16, py + 6, 2, px + 16, py + 6, 34); g.addColorStop(0, 'rgba(255,200,80,0.45)'); g.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = g; ctx.fillRect(px - 20, py - 30, 72, 72); }
  ctx.fillStyle = '#2a2a33'; ctx.fillRect(px + 14, py + 12, 4, 18); ctx.fillRect(px + 10, py + 28, 12, 4);
  ctx.fillStyle = '#3a3a48'; ctx.fillRect(px + 9, py - 2, 14, 15);
  ctx.fillStyle = lit ? '#ffcf5a' : '#1a1820'; ctx.fillRect(px + 11, py, 10, 11);
  if (lit) { ctx.fillStyle = '#fff6c0'; ctx.fillRect(px + 14, py + 2 + (Math.sin(t / 6) > 0 ? 0 : 1), 4, 6); }
}
function drawFurn(o, px, py, t) {
  if (drawSnowFurn(o, px, py, t)) return;
  if (drawMireFurn(o, px, py, t)) return;
  if (drawForgeFurn(o, px, py, t)) return;
  if (drawFinaleFurn(o, px, py, t)) return;
  if (drawEndFurn(o, px, py, t)) return;
  if (drawTrueFurn(o, px, py, t)) return;
  switch (o.kind) {
    case 'pillar':
      ctx.fillStyle = '#4a4060'; ctx.fillRect(px + 4, py - 30, 24, 60);
      ctx.fillStyle = '#5a5074'; ctx.fillRect(px + 6, py - 30, 6, 60); ctx.fillRect(px, py - 34, 32, 6); ctx.fillRect(px, py + 26, 32, 6);
      break;
    case 'shelf':
      ctx.fillStyle = '#4a2f1e'; ctx.fillRect(px + 1, py - 6, 30, 36);
      ['#a04040', '#4060a0', '#40a060', '#c0a040', '#8050a0'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(px + 4 + i * 5, py - 2 + (i % 2) * 2, 4, 10); ctx.fillRect(px + 4 + ((i + 2) % 5) * 5, py + 14, 4, 10); });
      ctx.fillStyle = '#3a2416'; ctx.fillRect(px + 1, py + 9, 30, 3); ctx.fillRect(px + 1, py + 25, 30, 3);
      break;
    case 'fire': {
      ctx.fillStyle = '#5a5050'; ctx.fillRect(px - 4, py - 8, 40, 38);
      ctx.fillStyle = '#1a1010'; ctx.fillRect(px + 4, py + 6, 24, 24);
      const f = Math.sin(t / 5) * 2;
      ctx.fillStyle = '#ff7a20'; ctx.beginPath(); ctx.moveTo(px + 8, py + 30); ctx.lineTo(px + 16 + f, py + 8); ctx.lineTo(px + 24, py + 30); ctx.fill();
      ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.moveTo(px + 12, py + 30); ctx.lineTo(px + 16 - f, py + 16); ctx.lineTo(px + 20, py + 30); ctx.fill();
      const g = ctx.createRadialGradient(px + 16, py + 20, 4, px + 16, py + 20, 70); g.addColorStop(0, 'rgba(255,160,60,0.25)'); g.addColorStop(1, 'rgba(255,160,60,0)');
      ctx.fillStyle = g; ctx.fillRect(px - 54, py - 50, 140, 140);
      break; }
    case 'chair':
      ctx.fillStyle = '#7a3a3a'; ctx.fillRect(px + 4, py + 4, 24, 26); ctx.fillStyle = '#8f4a4a'; ctx.fillRect(px + 8, py + 12, 16, 12);
      ctx.fillStyle = '#5a2a2a'; ctx.fillRect(px + 2, py + 10, 5, 20); ctx.fillRect(px + 25, py + 10, 5, 20);
      break;
    case 'table':
      ctx.fillStyle = '#7a5434'; ctx.fillRect(px - 2, py + 6, 36, 14); ctx.fillStyle = '#5e3f26'; ctx.fillRect(px + 2, py + 20, 4, 10); ctx.fillRect(px + 26, py + 20, 4, 10);
      ctx.fillStyle = '#eee'; ctx.beginPath(); ctx.ellipse(px + 10, py + 11, 6, 3, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(px + 24, py + 11, 6, 3, 0, 0, 7); ctx.fill();
      break;
    case 'bed':
      ctx.fillStyle = '#5e3f26'; ctx.fillRect(px - 2, py - 4, 36, 36);
      ctx.fillStyle = '#e8e0d0'; ctx.fillRect(px + 2, py - 2, 28, 8);
      ctx.fillStyle = '#3a5a90'; ctx.fillRect(px + 2, py + 8, 28, 22);
      ctx.fillStyle = '#ffcf5a'; for (let i = 0; i < 3; i++) ctx.fillRect(px + 6 + i * 9, py + 14 + (i % 2) * 6, 4, 5);
      break;
    case 'plant':
      ctx.fillStyle = '#7a4a2a'; ctx.fillRect(px + 9, py + 18, 14, 12);
      ctx.fillStyle = `rgba(120,255,200,${0.7 + Math.sin(t / 15) * 0.2})`; for (let i = 0; i < 5; i++) ctx.fillRect(px + 6 + i * 4, py + 4 + (i % 2) * 4, 3, 14);
      break;
  }
}
function drawStoryNPC(o, px, py, t) {
  if (drawSnowNPC(o, px, py, t)) return true;
  if (drawMireNPC(o, px, py, t)) return true;
  if (drawForgeNPC(o, px, py, t)) return true;
  if (drawFinaleNPC(o, px, py, t)) return true;
  if (drawEndNPC(o, px, py, t)) return true;
  const bob = Math.round(Math.sin(t / 20 + (o.x || 0)) * 1.5);
  switch (o.kind) {
    case 'post':
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px + 8, py + 27, 16, 4);
      ctx.fillStyle = '#4a311d'; ctx.fillRect(px + 13, py - 4, 6, 34); ctx.fillRect(px + 4, py + 6, 24, 4);
      ctx.fillStyle = '#e8dcb8'; ctx.fillRect(px + 7, py - 14, 18, 16);
      ctx.fillStyle = '#333'; ctx.fillRect(px + 10, py - 9, 3, 3); ctx.fillRect(px + 19, py - 9, 3, 3); ctx.fillRect(px + 12, py - 3, 8, 2);
      ctx.fillStyle = '#ffcf5a'; ctx.fillRect(px + 24, py + 10, 6, 8);
      return true;
    case 'glowworm':
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px + 4, py + 27, 24, 4);
      for (let i = 0; i < 4; i++) { ctx.fillStyle = i === 3 ? '#b8ff9a' : '#6a8a4a'; ctx.beginPath(); ctx.arc(px + 6 + i * 7, py + 22 - (i === 3 ? 6 + bob : Math.abs(Math.sin(t / 15 + i)) * 3), 6, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#222'; ctx.fillRect(px + 29, py + 13 - bob, 2, 2);
      ctx.fillStyle = 'rgba(184,255,154,0.25)'; ctx.beginPath(); ctx.arc(px + 27, py + 16, 14, 0, 7); ctx.fill();
      return true;
    case 'shroom':
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(px + 6, py + 27, 20, 4);
      ctx.fillStyle = '#e8dcc8'; ctx.fillRect(px + 10, py + 14, 12, 16);
      ctx.fillStyle = '#b04a6a'; ctx.beginPath(); ctx.ellipse(px + 16, py + 14, 15, 10 + bob * 0.5, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(px + 8, py + 8, 4, 3); ctx.fillRect(px + 19, py + 6, 4, 3);
      ctx.fillStyle = '#333'; ctx.fillRect(px + 12, py + 20, 3, 1); ctx.fillRect(px + 17, py + 20, 3, 1);
      if (t % 90 < 60) { ctx.fillStyle = '#ccd'; ctx.font = '8px ' + FONT; ctx.fillText('z', px + 26, py - 2 - (t % 90) / 10); }
      return true;
  }
  return false;
}
