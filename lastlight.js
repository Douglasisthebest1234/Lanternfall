"use strict";
// =====================================================================
//  LANTERNFALL — hidden: THE UNLIT'S OFFER
//  Reach 1000 kills and every light goes out. The Unlit — what is left
//  when the last lantern dies — offers you its LAST LIGHT.
//    Accept: your flame turns dark. Strikes do 3x damage, you take half
//            damage, a dark aura follows you, and Rummage learns the
//            LAST LIGHT move. The ending changes.
//    Refuse: the lanterns come back on, and you keep an Unlit Ember.
// =====================================================================
Object.assign(SNOW_ITEMS, {
  'Unlit Ember': { desc: 'A cold, black ember. It\'s warm when you think about the people you spared.', use: 'You hold the Unlit Ember. It feels like a decision you made.', keep: true },
});
RUMMAGE_MOVES.push({ id: 'last', name: 'Last Light', mult: 8, speed: 14, need: 0, lastLight: true });
const _rummageMovesBase = rummageMoves;
rummageMoves = function () { return _rummageMovesBase().filter(m => !m.lastLight || G.flags.lastLight); };

let ll = null; // the scene: { t, dark, eye, lanternsBack }
const UNLIT = { name: 'The Unlit', voice: 110 };
function unlitSay(lines, opts) { say(lines, Object.assign({ name: UNLIT.name, voice: UNLIT.voice }, opts || {})); }

function lastLightStep() {
  if (ll) { ll.t++; if (ll.fadeIn) ll.dark = Math.min(1, ll.dark + 0.02); if (ll.fadeOut) { ll.dark = Math.max(0, ll.dark - 0.015); if (ll.dark <= 0) { ll = null; Audio2.play(SONGS[room.song]); } } return !!ll; }
  // wait for a quiet moment: no dialog, no cutscene, nobody mid-flight
  if ((G.kills || 0) < 1000 || G.flags.llOffered || dlg || cutLock || objs.some(o => o.flight)) return false;
  G.flags.llOffered = true; walkAnim = 0;
  ll = { t: 0, dark: 0, fadeIn: true };
  Audio2.stop(); Audio2.boom();
  say(['* (Every light in the room goes out.)', '* ...'], { voice: 200, onDone: () => unlitSay([
    '* ONE THOUSAND.', '* ONE THOUSAND LIGHTS, SNUFFED OUT BY ONE SMALL PAIR OF HANDS.',
    '* I HAVE NOT HAD A VISITOR LIKE YOU IN A VERY, VERY LONG TIME.',
    '* I AM WHAT IS LEFT WHEN THE LAST LANTERN GOES DARK. THEY CALL ME THE UNLIT.',
    '* YOU HAVE COME SO FAR. BUT A LIGHT THAT BURNS THIS HOT... BURNS OUT.',
    '* SO. AN OFFER.', '* TAKE MY DARK INTO YOUR LIGHT, AND YOU WILL NEVER BURN OUT AGAIN.',
    '* YOUR STRIKES WILL FALL LIKE NIGHTFALL. NOTHING WILL STAND BEFORE YOU.',
    '* ...THE PRICE? OH. NOTHING YOU WILL MISS.', '* WILL YOU TAKE MY LAST LIGHT?'],
    { choices: ['Accept', 'Refuse'], onChoice: c => c === 0 ? acceptLastLight() : refuseLastLight() }) });
  return true;
}
function acceptLastLight() {
  const f = G.flags; f.lastLight = true;
  G.maxhp += 50; G.hp = G.maxhp;
  Audio2.wickLaugh();
  unlitSay(['* GOOD.'], { onDone: () => say(['* (Something cold pours into your flame.)', '* (It doesn\'t flicker anymore. It doesn\'t do anything anymore. It just burns.)',
    '* (You gained LAST LIGHT. Max HP +50.)'].concat(isRummage() ? ['* (Rummage learned LAST LIGHT.)'] : []),
    { voice: 200, onDone: () => { ll.fadeIn = false; ll.fadeOut = true; } }) });
}
function refuseLastLight() {
  G.flags.llRefused = true;
  unlitSay(['* ...', '* INTERESTING.', '* THEN KEEP YOUR LITTLE FLAME. LET US SEE HOW LONG IT LASTS.'], { onDone: () => {
    if (G.items.length < 8) G.items.push('Unlit Ember');
    say(['* (The Unlit fades away.)', '* (One by one, the lanterns flicker back on.)'].concat(G.items.includes('Unlit Ember') ? ['* (Something small and cold is left in your pocket. You got the Unlit Ember.)'] : []),
      { voice: 200, onDone: () => { Audio2.save(); ll.fadeIn = false; ll.fadeOut = true; } });
  } });
}

