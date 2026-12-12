"use strict";
// =====================================================================
//  LANTERNFALL — MEMORY: what the game remembers between playthroughs
//  Stored in its own localStorage key, so Reset does NOT clear it.
//    - Finish PACIFIST / TRUE: next run, people are warmer, Wick
//      remembers, and the title grows a little row of lanterns.
//    - Finish GENOCIDE: the Unlit (the first one who ever fell) comes
//      to ERASE the world. Then 10 minutes of dark. Then a deal:
//      your light for the world back.
//    - Sold your light: the world comes back, but it's never quite
//      right. Your eyes glow red, and the final photo of the pacifist
//      ending has every face crossed out.
//    - TRUE RESET (title, after a good ending) forgets the good runs.
//      It never forgets a genocide, and it never gives your light back.
//  Loaded last. index.html calls into it.
// =====================================================================
const MEM_KEY = 'lanternfall_memory_v1';
const VOID_WAIT = 600; // seconds of dark before the Unlit comes back
const MEM_BLANK = () => ({ runs: 0, pacifist: 0, true: 0, neutral: 0, genocide: 0, last: null, lastName: '', erased: false, voidTime: 0, soldLight: false, sold: 0 });
let MEM = (() => { try { return Object.assign(MEM_BLANK(), JSON.parse(localStorage.getItem(MEM_KEY)) || {}); } catch (e) { return MEM_BLANK(); } })();
function saveMem() { try { localStorage.setItem(MEM_KEY, JSON.stringify(MEM)); } catch (e) {} }

// how the world feels about you, decided once when a run starts
function memMood() {
  if (MEM.soldLight) return 'lightless';
  if (MEM.last === 'genocide') return 'geno';
  if (MEM.last === 'pacifist' || MEM.last === 'true') return 'kind';
  if (MEM.genocide) return 'geno';
  if (MEM.last === 'neutral') return 'neutral';
  return null;
}
const curMood = () => (G && G.memMood) || null;
const memRedEyed = () => MEM.soldLight || MEM.genocide > 0;
let redEyes = 0;            // drawPlayer paints red eyes while this is on
let pendingTrueReset = false;

function memSummary() {
  const p = [];
  if (MEM.pacifist) p.push(MEM.pacifist + ' pacifist');
  if (MEM.true) p.push(MEM.true + ' true');
  if (MEM.neutral) p.push(MEM.neutral + ' neutral');
  if (MEM.genocide) p.push(MEM.genocide + ' genocide');
  if (MEM.soldLight) p.push('LIGHT SOLD');
  if (MEM.erased) p.push('WORLD ERASED');
  return p.length ? p.join(', ') : 'nothing';
}
// a new run begins (called when the name is confirmed)
function memNewRun(g) {
  if (pendingTrueReset) {
    Object.assign(MEM, { pacifist: 0, true: 0, neutral: 0, last: MEM.genocide ? 'genocide' : null });
    if (MEM.soldLight) MEM.last = 'genocide';
    pendingTrueReset = false;
  }
  g.memMood = memMood();
  MEM.runs++; MEM.lastName = g.name; saveMem();
}
// an ending was reached
function memRecord(route) {
  if (!G || G.flags.memRecorded) return;
  G.flags.memRecorded = true;
  MEM[route] = (MEM[route] || 0) + 1; MEM.last = route; saveMem();
}
// after the ending's credits: true = memory.js took over
function memAfterEnding() {
  const r = G.flags.endRoute || 'neutral';
  if (r === 'genocide') { startErase(); return true; }
  if (r === 'pacifist' || r === 'true') { startEpilogue(); return true; }
  return false;
}
function memEndPrompt() { const r = G.flags.endRoute || 'neutral'; return r === 'neutral' ? 'Press Z to return to the title' : 'Press Z'; }
function memResetLabel() { return MEM.pacifist || MEM.true || MEM.neutral ? 'True Reset' : 'Reset'; }

