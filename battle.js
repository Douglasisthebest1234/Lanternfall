"use strict";
// =====================================================================
//  LANTERNFALL — battle system
//  STRIKE (timing bar) / ACT / ITEM / SPARE, then dodge in the box.
//  Uses globals from index.html (ctx, W, H, G, FONT, P, down, Audio2...).
// =====================================================================

const BOX_TEXT = { x: 32, y: 250, w: 576, h: 140 };
const LV_EXP = [0, 10, 30, 70, 120, 200, 300, 500];
const DODGE_FRAMES = 250;

// ---------------------------------------------------------------------
//  ENEMY SPRITES (x = centre, y = feet)
// ---------------------------------------------------------------------
function drawMoldbun(x, y, t, s, mood) {
  const sq = Math.sin(t / 12) * 2 * s;
  ctx.fillStyle = '#5a3a20'; ctx.fillRect(x - 10 * s, y - 5 * s, 7 * s, 5 * s); ctx.fillRect(x + 3 * s, y - 5 * s, 7 * s, 5 * s);
  ctx.fillStyle = '#d9a35a'; ctx.beginPath(); ctx.ellipse(x, y - 18 * s, 22 * s + sq, 17 * s - sq / 2, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8bd7a'; ctx.beginPath(); ctx.ellipse(x - 6 * s, y - 26 * s, 9 * s, 5 * s, -0.3, 0, 7); ctx.fill();
  ctx.fillStyle = '#7fb069';
  [[-14, -24, 5], [10, -28, 6], [16, -14, 4], [-4, -32, 3], [-17, -12, 3]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, 7); ctx.fill(); });
  ctx.fillStyle = '#b9e0a0'; ctx.fillRect(x + 8 * s, y - 30 * s, 2 * s, 2 * s); ctx.fillRect(x - 16 * s, y - 26 * s, 2 * s, 2 * s);
  ctx.fillStyle = '#2a1a10';
  if (mood === 'angry') { ctx.fillRect(x - 9 * s, y - 21 * s, 5 * s, 2 * s); ctx.fillRect(x + 4 * s, y - 21 * s, 5 * s, 2 * s); ctx.fillRect(x - 4 * s, y - 13 * s, 8 * s, 2 * s); }
  else if (mood === 'happy') { ctx.fillRect(x - 9 * s, y - 20 * s, 4 * s, 2 * s); ctx.fillRect(x + 5 * s, y - 20 * s, 4 * s, 2 * s); ctx.fillStyle = '#e07a6a'; ctx.fillRect(x - 13 * s, y - 16 * s, 4 * s, 2 * s); ctx.fillRect(x + 9 * s, y - 16 * s, 4 * s, 2 * s); ctx.fillStyle = '#2a1a10'; ctx.fillRect(x - 3 * s, y - 14 * s, 6 * s, 2 * s); }
  else { ctx.fillRect(x - 8 * s, y - 22 * s, 3 * s, 4 * s); ctx.fillRect(x + 5 * s, y - 22 * s, 3 * s, 4 * s); ctx.fillRect(x - 2 * s, y - 14 * s, 4 * s, 2 * s); }
}
function drawGlimmerbat(x, y, t, s, mood) {
  const by = y - 34 * s + Math.sin(t / 10) * 4 * s, flap = Math.sin(t / (mood === 'angry' ? 2 : 4));
  ctx.fillStyle = '#3a2a52';
  for (const d of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(x + d * 6 * s, by - 4 * s); ctx.lineTo(x + d * 30 * s, by - (8 + flap * 10) * s);
    ctx.lineTo(x + d * 24 * s, by + 2 * s); ctx.lineTo(x + d * 16 * s, by - 1 * s); ctx.lineTo(x + d * 10 * s, by + 6 * s); ctx.fill();
  }
  ctx.fillStyle = '#4a3868'; ctx.beginPath(); ctx.ellipse(x, by, 9 * s, 11 * s, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - 8 * s, by - 16 * s, 4 * s, 7 * s); ctx.fillRect(x + 4 * s, by - 16 * s, 4 * s, 7 * s);
  ctx.fillStyle = mood === 'happy' ? '#ffd84a' : '#ff6a5a';
  if (mood === 'happy') { ctx.fillRect(x - 5 * s, by - 3 * s, 3 * s, 1 * s); ctx.fillRect(x + 2 * s, by - 3 * s, 3 * s, 1 * s); }
  else { ctx.fillRect(x - 5 * s, by - 4 * s, 3 * s, 3 * s); ctx.fillRect(x + 2 * s, by - 4 * s, 3 * s, 3 * s); }
  ctx.fillStyle = '#fff'; ctx.fillRect(x - 3 * s, by + 3 * s, 2 * s, 2 * s); ctx.fillRect(x + 1 * s, by + 3 * s, 2 * s, 2 * s);
  // tiny stolen lantern
  ctx.fillStyle = '#2a2a33'; ctx.fillRect(x - 1 * s, by + 10 * s, 2 * s, 5 * s);
  ctx.fillStyle = '#ffcf5a'; ctx.fillRect(x - 3 * s, by + 15 * s, 6 * s, 7 * s);
  ctx.fillStyle = 'rgba(255,210,100,0.25)'; ctx.beginPath(); ctx.arc(x, by + 18 * s, 14 * s, 0, 7); ctx.fill();
}
function drawPuddlewisp(x, y, t, s, mood) {
  const w = Math.sin(t / 9) * 2 * s;
  ctx.fillStyle = 'rgba(80,150,230,0.35)'; ctx.beginPath(); ctx.ellipse(x, y - 2 * s, 28 * s + w, 6 * s, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#4a8fd8'; ctx.beginPath(); ctx.moveTo(x, y - 46 * s - w);
  ctx.quadraticCurveTo(x + 22 * s, y - 16 * s, x + 18 * s, y - 4 * s); ctx.lineTo(x - 18 * s, y - 4 * s);
  ctx.quadraticCurveTo(x - 22 * s, y - 16 * s, x, y - 46 * s - w); ctx.fill();
  ctx.fillStyle = '#8fd0ff'; ctx.fillRect(x - 10 * s, y - 30 * s, 4 * s, 8 * s);
  ctx.fillStyle = '#10204a';
  if (mood === 'happy') { ctx.fillRect(x - 8 * s, y - 20 * s, 5 * s, 2 * s); ctx.fillRect(x + 3 * s, y - 20 * s, 5 * s, 2 * s); }
  else { ctx.fillRect(x - 7 * s, y - 22 * s, 4 * s, 5 * s); ctx.fillRect(x + 3 * s, y - 22 * s, 4 * s, 5 * s); }
  ctx.fillRect(x - 3 * s, y - 12 * s, 6 * s, 2 * s);
}
// Wick: a living candle flame. face: smile | wink | evil | shock
function drawWick(x, y, s, face, t) {
  const fl = Math.sin(t / 4) * 1.5 * s, evil = face === 'evil';
  // candle
  ctx.fillStyle = '#efe4c8'; ctx.fillRect(x - 7 * s, y - 18 * s, 14 * s, 18 * s);
  ctx.fillStyle = '#d8caa6'; ctx.fillRect(x + 3 * s, y - 18 * s, 4 * s, 18 * s);
  ctx.fillStyle = '#efe4c8'; ctx.fillRect(x - 9 * s, y - 18 * s, 4 * s, 6 * s); ctx.fillRect(x + 5 * s, y - 18 * s, 3 * s, 9 * s);
  ctx.fillStyle = '#5a4a3a'; ctx.fillRect(x - 1 * s, y - 21 * s, 2 * s, 3 * s);
  // glow + flame
  const g = ctx.createRadialGradient(x, y - 34 * s, 2, x, y - 34 * s, 30 * s);
  g.addColorStop(0, evil ? 'rgba(255,80,40,0.45)' : 'rgba(255,200,80,0.4)'); g.addColorStop(1, 'rgba(255,150,50,0)');
  ctx.fillStyle = g; ctx.fillRect(x - 30 * s, y - 64 * s, 60 * s, 60 * s);
  ctx.fillStyle = evil ? '#e0402a' : '#ff9a2a';
  ctx.beginPath(); ctx.moveTo(x + fl, y - 54 * s); ctx.quadraticCurveTo(x + 16 * s, y - 34 * s, x + 11 * s, y - 25 * s);
  ctx.quadraticCurveTo(x, y - 18 * s, x - 11 * s, y - 25 * s); ctx.quadraticCurveTo(x - 16 * s, y - 34 * s, x + fl, y - 54 * s); ctx.fill();
  ctx.fillStyle = evil ? '#ff9a5a' : '#ffe27a';
  ctx.beginPath(); ctx.ellipse(x, y - 30 * s, 8 * s, 8 * s, 0, 0, 7); ctx.fill();
  // face
  ctx.fillStyle = '#3a1a08';
  if (face === 'evil') {
    ctx.beginPath(); ctx.moveTo(x - 8 * s, y - 38 * s); ctx.lineTo(x - 2 * s, y - 34 * s); ctx.lineTo(x - 8 * s, y - 33 * s); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + 8 * s, y - 38 * s); ctx.lineTo(x + 2 * s, y - 34 * s); ctx.lineTo(x + 8 * s, y - 33 * s); ctx.fill();
    ctx.fillRect(x - 8 * s, y - 29 * s, 16 * s, 5 * s);
    ctx.fillStyle = '#fff'; for (let i = 0; i < 4; i++) ctx.fillRect(x - 7 * s + i * 4 * s, y - 29 * s, 2 * s, 2 * s);
  } else if (face === 'shock') {
    ctx.fillRect(x - 6 * s, y - 37 * s, 3 * s, 3 * s); ctx.fillRect(x + 3 * s, y - 37 * s, 3 * s, 3 * s);
    ctx.beginPath(); ctx.arc(x, y - 28 * s, 3 * s, 0, 7); ctx.fill();
  } else {
    ctx.fillRect(x - 6 * s, y - 37 * s, 3 * s, 4 * s);
    if (face === 'wink') ctx.fillRect(x + 2 * s, y - 35 * s, 5 * s, 1.5 * s); else ctx.fillRect(x + 3 * s, y - 37 * s, 3 * s, 4 * s);
    ctx.fillRect(x - 5 * s, y - 29 * s, 10 * s, 2 * s); ctx.fillRect(x - 6 * s, y - 31 * s, 2 * s, 2 * s); ctx.fillRect(x + 4 * s, y - 31 * s, 2 * s, 2 * s);
  }
}

