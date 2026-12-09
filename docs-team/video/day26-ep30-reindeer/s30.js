/* ---------- helpers ---------- */
function clock(x, y, s, mins) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); panel(-190, -70, 380, 140, 30, '#ffffff', O_, 6);
  const m = Math.floor(mins), sec = Math.floor((mins - m) * 60); txt('⏱️ ' + String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0'), 0, 4, 66, '#1b1728', 'center', 'middle'); ctx.restore(); }
/* someone trudging up the slope, pulling a sled on a rope behind them (downhill) */
function trudger(t, x, who, col, ph, s) { s = s || 1; const y = hillY(x), a = hillA(x), bob = Math.abs(Math.sin(t * 4 + ph)) * 6 * s;
  const sx = x + 150 * s, sy = hillY(sx), sa = hillA(sx);
  ctx.save(); ctx.strokeStyle = O_; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 22 * s, y - 70 * s); ctx.quadraticCurveTo(x + 80 * s, (y + sy) / 2 - 10 * s, sx - 60 * s, sy - 20 * s); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(sx, sy); ctx.rotate(sa); sledSide(0, -8, .55 * s, 0, col); ctx.restore();
  if (who === 'benny') return; // Benny is drawn by the caller
  neighbor(x, y - bob, .55 * s, col === '#d8343a' ? '#2980b9' : '#e67e22', t, ph, false); }
