"use strict";
// =====================================================================
//  LANTERNFALL — secret character: RUMMAGE
//  Name yourself "sans" (or "rummage") and you play as Rummage, a
//  raccoon scavenger with a bottomless trash bag.
//  - new raccoon sprite everywhere you'd see the kid
//  - extra ACT in every fight: "Rummage" (find snacks, throw junk, charm)
//  - sometimes ducks into the bag and takes no damage
//  - trash-pun flavor text, and a few characters notice
// =====================================================================
Object.assign(SNOW_ITEMS, {
  'Bent Spoon':  { desc: 'Rummage\'s trusty spoon. Bent, but loyal. AT +1.', equip: 'weapon', at: 1 },
});
const isRummage = () => !!(G && G.flags && G.flags.char === 'rummage');

const RUMMAGE_FINDS = ['Glowpetal', 'Moss Cookie', 'Dewdrop Candy', 'Hot Cocoa', 'Kelp Roll'];
const RUMMAGE_JUNK = ['a tin can', 'a rubber duck', 'half a sandwich', 'a soggy map', 'one roller skate', 'a very old shoe'];
const RUMMAGE_CHARMS = ['a shiny bottle cap', 'a cool rock', 'a marble with a swirl in it', 'a button shaped like a star'];
const RUMMAGE_FLAVOR = ['* Smells like... treasure. (It\'s trash.)', '* You feel like this fight is going to be garbage. In a good way.',
  '* Your ringed tail swishes. Very fashionable.', '* One creature\'s trash is a raccoon\'s lunch.', '* You\'re feeling a little rubbish.',
  '* Something in your bag is crinkling. You decide not to look.'];
const pick = a => a[Math.floor(Math.random() * a.length)];

// the extra ACT
function rummageAct(b) {
  const e = b.e, r = Math.random();
  if (r < 0.3 && G.items.length < 8) {
    const it = pick(RUMMAGE_FINDS); G.items.push(it); Audio2.item();
    return ['* You rummage through your bag...', `* You found a ${it}! (It's only a little sticky.)`];
  }
  if (r < 0.6) {
    const dmg = Math.floor(4 + Math.random() * 6), junk = pick(RUMMAGE_JUNK);
    b.hp = Math.max(1, b.hp - dmg); b.eShake = 10; Audio2.hit(); // junk can bonk, but it never finishes anyone off
    return ['* You rummage through your bag...', `* You throw ${junk} at ${e.name}! It bonks off for ${dmg} damage.`];
  }
  if (r < 0.85) {
    b.mercy += rummageRoute() === 'pacifist' ? 2 : 1;
    if (b.mercy >= 2 && !e.boss) { b.spareable = true; b.mood = 'happy'; }
    return ['* You rummage through your bag...', `* You offer ${e.name} ${pick(RUMMAGE_CHARMS)}.`,
      b.spareable ? `* ${e.name} is completely charmed. It doesn't want to fight anymore.` : `* ${e.name} seems a little charmed.`];
  }
  return ['* You rummage through your bag...', '* You found a sock. Just one.', '* ...You put it back.'];
}
// 20% of hits get dodged by hiding in the bag
function rummageDuck() {
  if (!isRummage() || Math.random() >= rummageDuckChance()) return false;
  B.inv = 40; B.duckT = 45; Audio2.whoosh();
  return true;
}
function rummageFlavor(f) { if (!isRummage() || Math.random() >= 0.35) return f; return pick(rummageRoute() === 'genocide' ? RUMMAGE_GENO_FLAVOR : RUMMAGE_FLAVOR); }
function drawRummageDuck() {
  if (!isRummage() || !B || !(B.duckT > 0)) return;
  B.duckT--;
  ctx.font = '9px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.fillStyle = `rgba(160,230,140,${Math.min(1, B.duckT / 20)})`;
  ctx.fillText('DUCKED INTO THE BAG!', B.soul.x, B.soul.y - 30 - (45 - B.duckT) / 3);
  ctx.textAlign = 'left';
}

