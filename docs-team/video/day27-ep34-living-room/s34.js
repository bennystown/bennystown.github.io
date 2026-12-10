/* FOLGE 34 — cozy living room + first night + HOD (Thu 10.12. evening) */
/* ---------- S1 poll result ---------- */
function sceneResult(t) {
  bgSnow(t, { seed: 4, n: 40 });
  benny(540, FEET + 80, 1.05, { mood: 'happy', look: [0, -.4], talk: talkAt(t), armsUp: t > T.eighty + .4 });
  const k = eBack(vprog(t, .1, .5)); ctx.save(); ctx.translate(540, 760); ctx.scale(k, k);
  panel(-460, -280, 920, 560, 40, 'rgba(10,12,26,.95)', 'rgba(255,255,255,.25)', 3); otxt('🗳️ UPGRADE BENNY\'S CABIN?', 0, -220, 50, '#ffd23f', 7);
  const g = ss(vprog(t, .6, T.eighty));
  [['🛋️', 'Cozy living room', 40], ['🔥', 'Stone fireplace', 33], ['🏠', 'Second floor', 20], ['😇', 'Keep it humble', 7]].forEach(([e, s, p], i) => {
    const y = -110 + i * 100, win = i === 0 && t > T.eighty - .1; ctx.save(); ctx.translate(0, y); if (win) { const pk = 1 + .05 * eBack(vprog(t, T.eighty - .1, T.eighty + .2)); ctx.scale(pk, pk); }
    rrect(ctx, -420, -40, 840, 80, 26); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fill(); if (p * g > 0) { rrect(ctx, -420, -40, 840 * p / 100 * g, 80, 26); ctx.fillStyle = win ? 'rgba(70,224,138,.55)' : 'rgba(255,255,255,.22)'; ctx.fill(); }
    if (win) { rrect(ctx, -420, -40, 840, 80, 26); ctx.strokeStyle = '#46e08a'; ctx.lineWidth = 5; ctx.stroke(); }
    emoji(ctx, e, -370, 2, 46); txt(s, -320, 2, 40, '#fff', 'left', 'middle'); txt(Math.round(p * g) + '%', 390, 2, 42, win ? '#46e08a' : '#fff', 'right', 'middle'); ctx.restore(); });
  ctx.restore();
  vstamp('🗳️ YOU VOTED!', 540, 300, t, .1, T.eighty - .2, 74, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('🛋️ 40% — COZY LIVING ROOM!', 540, 300, t, T.eighty - .2, T.ninety - .3, 64, '#46e08a', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S2 pay ---------- */
function sceneBank(t) {
  bgSnow(t, { seed: 6, n: 40 });
  const p = ss(vprog(t, T.ninety + .2, T.ninety + 1.4)), c = Math.round(lerp(28350, 25350, p));
  bankPanel(c, 1, Math.sin(Math.PI * p) * .6, p > .02 ? '−€30.00 → 🛋️ LIVING ROOM' : '');
  benny(540, FEET + 80, 1.1, { mood: 'happy', look: [0, -.4], talk: talkAt(t) });
  const k = eBack(vprog(t, T.ninety + .5, T.ninety + .9)); if (t > T.ninety + .5) { ctx.save(); ctx.translate(540, 800); ctx.scale(k, k); circle(ctx, 0, 0, 170, 'rgba(255,255,255,.85)', O_, 8); emoji(ctx, '🛋️', 0, 10, 200); ctx.restore(); }
}
/* ---------- S4 house of the day ---------- */
function sceneHOD(t) {
  const h = P.hod, [hx, hy] = isoW(h.i, h.j), k = ss(vprog(t, T.hod - .3, T.pick));
  mapAt(t, hx, hy - 20, Math.exp(lerp(Math.log(.35), Math.log(2.6), k)), 'hour=18.5&weather=snow&advday=9');
  withCtx(OC, () => {
    if (t > T.pick - .2) { const [sx, sy] = uvS(h.i, h.j), kk = eBack(vprog(t, T.pick - .2, T.pick + .1)); ctx.save(); ctx.translate(sx, sy - 140 * cam.z); ctx.scale(2.8 * kk, 2.8 * kk); tag(0, 0, '@' + h.name + ' 🏆', '#ffd23f', 1); ctx.restore();
      for (let s = 0; s < 14; s++) { const ph = (t * .8 + rnd(s)) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); emoji(ctx, '✨', 150 + rnd(s + 3) * 780, 700 + rnd(s + 9) * 600 - ph * 60, 44); ctx.restore(); } }
    vstamp('🏠 HOUSE OF THE DAY', 540, 300, t, T.hod - .2, T.since - .2, 72, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('🎲 RANDOM PICK', 540, 440, t, T.hod + 1.5, T.pick - .1, 52, '#ffffff', .02, 'rgba(10,12,26,.92)');
    vstamp('📅 SINCE DAY 5 · 🌷🏡💡', 540, 300, t, T.since - .2, T.want - .3, 58, '#ffffff', .02, 'rgba(10,12,26,.92)');
    vstamp('🏆 WANT TO BE NEXT?', 540, 300, t, T.want - .3, T.follow - .2, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S3 the living room is built, then the first night ---------- */
function cocoaMug(x, y, s, t) { emoji(ctx, '☕', x, y, 56 * s); for (let q = 0; q < 3; q++) { const ph = (t * .6 + q / 3) % 1; circle(ctx, x + Math.sin(ph * 6 + q) * 8, y - 36 * s - ph * 90 * s, (8 + ph * 10) * s, `rgba(255,255,255,${.5 * (1 - ph)})`); } }
function sceneRoom(t) { GLQ = [];
  cozyRoom(t);
  const lampOn = ss(vprog(t, T.lamp + .2, T.lamp + .7)), fl = vprog(t, T.lights, T.lights + .9), night = ss(vprog(t, T.tonight - .4, T.tonight + .8));
  fairyLights(t, fl); frames(vprog(t, T.pictures - .1, T.pictures + .7)); wallShelf(ss(vprog(t, T.candles - .2, T.candles + .2)), t);
  if (t > T.lamp - .3) cozyLamp(.08, .1, lampOn, eBack(vprog(t, T.lamp - .3, T.lamp)));
  cozyRug(ss(vprog(t, T.rug - .1, T.rug + .7)));
  if (t > T.couch - .3) { const k = vprog(t, T.couch - .3, T.couch + .15), dz = (1 - eio(k)) * .7; cozyCouch(dz, t); const fp = P3(.5, .32, 0); puff(fp[0], fp[1], t, T.couch + .15); }
  // Benny: walks in and stands on the rug while furnishing, then lies on the couch at night with a blanket, Mittens curled up next to him
  if (t < T.tonight - .3) { const k = ss(vprog(t, T.go, T.go + .8)), p = P3(.18, lerp(1.2, .78, k), 0); benny(p[0], p[1], .85, { mood: 'happy', look: [-1, -.2], talk: talkAt(t), armsUp: vin(t, T.warm, T.warm + 1.4) }); }
  else { const k = ss(vprog(t, T.tonight - .3, T.tonight + .2)); ctx.save(); ctx.globalAlpha = k; const p = P3(.4, .2, .17); benny(p[0], p[1] + 16, .8, { mood: 'happy', look: [1, .1], talk: talkAt(t), pose: 'sit' });
    
    const kp = P3(.62, .2, .17); drawKitten(kp[0], kp[1] + 6, .55, { t, look: [-1, 0], face: 1 }); ctx.restore(); }
  coffeeTable(eBack(vprog(t, T.cocoa - .4, T.cocoa - .1)), t);
  if (t > T.approves - .1) for (let q = 0; q < 5; q++) { const ph = ((t - T.approves) * .7 + q / 5) % 1, kp = P3(.66, .2, .17); ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * Math.min(1, (t - T.approves + .1) * 3); emoji(ctx, q % 2 ? '💛' : '🧡', kp[0] - 30 + q * 15, kp[1] - 90 - ph * 140, 34); ctx.restore(); }
  const warm = Math.max(lampOn * .7, fl); const q = GLQ; GLQ = null; coldWarm(warm);
  ctx.fillStyle = `rgba(10,10,40,${.25 * night})`; ctx.fillRect(0, 0, 1080, 1920); GLQ = q; flushGlow(); vignette();
  vstamp('🛋️ LET\'S GO!', 540, 300, t, T.go - .2, T.rug - .2, 70, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('🟥 RUG', 540, 300, t, T.rug - .2, T.couch - .3, 66, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp('💚 VELVET COUCH', 540, 300, t, T.couch - .3, T.lamp - .3, 66, '#7ee0a8', -.02, 'rgba(10,12,26,.92)');
  vstamp('💡 LAMP + ✨ LIGHTS', 540, 300, t, T.lamp - .3, T.warm - .2, 62, '#ffd23f', .02, 'rgba(10,12,26,.92)');
  vstamp('🔥 …IT\'S WARM IN HERE', 540, 300, t, T.warm - .2, T.pictures - .3, 60, '#ffb36b', -.02, 'rgba(10,12,26,.92)');
  vstamp('🖼️ PICTURES · 🕯️ CANDLES · ☕ COCOA', 540, 300, t, T.pictures - .3, T.tonight - .3, 46, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp('🌙 MY FIRST REAL LIVING ROOM', 540, 300, t, T.tonight - .3, T.hod - .3, 54, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
}
function endCards(t) {
  if (t >= T.follow - .2) { const kk = eBack(vprog(t, T.follow - .2, T.follow + .1)); ctx.save(); ctx.translate(540, 1720); ctx.scale(kk, kk);
    const g = ctx.createLinearGradient(-470, 0, 470, 0); g.addColorStop(0, '#ff2e63'); g.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -95, 940, 190, 40); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt('…cozy ones included 🛋️', 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}

function puff(x, y, t, t0) { if (t < t0 || t > t0 + .9) return; const k = (t - t0) / .9; for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI * 2; ctx.save(); ctx.globalAlpha = .7 * (1 - k); circle(ctx, x + Math.cos(a) * 120 * k, y - 20 + Math.sin(a) * 30 * k - 30 * k, 20 + 30 * k, '#ffffff', '#d9dde6', 2); ctx.restore(); } }