// ---------------------------------------------------------------------
//  WHAT PEOPLE SAY (prepended the first time you talk to someone)
// ---------------------------------------------------------------------
const MEM_TALK = {
  kind: {
    Pell: ['* ...Oh! Forgive me. For a moment you looked like someone I knew. Someone very dear to me.'],
    Talon: ['* HOO-HAH! HUMAN! I DO NOT KNOW WHY, BUT I FEEL WE ARE ALREADY BEST FRIENDS! IS THAT ALLOWED?!'],
    Dozy: ['* ...heya. weird thing. i dreamed about you. we were all up on the surface. there was a sunrise.', '* ...nah. probably just a dream.'],
    Lure: ['* ...Huh. You. I keep feeling like I owe you one, punk. Don\'t make it weird.'],
    Quill: ['* O-oh! Hi! Um. This is going to sound strange, but... have we had dinner before?'],
    Pom: ['* WHOA! It\'s YOU! ...Wait, who are you? I just got SO excited for some reason!'],
    Tallow: ['* Oh! I\'m glowing extra bright today. I think it\'s because of you? Is that weird?'],
    Bunsley: ['* Well, hi there, hon! You look like somebody who already knows how I take my cocoa.'],
    Clatter: ['* Click click! ...Funny. My claws are clicking like they already know you.'],
    Bobbin: ['* Hm. You have an honest face. A familiar one. ...Prices are still prices, though.'],
    Marquee: ['* DARLING! HAVE WE MET? NO? THEN WHY DO I FEEL LIKE YOU\'RE MY BIGGEST FAN?!'],
    Wisp: ['* boo. ...hey. i feel happy and i don\'t know why. that\'s new.'],
    'Old Gilly': ['* Blub. (Old Gilly smiles at you like an old friend.)'],
    'Courier Slo': ['* Oh, hello! Strange... I have a letter here addressed to you. It just says "everyone made it."', '* ...It\'s in your handwriting.'],
    Snorecap: ['* zzz... sunrise... zzz... everyone\'s there... zzz...'],
    Hollin: ['* ...Have we met, child? I feel as though you have already forgiven me for something.'],
  },
  neutral: {
    Dozy: ['* heya. ...you ever get deja vu? like you\'re walking the same hallway again, trying to get it right?'],
    Wisp: ['* boo. ...you look like you\'re trying again. good luck.'],
    Snorecap: ['* zzz... try again... zzz...'],
  },
  geno: {
    Pell: ['* (Pell shivers when you come close.)', '* ...I\'m sorry, little one. I just felt so cold all of a sudden.'],
    Talon: ['* HOO... hm. Human, why do my feathers stand up when you look at me? ...NO MATTER! I AM BRAVE!'],
    Dozy: ['* ...', '* hey, kid. you ever get the feeling you\'re being watched? ...yeah. me too. right now.'],
    Lure: ['* ...Something about you makes my fins itch, punk. I\'ve got my eye on you.'],
    Quill: ['* Ah! S-sorry! You just... the monitors all went to static when you walked in.'],
    Pom: ['* Hi!! ...Um. Why are you looking at me like that?'],
    Bunsley: ['* Oh! Goodness, hon, you gave me a fright. For a second I thought... never mind.'],
    Wisp: ['* boo. ...wait. why am i the one who\'s scared.'],
    Snorecap: ['* zzz... no... not again... zzz...'],
    Marquee: ['* DARLING! ...HM. THE SPOTLIGHT FLICKERS WHEN IT TOUCHES YOU. HOW STRANGE.'],
  },
  lightless: {
    Pell: ['* ...Oh! You startled me, little one.', '* For a moment your eyes looked... no. It\'s just the lantern-light.'],
    Talon: ['* HOO-HAH! HUMAN! YOU ARE SMILING! ...THOUGH YOUR EYES DO NOT SEEM TO BE IN ON THE JOKE.'],
    Dozy: ['* heya, kid.', '* ...you\'re a lot quieter than you used to be. on the inside, i mean. can\'t explain it.'],
    Lure: ['* Hey, punk. ...Weird. You\'re standing right here, but it feels like nobody\'s home.'],
    Quill: ['* H-hi! Um. My lantern-meter says you have zero light. That\'s... probably a bug!'],
    Pom: ['* Hi!! You seem nice! ...I think?'],
    Tallow: ['* I\'m... I\'m not glowing as much near you. Sorry! It\'s not personal! I think!'],
    Bunsley: ['* Hi, hon! Want some cocoa? You look cold. ...You FEEL cold, too. Goodness.'],
    Wisp: ['* boo. ...hey. there\'s two of you in there. did you know that?'],
    Snorecap: ['* zzz... who\'s that behind you... zzz...'],
    Marquee: ['* DARLING! YOUR SMILE IS PERFECT. PERFECTLY STILL. LIKE A PAINTING. ...HOW DO YOU DO THAT?'],
    Hollin: ['* ...Your eyes, child. For a moment they looked— no. The candlelight plays tricks on old elk.'],
  },
};
function memTalk(name, pages) {
  const m = curMood(), extra = m && MEM_TALK[m] && MEM_TALK[m][name];
  return extra ? extra.concat(pages) : pages;
}