// ---------------------------------------------------------------------
//  ENEMIES
// ---------------------------------------------------------------------
const ENEMIES = {
  moldbun: {
    name: 'Moldbun', hp: 30, atk: 3, def: 0, exp: 4, gold: 3, draw: drawMoldbun, scale: 3,
    intro: '* Moldbun bounces into view!',
    check: '* MOLDBUN - ATK 3 DEF 0. A bun gone a little fuzzy. Very sensitive about its texture.',
    acts: {
      Compliment: b => { b.mercy++; b.mood = 'happy'; if (b.mercy >= 2) b.spareable = true;
        return ['* You tell Moldbun its fuzz looks very soft.', b.spareable ? '* Moldbun is blushing so hard it turns golden-brown.' : '* Moldbun puffs up a little.']; },
      Poke: b => { b.angry = true; b.mood = 'angry'; return ['* You poke Moldbun.', '* It is squishier than expected. Moldbun is deeply offended!']; },
    },
    flavor: ['* Moldbun is rising... like dough.', '* Smells like old bread and adventure.', '* Moldbun practices its scariest face.'],
    spareFlavor: '* Moldbun looks fluffy and content.', lowFlavor: '* Moldbun is getting a little crumbly.',
    talk: ['Spore you later!', "I'm not stale. I'm AGED.", "Don't you dare toast me.", 'Fuzz is fashion.'],
    angryTalk: 'SQUISH THIS!', spareTalk: 'You think I look... soft?',
    attacks: ['spores', 'sporeBurst'],
  },
  glimmerbat: {
    name: 'Glimmerbat', hp: 36, atk: 4, def: 1, exp: 6, gold: 5, draw: drawGlimmerbat, scale: 3,
    intro: '* Glimmerbat swoops toward your light!',
    check: '* GLIMMERBAT - ATK 4 DEF 1. Loves bright lights a little TOO much.',
    acts: {
      Dim: b => { b.spareable = true; b.mood = 'happy'; b.angry = false; return ['* You cup your hands around your light.', '* Without the glare, Glimmerbat calms right down.']; },
      Hum: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You hum a little tune.', b.spareable ? '* Glimmerbat is humming along, very off-key.' : '* Glimmerbat tilts its head.']; },
      Shine: b => { b.angry = true; b.mood = 'angry'; return ['* You hold your light up high!', '* Glimmerbat goes absolutely feral.']; },
    },
    flavor: ['* Glimmerbat is circling your light.', '* The air smells like lamp oil.', '* Glimmerbat squeaks at a pitch only lanterns can hear.'],
    spareFlavor: '* Glimmerbat is dozing mid-air.', lowFlavor: '* Glimmerbat\'s flapping slows down.',
    talk: ['Shiny!! SHINY!!', 'Gimme gimme gimme.', '*excited squeaking*', 'Is that a LIGHT??'],
    angryTalk: 'MINE MINE MINE!!', spareTalk: '...so cozy...',
    attacks: ['batsSide', 'batsAim'],
  },
  puddlewisp: {
    name: 'Puddlewisp', hp: 40, atk: 4, def: 0, exp: 8, gold: 6, draw: drawPuddlewisp, scale: 3,
    intro: '* Puddlewisp drips up from the bridge!',
    check: '* PUDDLEWISP - ATK 4 DEF 0. A puddle that got lonely and stood up.',
    acts: {
      Wait: b => { b.mercy++; if (b.mercy >= 2) { b.spareable = true; b.mood = 'happy'; }
        return ['* You wait quietly.', b.spareable ? '* Puddlewisp\'s ripples settle. It seems at peace.' : '* Puddlewisp ripples curiously.']; },
      Splash: b => { b.mercy += 2; b.angry = true; b.spareable = true; b.mood = 'happy';
        return ['* You splash in Puddlewisp.', '* Puddlewisp splashes back! It\'s having the time of its life.']; },
      Reflect: b => ['* You look into Puddlewisp.', '* You see yourself. You look like you need a nap.'],
    },
    flavor: ['* Puddlewisp sloshes around.', '* Drip. Drip. Drip.', '* Puddlewisp reflects the lantern-light.'],
    spareFlavor: '* Puddlewisp is perfectly still.', lowFlavor: '* Puddlewisp is evaporating a little.',
    talk: ['blub?', 'drip... drip...', '*sloshing noises*', 'Are you... wet too?'],
    angryTalk: 'SPLASH! SPLASH!', spareTalk: 'so calm... so flat...',
    attacks: ['dropsRise', 'ripple'],
  },
  post: {
    name: 'Lantern Post', hp: 15, atk: 0, def: 0, exp: 0, gold: 0, npcKind: 'post', scale: 4, practice: true,
    intro: '* The Lantern Post stands in your way. (Practice!)',
    check: '* LANTERN POST - ATK 0 DEF 0. A practice post. Someone drew a face on it. It\'s doing its best.',
    acts: { Talk: b => { b.result = 'talk'; return ['* You say hello to the Lantern Post.', '* It doesn\'t seem much for conversation. Pell looks very pleased.']; } },
    flavor: ['* The Lantern Post is standing there.'], talk: ['...'], attacks: [],
  },
  pell: {
    name: 'Pell', hp: 240, atk: 6, def: 2, exp: 150, gold: 0, npcKind: 'moth', scale: 4, boss: true, gentle: true,
    intro: '* Pell blocks the way!',
    check: '* PELL - ATK 6 DEF 2. Keeper of the lanterns. Thinks she knows what\'s best for you.',
    acts: { Talk: b => { b.talks = (b.talks || 0) + 1;
      return [['* You couldn\'t think of anything to say.', '* You tell Pell you want to go home. Her antennae droop.', '* You tell Pell you\'ll be careful. She doesn\'t answer.', '* You tell Pell you\'ll keep your light burning. She looks away.'][Math.min(3, b.talks - 1)]]; } },
    flavor: ['* Pell looks right through you.', '* Pell\'s lantern flickers.', '* Moth dust drifts through the air.', '* Pell is holding something back.'],
    lowFlavor: '* Pell\'s wings are trembling.', spareFlavor: '* Pell is looking at you.', spareTalk: '...', angryTalk: '...',
    talk: ['...'], attacks: ['dustSwirl', 'lanternRain'],
  },
  wick: { name: 'Wick', hp: 999, atk: 0, def: 99, exp: 0, gold: 0, draw: null, scale: 4, intro: '', check: '', acts: {}, flavor: [''], talk: [''], attacks: [] },
};
const ENCOUNTERS = { grove: ['moldbun', 'glimmerbat'], path: ['moldbun', 'glimmerbat'], plates: ['moldbun'], bridge: ['puddlewisp', 'glimmerbat'] };

