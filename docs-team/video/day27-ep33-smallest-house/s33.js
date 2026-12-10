/* FOLGE 33 — smallest house + door 10 tree + upgrade poll (Thu 10.12. morning) */
function logRow(yy, W, lh, q, a, drop) { ctx.save(); ctx.globalAlpha = a; rrect(ctx, -W / 2 - 14, yy - drop, W + 28, lh + 2, lh / 2); ctx.fillStyle = q % 2 ? '#9a6a3e' : '#a8743f'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke();
  for (const ex of [-W / 2 - 14, W / 2 + 14]) { ctx.beginPath(); ctx.ellipse(ex, yy - drop + lh / 2 + 1, lh * .38, lh * .48, 0, 0, 6.29); ctx.fillStyle = '#d9a86a'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 3; ctx.stroke(); } ctx.restore(); }
function winBox(x, y, lit) { rrect(ctx, x, y, 120, 110, 10); ctx.fillStyle = lit ? '#ffd56b' : '#33405f'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke(); line(ctx, x + 60, y, x + 60, y + 110, O_, 5); line(ctx, x, y + 55, x + 120, y + 55, O_, 5); }
// lift: 0..1 roof goes up; logs: 0..1 upper log rows stacked; fin: 0..1 upper windows + balcony
function cabin2(x, y, s, t, lift, logs, fin) {
  const W = 560, H = 330, RH = 210, lh = H / 9, H2 = 8 * lh, top0 = -14 - H;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ellipse(ctx, 0, 6, W * .62, 26, 'rgba(0,0,0,.2)');
  rrect(ctx, -W / 2 - 20, -14, W + 40, 22, 8); ctx.fillStyle = '#7d7769'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke();
  for (let q = 0; q < 9; q++) logRow(-14 - (q + 1) * lh, W, lh, q, 1, 0);
  rrect(ctx, -60, -214, 120, 200, 12); ctx.fillStyle = '#4a2f22'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke(); circle(ctx, 38, -114, 7, '#e8c25a', O_, 3);
  winBox(120, -244, true); winBox(-240, -244, true);
  // upper floor logs (each row drops in and stays)
  const nL = logs * 8; for (let q = 0; q < Math.ceil(nL); q++) { const part = Math.min(1, nL - q); logRow(top0 - (q + 1) * lh, W, lh, q + 1, Math.min(1, part * 1.6), (1 - ss(part)) * 140); }
  if (fin > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, fin * 2); const k = eBack(Math.min(1, fin * 1.4));
    ctx.save(); ctx.translate(-180, top0 - 150); ctx.scale(k, k); winBox(-60, -55, true); ctx.restore(); ctx.save(); ctx.translate(180, top0 - 150); ctx.scale(k, k); winBox(-60, -55, true); ctx.restore();
    // balcony with a little door
    rrect(ctx, -55, top0 - 205, 110, 190, 10); ctx.fillStyle = '#4a2f22'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke();
    const bk = ss(clamp((fin - .3) / .5, 0, 1)); if (bk > 0) { ctx.save(); ctx.globalAlpha = bk; rrect(ctx, -130, top0 - 22, 260, 22, 6); ctx.fillStyle = '#7a4f2c'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke();
      line(ctx, -130, top0 - 92, 130, top0 - 92, O_, 9); line(ctx, -130, top0 - 92, 130, top0 - 92, '#a8743f', 5); for (let q = 0; q <= 8; q++) line(ctx, -126 + q * 31.5, top0 - 92, -126 + q * 31.5, top0 - 22, '#7a4f2c', 6); ctx.restore(); }
    ctx.restore(); }
  // roof (lifts by one storey)
  const top = top0 - H2 * lift;
  rrect(ctx, 120, top - RH * .9 - 40, 56, RH * .6 + 40, 6); ctx.fillStyle = '#7d7769'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke();
  for (let q = 0; q < 5; q++) { const ph = ((t || 0) * .45 + q / 5) % 1; circle(ctx, 148 + Math.sin(ph * 5 + q) * 14, top - RH * .9 - 50 - ph * 220, 16 + ph * 26, `rgba(235,238,245,${.6 * (1 - ph)})`); }
  poly(ctx, [[-W / 2 - 60, top + 6], [0, top - RH], [W / 2 + 60, top + 6]], '#5b3a2a', O_, 6);
  poly(ctx, [[-W / 2 + 10, top + 2], [0, top - RH + 46], [W / 2 - 10, top + 2]], '#9a6a3e', O_, 4);
  poly(ctx, [[-W / 2 - 60, top + 6], [0, top - RH], [-W / 2 + 40, top - 40]], 'rgba(244,248,252,.95)'); poly(ctx, [[W / 2 + 60, top + 6], [0, top - RH], [W / 2 - 40, top - 40]], 'rgba(232,238,246,.95)');
  ctx.restore();
}
function puff(x, y, t, t0) { if (t < t0 || t > t0 + .9) return; const k = (t - t0) / .9; for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI * 2; ctx.save(); ctx.globalAlpha = .7 * (1 - k); circle(ctx, x + Math.cos(a) * 120 * k, y - 20 + Math.sin(a) * 30 * k - 30 * k, 20 + 30 * k, '#ffffff', '#d9dde6', 2); ctx.restore(); } }
/* ---------- S4 new neighbors + number ---------- */
function sceneNew(t) {
  const c = P.newC, b = T.because - .3, k = ss(vprog(t, b, T.back - .3));
  mapAt(t, lerp(c[0] - 40, c[0] + 40, k), lerp(c[1] - 20, c[1] + 20, k), Math.exp(lerp(Math.log(2.2), Math.log(1.6), k)), 'hour=12.5&weather=snow&advday=10');
  withCtx(OC, () => {
    P.newH.forEach((h, q) => { const tq = b + .3 + q * .1; if (t < tq) return; const [x, y] = uvS(h.i, h.j); if (x < 60 || x > 1020 || y < 520 || y > 1480) return;
      const kk = eBack(vprog(t, tq, tq + .25)); ctx.save(); ctx.translate(x, y - 85 * cam.z); ctx.scale(1.8 * kk, 1.8 * kk); tag(0, 0, '@' + trunc(h.name, 14), q % 3 ? '#ffffff' : '#ffd23f', 1); ctx.restore(); });
    vstamp('🏠 NEW NEIGHBORS!', 540, 300, t, b + .1, T.we - .2, 70, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    if (t > T.we - .2) { const kk = eBack(vprog(t, T.we - .2, T.we + .1)), n = Math.round(lerp(6673, P.n, ss(vprog(t, T.we, T.we + 1.6))));
      ctx.save(); ctx.translate(540, 330); ctx.scale(kk, kk); panel(-400, -110, 800, 220, 40, 'rgba(10,12,26,.93)', 'rgba(255,255,255,.25)', 3); otxt(n.toLocaleString('en-US'), 0, -10, 130, '#ffd23f', 12, '#2a1a00'); txt('NEIGHBORS', 0, 78, 40, '#ffffff', 'center', 'middle'); ctx.restore(); }
    vstamp('👉 FOLLOW = THIS COULD BE YOURS', 540, 560, t, T.follow1 - .1, T.back - .3, 48, '#ffffff', .02, 'rgba(255,46,99,.95)');
  });
}
/* ---------- S1 hook: 6,687 houses… and the smallest is mine ---------- */
function sceneHook(t) {
  bgSnow(t, { seed: 2, n: 40 });
  const pan = eio(vprog(t, T.smallest - .9, T.smallest + .3)), ox = lerp(-430, 0, pan);   // start on the nice neighbour house, slide to reveal Benny's cabin
  ctx.save(); ctx.translate(ox, 0);
  grownHouse(880, 1420, 1.0, 3, t); cabin2(330, 1450, .5, t, 0, 0, 0);
  benny(110, 1560, .85, { mood: t > T.mine ? 'happy' : 'sad', look: [1, -.3], talk: talkAt(t) });
  if (t > T.mine - .2) { const k = eBack(vprog(t, T.mine - .2, T.mine + .15)), [x, y] = [330, 1060]; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); line(ctx, 0, 40, 0, 110, '#1b1728', 6); emoji(ctx, '👇', 0, 0, 90); ctx.restore(); }
  ctx.restore();
  if (t > .1) { const k = eBack(vprog(t, .1, .4)), n = Math.round(lerp(6000, P.n, ss(vprog(t, .2, 2.4)))); ctx.save(); ctx.translate(540, 360); ctx.scale(k, k); panel(-380, -100, 760, 200, 40, 'rgba(10,12,26,.93)', '#ffd23f', 5); otxt(n.toLocaleString('en-US'), 0, -16, 110, '#ffd23f', 12, '#2a1a00'); txt('HOUSES IN MY TOWN', 0, 62, 36, '#ffffff', 'center', 'middle'); ctx.restore(); }
  vstamp('…AND THE SMALLEST IS MINE 😅', 540, 560, t, T.mine - .2, T.door - .3, 52, '#ffffff', .02, 'rgba(255,46,99,.95)');
}
/* ---------- S2 door 10 ---------- */
function sceneDoor(t) {
  bgSnow(t, { seed: 4, n: 40 });
  const k = ss(vprog(t, T.door + .1, T.door + .6));
  adventBox(440, FEET + 40, 1.3, k, k, 10, '🎄'); benny(125, FEET + 60, .85, { mood: 'happy', look: [1, -.4], talk: talkAt(t), armsUp: t > T.door + .3 });
  const pk = eBack(vprog(t, T.door + .4, T.door + .7)); if (t > T.door + .4) { ctx.save(); ctx.translate(820, 880); ctx.scale(pk, pk); circle(ctx, 0, 0, 170, 'rgba(255,255,255,.85)', O_, 8); emoji(ctx, '🎄', 0, 8, 210); ctx.restore(); }
  txt('DOOR 10', 820, 650, 60, '#1b1728', 'center', 'middle');
  vstamp('🎄 BUT FIRST… DOOR 10!', 540, 300, t, T.door - .3, T.tree - .3, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
}
/* ---------- S3 the tree on the map (town-hall square) ---------- */
function sceneTree(t) {
  const R = W3.XMAS.tree[0], k = ss(vprog(t, T.tree - .3, T.fourteen - .3)), [hx, hy] = isoW(R[0], R[1]);
  mapAt(t, hx, hy - 85, Math.exp(lerp(Math.log(2.2), Math.log(3.6), k)), 'hour=17.5&weather=snow&advday=10');
  withCtx(OC, () => {
    vstamp('🎄 A GIANT TREE IN EVERY DISTRICT', 540, 300, t, T.tree - .2, T.lights - .2, 50, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('✨ LIGHTS · 🔴 ORNAMENTS · ⭐ STAR', 540, 300, t, T.lights - .2, T.fourteen - .3, 48, '#ffffff', .02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S5 inside: cold + empty ---------- */
function sceneInside(t) {
  GLQ = []; cozyRoom(t);
  const mp = P3(.5, .12, 0); rrect(ctx, mp[0] - 170, mp[1] - 40, 300, 70, 20); ctx.fillStyle = '#e9e1cf'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke(); rrect(ctx, mp[0] - 150, mp[1] - 58, 90, 34, 14); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke();   // old mattress on the floor
  const bp = P3(.3, .55, 0), sh = Math.sin(t * 38) * 3; benny(bp[0] + sh, bp[1], 1.15, { mood: 'sad', look: [-1, -.1], talk: talkAt(t) });
  for (let q = 0; q < 3; q++) { const ph = (t * .7 + q / 3) % 1; ctx.save(); ctx.globalAlpha = .55 * (1 - ph); circle(ctx, bp[0] - 40 - ph * 70, bp[1] - 290 - ph * 50, 10 + ph * 18, '#ffffff'); ctx.restore(); }
  if (t > T.mittens - .3) { const k = eBack(vprog(t, T.mittens - .3, T.mittens + .1)), kp = P3(.5, .14, 0); drawKitten(kp[0] - 20, kp[1] - 30, .8 * k, { t, look: [1, 0], face: 1 });
    if (t > T.mittens + .5) { const kk = eBack(vprog(t, T.mittens + .5, T.mittens + .8)); ctx.save(); ctx.translate(kp[0] - 10, kp[1] - 290); ctx.scale(kk, kk); panel(-80, -44, 160, 80, 24, '#ffffff', O_, 4); txt('😾 ...', 0, -4, 40, '#1b1728', 'center', 'middle'); ctx.restore(); } }
  const q = GLQ; GLQ = null; coldWarm(0); GLQ = q; flushGlow(); vignette();
  snowfall(t, 10, 'rgba(255,255,255,.0)', .4);
  vstamp('🏚️ BACK TO MY TINY CABIN', 540, 300, t, T.back - .2, T.inside - .2, 60, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('🥶 COLD · EMPTY · ONE OLD MATTRESS', 540, 300, t, T.inside - .2, T.mittens - .2, 46, '#8fd3ff', .02, 'rgba(10,12,26,.92)');
  vstamp('😾 MITTENS IS NOT IMPRESSED', 540, 300, t, T.mittens - .2, T.so - .3, 54, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
}
/* ---------- S6 poll ---------- */
function scenePoll(t) {
  bgSnow(t, { seed: 8, n: 50 });
  benny(540, FEET + 60, 1.2, { mood: t > T.almost - .1 && t < T.humble ? 'sad' : 'happy', look: [0, -.3], talk: talkAt(t), armsUp: vin(t, T.vote - .1, T.vote + 1.2) });
  drawKitten(540, FEET + 60 - 300, .62, { t, look: [0, 0], face: 1 });
  const hit = vin(t, T.almost - .2, T.humble - .2); bankPanel(P.bank, vprog(t, T.so - .3, T.so), hit ? .5 + .2 * Math.sin(t * 12) : 0, hit ? '−€250 → only €33.50 left 😱' : '');
  if (t > T.how - .3) { const k = eBack(vprog(t, T.how - .3, T.how + .1)); ctx.save(); ctx.translate(540, 780); ctx.scale(k, k);
    panel(-460, -280, 920, 560, 40, 'rgba(10,12,26,.95)', 'rgba(255,255,255,.25)', 3); otxt('🗳️ UPGRADE BENNY\'S CABIN?', 0, -220, 48, '#ffd23f', 7);
    [['🛋️', 'Cozy living room', '€30', T.living], ['🔥', 'Stone fireplace', '€40', T.fire], ['🏠', 'Second floor', '€250', T.second], ['😇', 'Keep it humble', '€0', T.humble]].forEach(([e, s, p, tt], i) => {
      const y = -110 + i * 100, hi = vin(t, tt - .2, tt + 1.0), kk = eBack(vprog(t, tt - .2, tt + .1)); if (t < tt - .2) return;
      ctx.save(); ctx.translate(0, y); ctx.scale(hi ? 1.06 : kk, hi ? 1.06 : kk); rrect(ctx, -420, -40, 840, 80, 26); ctx.fillStyle = hi ? 'rgba(255,210,63,.3)' : 'rgba(255,255,255,.1)'; ctx.fill();
      emoji(ctx, e, -370, 2, 46); txt(s, -320, 2, 42, '#fff', 'left', 'middle'); txt(p, 390, 2, 42, i === 2 ? '#ff8fa3' : '#46e08a', 'right', 'middle'); ctx.restore(); });
    ctx.restore(); }
  vstamp('🗳️ YOU DECIDE', 540, 520, t, T.so - .2, T.how - .3, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('👇 VOTE IN THE POLL!', 540, 1150, t, T.vote - .2, VDUR, 70, '#ffffff', -.02, 'rgba(255,46,99,.95)');
}
function endCards(t) {
  if (t >= T.follow - .2) { const kk = eBack(vprog(t, T.follow - .2, T.follow + .1)); ctx.save(); ctx.translate(540, 1720); ctx.scale(kk, kk);
    const g = ctx.createLinearGradient(-470, 0, 470, 0); g.addColorStop(0, '#ff2e63'); g.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -95, 940, 190, 40); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt('…bigger than mine 😅', 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}