// the raccoon sprite (same feet-anchored layout as the kid)
function drawRaccoon(x, y, dir, step, scale = 1) {
  ctx.save(); ctx.translate(Math.round(x), Math.round(y)); ctx.scale(scale, scale);
  const lg = step ? (step === 1 ? 2 : -2) : 0, sw = Math.sin(frame / 10) * 2;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-9, -2, 18, 4);
  // ringed tail (behind, except when walking away)
  const tail = side => { for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#2a2a30' : '#8a8a94'; ctx.fillRect(side * (7 + i * 3), -10 - i * 2 + (i > 2 ? sw : 0), 4, 5); } };
  if (dir !== 'up') tail(dir === 'left' ? 1 : -1);
  // legs + body
  ctx.fillStyle = '#2a2a30'; ctx.fillRect(-6, -8 - Math.max(0, lg), 5, 8); ctx.fillRect(1, -8 - Math.max(0, -lg), 5, 8);
  ctx.fillStyle = '#7a7a84'; ctx.fillRect(-8, -20, 16, 13);
  if (dir !== 'up') { ctx.fillStyle = '#b8b8c0'; ctx.fillRect(-5, -18, 10, 9); }
  // the bottomless trash bag
  const bag = (bx, by) => { ctx.fillStyle = '#2a4a2a'; ctx.beginPath(); ctx.ellipse(bx, by, 7, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#3a6a3a'; ctx.fillRect(bx - 3, by - 6, 3, 3); ctx.fillStyle = '#c8b048'; ctx.fillRect(bx - 1, by - 10, 2, 3); };
  if (dir === 'right') bag(-11, -16); else if (dir === 'left') bag(11, -16); else if (dir === 'down') bag(9, -24);
  // head + ears
  ctx.fillStyle = '#8a8a94'; ctx.fillRect(-8, -33, 16, 13);
  ctx.beginPath(); ctx.moveTo(-8, -32); ctx.lineTo(-6, -39); ctx.lineTo(-2, -33); ctx.fill();
  ctx.beginPath(); ctx.moveTo(8, -32); ctx.lineTo(6, -39); ctx.lineTo(2, -33); ctx.fill();
  if (dir === 'up') { ctx.fillStyle = '#5a5a64'; ctx.fillRect(-2, -33, 4, 12); tail(0); bag(0, -16); ctx.restore(); return; }
  // bandit mask, eyes, snout
  const fx = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
  ctx.fillStyle = '#1a1a20'; ctx.fillRect(-7 + fx, -30, 14, 5);
  ctx.fillStyle = '#fff';
  if (dir === 'down') { ctx.fillRect(-5, -29, 2, 2); ctx.fillRect(3, -29, 2, 2); }
  else ctx.fillRect(dir === 'left' ? -5 : 3, -29, 2, 2);
  ctx.fillStyle = '#d8d8e0'; ctx.fillRect(-3 + fx * 1.5, -25, 6, 4);
  ctx.fillStyle = '#111'; ctx.fillRect(-1 + fx * 2, -25, 2, 2);
  ctx.restore();
}

// =====================================================================
//  ROUTES & POWER — Rummage gets stronger with LV, and the way you play
//  changes what it can do.
//    PACIFIST (no kills):   ducks more often, charms work twice as well
//    NEUTRAL  (some kills): unlocks junk attacks as the kill count rises
//    GENOCIDE (10+ kills, or 2+ of Pell/Talon/Lure killed): biggest
//             damage boost and the GARBAGE DAY attack
//  STRIKE opens a move list instead of going straight to the timing bar.
// =====================================================================
function rummageRoute() {
  const k = G.kills || 0, bosses = ['pellGone', 'talonGone', 'lureGone'].filter(f => G.flags[f]).length;
  if (k === 0) return 'pacifist';
  if (k >= 10 || bosses >= 2) return 'genocide';
  return 'neutral';
}
function rummagePower() { return 1 + (G.lv - 1) * 0.15 + (rummageRoute() === 'genocide' ? 0.5 : 0); }
const RUMMAGE_MOVES = [
  { id: 'spoon',   name: 'Spoon Swing', mult: 1,   speed: 8,  need: 0 },
  { id: 'pipes',   name: 'Pipe Rise',   mult: 1.5, speed: 9,  need: 2 },
  { id: 'cannon',  name: 'Can Cannon',  mult: 2.2, speed: 12, need: 5 },
  { id: 'garbage', name: 'Garbage Day', mult: 4,   speed: 10, need: 10, genocide: true },
];
function rummageMoves() {
  const k = G.kills || 0, geno = rummageRoute() === 'genocide';
  return RUMMAGE_MOVES.filter(m => k >= m.need && (!m.genocide || geno));
}
function rummageDuckChance() { return Math.min(0.5, 0.2 + (rummageRoute() === 'pacifist' ? 0.15 : 0) + (G.lv - 1) * 0.01); }
// pages to add after a kill, when a new move unlocks
function rummageUnlockPages(before, after) {
  if (!isRummage()) return [];
  const pages = [];
  for (const m of RUMMAGE_MOVES) if (m.need > before && m.need <= after) pages.push(`* Rummage learned ${m.name.toUpperCase()}!` + (m.genocide ? ' The bag feels... heavier.' : ''));
  return pages;
}
const RUMMAGE_GENO_FLAVOR = ['* The bag clinks. It didn\'t used to clink.', '* Rummage\'s eyes have a strange glint.', '* The enemy is already trembling.', '* Nobody makes jokes about the raccoon anymore.'];

// battle visuals for the junk attacks (drawn during the strike, hit lands at t = 22)
function drawPipe(x, base, h) {
  if (h <= 0) return;
  ctx.fillStyle = '#8a5a3a'; ctx.fillRect(x - 9, base - h, 18, h);
  ctx.fillStyle = '#a8724a'; ctx.fillRect(x - 6, base - h, 4, h);
  ctx.fillStyle = '#6a4228'; ctx.fillRect(x - 12, base - h - 6, 24, 8);
  ctx.fillStyle = '#4a8a3a'; ctx.fillRect(x - 3, base - h + 10, 3, 3); // moss
}
function drawTrashCannon(x, y, t, dir) {
  const open = Math.min(1, t / 10);
  ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
  ctx.fillStyle = '#6a7078'; ctx.fillRect(-22, -26, 44, 52);
  ctx.fillStyle = '#525860'; for (let i = 0; i < 4; i++) ctx.fillRect(-18 + i * 11, -22, 3, 44);
  ctx.save(); ctx.translate(22, -26); ctx.rotate(-open * 1.2); ctx.fillStyle = '#8a9098'; ctx.fillRect(0, -4, 8, 56); ctx.restore(); // lid swings open
  ctx.fillStyle = '#ffd84a'; ctx.fillRect(-10, -14, 6, 6); ctx.fillRect(4, -14, 6, 6); // glowing eyes inside
  ctx.restore();
}
function drawJunkBeam(x0, x1, y, t) {
  if (t < 10 || t > 34) return;
  const w = 26 * Math.sin((t - 10) / 24 * Math.PI) + Math.random() * 4;
  ctx.fillStyle = 'rgba(190,255,120,0.75)'; ctx.fillRect(Math.min(x0, x1), y - w / 2, Math.abs(x1 - x0), w);
  ctx.fillStyle = 'rgba(255,255,230,0.95)'; ctx.fillRect(Math.min(x0, x1), y - w / 6, Math.abs(x1 - x0), w / 3);
  for (let i = 0; i < 6; i++) { ctx.fillStyle = ['#c0c0c8', '#d08040', '#60a050'][i % 3]; ctx.fillRect(x0 + (x1 - x0) * ((t * 0.07 + i / 6) % 1) - 3, y - 4 + (i % 3 - 1) * 6, 6, 6); }
}
function drawRummageMove(s) {
  const t = s.t, id = B.move.id;
  if (id === 'last') return drawLastLightMove(t);
  if (t > 45) return;
  if (id === 'pipes' || id === 'garbage') for (let i = 0; i < 3; i++) drawPipe(290 + i * 30, 228, Math.min(1, (t - i * 6) / 8) * 110 * (t > 36 ? (45 - t) / 9 : 1));
  if (id === 'cannon' || id === 'garbage') { drawTrashCannon(110, 150, t, 1); drawJunkBeam(140, 330, 150, t); }
  if (id === 'garbage') { drawTrashCannon(530, 150, t, -1); drawJunkBeam(500, 310, 150, t); }
}