// ---------------------------------------------------------------------
//  BULLET PATTERNS
// ---------------------------------------------------------------------
function shot(b, x, y, vx, vy, o) { b.bullets.push(Object.assign({ x, y, vx, vy, r: 5, age: 0, kind: 'spore' }, o || {})); }
const PATTERNS = {
  spores: { w: 200, h: 140, run(b, t, sp) {
    if (t % Math.round(9 / sp) === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y - 8, 0, 1.2 * sp, { kind: 'spore', ph: Math.random() * 6, upd: o => { o.x += Math.sin(o.age / 14 + o.ph) * 1.1; } });
  } },
  sporeBurst: { w: 220, h: 140, run(b, t, sp) {
    if (t % 40 === 10) { const cx = b.box.x + b.box.w / 2 + (Math.random() - 0.5) * b.box.w * 0.6, cy = b.box.y - 10;
      for (let i = 0; i < 7; i++) { const a = Math.PI * (0.15 + 0.7 * i / 6); shot(b, cx, cy, Math.cos(a) * 1.8 * sp, Math.sin(a) * 1.8 * sp, { kind: 'spore' }); } }
  } },
  batsSide: { w: 220, h: 150, run(b, t, sp) {
    if (t % 20 === 0) { const L = Math.random() < 0.5, y = b.box.y + 15 + Math.random() * (b.box.h - 30);
      shot(b, L ? b.box.x - 10 : b.box.x + b.box.w + 10, y, (L ? 2.4 : -2.4) * sp, 0, { kind: 'bat', r: 6, y0: y, upd: o => { o.y = o.y0 + Math.sin(o.age / 8) * 10; } }); }
  } },
  batsAim: { w: 180, h: 150, run(b, t, sp) {
    if (t % 30 === 0) { const L = Math.random() < 0.5, x = L ? b.box.x - 10 : b.box.x + b.box.w + 10, y = b.box.y - 10, a = Math.atan2(b.soul.y - y, b.soul.x - x);
      shot(b, x, y, Math.cos(a) * 2.8 * sp, Math.sin(a) * 2.8 * sp, { kind: 'bat', r: 6 }); }
  } },
  dropsRise: { w: 200, h: 140, run(b, t, sp) {
    if (t % 9 === 0) shot(b, b.box.x + Math.random() * b.box.w, b.box.y + b.box.h + 8, 0, -1.8 * sp, { kind: 'drop' });
  } },
  dustSwirl: { w: 190, h: 150, run(b, t, sp) {
    if (t % 6 === 0) { const cx = b.box.x + b.box.w / 2, cy = b.box.y + b.box.h / 2;
      for (const off of [0, Math.PI]) { const a = t * 0.06 + off, r = 150;
        const sx = cx + Math.cos(a) * r, sy = cy + Math.sin(a) * r, ia = Math.atan2(b.soul.y - sy, b.soul.x - sx) + (Math.random() - 0.5) * 0.3;
        shot(b, sx, sy, Math.cos(ia) * 1.7 * sp, Math.sin(ia) * 1.7 * sp, { kind: 'dust', r: 4, life: 220 }); } }
  } },
  lanternRain: { w: 220, h: 150, run(b, t, sp) {
    if (t % 32 === 0) { const slots = 10, gap = Math.floor(Math.random() * (slots - 2)), sw = b.box.w / slots;
      const shift = (Math.random() - 0.5) * sw;
      for (let i = -1; i <= slots; i++) if (i !== gap && i !== gap + 1) shot(b, b.box.x + sw * (i + 0.5) + shift, b.box.y - 8, 0, 1.5 * sp, { kind: 'ember' }); }
  } },
  ripple: { w: 170, h: 170, run(b, t, sp) {
    if (t % 60 === 5) { const cx = b.box.x + b.box.w / 2, cy = b.box.y + b.box.h / 2, n = 16, gap = Math.floor(Math.random() * n);
      for (let i = 0; i < n; i++) { if (i === gap || i === (gap + 1) % n) continue; const a = i / n * Math.PI * 2;
        shot(b, cx + Math.cos(a) * 140, cy + Math.sin(a) * 140, -Math.cos(a) * 1.3 * sp, -Math.sin(a) * 1.3 * sp, { kind: 'drop', life: 210 }); } }
  } },
};

// ---------------------------------------------------------------------
//  BATTLE STATE
// ---------------------------------------------------------------------
let B = null, ENC = null;
const PELL_SPARE_LINES = ['...', 'Why won\'t you fight back?', 'This isn\'t a game, little one.', 'Mercy alone won\'t keep you alive out there.',
  'Strike me! Show me you can survive!', '...Please. Just once.', 'Every one who left before you... their lights went out.',
  'I couldn\'t keep a single one of them safe.', '...', 'You\'re stubborn. Like a moth at a window.', '...'];
function startEncounter(id, opts = {}) {
  state = 'encounter'; ENC = { t: 0, id, opts }; walkAnim = 0;
  Audio2.stop(); if (!opts.tutorial) Audio2.alert();
}
function updateEncounter() {
  ENC.t++;
  if (ENC.t === 30 || ENC.t === 42 || ENC.t === 54) Audio2.blip(900);
  if (ENC.t === 66) Audio2.whoosh();
  if (ENC.t >= 90) { const e = ENC; ENC = null; beginBattle(e.id, e.opts); }
}
function drawEncounter() {
  if (ENC.t < 30) {
    drawOverworld();
    if (!ENC.opts.tutorial) { ctx.font = '20px ' + FONT; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('!', G.x, G.y - 64); ctx.textAlign = 'left'; }
    return;
  }
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const k = Math.max(0, Math.min(1, (ENC.t - 66) / 24));
  const sx = G.x + (52 - G.x) * k, sy = (G.y - 16) + (446 - (G.y - 16)) * k;
  if (ENC.t >= 66 || Math.floor((ENC.t - 30) / 6) % 2 === 0) drawSoul(sx, sy);
}
function drawSoul(x, y, alpha = 1) { ctx.globalAlpha = alpha; const live = state === 'battle' && B && (B.phase === 'talk' || B.phase === 'dodge'); if (live && B.shieldMode) drawTideSoul(x, y); else if (live && B.threads) drawStitchedSoul(x, y); else if (live && B.gravity) drawIceSoul(x, y); else if (live && G.flags.lastLight) drawDarkSoul(x, y); else drawHeartCursor(Math.round(x - 7), Math.round(y - 7)); ctx.globalAlpha = 1; }