// ---------------------------------------------------------------------
//  STORY HOOKS
// ---------------------------------------------------------------------
function memFallLines(lines) {
  const add = { kind: '* (The flowers feel softer than you remember.)', neutral: '* (You have the strangest feeling you\'ve been here before.)',
    geno: '* (The flowers wilt a little where you landed.)', lightless: '* (The flowers don\'t glow when you touch them.)' }[curMood()];
  return add ? lines.concat([add]) : lines;
}
function memWickIntro(lines) {
  switch (curMood()) {
    case 'kind': return ['* Oh! Hiya there!', '* I\'m WICK. Wick the cand—', '* ...', '* Oh. It\'s YOU.',
      '* I remember. I remember ALL of it. The sunrise. Everybody walking out together. Me, feeling WARM.',
      '* And you went and started it all over again. Now nobody else remembers. Not Pell. Not Hollin. Just me.',
      '* ...They were HAPPY, you know. Why would you take that away from them?', '* Ugh. Fine. Let\'s just do the lesson. You already know how it goes.', '* Ready? Here we go.'];
    case 'neutral': return ['* Oh! Hiya there!', '* I\'m WICK. Wick the candle!', '* ...Hee hee. Wait. Haven\'t we done this before?',
      '* Didn\'t like how it turned out last time, huh? Wanna try and do better?', '* Hee hee hee. Let\'s see how THAT goes. Ready? Here we go!'];
    case 'geno': return ['* ...', '* Oh. It\'s you.', '* I know what you did. Every light. EVERYONE. Even me.',
      '* Hee... hee hee. You think starting over makes that go away?', '* It doesn\'t. I remember. And something ELSE remembers too.', '* ...Let\'s just get the lesson over with.'];
    case 'lightless': return ['* Oh! Hiya there!', '* I\'m WICK. Wick the—', '* ...', '* Your light. What happened to your light?',
      '* It\'s not yours anymore. Something ELSE is looking out of your eyes.', '* ...Hee hee. Okay. OKAY. Let\'s just pretend I didn\'t see that.', '* Ready? Here we go!'];
  }
  return lines;
}
// Pell, right after she saves you from Wick
function memPellLines() {
  switch (curMood()) {
    case 'kind': {
      const L = ['* ...Oh my. You know, I baked an extra tart this morning, and I couldn\'t think why.', '* Now I think it was for you.'];
      if (G.items.length < 8) { G.items.push('Moonberry Tart'); L.push('* (You got the Moonberry Tart.)'); }
      return L;
    }
    case 'geno': return ['* ...Goodness, it\'s gone cold in here. Has it gone cold in here?'];
    case 'lightless': return ['* ...Your hands are freezing, little one. Like there\'s no fire in you at all.'];
  }
  return [];
}
// Dozy's judgment in the Hall of Embers
function memDozy(route) {
  switch (curMood()) {
    case 'kind': return route === 'pacifist'
      ? ['* ...huh. weird. i\'ve got the strangest feeling i already did this. judged you, i mean.', '* and you passed. with flying colors. ...don\'t ask me how i know that.']
      : ['* ...that\'s weird. i coulda sworn you did better last time. ...last time? what am i saying.'];
    case 'geno': return ['* ...and something else. something old, stuck to your light like soot.', '* you\'ve done this before. haven\'t you. all of it.'];
    case 'lightless': return ['* ...wait.', '* kid, your light. that\'s not yours. it hasn\'t been yours for a while, has it.', '* there\'s something else looking out from behind your eyes.', '* ...and it\'s smiling.'];
  }
  return [];
}
function memHollin(route) {
  if (curMood() === 'kind' && route === 'pacifist') return ['* ...Strange. I feel as though I have stood here with you before. And that you forgave me.'];
  if (curMood() === 'lightless' && route !== 'genocide') return ['* ...Your eyes, child. For a moment I thought they were red.', '* No matter. Old eyes. Old candles.'];
  return [];
}
// resting at a lantern sometimes shows you something
function memSaveLines(lines) {
  const m = curMood();
  if ((m === 'lightless' || m === 'geno') && Math.random() < 0.25)
    return [lines[0], '* (For a moment, your reflection in the lantern glass looks back at you with red eyes.)'].concat(lines.slice(1));
  return lines;
}

// ---------------------------------------------------------------------
//  TITLE SCREEN
// ---------------------------------------------------------------------
function memTitleColor() { return MEM.soldLight ? '#9a6ac8' : '#ffcf5a'; }
function drawSplashMemory() {
  const n = Math.min(8, (MEM.pacifist || 0) + (MEM.true || 0) + (MEM.soldLight ? 1 : 0));
  if (!n) return;
  for (let i = 0; i < n; i++) {
    const x = W / 2 - (n - 1) * 18 + i * 36, y = 262;
    ctx.fillStyle = '#3a3448'; ctx.fillRect(x - 6, y - 8, 12, 14);
    if (MEM.soldLight) { ctx.fillStyle = '#0a090e'; ctx.fillRect(x - 4, y - 6, 8, 9); }
    else { ctx.fillStyle = (frame + i * 7) % 30 < 15 ? '#ffd84a' : '#ffb03a'; ctx.fillRect(x - 4, y - 6, 8, 9); }
  }
}