/* ---------- S1 hook: 9 seconds down, 40 minutes up ---------- */
function sceneHook(t) {
  raceBg(t); snowfall(t, 30, 'rgba(255,255,255,.85)', .4);
  const down = ss(vprog(t, .15, T.walk - .25)), up = vprog(t, T.walk - .1, T.door - .3);
  if (t < T.walk - .1) { const x = lerp(260, 920, Math.pow(down, 1.4)), y = hillY(x), a = hillA(x), mv = down > 0 && down < 1;
    if (mv) for (let q = 0; q < 9; q++) { const ph = (t * 3.2 + q / 9) % 1, bx = x - Math.cos(a) * (90 + ph * 110), by = y - Math.sin(a) * (90 + ph * 110) - ph * 40; ctx.save(); ctx.globalAlpha = (1 - ph) * .85; circle(ctx, bx + Math.sin(q * 3) * 10, by, 8 + ph * 14, '#ffffff', '#cfdcf0', 2); ctx.restore(); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); sledSide(0, -8, .9, 0, '#d8343a'); benny(-10, -26, .68, { mood: 'happy', look: [1, -.2], talk: talkAt(t), pose: 'sit' }); ctx.restore();
  } else { const x = lerp(920, 800, up), y = hillY(x), bob = Math.abs(Math.sin(t * 3)) * 5;
    trudger(t, x, 'benny', '#d8343a', 0, 1.1); benny(x, y - bob + 6, .78, { mood: 'sad', look: [-1, -.4], talk: talkAt(t) });
    clock(540, 520, 1.1, Math.min(39.98, Math.pow(up, .8) * 40)); }
  vstamp('⬇️ DOWN: 9 SECONDS', 540, 300, t, .15, T.walk - .2, 70, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('⬆️ UP: 40 MINUTES 😩', 540, 300, t, T.walk - .2, T.door - .3, 70, '#ff8fa3', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S2 door 9 ---------- */
function sceneDoor(t) {
  bgSnow(t, { seed: 2, n: 40 });
  const k = ss(vprog(t, T.door + .1, T.door + .6));
  adventBox(440, FEET + 40, 1.3, k, k, 9, '🦌'); benny(125, FEET + 60, .85, { mood: 'happy', look: [1, -.4], talk: talkAt(t), armsUp: t > T.door + .3 });
  const pk = eBack(vprog(t, T.door + .4, T.door + .7)); if (t > T.door + .4) { ctx.save(); ctx.translate(820, 880); ctx.scale(pk, pk); circle(ctx, 0, 0, 170, 'rgba(255,255,255,.85)', O_, 8); emoji(ctx, '🦌', 0, 8, 210); ctx.restore(); }
  txt('DOOR 9', 820, 650, 60, '#1b1728', 'center', 'middle');
  vstamp('🎄 BUT FIRST… DOOR 9!', 540, 300, t, T.door - .3, T.statue - .3, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
}
/* ---------- S3 the statue on the map (Old Town gate) ---------- */
function sceneStatue(t) {
  const R = W3.XMAS.reindeer[0], k = ss(vprog(t, T.statue - .3, T.because - .3));
  mapAt2(t, R[0] - .5, R[1] - .5, Math.exp(lerp(Math.log(2.6), Math.log(4.4), k)), 'hour=12.5&weather=snow&advday=9');
  withCtx(OC, () => {
    vstamp('🦌 A REINDEER AT EVERY GATE', 540, 300, t, T.statue - .2, T.nose - .2, 54, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('🔴 RED NOSE + 🧣 SCARF', 540, 300, t, T.nose - .2, T.welcome - .2, 62, '#ffffff', .02, 'rgba(10,12,26,.92)');
    vstamp('🏠 "WELCOME HOME"', 540, 300, t, T.welcome - .2, T.because - .3, 68, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S4 new neighbors + number ---------- */
function sceneNew(t) {
  const c = P.newC, b = T.because - .3, k = ss(vprog(t, b, T.back - .3));
  mapAt(t, lerp(c[0] - 40, c[0] + 40, k), lerp(c[1] - 20, c[1] + 20, k), Math.exp(lerp(Math.log(2.2), Math.log(1.6), k)), 'hour=12.5&weather=snow&advday=9');
  withCtx(OC, () => {
    P.newH.forEach((h, q) => { const tq = b + .3 + q * .1; if (t < tq) return; const [x, y] = uvS(h.i, h.j); if (x < 60 || x > 1020 || y < 520 || y > 1480) return;
      const kk = eBack(vprog(t, tq, tq + .25)); ctx.save(); ctx.translate(x, y - 85 * cam.z); ctx.scale(1.8 * kk, 1.8 * kk); tag(0, 0, '@' + trunc(h.name, 14), q % 3 ? '#ffffff' : '#ffd23f', 1); ctx.restore(); });
    vstamp('🏠 NEW NEIGHBORS!', 540, 300, t, b + .1, T.we - .2, 70, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    if (t > T.we - .2) { const kk = eBack(vprog(t, T.we - .2, T.we + .1)), n = Math.round(lerp(6600, P.n, ss(vprog(t, T.we, T.we + 1.6))));
      ctx.save(); ctx.translate(540, 330); ctx.scale(kk, kk); panel(-400, -110, 800, 220, 40, 'rgba(10,12,26,.93)', 'rgba(255,255,255,.25)', 3); otxt(n.toLocaleString('en-US'), 0, -10, 130, '#ffd23f', 12, '#2a1a00'); txt('NEIGHBORS', 0, 78, 40, '#ffffff', 'center', 'middle'); ctx.restore(); }
    vstamp('👉 FOLLOW = THIS COULD BE YOURS', 540, 560, t, T.follow1 - .1, T.back - .3, 48, '#ffffff', .02, 'rgba(255,46,99,.95)');
  });
}
/* ---------- S5 the problem: everyone walks up ---------- */
function sceneUp(t) {
  raceBg(t); snowfall(t, 30, 'rgba(255,255,255,.85)', .4);
  const cols = ['#2e8b57', '#8e44ad', '#3f8ae0', '#ffd23f', '#e67e22', '#16a085'];
  for (let q = 0; q < 4; q++) { const x = 330 + q * 165 - (t - T.back) * 9; trudger(t, x, 'n', cols[q], q * 1.3, 1.25); }
  const bx = 900, by = FEET + 120, bob = Math.abs(Math.sin(t * 3)) * 4;
  benny(bx - 120, by - bob, 1.05, { mood: t > T.mittens - .2 ? 'sad' : 'happy', look: [-1, -.3], talk: talkAt(t) });
  if (t > T.mittens - .2) { const a0 = eBack(vprog(t, T.mittens - .2, T.mittens + .1)), p = ss(vprog(t, T.head - .6, T.head + .1)), kx = lerp(bx + 40, bx - 120, p), ky = lerp(by + 20, by - bob - 262, p) - Math.sin(Math.PI * p) * 200;
    ctx.save(); ctx.globalAlpha = Math.min(1, a0 * 1.5); drawKitten(kx, ky, .75 * (p > 0 ? 1 : a0), { t, look: [p > 0 && p < 1 ? -1 : 0, 0], face: 1 }); ctx.restore();
    if (p === 0 && t > T.mittens + .3) { ctx.save(); ctx.translate(bx + 40, by - 190); ctx.scale(.9, .9); panel(-70, -45, 140, 80, 24, '#ffffff', O_, 4); txt('NOPE', 0, -4, 34, '#e74c3c', 'center', 'middle'); ctx.restore(); } }
  vstamp('😩 BACK TO MY PROBLEM', 540, 300, t, T.back - .2, T.yest - .2, 66, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('🛷 EVERYONE HAS A SLED…', 540, 300, t, T.yest - .2, T.today - .2, 60, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp('…AND EVERYONE WALKS UP 🥵', 540, 300, t, T.today - .2, T.mittens - .2, 58, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('🐱 MITTENS REFUSES TO WALK', 540, 300, t, T.mittens - .2, T.so - .3, 56, '#8fd3ff', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S6 bank + poll ---------- */
function scenePoll(t) {
  bgSnow(t, { seed: 8, n: 50 });
  benny(540, FEET + 60, 1.2, { mood: 'happy', look: [0, -.3], talk: talkAt(t), armsUp: vin(t, T.vote - .1, T.vote + 1.2) });
  drawKitten(540, FEET + 60 - 300, .62, { t, look: [0, 0], face: 1 });
  bankPanel(P.bank, vprog(t, T.so - .3, T.so), 0, '');
  if (t > T.how - .3) { const k = eBack(vprog(t, T.how - .3, T.how + .1)); ctx.save(); ctx.translate(540, 760); ctx.scale(k, k);
    panel(-460, -280, 920, 560, 40, 'rgba(10,12,26,.95)', 'rgba(255,255,255,.25)', 3); otxt('🗳️ HOW DO WE GET UP?', 0, -220, 52, '#ffd23f', 7);
    [['🚡', 'Real ski lift', '€90', T.lift], ['🪢', 'Rope tow', '€30', T.rope], ['🛻', 'Snowmobile taxi', '€50', T.snow], ['🚶', 'Keep walking', '€0', T.walk2]].forEach(([e, s, p, tt], i) => {
      const y = -110 + i * 100, on = t > tt - .2, hi = vin(t, tt - .2, tt + 1.0), kk = eBack(vprog(t, tt - .2, tt + .1)); if (!on) return;
      ctx.save(); ctx.translate(0, y); ctx.scale(hi ? 1.06 : kk, hi ? 1.06 : kk); rrect(ctx, -420, -40, 840, 80, 26); ctx.fillStyle = hi ? 'rgba(255,210,63,.3)' : 'rgba(255,255,255,.1)'; ctx.fill();
      emoji(ctx, e, -370, 2, 46); txt(s, -320, 2, 42, '#fff', 'left', 'middle'); txt(p, 390, 2, 42, '#46e08a', 'right', 'middle'); ctx.restore(); });
    ctx.restore(); }
  vstamp('🗳️ YOU DECIDE', 540, 300, t, T.so - .2, T.how - .3, 72, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('👇 VOTE IN THE POLL!', 540, 1150, t, T.vote - .2, VDUR, 70, '#ffffff', -.02, 'rgba(255,46,99,.95)');
}
function endCards(t) {
  if (t >= T.follow - .2) { const kk = eBack(vprog(t, T.follow - .2, T.follow + .1)); ctx.save(); ctx.translate(540, 1720); ctx.scale(kk, kk);
    const g = ctx.createLinearGradient(-470, 0, 470, 0); g.addColorStop(0, '#ff2e63'); g.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -95, 940, 190, 40); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt('…and your vote counts 🗳️', 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}
