/* ======================= FOLGE 22 — RENT DAY #2: the town is dark → poll (Sun 29.11.) ======================= */
const GROUND = 1250, FEET = 1440;
function bgSnow(t, o) {   // snowy forest (NO row of houses — Kieran)
  o = o || {}; const d = o.dusk || 0;
  sky(mixc('#a9c4e2', '#121a3a', d), mixc('#eaf1f8', '#3a3f6a', d), GROUND);
  if (d > .6) for (let k = 0; k < 40; k++) circle(ctx, rnd(k + 2) * 1080, rnd(k + 7) * 900, 2.5, `rgba(255,255,255,${.7 * (d - .6) / .4})`);
  forest(GROUND - 20, mixc('#4d6f63', '#16261f', d), true, o.seed || 3);
  snowGround(GROUND, mixc('#f4f7fb', '#9aa3c0', d)); if (o.n !== 0) snowfall(t, o.n || 60, 'rgba(255,255,255,.85)', o.sp || .4);
}
function mapAt(t, x, y, z, hash) { camXY(x, y, z); setHash(hash || 'hour=13&weather=clear'); S.T = 500 + t; draw(); OC.drawImage(cv, 0, 0, 1080, 1920); }
function bigCounter(cents, y, s) { ctx.save(); ctx.translate(540, y); ctx.scale(s, s); panel(-430, -120, 860, 240, 60, 'rgba(14,14,26,.95)', '#ffd23f', 8);
  emoji(ctx, '🏦', -330, -4, 90); otxt('€' + (cents / 100).toFixed(2), 70, -6, 132, '#46e08a', 12, '#06070f'); txt("BENNY'S BANK", 70, 84, 32, '#c3c9e4', 'center', 'middle'); ctx.restore(); }