// ---------------------------------------------------------------------
//  RED EYES (drawn inside drawPlayer's local space)
// ---------------------------------------------------------------------
function drawRedEyes(dir) {
  if (dir === 'up') return;
  const eyes = dir === 'left' ? [[-5, -28]] : dir === 'right' ? [[3, -28]] : [[-4, -28], [2, -28]];
  for (const [ex, ey] of eyes) {
    ctx.fillStyle = 'rgba(255,30,30,0.35)'; ctx.fillRect(ex - 2, ey - 2, 6, 7);
    ctx.fillStyle = '#ff2020'; ctx.fillRect(ex, ey, 2, 3);
  }
}

// ---------------------------------------------------------------------
//  THE ERASE (after the genocide ending)
// ---------------------------------------------------------------------
let ER = null;
function startErase() {
  state = 'erase'; dlg = null; Audio2.stop();
  ER = { t: 0, tear: 0, cracks: [] };
  for (let i = 0; i < 14; i++) {
    let x = W / 2, y = 200, a = i / 14 * Math.PI * 2 + Math.random() * 0.3; const pts = [[x, y]];
    for (let j = 0; j < 9; j++) { a += (Math.random() - 0.5) * 0.9; x += Math.cos(a) * 40; y += Math.sin(a) * 40; pts.push([x, y]); }
    ER.cracks.push(pts);
  }
}
function eraseLines() {
  const k = G.kills || 0;
  if (MEM.sold) return ['* ...', '* AGAIN.', '* YOU ALREADY GAVE ME YOUR LIGHT, REMEMBER? EVERYTHING YOU DO HERE IS MINE NOW.',
    '* I LET YOU GO BACK. YOU HAD YOUR LITTLE WORLD. AND YOU DID THIS TO IT ANYWAY.', '* ...I AM NOT COMPLAINING. IT IS VERY FUN TO WATCH.', '* SHALL WE ERASE IT AGAIN?'];
  return ['* ...', '* SO. HERE WE ARE.', '* EVERY LANTERN IN THE HOLLOWDEEP, OUT. EVERY LITTLE LIGHT, SNUFFED.',
    '* DO YOU KNOW WHAT I AM? I AM WHAT IS LEFT WHEN THE LAST LIGHT DIES.',
    '* I WAS THE FIRST TO FALL DOWN HERE, LONG BEFORE YOU. MY LIGHT WENT OUT IN THE DARK... AND I STAYED.',
    '* AND YOU. YOU HAVE BEEN FEEDING ME THIS WHOLE TIME. ' + k + ' ' + (k === 1 ? 'LIGHT' : 'LIGHTS') + '. EACH ONE MADE ME A LITTLE BIGGER.',
    '* YOUR LV... DID YOU EVER WONDER WHAT IT REALLY MEASURED?',
    '* NOW THERE IS NOTHING LEFT DOWN HERE. NOTHING TO KEEP. NOTHING TO SAVE.',
    '* SO LET US FINISH IT. LET US ERASE THIS WORLD, AND MOVE ON TO THE NEXT.'];
}
function updateErase() {
  ER.t++;
  if (ER.tear) {
    ER.tear++; shake = Math.max(shake, 6);
    if (ER.tear % 8 === 0) Audio2.crack();
    if (ER.tear === 110) Audio2.shatter();
    if (ER.tear > 170) eraseWorld();
    return;
  }
  if (dlg) return updateDialog();
  if (ER.t === 120) unlitSay(eraseLines(), { choices: ['ERASE', 'DO NOT'], onChoice: c => {
    if (c === 0) unlitSay(['* YES.', '* YOU AND I. WE ARE THE SAME.'], { onDone: beginTear });
    else unlitSay(['* DO NOT?', '* ...HOW CURIOUS. YOU THINK YOU STILL GET TO DECIDE THINGS.', '* YOU GAVE THAT UP ' + (G.kills || 0) + ' LIGHTS AGO.'], { onDone: beginTear });
  } });
}
function beginTear() { ER.tear = 1; Audio2.boom(); }
function eraseWorld() {
  MEM.erased = true; MEM.voidTime = 0; saveMem();
  if (!(G && G.flags.adminSkip)) { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
  shake = 0; enterVoid();
}
function drawErase() {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const a = Math.min(1, ER.t / 120);
  ctx.save();
  if (ER.tear) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
  drawUnlit(W / 2, 200, ER.tear > 100 ? Math.max(0, 1 - (ER.tear - 100) / 40) : a, ER.t);
  if (ER.tear) {
    const len = Math.min(1, ER.tear / 100);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
    for (const c of ER.cracks) {
      const n = Math.max(1, Math.floor((c.length - 1) * len));
      ctx.beginPath(); ctx.moveTo(c[0][0], c[0][1]);
      for (let i = 1; i <= n; i++) ctx.lineTo(c[i][0], c[i][1]);
      ctx.stroke();
    }
    if (ER.tear > 100 && ER.tear < 130) { ctx.fillStyle = `rgba(255,255,255,${1 - (ER.tear - 100) / 30})`; ctx.fillRect(0, 0, W, H); }
    if (ER.tear >= 130) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
  }
  ctx.restore();
  if (dlg) drawDialog();
}

// ---------------------------------------------------------------------
//  THE DARK (10 minutes of nothing, then the offer)
// ---------------------------------------------------------------------
let VD = null;
function enterVoid() { state = 'void'; dlg = null; G = null; Audio2.stop(); VD = { t: 0, offer: false, asked: false, a: 0, fadeOut: false }; }
function updateVoid() {
  VD.t++;
  if (VD.t % 200 === 1) Audio2.wind();
  if (dlg) return updateDialog();
  if (VD.offer) {
    if (VD.fadeOut) { VD.a -= 0.01; if (VD.a <= 0) { VD.offer = false; VD.fadeOut = false; VD.asked = false; VD.a = 0; } return; }
    VD.a = Math.min(1, VD.a + 0.006);
    if (VD.a >= 1 && !VD.asked) { VD.asked = true; offerDeal(); }
    return;
  }
  // testers: P skips the wait (asks for the admin password first)
  if (P('admin')) { if (adminUnlocked) { MEM.voidTime = VOID_WAIT; } else { openAdminPassword(); return; } }
  MEM.voidTime += 1 / 60;
  if (VD.t % 60 === 0) saveMem();
  if (MEM.voidTime >= VOID_WAIT) { VD.offer = true; VD.a = 0; saveMem(); }
}
function offerDeal() {
  const lines = MEM.sold
    ? ['* ...', '* BACK AGAIN.', '* AND THIS TIME YOU HAVE NOTHING LEFT TO GIVE ME.', '* ...NO MATTER. I WILL TAKE WHAT IS LEFT OF IT.', '* DO YOU WANT YOUR WORLD BACK?']
    : ['* ...', '* STILL HERE?', '* INTERESTING. YOU WANT TO GO BACK. BACK TO THE WORLD YOU DESTROYED.',
      '* IT WAS YOU WHO PUT OUT EVERY LIGHT. AND NOW YOU WANT THEM ALL BACK.',
      '* VERY WELL. I CAN REKINDLE IT. A WORLD IS EASY TO LIGHT, IF YOU KNOW WHERE TO STRIKE THE MATCH.',
      '* BUT EVERY FLAME NEEDS SOMETHING TO BURN.', '* GIVE ME YOUR LIGHT, AND I WILL GIVE YOU BACK YOUR WORLD.'];
  unlitSay(lines, { choices: ['YES', 'NO'], onChoice: c => {
    if (c === 0) unlitSay(['* THEN IT IS DONE.', '* GO ON. PLAY WITH THEM AGAIN.', '* I WILL BE RIGHT BEHIND YOUR EYES.'], { onDone: sellLight });
    else unlitSay(['* THEN STAY.', '* THE DARK IS VERY PATIENT. SO AM I.'], { onDone: () => { VD.fadeOut = true; MEM.voidTime = 0; saveMem(); } });
  } });
}
function sellLight() {
  MEM.soldLight = true; MEM.sold = (MEM.sold || 0) + 1; MEM.erased = false; MEM.voidTime = 0; saveMem();
  Audio2.boom(); VD = null;
  startFade(() => { state = 'splash'; splashT = 0; Audio2.sting(); });
}
function drawVoid() {
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (VD && VD.offer) drawUnlit(W / 2, 200, Math.max(0, VD.a), VD.t);
  if (dlg) drawDialog();
}

// ---------------------------------------------------------------------
//  THE EPILOGUE (after the pacifist / true credits): Pell on the hill,
//  then the photo. If your light was sold, the photo is... different.
// ---------------------------------------------------------------------
let EP = null;
const EP_GROUND = 290;
function startEpilogue() {
  state = 'epilogue'; dlg = null;
  EP = { t: 0, phase: 'hill', px: 280, pellX: 360, dir: 'right', choice: -1, walkT: 0, photoT: 0, red: false, crosses: 0, done: false };
  Audio2.play(SONGS.sunrise);
}
function pellEp(lines, onDone, extra) { say(lines, Object.assign({ name: 'Pell', voice: 700, onDone }, extra || {})); }
function updateEpilogue() {
  EP.t++;
  if (dlg) return updateDialog();
  if (EP.phase === 'hill') {
    if (EP.t === 100) pellEp(['* So this is the Surface.', '* The sun is much bigger than the stories said. And much warmer.',
      '* Everyone has gone off to find somewhere to live. Talon has already picked out a tree. Hollin wants a house with a very tall door.',
      '* ...And you, little one? You must have a home up here somewhere. People who are missing you.',
      '* I won\'t keep you. But if you wanted... there will always be room at my table.', '* What will you do?'],
      null, { choices: ['Stay with Pell', 'Go home'], onChoice: c => { EP.choice = c; epChoice(c); } });
    return;
  }
  if (EP.phase === 'walk') {
    EP.walkT++;
    const w = EP.walkT;
    if (EP.choice === 0) { EP.px += 0.9; EP.pellX += 0.9; EP.dir = 'right'; if (w > 300) epPhoto(); }
    else {
      if (w < 130 || w > 210) { EP.px -= 1; EP.dir = 'left'; }
      else EP.dir = 'right'; // looks back
      if (w === 150) Audio2.ring();
      if (w > 340) epPhoto();
    }
    return;
  }
  if (EP.phase === 'photo') {
    EP.photoT++;
    const lightless = MEM.soldLight, n = epMembers().length;
    if (lightless) {
      if (EP.photoT === 140) Audio2.stop();
      if (EP.photoT >= 170 && EP.crosses < n && (EP.photoT - 170) % 28 === 0) { EP.crosses++; Audio2.crack(); }
      if (EP.crosses >= n && !EP.redAt) { EP.redAt = EP.photoT + 40; }
      if (EP.redAt && EP.photoT === EP.redAt) { EP.red = true; Audio2.boom(); }
      if (EP.redAt && EP.photoT > EP.redAt + 120) EP.done = true;
    } else if (EP.photoT > 240) EP.done = true;
    if (EP.done && P('ok')) { EP = null; redEyes = 0; state = 'splash'; splashT = 0; Audio2.stop(); Audio2.sting(); }
  }
}
function epChoice(c) {
  const after = () => {
    if (!memRedEyed()) { EP.phase = 'walk'; return; }
    // the light you sold looks out, just for a second
    EP.dir = 'down'; EP.red = true; Audio2.stop();
    pellEp(['* ...Little one? Your eyes—', '* ...', '* No. No, it\'s only the sunset. Silly old moth.'], () => { EP.red = false; Audio2.play(SONGS.sunrise); EP.phase = 'walk'; });
  };
  if (c === 0) pellEp(['* ...Oh!', '* Oh, little one. I don\'t— I mean, of course. Of course!',
    '* Then let\'s go find a kitchen. I hear the ovens up here are terribly hot. The tarts will be SO burnt.', '* ...I can\'t wait.'], after);
  else pellEp(['* Of course. Of course you should.', '* Go on, then. Don\'t look back too many times, or I\'ll start crying.',
    '* ...And little one? Ring the Glowbell sometime. I\'ll always answer.'], after);
}
function epPhoto() { EP.phase = 'photo'; EP.photoT = 0; Audio2.click(); Audio2.stop(); Audio2.play(SONGS.lodge); }
function epMembers() {
  const L = friendList().map(p => ({ kind: p.kind, id: p.id }));
  L.push({ kind: 'hollin', id: 'Hollin' }, { kind: 'wick', id: 'Wick' });
  return L;
}
function drawSunsetHill(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4a3a7a'); g.addColorStop(0.5, '#ff8a6a'); g.addColorStop(0.8, '#ffcf8a'); g.addColorStop(1, '#ffcf8a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const sunY = 200 + Math.min(80, t / 12);
  ctx.fillStyle = 'rgba(255,240,160,0.25)'; ctx.beginPath(); ctx.arc(470, sunY, 70, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff0a0'; ctx.beginPath(); ctx.arc(470, sunY, 44, 0, 7); ctx.fill();
  ctx.fillStyle = '#6a4a6a'; ctx.beginPath(); ctx.ellipse(120, EP_GROUND + 30, 260, 90, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#2a1e2e'; ctx.beginPath(); ctx.ellipse(W / 2, EP_GROUND + 200, 620, 200, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a5a3a'; ctx.fillRect(0, EP_GROUND + 4, W, 2);
  for (let i = 0; i < 30; i++) { const x = hash(i, 51) * W; ctx.fillStyle = '#4a7a4a'; ctx.fillRect(x, EP_GROUND - 2 + hash(i, 52) * 6, 2, 5); }
}
function drawEpilogue() {
  if (EP.phase === 'photo') return drawPhoto();
  drawSunsetHill(EP.t);
  const s = 1.6;
  ctx.save(); ctx.translate(EP.pellX, EP_GROUND); ctx.scale(s, s); drawNPC({ kind: 'moth', x: 0, y: 0 }, -16, -30, EP.t); ctx.restore();
  const moving = EP.phase === 'walk' && (EP.choice === 0 || EP.dir === 'left');
  redEyes = EP.red ? 1 : 0;
  drawPlayer(EP.px, EP_GROUND, EP.dir, moving ? (Math.floor(EP.t / 10) % 2) + 1 : 0, s);
  redEyes = 0;
  if (EP.phase === 'walk') { const w = EP.walkT, end = EP.choice === 0 ? 300 : 340; if (w > end - 50) { ctx.fillStyle = `rgba(255,255,255,${(w - end + 50) / 50})`; ctx.fillRect(0, 0, W, H); } }
  if (dlg) drawDialog();
}
function drawPhoto() {
  const t = EP.photoT, mem = epMembers(), lightless = MEM.soldLight;
  ctx.fillStyle = '#0a0a10'; ctx.fillRect(0, 0, W, H);
  const fx = 110, fy = 40, fw = 420, fh = 330;
  ctx.save(); ctx.translate(W / 2, fy + fh / 2); ctx.rotate(-0.025); ctx.translate(-W / 2, -(fy + fh / 2));
  ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(fx + 6, fy + 8, fw, fh);
  ctx.fillStyle = '#f4efe2'; ctx.fillRect(fx, fy, fw, fh);
  const px = fx + 16, py = fy + 16, pw = fw - 32, ph = 240, gy = py + ph - 26;
  ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip();
  const g = ctx.createLinearGradient(0, py, 0, py + ph);
  g.addColorStop(0, '#7a9ad8'); g.addColorStop(0.6, '#ffc08a'); g.addColorStop(1, '#ffd8a0');
  ctx.fillStyle = g; ctx.fillRect(px, py, pw, ph);
  ctx.fillStyle = '#fff0a0'; ctx.beginPath(); ctx.arc(px + pw - 60, py + 70, 26, 0, 7); ctx.fill();
  ctx.fillStyle = '#4a7a4a'; ctx.fillRect(px, gy, pw, ph);
  // everyone in a row, you in the middle
  const slots = mem.length + 1, mid = Math.floor(slots / 2), sp = pw / slots;
  let mi = 0;
  const heads = [];
  for (let i = 0; i < slots; i++) {
    const x = px + sp * (i + 0.5);
    if (i === mid) {
      redEyes = EP.red ? 1 : 0; drawPlayer(x, gy + 4, 'down', 0, 1.1); redEyes = 0;
      continue;
    }
    const m = mem[mi++];
    drawNPC({ kind: m.kind, x: i, y: 0, pop: 99, face: 'smile' }, x - 16, gy - 26, frame);
    heads.push([x, m.kind === 'hollin' ? gy - 38 : gy - 16]);
  }
  // the lightless photo: every face gets crossed out
  if (lightless) {
    ctx.strokeStyle = '#d01010'; ctx.lineWidth = 3;
    heads.slice(0, EP.crosses).forEach(([hx, hy]) => {
      ctx.beginPath(); ctx.moveTo(hx - 11, hy - 11); ctx.lineTo(hx + 11, hy + 11); ctx.moveTo(hx + 11, hy - 11); ctx.lineTo(hx - 11, hy + 11); ctx.stroke();
    });
  }
  ctx.restore();
  ctx.font = '10px ' + FONT; ctx.fillStyle = '#3a2a1a'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.fillText(G ? G.name + ' and everyone  -  the first sunrise' : 'the first sunrise', W / 2, py + ph + 22);
  ctx.restore();
  // camera flash
  if (t < 40) { ctx.fillStyle = `rgba(255,255,255,${1 - t / 40})`; ctx.fillRect(0, 0, W, H); }
  if (EP.done) {
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.font = '16px ' + FONT; ctx.fillStyle = lightless ? '#d01010' : '#ffd84a'; ctx.fillText('THE END', W / 2, 400);
    if (frame % 60 < 40) { ctx.font = '10px ' + FONT; ctx.fillStyle = '#ccc'; ctx.fillText('Press Z to return to the title', W / 2, 440); }
  }
  ctx.textAlign = 'left';
}

// ---------------------------------------------------------------------
//  ADMIN: memory presets for testing
// ---------------------------------------------------------------------
const MEM_PRESETS = [
  { name: 'Forget everything', apply: () => { MEM = MEM_BLANK(); } },
  { name: 'After Pacifist', apply: () => { MEM = Object.assign(MEM_BLANK(), { pacifist: 1, last: 'pacifist', runs: 1 }); } },
  { name: 'After True Pacifist', apply: () => { MEM = Object.assign(MEM_BLANK(), { true: 1, last: 'true', runs: 1 }); } },
  { name: 'After Neutral', apply: () => { MEM = Object.assign(MEM_BLANK(), { neutral: 1, last: 'neutral', runs: 1 }); } },
  { name: 'World Erased (after Genocide)', apply: () => { MEM = Object.assign(MEM_BLANK(), { genocide: 1, last: 'genocide', runs: 1, erased: true }); } },
  { name: 'Light Sold', apply: () => { MEM = Object.assign(MEM_BLANK(), { genocide: 1, last: 'genocide', runs: 1, soldLight: true, sold: 1 }); } },
];

// ---------------------------------------------------------------------
//  ADMIN: skip straight to an ending
//  Plays on a throwaway copy of your game, so your real save is never
//  changed (not even by the genocide erase). The ending IS remembered,
//  like a real one, so the next run reacts to it.
// ---------------------------------------------------------------------
const SKIP_ENDINGS = [
  { name: 'Pacifist', tip: 'The pacifist credits, then Pell on the hill and the photo.', route: 'pacifist' },
  { name: 'True Pacifist', tip: 'The true ending credits, then Pell on the hill and the photo.', route: 'true' },
  { name: 'Neutral', tip: 'The neutral ending credits.', route: 'neutral' },
  { name: 'Genocide', tip: 'The genocide credits, then the Unlit\'s erase and 10 minutes of dark (P skips it).', route: 'genocide' },
  { name: 'Pell Epilogue only', tip: 'Skip the credits: straight to Pell on the hill and the photo.', route: 'pacifist', jump: 'epilogue' },
  { name: 'Erase Scene only', tip: 'Skip the credits: straight to the Unlit\'s erase.', route: 'genocide', jump: 'erase' },
];
function adminSkipToEnding(i) {
  const e = SKIP_ENDINGS[i], base = (adm && adm.from === 'overworld' && G) ? G : (loadSave() || newGame('ADMIN'));
  const g = JSON.parse(JSON.stringify(base)), f = g.flags;
  if (!g.memMood) g.memMood = memMood();
  f.adminSkip = true; f.finalDone = true; f.endRoute = e.route; delete f.memRecorded;
  if (e.route === 'pacifist' || e.route === 'true') {
    g.kills = 0; f.hollinSpared = true; f.wickSpared = true; f.marqueeDone = true;
    for (const k of BOSS_FLAGS.concat(['dozyGone', 'hollinGone', 'wickGone', 'lanternOut', 'unlitGone'])) delete f[k];
    if (e.route === 'true') { f.dinnerDone = true; f.trueDone = true; }
  } else if (e.route === 'neutral') {
    g.kills = Math.max(1, Math.min(9, g.kills || 3)); f.hollinSpared = true; f.wickSpared = true;
  } else {
    g.kills = Math.max(30, g.kills || 0); for (const k of BOSS_FLAGS.concat(['dozyGone', 'hollinGone', 'wickGone', 'lanternOut'])) f[k] = true;
  }
  G = g; adm = null; dlg = null; shop = null; menu = null; Audio2.stop(); state = 'skip'; // nothing to draw while it fades
  startFade(() => {
    if (e.jump === 'epilogue') { memRecord('pacifist'); return startEpilogue(); }
    if (e.jump === 'erase') { memRecord('genocide'); return startErase(); }
    state = 'ending'; endT = 0;
    Audio2.play(e.route === 'genocide' ? null : e.route === 'true' ? SONGS.truelight : e.route === 'pacifist' ? SONGS.sunrise : SONGS.ending);
  });
}

// ADMIN: forget every genocide run (and everything that came from one)
function memForgetGeno() {
  Object.assign(MEM, { genocide: 0, soldLight: false, sold: 0, erased: false, voidTime: 0 });
  if (MEM.last === 'genocide') MEM.last = MEM.true ? 'true' : MEM.pacifist ? 'pacifist' : MEM.neutral ? 'neutral' : null;
  saveMem();
}
