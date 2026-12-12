"use strict";
// =====================================================================
//  LANTERNFALL — Admin panel
//  Title screen > "Admin" > password. Once unlocked (until the page is
//  reloaded) press P in-game to open it again.
//  Toggles are remembered in localStorage. Character edits apply to the
//  live game when opened in-game, or to the save file from the title.
//  Note: this is a browser game, so anyone who reads this file can see
//  the password. It keeps casual players out, nothing more.
// =====================================================================
// The admin password is never stored: only a salted SHA-256 hash of it.
// What you type is hashed the same way and compared to this.
const ADMIN_HASH = 'b540222829e5f53a38ed5a21cd52288b9914f9c200b4b76be4d7816c283b3aaa';
function sha256(str) {
  const K = [], H = [];
  let n = 2, found = 0;
  const frac = x => (x - Math.floor(x)) * 4294967296 | 0;
  while (found < 64) { let prime = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { prime = false; break; }
    if (prime) { if (found < 8) H[found] = frac(Math.pow(n, 1 / 2)); K[found++] = frac(Math.pow(n, 1 / 3)); } n++; }
  const bytes = unescape(encodeURIComponent(str)), len = bytes.length, words = [];
  for (let i = 0; i < len; i++) words[i >> 2] |= bytes.charCodeAt(i) << (24 - (i % 4) * 8);
  words[len >> 2] |= 0x80 << (24 - (len % 4) * 8);
  words[((len + 8) >> 6 << 4) + 15] = len * 8;
  const rot = (x, r) => (x >>> r) | (x << (32 - r));
  for (let j = 0; j < words.length; j += 16) {
    const w = [], h = H.slice();
    for (let i = 0; i < 64; i++) {
      if (i < 16) w[i] = words[j + i] | 0;
      else { const a = w[i - 15], b = w[i - 2]; w[i] = (w[i - 16] + (rot(a, 7) ^ rot(a, 18) ^ (a >>> 3)) + w[i - 7] + (rot(b, 17) ^ rot(b, 19) ^ (b >>> 10))) | 0; }
      const t1 = (h[7] + (rot(h[4], 6) ^ rot(h[4], 11) ^ rot(h[4], 25)) + ((h[4] & h[5]) ^ (~h[4] & h[6])) + K[i] + w[i]) | 0;
      const t2 = ((rot(h[0], 2) ^ rot(h[0], 13) ^ rot(h[0], 22)) + ((h[0] & h[1]) ^ (h[0] & h[2]) ^ (h[1] & h[2]))) | 0;
      h.unshift((t1 + t2) | 0); h[4] = (h[4] + t1) | 0; h.pop();
    }
    for (let i = 0; i < 8; i++) H[i] = (H[i] + h[i]) | 0;
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
const adminCheck = pw => sha256('lanternfall:' + pw) === ADMIN_HASH;
const CHEAT_KEY = 'lanternfall_cheats_v1';
const CHEAT = (() => { try { return Object.assign({ god: false, onehit: false, noenc: false, noclip: false, speed: false }, JSON.parse(localStorage.getItem(CHEAT_KEY)) || {}); } catch (e) { return { god: false, onehit: false, noenc: false, noclip: false, speed: false }; } })();
function saveCheats() { try { localStorage.setItem(CHEAT_KEY, JSON.stringify(CHEAT)); } catch (e) {} }
function anyCheat() { return CHEAT.god || CHEAT.onehit || CHEAT.noenc || CHEAT.noclip || CHEAT.speed; }

Object.assign(SNOW_ITEMS, {
  'Admin Blade': { desc: 'A blade made of pure developer privilege. AT +99.', equip: 'weapon', at: 99 },
  'Admin Cloak': { desc: 'Nothing can touch you. Literally. DF +99.', equip: 'armor', df: 99 },
});

let adminUnlocked = false;
let apw = null;   // password screen: { buf, msg, t }
let adm = null;   // panel: { sel, from, item, room, msg, msgT }

// ---- password screen ----
function openAdminPassword() { state = 'adminpw'; apw = { buf: '', msg: '', t: 0 }; typedChars = []; }
function updateAdminPw() {
  apw.t++;
  for (const c of typedChars) {
    if (c === '\x1b') { typedChars = []; state = 'title'; return; }
    if (c === '\n') {
      typedChars = [];
      if (adminCheck(apw.buf)) { adminUnlocked = true; Audio2.save(); openAdmin('title'); }
      else { apw.msg = 'ACCESS DENIED'; apw.t = 0; apw.buf = ''; Audio2.hurt(); }
      return;
    }
    if (c === '\b') apw.buf = apw.buf.slice(0, -1);
    else if (apw.buf.length < 32) apw.buf += c;
    Audio2.move();
  }
  typedChars = [];
}
function drawAdminPw() {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.font = '16px ' + FONT; ctx.fillStyle = '#fff'; ctx.fillText('ADMIN ACCESS', W / 2, 110);
  ctx.font = '10px ' + FONT; ctx.fillStyle = '#888'; ctx.fillText('Type the password and press ENTER.  ESC = back', W / 2, 150);
  drawBox(120, 200, W - 240, 60);
  ctx.font = '14px ' + FONT; ctx.fillStyle = '#ffd84a';
  ctx.fillText('*'.repeat(apw.buf.length) + (frame % 40 < 20 ? '_' : ' '), W / 2, 222);
  if (apw.msg && apw.t < 120) {
    ctx.fillStyle = '#ff4040'; ctx.font = '14px ' + FONT;
    ctx.fillText(apw.msg, W / 2 + (apw.t < 20 ? (Math.random() - 0.5) * 8 : 0), 300);
  }
  ctx.textAlign = 'left';
}

// ---- the panel ----
function openAdmin(from) {
  state = 'admin';
  adm = { sel: 0, from, item: 0, room: Math.max(0, ROOM_ORDER.indexOf(G && from === 'overworld' ? G.room : 'glade')), msg: '', msgT: 0 };
  Audio2.select();
}
function closeAdmin() { state = adm.from === 'overworld' ? 'overworld' : 'title'; adm = null; Audio2.move(); }
function admMsg(m) { adm.msg = m; adm.msgT = 150; }
// character edits: live game in-game, the save file from the title screen
function withChar(fn) {
  if (adm.from === 'overworld') { fn(G); return true; }
  const s = loadSave();
  if (!s) { admMsg('No save yet. Start a game, then press P in-game.'); Audio2.hurt(); return false; }
  fn(s); try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch (e) {}
  return true;
}
function charInfo() { return adm.from === 'overworld' ? G : loadSave(); }
function setLv(c, lv) {
  c.lv = lv; c.at = 10 + (lv - 1) * 2; c.df = 10 + (lv - 1);
  c.maxhp = 20 + (lv - 1) * 4; c.hp = c.maxhp;
  c.exp = Math.max(c.exp || 0, LV_EXP[lv - 1] || LV_EXP[LV_EXP.length - 1]);
}
function giveItem(c, name) {
  if (c.items.length >= 8) return false;
  c.items.push(name); return true;
}

const ADMIN_ROWS = [
  { label: () => 'God Mode: ' + (CHEAT.god ? 'ON' : 'OFF'), tip: 'Nothing can hurt you.', act: () => { CHEAT.god = !CHEAT.god; saveCheats(); } },
  { label: () => 'One-Hit Strikes: ' + (CHEAT.onehit ? 'ON' : 'OFF'), tip: 'Every STRIKE does 9999 damage. (Careful: bosses too!)', act: () => { CHEAT.onehit = !CHEAT.onehit; saveCheats(); } },
  { label: () => 'No Random Encounters: ' + (CHEAT.noenc ? 'ON' : 'OFF'), tip: 'Monsters stop jumping out at you.', act: () => { CHEAT.noenc = !CHEAT.noenc; saveCheats(); } },
  { label: () => 'Walk Through Walls: ' + (CHEAT.noclip ? 'ON' : 'OFF'), tip: 'Ignore walls, water and gates.', act: () => { CHEAT.noclip = !CHEAT.noclip; saveCheats(); } },
  { label: () => 'Super Speed: ' + (CHEAT.speed ? 'ON' : 'OFF'), tip: 'Walk twice as fast.', act: () => { CHEAT.speed = !CHEAT.speed; saveCheats(); } },
  { label: () => 'Full Heal', tip: 'Restore all HP.', act: () => { if (withChar(c => { c.hp = c.maxhp; })) { Audio2.save(); admMsg('HP restored.'); } } },
  { label: () => { const c = charInfo(); return 'LV: < ' + (c ? c.lv : '-') + ' >'; }, tip: 'LEFT / RIGHT to change. Sets AT, DF and max HP to match.',
    adjust: d => { withChar(c => setLv(c, Math.max(1, Math.min(20, c.lv + d)))); } },
  { label: () => { const c = charInfo(); return 'Kills: < ' + (c ? c.kills || 0 : '-') + ' >   (Z = +100)'; },
    tip: () => { const c = charInfo(); const k = c ? c.kills || 0 : 0; return 'LEFT / RIGHT = 1, Z = +100. Affects Rummage\'s route and attacks.' + (k >= 1000 ? ' ...Something is watching.' : ''); },
    adjust: d => { withChar(c => { c.kills = Math.max(0, (c.kills || 0) + d); }); },
    act: () => { if (withChar(c => { c.kills = (c.kills || 0) + 100; })) Audio2.blip(300); } },
  { label: () => { const c = charInfo(), f = c ? c.flags : {}; return 'Last Light: ' + (f.lastLight ? 'ACCEPTED' : f.llRefused ? 'REFUSED' : f.llOffered ? 'OFFERED' : 'not offered yet'); },
    tip: 'Z resets the Unlit\'s offer, so it can find you again at 1000+ kills.',
    act: () => { if (withChar(c => { if (c.flags.lastLight) c.maxhp = Math.max(20, c.maxhp - 50); c.hp = Math.min(c.hp, c.maxhp); delete c.flags.lastLight; delete c.flags.llOffered; delete c.flags.llRefused; })) { Audio2.move(); admMsg('Offer reset.'); } } },
  { label: () => 'Route Memory: < ' + MEM_PRESETS[adm.mem || 0].name + ' >', tip: () => 'The game remembers: ' + memSummary() + '. LEFT / RIGHT picks, Z applies.',
    adjust: d => { const n = MEM_PRESETS.length; adm.mem = ((adm.mem || 0) + d + n) % n; },
    act: () => { const p = MEM_PRESETS[adm.mem || 0]; p.apply(); saveMem(); if (G && adm.from === 'overworld') G.memMood = memMood(); Audio2.save(); admMsg('Memory set: ' + p.name + '. ' + (MEM.erased && adm.from === 'title' ? 'Close the panel to enter the dark.' : 'Start a new game to see it.')); } },
  { label: () => 'Skip to Ending: < ' + SKIP_ENDINGS[adm.end || 0].name + ' >', tip: () => SKIP_ENDINGS[adm.end || 0].tip + ' LEFT / RIGHT picks, Z goes. Your save is not changed.',
    adjust: d => { const n = SKIP_ENDINGS.length; adm.end = ((adm.end || 0) + d + n) % n; },
    act: () => adminSkipToEnding(adm.end || 0) },
  { label: () => 'Forget Genocide' + (MEM.genocide || MEM.soldLight || MEM.erased ? '' : '   (nothing to forget)'),
    tip: 'Z makes the game forget every genocide run: no erased world, no sold light, no red eyes. Pacifist and neutral memories stay.',
    act: () => { memForgetGeno(); if (G && adm.from === 'overworld') G.memMood = memMood(); Audio2.save(); admMsg('Forgotten. The game remembers: ' + memSummary() + '.'); } },
  { label: () => 'Skip The Dark (10 min wait)', tip: 'After the genocide ending, the screen stays black for 10 minutes. Z skips the wait.',
    act: () => { MEM.voidTime = VOID_WAIT; saveMem(); admMsg(MEM.erased ? 'Skipped. Close the panel.' : 'Nothing to skip right now.'); } },
  { label: () => { const c = charInfo(); return 'Max HP: < ' + (c ? c.maxhp : '-') + ' >'; }, tip: 'LEFT / RIGHT to change by 10.',
    adjust: d => { withChar(c => { c.maxhp = Math.max(10, Math.min(999, c.maxhp + d * 10)); c.hp = c.maxhp; }); } },
  { label: () => { const c = charInfo(); return 'Gold +100   (now ' + (c ? c.gold : '-') + 'G)'; }, tip: 'Z for +100 gold.', act: () => { if (withChar(c => { c.gold += 100; })) Audio2.item(); } },
  { label: () => 'Give Item: < ' + Object.keys(ITEMS)[adm.item] + ' >', tip: () => (ITEMS[Object.keys(ITEMS)[adm.item]] || {}).desc || '',
    adjust: d => { const n = Object.keys(ITEMS).length; adm.item = (adm.item + d + n) % n; },
    act: () => { const name = Object.keys(ITEMS)[adm.item]; let ok = false;
      if (withChar(c => { ok = giveItem(c, name); })) { if (ok) { Audio2.item(); admMsg('Got the ' + name + '.'); } else { Audio2.hurt(); admMsg('Pockets full (8 items max).'); } } } },
  { label: () => 'Equip Admin Blade + Cloak', tip: 'AT +99 and DF +99, equipped right away.',
    act: () => { if (withChar(c => { c.weapon = 'Admin Blade'; c.armor = 'Admin Cloak'; })) { Audio2.item(); admMsg('Equipped. You feel unstoppable.'); } } },
  { label: () => 'Teleport: < ' + ROOMS[ROOM_ORDER[adm.room]].name + ' >', tip: 'LEFT / RIGHT to pick a room, Z to go there.',
    adjust: d => { const n = ROOM_ORDER.length; adm.room = (adm.room + d + n) % n; },
    act: () => {
      const id = ROOM_ORDER[adm.room], r = ROOMS[id], x = 2 * T, y = (r.entryY || 7) * T + 20;
      if (adm.from === 'overworld') { dlg = null; shop = null; menu = null; state = 'overworld'; adm = null; startFade(() => enterRoom(id, x, y)); return; }
      if (withChar(c => { c.room = id; c.x = x; c.y = y; })) { Audio2.save(); admMsg('Your save will continue in ' + r.name + '.'); }
    } },
  { label: () => 'Save Game Now', tip: 'Write the current game to the save file.', act: () => {
      if (adm.from !== 'overworld') { admMsg('Changes from the title screen are already saved.'); return; }
      doSave(); Audio2.save(); admMsg('Saved.'); } },
  { label: () => 'Turn All Cheats Off', tip: 'Back to a fair game.', act: () => { for (const k in CHEAT) CHEAT[k] = false; saveCheats(); admMsg('All cheats off.'); } },
  { label: () => 'Close', tip: 'X / SHIFT also closes the panel.', act: () => closeAdmin() },
];
function updateAdmin() {
  if (adm.msgT > 0) adm.msgT--;
  const n = ADMIN_ROWS.length, row = ADMIN_ROWS[adm.sel];
  if (P('up')) { adm.sel = (adm.sel + n - 1) % n; Audio2.move(); }
  if (P('down')) { adm.sel = (adm.sel + 1) % n; Audio2.move(); }
  if (row.adjust && (P('left') || P('right'))) { row.adjust(P('left') ? -1 : 1); Audio2.move(); }
  if (P('cancel') || P('admin')) { closeAdmin(); return; }
  if (P('ok') && row.act) { Audio2.select(); row.act(); }
}
function drawAdmin() {
  if (adm.from === 'overworld' && room) drawOverworld(); else { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
  ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H);
  drawBox(40, 16, W - 80, H - 32);
  ctx.textBaseline = 'top'; ctx.font = '14px ' + FONT; ctx.fillStyle = '#ff6a5a'; ctx.fillText('ADMIN PANEL', 64, 34);
  ctx.font = '8px ' + FONT; ctx.fillStyle = '#888';
  ctx.fillText(adm.from === 'overworld' ? 'editing: current game' : 'editing: save file', 360, 38);
  ctx.font = '11px ' + FONT;
  ADMIN_ROWS.forEach((r, i) => {
    const y = 56 + i * 17;
    ctx.fillStyle = i === adm.sel ? '#ffd84a' : '#fff';
    ctx.fillText(r.label(), 92, y);
    if (i === adm.sel) drawHeartCursor(66, y - 2);
  });
  const row = ADMIN_ROWS[adm.sel], tip = typeof row.tip === 'function' ? row.tip() : row.tip;
  ctx.font = '9px ' + FONT;
  ctx.fillStyle = adm.msgT > 0 ? '#7affd8' : '#aaa';
  wrap(adm.msgT > 0 ? adm.msg : tip, W - 150).slice(0, 2).forEach((l, i) => ctx.fillText(l, 66, 420 + i * 16));
}
function drawCheatTag() {
  if (!anyCheat() || (state !== 'overworld' && state !== 'battle')) return;
  ctx.font = '8px ' + FONT; ctx.textBaseline = 'top'; ctx.fillStyle = '#ff6a5a';
  ctx.fillText('ADMIN' + (CHEAT.god ? ' GOD' : ''), 6, 6);
}