function beginBattle(id, opts) {
  const e = ENEMIES[id]; e.id = id;
  B = { id, e, opts, hp: e.hp, max: e.hp, mercy: 0, spareable: false, angry: false, mood: 'normal',
        phase: 'menu', btn: 0, sel: 0, list: null, after: null, pages: null, pi: 0, shown: 0,
        flavor: e.intro, box: Object.assign({}, BOX_TEXT), boxT: Object.assign({}, BOX_TEXT),
        soul: { x: 320, y: 320 }, bullets: [], inv: 0, t: 0, turn: 0, eShake: 0, slash: null, fade: 0, pat: null, pt: 0, talkText: '' };
  state = 'battle';
  if (opts.tutorial) { startWick(); return; }
  Audio2.play(SONGS[e.song] || (id === 'talon' ? SONGS.talon : e.boss ? SONGS.pell : SONGS.battle));
}
function setTextPages(pages, after) { B.phase = 'text'; B.pages = pages; B.pi = 0; B.shown = 0; B.after = after; B.boxT = Object.assign({}, BOX_TEXT); }
function typeTick(full) {
  full = full || '';
  if (B.shown < full.length) {
    const prev = Math.floor(B.shown); B.shown += down.has('cancel') ? 3 : 1;
    if (Math.floor(B.shown) !== prev && prev % 2 === 0 && full[prev] !== ' ') Audio2.blip(480);
    if (P('cancel')) B.shown = full.length;
    return false;
  }
  return true;
}
function toMenu() {
  const e = B.e; B.phase = 'menu'; B.shown = 0; B.move = null; B.boxT = Object.assign({}, BOX_TEXT); B.bullets = [];
  B.flavor = (B.spareable ? e.spareFlavor : B.hp < B.max * 0.35 ? e.lowFlavor : null) || rummageFlavor(e.flavor[Math.floor(Math.random() * e.flavor.length)]) || '* ...';
}
function enemyTurn() {
  const e = B.e; B.turn++;
  if (e.practice) { if (!B.result) B.result = 'other'; endBattle(); return; }
  B.talkText = B.spareable ? e.spareTalk : B.angry ? e.angryTalk : e.talk[Math.floor(Math.random() * e.talk.length)];
  if (e.boss && e.id !== 'talon' && !e.turnLines) B.talkText = B.spares ? PELL_SPARE_LINES[B.spares - 1] : '...';
  if (e.turnLines) B.talkText = B.spareable ? e.spareTalk : e.turnLines[Math.min(B.turn - 1, e.turnLines.length - 1)];
  if (e.gravity && !B.gravity) { B.gravity = true; B.svy = 0; Audio2.crack(); }
  B.talkText = B.talkText || '...';
  B.pat = PATTERNS[e.patternFor ? e.patternFor(B) : e.attacks[Math.floor(Math.random() * e.attacks.length)]]; B.pt = 0;
  const w = B.pat.w, h = B.pat.h, by = B.pat.y !== undefined ? B.pat.y : 390 - h;
  B.boxT = { x: 320 - w / 2, y: by, w, h };
  B.soul = { x: 320, y: by + h / 2 };
  B.shieldMode = !!B.pat.shield; if (!B.shDir) B.shDir = 'up';
  B.threads = !!B.pat.threads; if (B.threads) { B.lane = 1; B.soul.y = laneY(B, 1); }
  B.phase = 'talk'; B.t = 0; B.bullets = [];
}
function hurtPlayer(dmg) {
  if (CHEAT.god) { B.inv = 20; Audio2.blip(1500); return; }
  if (rummageDuck()) return;
  if (G.flags.lastLight) dmg = Math.ceil(dmg / 2);
  G.hp = Math.max(0, G.hp - dmg); B.inv = 45; Audio2.hurt(); shake = 6;
  if (G.hp <= 0 && B.e.capture) { G.hp = 1; B.result = 'captured'; Audio2.stop(); endBattle(); return; }
  if (G.hp <= 0) gameOver();
}
function winBattle(spared) {
  const e = B.e;
  B.phase = 'won'; B.fade = 0; B.spared = spared; Audio2.stop();
  Audio2.dust();
  const exp = spared ? 0 : e.exp;
  G.exp = (G.exp || 0) + exp; G.gold += e.gold;
  if (e.practice) B.result = spared ? 'spare' : 'strike';
  const pages = [`* YOU WON! You earned ${exp} EXP and ${e.gold} gold.`];
  if (!spared && !e.practice) { const k0 = G.kills || 0; G.kills = k0 + 1; pages.push(...rummageUnlockPages(k0, G.kills)); }
  while (G.lv < LV_EXP.length - 1 && G.exp >= LV_EXP[G.lv]) {
    G.lv++; G.maxhp += 4; G.hp += 4; G.at = (G.at || 10) + 2; G.df = (G.df || 10) + 1;
    pages[0] += ' Your LV increased.'; Audio2.levelup();
  }
  setTextPages(pages, endBattle);
  B.phase = 'wonText'; B.fade = 0;
}
function endBattle() {
  const wasTut = B && B.opts.tutorial, after = B && B.opts.after, res = B && B.result;
  B = null;
  startFade(() => {
    state = 'overworld'; Audio2.stop(); Audio2.play(SONGS[room.song]);
    if (wasTut) afterWick();
    if (after) after(res);
  });
}
function bossKilled() {
  const e = B.e;
  G.exp = (G.exp || 0) + e.exp;
  while (G.lv < LV_EXP.length - 1 && G.exp >= LV_EXP[G.lv]) { G.lv++; G.maxhp += 4; G.hp += 4; G.at = (G.at || 10) + 2; G.df = (G.df || 10) + 1; }
  G.kills = (G.kills || 0) + 1;
  B.result = 'killed'; endBattle();
}