/* ---------- S1 hook: RENT DAY ---------- */
function sceneHook(t) {
  bgSnow(t, { seed: 4 }); ellipse(ctx, 540, GROUND + 100, 460, 60, '#e6edf6', '#c9d4e4', 4); cabinSide(540, GROUND + 100, .8, 1, t);
  benny(540, FEET + 60, 1.35, { mood: 'happy', armsUp: true, talk: talkAt(t) });
  for (let q = 0; q < 26; q++) { if (t < T.rent - .2) break; const ph = ((t - T.rent) * .9 + rnd(q)) % 1; coin(60 + rnd(q + 3) * 960, -40 + ph * 1500, 26, 1); }
  const k = eBack(vprog(t, .1, .45)); ctx.save(); ctx.translate(540, 380); ctx.scale(k, k); ctx.rotate(-.03);
  panel(-300, -80, 600, 160, 40, '#ffffff', O_, 7); txt('SUNDAY', 0, -30, 40, '#ff4d6d', 'center', 'middle'); otxt('NOV 29', 0, 32, 64, '#1b1728', 0); ctx.restore();
  if (t > T.rent - .2) { const kk = eBack(vprog(t, T.rent - .2, T.rent + .15)); ctx.save(); ctx.translate(540, 640); ctx.scale(kk, kk); ctx.rotate(.02); panel(-420, -100, 840, 200, 50, '#ffd23f', '#fff', 8); otxt('💰 RENT DAY!', 0, 6, 120, '#1b1728', 0); ctx.restore(); }
}
/* ---------- S2 for new viewers: what is this? (map) ---------- */
function sceneWhat(t) {
  const a = T.new0 - .2, h = P.you, [hx, hy] = isoW(h.i, h.j), k = ss(vprog(t, a, T.every - .2)), k2 = ss(vprog(t, T.every - .2, T.house0 + 1));
  mapAt(t, lerp(hx, hx, k2), lerp(hy, hy - 30, k2), Math.exp(lerp(Math.log(.3), Math.log(2.4), k2)), 'hour=12.5&weather=clear');
  withCtx(OC, () => {
    if (t > T.house0 - .1) { const [sx, sy] = uvS(h.i, h.j), kk = eBack(vprog(t, T.name - .2, T.name + .1)); if (t > T.name - .2) { ctx.save(); ctx.translate(sx, sy - 125 * cam.z); ctx.scale(2.6 * kk, 2.6 * kk); tag(0, 0, '@YOUR_NAME 🏠', '#ffd23f', 1); ctx.restore(); } }
    vstamp('👋 I\'M BENNY', 540, 300, t, a, T.built - .2, 86, '#ffffff', -.02, 'rgba(10,12,26,.92)');
    vstamp('I WAS HOMELESS… SO I BUILT A TOWN', 540, 440, t, T.homeless - .1, T.every - .2, 46, '#ffd23f', .02, 'rgba(10,12,26,.92)');
    vstamp('🏠 FOLLOW = YOUR OWN HOUSE', 540, 300, t, T.every - .2, T.sunday - .2, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('🪙 EVERY SUNDAY: 10¢ RENT', 540, 300, t, T.sunday - .2, T.count - .2, 64, '#ffffff', .02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S3 count the rent ---------- */
function sceneCount(t) {
  bgSnow(t, { seed: 6, n: 30 });
  const k = ss(vprog(t, T.count + .3, T.total)), cents = Math.round(lerp(P.bank0, P.bank, k));
  for (let q = 0; q < 60; q++) { const ph = ((t - T.count) * 1.1 + rnd(q)) % 1; coin(40 + rnd(q + 3) * 1000, -40 + ph * 1700, 22 + rnd(q) * 10, t < T.total + 2 ? 1 : 0); }
  benny(540, FEET + 60, 1.3, { mood: 'happy', armsUp: t > T.total - .1, look: [0, -.6], talk: talkAt(t) });
  bigCounter(cents, 560, t > T.total - .1 && t < T.total + .5 ? 1.08 : 1);
  txt(P.N.toLocaleString('en-US') + ' neighbors × 10¢', 540, 760, 40, '#1b1728', 'center', 'middle');
  vstamp("🤯 MOST MONEY I'VE EVER HAD", 540, 300, t, T.most - .1, T.newn - .2, 58, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
}
/* ---------- S4 new neighbours ---------- */
function sceneNew(t) {
  const a = T.newn - .2, k = ss(vprog(t, a, T.wrong - .3)), c = P.newC;
  mapAt(t, lerp(c[0] - 50, c[0] + 50, k), lerp(c[1] - 25, c[1] + 25, k), Math.exp(lerp(Math.log(1.5), Math.log(1.15), k)), 'hour=12&weather=clear');
  withCtx(OC, () => {
    P.newH.forEach((h, q) => { const tq = a + .3 + q * .1; if (t < tq) return; const [x, y] = uvS(h.i, h.j); if (x < 60 || x > 1020 || y < 220 || y > 1480) return;
      const kk = eBack(vprog(t, tq, tq + .25)); ctx.save(); ctx.translate(x, y - 75 * cam.z); ctx.scale(1.8 * kk, 1.8 * kk); tag(0, 0, '@' + trunc(h.name, 14), q % 3 ? '#ffffff' : '#ffd23f', 1); ctx.restore(); });
    vstamp('🆕 NEW NEIGHBORS', 540, 300, t, a + .1, T.yours - .2, 84, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('THIS COULD BE YOUR HOUSE 👀', 540, 300, t, T.yours - .2, T.wrong - .3, 62, '#ffffff', .02, 'rgba(10,12,26,.92)');
    vstamp('👉 FOLLOW = I BUILD IT', 540, 440, t, T.justf - .1, T.wrong - .3, 62, '#ff8fa3', -.02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S5 the town is dark & gloomy ---------- */
function sceneDark(t) {
  const a = T.wrong - .3, k = ss(vprog(t, a, T.mittens - .3)), [bx, by] = isoW(3, 3);
  mapAt(t, bx, by, Math.exp(lerp(Math.log(.5), Math.log(.32), k)), 'hour=16.6&weather=snow');
  withCtx(OC, () => {
    ctx.fillStyle = `rgba(6,8,24,${.35 + .3 * vprog(t, T.dark - .2, T.dark + .6)})`; ctx.fillRect(0, 0, 1080, 1920);
    if (t > T.four - .2) { const kk = eBack(vprog(t, T.four - .2, T.four + .1)); ctx.save(); ctx.translate(540, 560); ctx.scale(kk, kk); panel(-200, -80, 400, 160, 40, 'rgba(10,12,26,.95)', '#ff4d6d', 5); otxt('🕓 4:00 PM', 0, 4, 76, '#ffffff', 8); ctx.restore(); }
    vstamp("SOMETHING'S WRONG… 😟", 540, 300, t, a + .2, T.dark - .2, 70, '#ffffff', -.02, 'rgba(10,12,26,.92)');
    vstamp('ALREADY DARK 🌑', 540, 300, t, T.dark - .2, T.nolights - .2, 86, '#9fb0ff', .02, 'rgba(10,12,26,.92)');
    vstamp('NO LIGHTS · NO DECO', 540, 300, t, T.nolights - .2, T.mittens - .3, 74, '#ff8fa3', -.02, 'rgba(10,12,26,.92)');
    vstamp('🎄 CHRISTMAS IS COMING…', 540, 760, t, T.xmas - .1, T.mittens - .3, 56, '#ffffff', .02, 'rgba(10,12,26,.92)');
  });
}
function sceneGloom(t) {
  cabinRoom(t, true); const door = bigTower(780, 1620, .95, t); eyesIn(door[0], door[1] - 4, .95, t);
  benny(300, 1560, 1.25, { mood: t > T.watch - .1 ? 'happy' : 'sad', armsUp: t > T.watch - .1, look: t > T.watch ? [0, -.3] : [.6, -.3], talk: talkAt(t) });
  if (t > T.wrote - .2 && t < T.watch + .6) { const kk = eBack(vprog(t, T.wrote - .2, T.wrote + .1)); ctx.save(); ctx.translate(540, 620); ctx.scale(kk, kk);
    panel(-420, -110, 840, 220, 40, '#ffffff', 'rgba(0,0,0,.2)', 3); circle(ctx, -340, -30, 46, '#9aa3c7'); emoji(ctx, '👤', -340, -30, 52);
    txt('a neighbor', -270, -60, 32, '#8a8fa8', 'left', 'middle'); txt('"it\'s so gloomy here 😢"', -270, 0, 46, '#1b1728', 'left', 'middle'); ctx.restore(); }
  vstamp('MITTENS: STAYING IN 🙈', 540, 300, t, T.mittens - .1, T.wrote - .2, 70, '#ffffff', -.02, 'rgba(10,12,26,.9)');
  vstamp('NOT ON MY WATCH 😤', 540, 300, t, T.watch - .1, T.hod - .3, 86, '#ffd23f', .02, 'rgba(10,12,26,.9)');
}
/* ---------- S6 house of the day + lantern teaser ---------- */
function sceneHod(t) {
  const h = P.hod, a = T.hod - .3, k = ss(vprog(t, a, a + 1.4)), [x, y] = isoW(h.i, h.j);
  mapAt(t, x, y - 30, Math.exp(lerp(Math.log(.6), Math.log(2.6), k)), 'hour=13&weather=clear');
  withCtx(OC, () => {
    if (t > T.hod + .3) { const [sx, sy] = uvS(h.i, h.j), kk = eBack(vprog(t, T.hod + .3, T.hod + .6)); ctx.save(); ctx.translate(sx, sy - 125 * cam.z); ctx.scale(2.4 * kk, 2.4 * kk); tag(0, 0, '🏆 @' + h.name, '#ffd23f', 1); ctx.restore();
      for (let s = 0; s < 18; s++) { const ph = (t * .8 + rnd(s)) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); emoji(ctx, '✨', 200 + rnd(s + 3) * 680, 600 + rnd(s + 9) * 800 - ph * 60, 44); ctx.restore(); } }
    vstamp('🏆 HOUSE OF THE DAY', 540, 300, t, T.hod - .2, T.dec1 - .2, 86, '#ffd23f', -.02, 'rgba(10,12,26,.9)');
    vstamp('💡 DEC 1: FIRST LANTERNS', 540, 300, t, T.dec1 - .2, T.need - .3, 70, '#ffffff', .02, 'rgba(10,12,26,.9)');
  });
}
/* ---------- S7 the poll ---------- */
const OPTS = [['✨', 'Lights for the WHOLE town', '€200', 'lights'], ['🎄', 'Giant Christmas tree', '€120', 'tree'], ['⛸️', 'Ice rink', '€180', 'rink'], ['🎰', 'Team Lotto casino', '€250', 'casino']];
function sceneVote(t) {
  bgSnow(t, { seed: 11, dusk: .85, n: 50 });
  benny(540, FEET + 60, 1.2, { mood: 'hope', look: [0, -.3], talk: talkAt(t), armsUp: t > T.follow - .1 });
  if (t < T.lights - .3) bankPanel(P.bank, vprog(t, T.need, T.need + .3), 0, 'you decide 👇');
  vstamp('💡 THE TOWN NEEDS LIGHT', 540, 520, t, T.need - .2, T.lights - .3, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  OPTS.forEach(([e, s, p, key], i) => { const t0 = T[key] - .2; if (t < t0) return; const k = eBack(vprog(t, t0, t0 + .3)), y = 330 + i * 150, hot = t < T.only && t >= t0 && (i === 3 || t < T[OPTS[i + 1][3]] - .2);
    ctx.save(); ctx.translate(540, y); ctx.scale(k * (hot ? 1.04 : 1), k * (hot ? 1.04 : 1)); panel(-470, -62, 940, 124, 40, 'rgba(10,12,26,.93)', hot ? '#ffd23f' : 'rgba(255,255,255,.3)', hot ? 6 : 3);
    emoji(ctx, e, -400, 2, 62); txt(s, -330, 4, fitSize(s, 50, 600), '#ffffff', 'left', 'middle'); txt(p, 420, 4, 50, '#46e08a', 'right', 'middle'); ctx.restore(); });
  vstamp('🏆 ONLY THE WINNER GETS BUILT', 540, 960, t, T.only - .1, T.vote - .2, 54, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('💰 THE REST = NEXT ADVENTURE', 540, 1080, t, T.rest - .1, T.vote - .2, 50, '#ffffff', .02, 'rgba(10,12,26,.92)');
}
function endCards(t) {
  if (t < T.vote - .1) return; const k = eBack(vprog(t, T.vote - .1, T.vote + .2));
  ctx.save(); ctx.translate(540, 1000); ctx.scale(k, k); panel(-440, -64, 880, 128, 44, '#ffd23f', '#fff', 5); otxt('🗳️ VOTE IN THE POLL 👇', 0, 2, 56, '#1b1728', 0); ctx.restore();
  if (t >= T.follow - .2) { const kk = eBack(vprog(t, T.follow - .2, T.follow + .1)); ctx.save(); ctx.translate(540, 1720); ctx.scale(kk, kk);
    const g = ctx.createLinearGradient(-470, 0, 470, 0); g.addColorStop(0, '#ff2e63'); g.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -95, 940, 190, 40); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt('find it: link in bio 🔗', 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}