// ---- drawing ----
function drawUnlit(cx, cy, a, t) {
  ctx.save(); ctx.globalAlpha = a;
  // ring of dead lanterns
  for (let i = 0; i < 10; i++) {
    const ang = t / 90 + i / 10 * Math.PI * 2, lx = cx + Math.cos(ang) * 150, ly = cy + Math.sin(ang) * 60;
    ctx.fillStyle = '#3a3448'; ctx.fillRect(lx - 6, ly - 8, 12, 14); ctx.fillStyle = '#0a090e'; ctx.fillRect(lx - 4, ly - 6, 8, 9);
  }
  // body of smoke
  for (let i = 0; i < 14; i++) {
    const r = 30 + (i % 4) * 10, ox = Math.sin(t / 30 + i) * 14, oy = -i * 12 + Math.cos(t / 25 + i) * 4;
    ctx.fillStyle = `rgba(${70 + i * 3},${40 + i * 2},${120 + i * 4},0.35)`; ctx.beginPath(); ctx.arc(cx + ox, cy + 60 + oy, r + 4, 0, 7); ctx.fill();
    ctx.fillStyle = `rgba(${14 + i},${10 + i},${26 + i * 2},0.95)`; ctx.beginPath(); ctx.arc(cx + ox, cy + 60 + oy, r, 0, 7); ctx.fill();
  }
  // one white eye
  const blink = t % 240 < 6 ? 1 : 7;
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(cx + 6, cy - 50, 9, blink, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(cx + 6, cy - 50, 26, 0, 7); ctx.fill();
  ctx.restore();
}
function drawLastLight() {
  if (!ll) return;
  ctx.fillStyle = `rgba(0,0,0,${0.94 * ll.dark})`; ctx.fillRect(-20, -20, W + 40, H + 40);
  // stay clear of the dialog box, which sits at the top when you're low on the screen
  if (ll.dark > 0.3 && !ll.fadeOut) drawUnlit(W / 2, G.y > H * 0.62 ? 270 : 150, Math.min(1, (ll.dark - 0.3) / 0.5), ll.t);
  // you are the only light left
  if (ll.dark > 0) { const g = ctx.createRadialGradient(G.x, G.y - 14, 4, G.x, G.y - 14, 40); g.addColorStop(0, `rgba(255,200,90,${0.5 * ll.dark})`); g.addColorStop(1, 'rgba(255,200,90,0)'); ctx.fillStyle = g; ctx.fillRect(G.x - 40, G.y - 54, 80, 80); }
}
function drawLastAura(x, y, scale) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  const g = ctx.createRadialGradient(0, -16, 4, 0, -16, 30);
  g.addColorStop(0, 'rgba(60,20,90,0.55)'); g.addColorStop(1, 'rgba(20,0,40,0)');
  ctx.fillStyle = g; ctx.fillRect(-30, -46, 60, 60);
  for (let i = 0; i < 5; i++) { const k = ((frame * 0.8 + i * 13) % 60) / 60; ctx.fillStyle = `rgba(150,90,220,${1 - k})`; ctx.fillRect(Math.sin(i * 2.3) * 12, -6 - k * 40, 2, 2); }
  ctx.restore();
}
// the dark flame (battle soul once you accept)
function drawDarkSoul(x, y) {
  x = Math.round(x - 7); y = Math.round(y - 7);
  ctx.fillStyle = '#4a1a7a';
  ctx.fillRect(x + 5, y, 4, 2); ctx.fillRect(x + 3, y + 2, 8, 4); ctx.fillRect(x + 1, y + 6, 12, 6); ctx.fillRect(x + 3, y + 12, 8, 2);
  ctx.fillStyle = '#e8d8ff'; ctx.fillRect(x + 5, y + 6, 4, 4);
}
// the Last Light move: everything goes black, then a white crack splits the enemy
function drawLastLightMove(t) {
  if (t > 50) return;
  ctx.fillStyle = `rgba(0,0,0,${t < 18 ? t / 18 * 0.9 : Math.max(0, 0.9 - (t - 30) / 20)})`; ctx.fillRect(0, 0, W, 240);
  if (t >= 18 && t < 40) {
    const w = 6 + (t - 18) * 1.5;
    ctx.fillStyle = 'rgba(200,170,255,0.5)'; ctx.fillRect(320 - w, 0, w * 2, 240);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(320, 0);
    for (let i = 1; i <= 8; i++) ctx.lineTo(320 + (i % 2 ? 1 : -1) * (4 + Math.random() * 4), i * 30);
    ctx.lineTo(322, 240); ctx.lineTo(318, 0); ctx.fill();
  }
}