// ---------------------------------------------------------------------
//  UPDATE
// ---------------------------------------------------------------------
function updateBattle() {
  if (!B) return;
  B.t++;
  if (B.inv > 0) B.inv--;
  if (B.eShake > 0) B.eShake *= 0.85;
  for (const k of ['x', 'y', 'w', 'h']) B.box[k] += (B.boxT[k] - B.box[k]) * 0.25;
  if (B.opts.tutorial) return updateWick();
  const e = B.e;
  switch (B.phase) {
    case 'menu':
      typeTick(B.flavor);
      if (P('left')) { B.btn = (B.btn + 3) % 4; Audio2.move(); }
      if (P('right')) { B.btn = (B.btn + 1) % 4; Audio2.move(); }
      if (P('ok')) {
        Audio2.select(); B.sel = 0;
        if (B.btn === 0) { B.phase = 'target'; B.next = 'strike'; }
        else if (B.btn === 1) { B.phase = 'target'; B.next = 'act'; }
        else if (B.btn === 2) { if (G.items.length) { B.phase = 'list'; B.list = G.items.slice(); B.listKind = 'item'; } }
        else { B.phase = 'list'; B.list = ['Spare', 'Flee']; B.listKind = 'spare'; }
      }
      break;
    case 'target':
      if (P('cancel')) { B.phase = 'menu'; break; }
      if (P('ok')) {
        Audio2.select();
        if (B.next === 'strike' && isRummage()) { B.phase = 'list'; B.list = rummageMoves().map(m => m.name); B.listKind = 'move'; B.sel = 0; }
        else if (B.next === 'strike') { B.phase = 'bar'; B.barX = B.box.x + 6; B.barHit = null; }
        else { B.phase = 'list'; B.list = ['Check'].concat(Object.keys(e.acts), isRummage() ? ['Rummage'] : []); B.listKind = 'act'; B.sel = 0; }
      }
      break;
    case 'list': {
      const n = B.list.length;
      if (P('left') || P('right')) { if (n > 1) { B.sel = B.sel % 2 === 0 ? Math.min(n - 1, B.sel + 1) : B.sel - 1; Audio2.move(); } }
      if (P('up')) { if (B.sel >= 2) { B.sel -= 2; Audio2.move(); } }
      if (P('down')) { if (B.sel + 2 < n) { B.sel += 2; Audio2.move(); } }
      if (P('cancel')) { B.phase = B.listKind === 'act' || B.listKind === 'move' ? 'target' : 'menu'; break; }
      if (P('ok')) {
        Audio2.select();
        const choice = B.list[B.sel];
        if (B.listKind === 'move') { B.move = rummageMoves()[B.sel]; B.phase = 'bar'; B.barX = B.box.x + 6; B.barHit = null; break; }
        if (B.listKind === 'act') {
          setTextPages(choice === 'Check' ? [e.check] : choice === 'Rummage' && !e.acts.Rummage ? rummageAct(B) : e.acts[choice](B), enemyTurn);
        } else if (B.listKind === 'item') {
          if (choice === 'Glowbell') { setTextPages(['* You ring the Glowbell.', e.id === 'pell' ? '* Pell\'s own bell rings in her pocket. She doesn\'t answer it.'
            : e.id === 'lure' && !G.flags.pellGone ? '* Pell: "Little one? ...Is that LURE I hear? Lure, you put down that harpoon THIS INSTANT!" * Lure flinches.'
            : '* No one can answer right now.'], enemyTurn); break; }
          const it = ITEMS[choice], idx = G.items.indexOf(choice);
          if (it.equip) { setTextPages([equipItem(choice, idx)], enemyTurn); break; }
          if (!it.keep) G.items.splice(idx, 1);
          if (it.heal) G.hp = Math.min(G.maxhp, G.hp + it.heal);
          Audio2.item(); setTextPages(['* ' + it.use + (it.heal && G.hp === G.maxhp ? ' Your HP was maxed out.' : '')], enemyTurn);
        } else if (choice === 'Spare') {
          if (e.practice) { B.result = 'spare'; winBattle(true); }
          else if (e.boss && !e.spareLines && e.turnLines) {
            if (B.spareable) { B.result = 'spared'; Audio2.stop(); endBattle(); } else enemyTurn();
          }
          else if (e.boss) {
            B.spares = (B.spares || 0) + 1;
            if (B.spares > PELL_SPARE_LINES.length) { B.result = 'spared'; Audio2.stop(); endBattle(); }
            else enemyTurn();
          }
          else if (B.spareable) winBattle(true); else enemyTurn();
        } else if (e.boss) {
          setTextPages(['* You can\'t run from this.'], enemyTurn);
        } else {
          if (e.practice || Math.random() < 0.45 + B.turn * 0.15) { Audio2.flee(); B.result = 'flee'; B.phase = 'fled'; B.t = 0; setTextPages(['* You slipped away into the dark...'], endBattle); }
          else setTextPages(['* You tried to run, but tripped over your own scarf.'], enemyTurn);
        }
      }
      break; }
    case 'bar':
      B.barX += B.move ? B.move.speed : 8;
      if (P('ok')) {
        const c = B.box.x + B.box.w / 2, d = Math.abs(B.barX - c), half = B.box.w / 2;
        const acc = Math.max(0, 1 - d / half);
        const crit = d < 12;
        const base = atkStat() - e.def + Math.random() * 3;
        const mult = (B.move ? B.move.mult * rummagePower() : 1) * (G.flags.lastLight ? 3 : 1);
        const dmg = CHEAT.onehit || (e.oneShot && e.oneShot(B)) ? 9999 : Math.max(1, Math.round(base * mult * (crit ? 2.2 : 0.35 + acc * 1.4)));
        B.barHit = B.barX; B.slash = { t: 0, dmg, crit }; B.phase = 'slash'; Audio2.slash();
      } else if (B.barX > B.box.x + B.box.w - 6) { B.slash = { t: 0, dmg: 0, miss: true }; B.phase = 'slash'; }
      break;
    case 'slash':
      B.slash.t++;
      if (B.move && B.move.id !== 'spoon' && !B.slash.miss && B.slash.t === 10) Audio2.crash();
      if (B.slash.t === 22 && !B.slash.miss) { B.hpFrom = B.hp; B.hp = Math.max(0, B.hp - B.slash.dmg); if (e.minHp) B.hp = Math.max(B.hp, e.minHp(B)); B.eShake = 14; Audio2.hit(); }
      if (B.slash.t > 75) {
        if (B.hp <= 0) { B.phase = 'dying'; B.fade = 0; Audio2.dust(); }
        else enemyTurn();
      }
      break;
    case 'dying':
      B.fade++;
      if (B.fade > 70) { if (e.boss) bossKilled(); else if (e.practice) { B.result = 'strike'; winBattle(false); } else winBattle(false); }
      break;
    case 'text': case 'wonText': {
      if (B.phase === 'wonText') B.fade++;
      const full = B.pages[B.pi];
      if (typeTick(full) && P('ok')) {
        if (B.pi < B.pages.length - 1) { B.pi++; B.shown = 0; }
        else { const f = B.after; B.after = null; f && f(); }
      }
      break; }
    case 'talk':
      updateSoul();
      if (P('ok') || B.t > 110) { B.phase = 'dodge'; B.t = 0; }
      break;
    case 'dodge': {
      updateSoul();
      B.pat.run(B, B.t, B.angry ? 1.35 : 1);
      if (state !== 'battle' || !B) break; // a pattern can end the battle (Hollin's interruption)
      updateBullets(e.atk + (B.angry ? 1 : 0));
      if (state === 'battle' && B && B.t > DODGE_FRAMES) toMenu();
      break; }
  }
}
function updateSoul() {
  const sp = 2.4;
  let dx = 0, dy = 0;
  if (down.has('left')) dx--; if (down.has('right')) dx++;
  if (down.has('up')) dy--; if (down.has('down')) dy++;
  const m = 10;
  if (B.shieldMode) {
    // tidebound light (Lure): it can't move, but the shutter turns to face your last arrow press
    for (const d of ['up', 'down', 'left', 'right']) if (P(d)) B.shDir = d;
    B.soul.x = B.box.x + B.box.w / 2; B.soul.y = B.box.y + B.box.h / 2;
    return;
  }
  if (B.threads) {
    // stitched flame (Bobbin): stuck to three threads. UP / DOWN hops between them
    if (P('up')) B.lane = Math.max(0, B.lane - 1); if (P('down')) B.lane = Math.min(2, B.lane + 1);
    B.soul.x = Math.max(B.box.x + m, Math.min(B.box.x + B.box.w - m, B.soul.x + dx * sp));
    const ty = laneY(B, B.lane); B.soul.y += (ty - B.soul.y) * 0.45;
    return;
  }
  if (B.gravity) {
    // frosted flame: heavy, falls to the floor, hop with UP (hold for a higher hop)
    const floor = B.box.y + B.box.h - m, onFloor = B.soul.y >= floor - 0.5;
    B.soul.x += dx * sp;
    if (onFloor && down.has('up')) B.svy = -6.3;
    if (!down.has('up') && B.svy < -2) B.svy = -2;
    B.svy = (B.svy || 0) + 0.32; B.soul.y += B.svy;
    if (B.soul.y >= floor) { B.soul.y = floor; B.svy = 0; }
    if (B.soul.y <= B.box.y + m) { B.soul.y = B.box.y + m; B.svy = Math.max(0, B.svy); }
    B.soul.x = Math.max(B.box.x + m, Math.min(B.box.x + B.box.w - m, B.soul.x));
    return;
  }
  B.soul.x += dx * sp; B.soul.y += dy * sp;
  B.soul.x = Math.max(B.box.x + m, Math.min(B.box.x + B.box.w - m, B.soul.x));
  B.soul.y = Math.max(B.box.y + m, Math.min(B.box.y + B.box.h - m, B.soul.y));
}
function updateBullets(atk) {
  for (const o of B.bullets) {
    o.x += o.vx; o.y += o.vy; o.age++; if (o.upd) o.upd(o);
    if (B.e.gentle && G.hp <= 6) { const dx = o.x - B.soul.x, dy = o.y - B.soul.y, d = Math.hypot(dx, dy); if (d < 34) { o.x += dx / (d || 1) * 3.2; o.y += dy / (d || 1) * 1.5; } }
    const touching = o.len ? capsuleHit(o, B.soul) : Math.hypot(o.x - B.soul.x, o.y - B.soul.y) < o.r + 3;
    if (!o.dead && !o.harmless && B.inv === 0 && touching) {
      o.dead = true;
      const dmg = Math.max(1, atk - Math.floor((defStat() - 10) / 3));
      hurtPlayer(dmg);
      if (state !== 'battle' || !B) return;
    }
  }
  const bx = B.box;
  B.bullets = B.bullets.filter(o => !o.dead && !(o.life && o.age > o.life) && !(o.age > 20 && !o.free && (o.x < bx.x - 60 || o.x > bx.x + bx.w + 60 || o.y < bx.y - 60 || o.y > bx.y + bx.h + 60)));
}

// ---------------------------------------------------------------------
//  WICK — the tutorial "friend"
// ---------------------------------------------------------------------
const WICK_INTRO = [
  'See that little flame? That\'s YOU! Your very own LIGHT.',
  'Your light starts out kinda dim... but it grows stronger as your LV goes up.',
  'What\'s LV stand for? Why, LIGHT, of course! ...Don\'t think about it too hard.',
  'Down here, everyone shares their light with little EMBERS.',
  'Here, I\'ll share some with you! Move around and catch as many as you can!',
];
function startWick() {
  B.w = { step: 'talk', lines: WICK_INTRO, li: 0, face: 'smile', attempt: 0, t: 0, x: 320, rot: 0, beam: -300, next: 'embers' };
  const w = 170, h = 140;
  B.box = { x: 320 - w / 2, y: 390 - h, w, h }; B.boxT = Object.assign({}, B.box);
  B.soul = { x: 320, y: 390 - h / 2 };
  Audio2.play(SONGS.wick);
}
function wickSay(lines, face, next) { const w = B.w; w.step = 'talk'; w.lines = lines; w.li = 0; if (face) w.face = face; w.next = next; }
function updateWick() {
  const w = B.w; w.t++;
  updateSoul();
  if (w.step === 'talk') {
    if (P('ok')) { Audio2.blip(1000); w.li++; if (w.li >= w.lines.length) { w.step = w.next; w.t = 0; B.bullets = []; } }
    if (w.step !== 'embers' && w.step !== 'ring') return;
  }
  if (w.step === 'embers') {
    if (w.t === 1) {
      w.face = 'wink';
      for (let i = 0; i < 5; i++) { const a = Math.PI * (1.15 + 0.7 * i / 4); shot(B, B.soul.x + Math.cos(a) * 70, B.soul.y + Math.sin(a) * 70 - 10, 0, 0, { kind: 'ember', hover: true }); }
    }
    if (w.t === 40) for (const o of B.bullets) { const a = Math.atan2(B.soul.y - o.y, B.soul.x - o.x); o.vx = Math.cos(a) * 1.7; o.vy = Math.sin(a) * 1.7; }
    for (const o of B.bullets) {
      o.x += o.vx; o.y += o.vy; o.age++;
      if (Math.hypot(o.x - B.soul.x, o.y - B.soul.y) < o.r + 3) {
        G.hp = 1; B.inv = 30; Audio2.hurt(); shake = 8; B.bullets = []; Audio2.stop();
        wickSay(['Heh heh heh...', 'You really ARE new here, huh?', 'Down here, it\'s burn bright... or get snuffed out.', 'And a little spark like you won\'t even leave smoke!'], 'evil', 'ring');
        return;
      }
    }
    if (w.t > 230) {
      w.attempt++; B.bullets = [];
      if (w.attempt < 2) wickSay(['Hey, buddy, you missed them!', 'Let\'s try that again, okay?'], 'smile', 'embers');
      else { Audio2.stop(); wickSay(['...', 'You know exactly what\'s going on here, don\'t you?', 'You just wanted to see me sweat. Well, guess what?', 'Flames don\'t sweat. They SPREAD.'], 'evil', 'ring'); }
    }
  } else if (w.step === 'ring') {
    if (w.t === 1) { Audio2.wickLaugh(); for (let i = 0; i < 28; i++) shot(B, 0, 0, 0, 0, { kind: 'ember', a: i / 28 * Math.PI * 2, harmless: true }); w.rad = 110; }
    if (w.rad > 22) w.rad -= 0.4; else w.hold = (w.hold || 0) + 1;
    for (const o of B.bullets) { o.x = B.soul.x + Math.cos(o.a + w.t / 60) * w.rad; o.y = B.soul.y + Math.sin(o.a + w.t / 60) * w.rad; }
    if (w.hold > 50) { w.step = 'rescue'; w.t = 0; Audio2.boom(); }
  } else if (w.step === 'rescue') {
    w.beam += 26;
    B.bullets = B.bullets.filter(o => o.x > w.beam);
    if (w.beam > 240 && w.face !== 'shock') { w.face = 'shock'; Audio2.crash(); }
    if (w.t > 40) { w.x += 11; w.rot += 0.35; }
    if (w.t > 120) { G.hp = Math.max(G.hp, 1); endBattle(); }
  }
}
function afterWick() {
  G.flags.wickDone = true;
  const pell = { type: 'npc', kind: 'moth', name: 'Pell', x: Math.min(18, Math.floor(G.x / T) + 2), y: Math.floor(G.y / T), voice: 700, talk: [['...']] };
  if (SOLID.has(tileAt(pell.x, pell.y))) pell.x = Math.floor(G.x / T) - 2;
  objs.push(pell); G.dir = pell.x * T > G.x ? 'right' : 'left';
  say(['* Oh dear, oh dear! Are you alright?!'].concat(memPellLines(), isRummage() ? ['* ...And why are you carrying a bag of rubbish, little one? ...No. No judgement. We all have our comforts.'] : [], ['* That was Wick. It likes to "play" with newcomers... like a cat with a moth. And believe me, I would know.',
       '* I\'m Pell. I keep the lanterns lit down here in the Hollowdeep.', '* Here, let my lantern warm you up a bit.']),
      { name: 'Pell', voice: 700, onDone: () => {
        G.hp = G.maxhp; Audio2.save();
        say(['* (Pell\'s lantern-light washes over you. HP fully restored.)', '* Come along, little one. The lanterns will show us the way east.', '* (Pell flutters off ahead of you.)'],
          { name: 'Pell', voice: 700, onDone: () => { flyTo(pell, W + 60, pell.y * T + 16, null, 3); } });
      } });
}

// ---------------------------------------------------------------------
//  GAME OVER
// ---------------------------------------------------------------------
let GO = null;
function gameOver() {
  GO = { t: 0, x: B ? B.soul.x : W / 2, y: B ? B.soul.y : H / 2, shards: [] };
  B = null; state = 'gameover'; Audio2.stop();
}
function updateGameOver() {
  GO.t++;
  if (GO.t === 40) Audio2.crack();
  if (GO.t === 90) { Audio2.shatter(); for (let i = 0; i < 7; i++) GO.shards.push({ x: GO.x, y: GO.y, vx: (Math.random() - 0.5) * 6, vy: -Math.random() * 5 - 1 }); }
  for (const s of GO.shards) { s.x += s.vx; s.y += s.vy; s.vy += 0.25; }
  if (GO.t === 160) Audio2.play(SONGS.gameover);
  if (GO.t > 260 && P('ok')) {
    Audio2.stop();
    const name = G.name;
    startFade(() => {
      const s = loadSave();
      if (s) { G = s; enterRoom(G.room, G.x, G.y); }
      else { G = newGame(name); G.flags.wickDone = true; enterRoom('glade', G.x, G.y); }
      G.hp = G.maxhp; state = 'overworld';
    });
  }
}
function drawGameOver() {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (GO.t < 90) {
    drawSoul(GO.x, GO.y);
    if (GO.t >= 40) { ctx.fillStyle = '#000'; ctx.fillRect(GO.x - 1, GO.y - 8, 2, 16); }
  } else for (const s of GO.shards) { ctx.fillStyle = '#ffb020'; ctx.fillRect(s.x, s.y, 4, 4); }
  if (GO.t > 160) {
    ctx.globalAlpha = Math.min(1, (GO.t - 160) / 60);
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.font = '48px ' + FONT; ctx.fillStyle = '#ffcf5a'; ctx.fillText('LIGHTS', W / 2, 90); ctx.fillText('OUT', W / 2, 150);
    ctx.globalAlpha = 1;
    if (GO.t > 230) {
      ctx.font = '14px ' + FONT; ctx.fillStyle = '#fff';
      const msg = `Don't let your light fade, ${G.name}... The lanterns still remember you.`;
      const lines = wrap(msg, 460); let rem = Math.floor((GO.t - 230) * 0.6);
      lines.forEach((l, i) => { if (rem > 0) ctx.fillText(l.slice(0, rem), W / 2, 300 + i * 28); rem -= l.length + 1; });
    }
    ctx.textAlign = 'left';
  }
}

// ---------------------------------------------------------------------
//  DRAW
// ---------------------------------------------------------------------
function drawBubble(text, x, y, w) {
  text = text || '...';
  ctx.font = '10px ' + FONT; ctx.textBaseline = 'top';
  const lines = wrap(text, w - 20), h = lines.length * 16 + 18;
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.moveTo(x, y + h / 2 - 8); ctx.lineTo(x - 14, y + h / 2); ctx.lineTo(x, y + h / 2 + 8); ctx.fill();
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#000'; lines.forEach((l, i) => ctx.fillText(l, x + 10, y + 10 + i * 16));
}
function drawBattleBox() {
  const b = B.box;
  ctx.fillStyle = '#000'; ctx.fillRect(b.x, b.y, b.w, b.h);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.strokeRect(b.x + 2, b.y + 2, b.w - 4, b.h - 4);
}
function drawTyped(text, n, x, y, maxW) {
  text = text || '';
  ctx.font = '14px ' + FONT; ctx.fillStyle = '#fff'; ctx.textBaseline = 'top';
  let rem = Math.floor(n);
  for (const line of wrap(text, maxW)) { if (rem <= 0) break; ctx.fillText(line.slice(0, rem), x, y); rem -= line.length + 1; y += 28; }
}
function drawBullets() {
  const b = B.box;
  ctx.save(); ctx.beginPath(); ctx.rect(b.x + 4, b.y + 4, b.w - 8, b.h - 8); ctx.clip();
  if (B.threads) drawThreads();
  for (const o of B.bullets) {
    if (o.free) continue;
    if (drawSnowBullet(o) || drawMireBullet(o) || drawForgeBullet(o) || drawFinaleBullet(o) || drawEndBullet(o) || drawTrueBullet(o)) continue;
    if (o.kind === 'spore') { ctx.fillStyle = '#a8d890'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); ctx.fillStyle = '#efffe0'; ctx.fillRect(o.x - 2, o.y - 2, 3, 3); }
    else if (o.kind === 'bat') { const f = Math.sin(o.age / 3) * 4; ctx.fillStyle = '#b090e0'; ctx.fillRect(o.x - 3, o.y - 3, 6, 6); ctx.fillRect(o.x - 9, o.y - 2 - f, 6, 3); ctx.fillRect(o.x + 3, o.y - 2 - f, 6, 3); ctx.fillStyle = '#ff6a5a'; ctx.fillRect(o.x - 2, o.y - 2, 1, 1); ctx.fillRect(o.x + 1, o.y - 2, 1, 1); }
    else if (o.kind === 'dust') { ctx.fillStyle = `rgba(240,230,200,${0.75 + Math.sin(o.age / 4) * 0.2})`; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); }
    else if (o.kind === 'drop') { ctx.fillStyle = '#6ab8ff'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); ctx.fillStyle = '#d0f0ff'; ctx.fillRect(o.x - 2, o.y - 3, 2, 2); }
    else if (o.kind === 'ember') { const fl = Math.sin((o.age + o.x) / 3); ctx.fillStyle = '#ff7a20'; ctx.beginPath(); ctx.arc(o.x, o.y, o.r + fl * 0.8, 0, 7); ctx.fill(); ctx.fillStyle = '#ffe27a'; ctx.beginPath(); ctx.arc(o.x, o.y, 2.5, 0, 7); ctx.fill(); }
  }
  ctx.restore();
  for (const o of B.bullets) if (o.free) drawMireBullet(o); // Lure's harpoons fly in from outside the box
}
// spareable enemies show yellow. Pell fades from white to yellow a little more with every Spare.
function spareColor() {
  if (B.spareable) return '#ffd84a';
  if (B.e.id === 'pell' && B.spares) {
    const k = Math.min(1, B.spares / (PELL_SPARE_LINES.length + 1));
    return `rgb(255,${Math.round(255 - 39 * k)},${Math.round(255 - 181 * k)})`;
  }
  return '#fff';
}
const BTN_LABELS = ['STRIKE', 'ACT', 'ITEM', 'SPARE'];
function drawButtons(active) {
  ctx.font = '13px ' + FONT; ctx.textBaseline = 'middle';
  for (let i = 0; i < 4; i++) {
    const x = 32 + i * 150, y = 426, sel = active && B.btn === i && (B.phase === 'menu' || B.phase === 'target' || B.phase === 'list');
    const col = sel ? '#ffd84a' : '#e8a030';
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.strokeRect(x + 1.5, y + 1.5, 126, 39);
    ctx.fillStyle = col; ctx.fillText(BTN_LABELS[i], x + 38, y + 22);
    if (sel && B.phase === 'menu') drawSoul(x + 20, y + 21);
    else {
      ctx.fillStyle = col; const ix = x + 13, iy = y + 13;
      if (i === 0) { for (let k = 0; k < 4; k++) ctx.fillRect(ix + k * 3, iy + 12 - k * 3, 4, 4); }
      else if (i === 1) { ctx.fillRect(ix, iy + 2, 14, 9); ctx.fillRect(ix + 2, iy + 11, 4, 4); }
      else if (i === 2) { ctx.fillRect(ix + 1, iy + 4, 12, 11); ctx.fillStyle = '#000'; ctx.fillRect(ix + 4, iy + 1, 6, 4); ctx.fillStyle = col; ctx.fillRect(ix + 4, iy, 6, 2); }
      else { ctx.fillRect(ix + 2, iy + 2, 10, 3); ctx.fillRect(ix + 5, iy + 5, 4, 10); ctx.fillRect(ix + 2, iy + 12, 10, 3); }
    }
  }
}
function drawStats() {
  ctx.font = '12px ' + FONT; ctx.textBaseline = 'top'; ctx.fillStyle = '#fff';
  ctx.fillText(G.name, 34, 400); ctx.fillText('LV ' + G.lv, 170, 400);
  ctx.font = '9px ' + FONT; ctx.fillText('HP', 260, 402);
  const bw = Math.min(120, G.maxhp * 1.25);
  ctx.fillStyle = '#c02020'; ctx.fillRect(290, 398, bw, 18);
  ctx.fillStyle = '#ffd84a'; ctx.fillRect(290, 398, bw * G.hp / G.maxhp, 18);
  ctx.font = '12px ' + FONT; ctx.fillStyle = '#fff'; ctx.fillText(`${G.hp} / ${G.maxhp}`, 300 + bw, 400);
}
function drawEnemy() {
  const e = B.e, ex = 320 + (B.eShake > 0.5 ? (Math.random() - 0.5) * B.eShake : 0), ey = 225;
  let alpha = 1;
  if (B.phase === 'dying') alpha = Math.max(0, 1 - B.fade / 60);
  if (B.phase === 'wonText') alpha = B.spared ? 0.4 : 0;
  if (alpha <= 0) return;
  ctx.globalAlpha = alpha;
  if (B.opts.tutorial) { ctx.save(); ctx.translate(B.w.x, ey); ctx.rotate(B.w.rot); drawWick(0, 0, 3.2, B.w.face, frame); ctx.restore(); }
  else if (e.npcKind) { ctx.save(); ctx.translate(ex, ey); ctx.scale(e.scale, e.scale); drawNPC({ kind: e.npcKind, x: 0 }, -16, -32, frame); ctx.restore(); }
  else e.draw(ex, ey, frame, e.scale, B.mood);
  ctx.globalAlpha = 1;
  if (e.drawExtra) e.drawExtra(B);
  if (B.phase === 'dying') for (let i = 0; i < 30; i++) {
    const k = B.fade / 70; ctx.fillStyle = `rgba(255,255,255,${1 - k})`;
    ctx.fillRect(ex - 60 + hash(i, 3) * 120, ey - 110 + hash(i, 4) * 110 - k * 80 * hash(i, 5), 3, 3);
  }
}
function drawBattle() {
  if (!B) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); return; }
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  // faint backdrop grid
  ctx.strokeStyle = '#1a1424'; ctx.lineWidth = 1;
  for (let i = 0; i < 9; i++) { ctx.strokeRect(20 + i * 68, 20, 68, 200); }
  ctx.save();
  if (shake > 0.5) { ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake); shake *= 0.88; }
  drawEnemy();
  drawBattleBox();
  const b = B.box, e = B.e;
  if (B.opts.tutorial) {
    const w = B.w;
    if (w.step === 'talk') drawBubble(w.lines[w.li], 390, 50, 220);
    if (w.step === 'ring' && w.t > 60) drawBubble('Hee hee hee hee!', 390, 70, 220);
    drawBullets();
    if (B.inv % 6 < 3) drawSoul(B.soul.x, B.soul.y);
    if (w.step === 'rescue') {
      const g = ctx.createLinearGradient(w.beam - 160, 0, w.beam, 0);
      g.addColorStop(0, 'rgba(255,240,190,0)'); g.addColorStop(1, 'rgba(255,240,190,0.95)');
      ctx.fillStyle = g; ctx.fillRect(w.beam - 160, 0, 160, H);
      if (w.t > 60) { ctx.font = '10px ' + FONT; ctx.fillStyle = '#e8d8b0'; ctx.textAlign = 'center'; ctx.fillText('(a soft fluttering sound...)', W / 2, 30); ctx.textAlign = 'left'; }
    }
  } else switch (B.phase) {
    case 'menu': drawTyped(B.flavor, B.shown, b.x + 30, b.y + 24, b.w - 60); break;
    case 'target':
      ctx.font = '14px ' + FONT; ctx.textBaseline = 'top'; ctx.fillStyle = spareColor();
      ctx.fillText('* ' + e.name, b.x + 60, b.y + 24); drawSoul(b.x + 34, b.y + 31);
      if (B.next === 'strike') { ctx.fillStyle = '#c02020'; ctx.fillRect(b.x + 330, b.y + 24, 120, 16); ctx.fillStyle = '#3ad06a'; ctx.fillRect(b.x + 330, b.y + 24, 120 * B.hp / B.max, 16); }
      break;
    case 'list':
      ctx.font = '14px ' + FONT; ctx.textBaseline = 'top';
      B.list.forEach((s, i) => {
        const x = b.x + 60 + (i % 2) * 260, y = b.y + 24 + Math.floor(i / 2) * 32;
        ctx.fillStyle = B.listKind === 'spare' && s === 'Spare' ? spareColor() : '#fff';
        ctx.fillText('* ' + s, x, y); if (i === B.sel) drawSoul(x - 24, y + 7);
      });
      break;
    case 'bar': case 'slash': {
      const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      for (let k = 6; k >= 1; k--) { ctx.fillStyle = k % 2 ? '#2a3a6a' : '#6a8ac8'; ctx.beginPath(); ctx.ellipse(cx, cy, (b.w / 2 - 14) * k / 6, (b.h / 2 - 16) * (0.4 + 0.6 * k / 6), 0, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#ffd84a'; ctx.fillRect(cx - 2, b.y + 14, 4, b.h - 28);
      if (B.phase === 'bar' || (B.barHit && frame % 8 < 4)) { ctx.fillStyle = '#fff'; ctx.fillRect((B.phase === 'bar' ? B.barX : B.barHit) - 4, b.y + 10, 8, b.h - 20); ctx.fillStyle = '#000'; ctx.fillRect((B.phase === 'bar' ? B.barX : B.barHit) - 1, b.y + 14, 2, b.h - 28); }
      break; }
    case 'text': case 'wonText': drawTyped(B.pages[B.pi], B.shown, b.x + 30, b.y + 24, b.w - 60); break;
    case 'talk': case 'dodge':
      if (B.phase === 'talk' || B.t < 50) drawBubble(B.talkText, 400, 70, 190);
      drawBullets();
      if (B.e.overlay) B.e.overlay(B);
      if (B.shieldMode) drawTideShield();
      if (B.inv % 6 < 3) drawSoul(B.soul.x, B.soul.y);
      drawRummageDuck();
      break;
  }
  // slash effect and damage number over the enemy
  if (B.phase === 'slash' && !B.opts.tutorial) {
    const s = B.slash;
    if (B.move && B.move.id !== 'spoon') { if (!s.miss) drawRummageMove(s); }
    else if (!s.miss && s.t < 22) { ctx.strokeStyle = s.crit ? '#ffd84a' : '#ff4040'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(280, 90); const k = s.t / 22; ctx.lineTo(280 + 80 * k, 90 + 120 * k); ctx.stroke(); }
    if (s.t >= 22 || s.miss) {
      const rise = Math.min(20, (s.t - 22) * 2);
      ctx.font = '22px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillStyle = s.miss ? '#aaa' : '#ff4040'; ctx.fillText(s.miss ? 'MISS' : String(s.dmg), 320, 40 - (s.miss ? 0 : rise / 2));
      ctx.textAlign = 'left';
      if (!s.miss) { const shown = B.hpFrom - (B.hpFrom - B.hp) * Math.min(1, (s.t - 22) / 25);
        ctx.fillStyle = '#444'; ctx.fillRect(250, 72, 140, 12); ctx.fillStyle = '#3ad06a'; ctx.fillRect(250, 72, 140 * Math.max(0, shown) / B.max, 12); }
    }
  }
  ctx.restore();
  drawStats();
  drawButtons(!B.opts.tutorial);
}
