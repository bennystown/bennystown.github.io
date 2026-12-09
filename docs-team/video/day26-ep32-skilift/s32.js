/* FOLGE 32 — poll result: real ski lift + first ride + house of the day (Wed 9.12. evening) */
/* ---------- chairlift (side view on the race hill) ---------- */
const LX0 = 935, LX1 = 190;   // bottom station (right, at the foot) -> top station (left, summit)
function liftH(x) { const f = (LX0 - x) / (LX0 - LX1); return lerp(95, 165, Math.min(1, Math.min(f, 1 - f) * 5)); }
function cableY(x) { return hillY(x) - liftH(x); }
function liftAt(f) { const x = lerp(LX0, LX1, f); return [x, cableY(x)]; }
function station(x, y, s, sign) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly(ctx, [[-80, 0], [80, 0], [80, -95], [-80, -95]], '#c96a3a', O_, 5); poly(ctx, [[-98, -95], [98, -95], [70, -140], [-70, -140]], '#f4f8ff', O_, 5);
  rrect(ctx, -50, -78, 100, 46, 10); ctx.fillStyle = '#cfe3ff'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke();
  if (sign) { rrect(ctx, -95, -205, 190, 52, 14); ctx.fillStyle = '#e43b4f'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); txt('🚡 SKI LIFT', 0, -178, 34, '#fff', 'center', 'middle'); }
  ctx.restore(); }
function tower(x, k) { const y0 = hillY(x), y1 = cableY(x); ctx.save(); ctx.globalAlpha = k; line(ctx, x, y0 + 8, x, y1, O_, 16); line(ctx, x, y0 + 8, x, y1, '#8a93a6', 8); line(ctx, x - 40, y1, x + 40, y1, O_, 12); line(ctx, x - 40, y1, x + 40, y1, '#b8c0d0', 6); ctx.restore(); }
function chairAt(x, y, who, t) { // hanging chair; who: null | 'benny' | neighbour colour
  line(ctx, x, y, x, y + 100, O_, 5);
  if (who === 'benny') { benny(x - 4, y + 150, .46, { mood: 'happy', look: [-1, -.2], talk: talkAt(t), pose: 'sit' }); drawKitten(x - 4, y + 40, .36, { t, look: [-1, 0], face: 1 }); }
  else if (who) neighbor(x, y + 138, .36, who, t, x * .01, true);
  rrect(ctx, x - 42, y + 96, 84, 14, 5); ctx.fillStyle = '#3b3f4f'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 3; ctx.stroke(); line(ctx, x + 38, y + 100, x + 38, y + 66, O_, 4); }
function liftScene(t, build, rideP, bennyOn) {
  raceBg(t); snowfall(t, 30, 'rgba(255,255,255,.85)', .4);
  const TW = [330, 480, 630, 780], b = k => ss(vprog(t, build + k * .3, build + k * .3 + .35));
  // stations
  if (t > build - .2) { const k = eBack(vprog(t, build - .2, build + .15)); ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.4); station(LX0, hillY(LX0) + 10, .95 * k, true); ctx.restore(); }
  TW.forEach((x, i) => { if (t > build + (i + 1) * .3) tower(x, b(i + 1)); });
  if (t > build + 1.5) { const k = eBack(vprog(t, build + 1.5, build + 1.85)); ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.4); station(LX1, hillY(LX1) + 10, .75 * k, false); ctx.restore(); }
  // cable draws from the bottom to the top
  const cp = ss(vprog(t, build + 1.6, build + 2.6)); if (cp > 0) { ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.beginPath(); for (let k = 0; k <= 60 * cp; k++) { const [x, y] = liftAt(k / 60); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  // chairs (appear once the cable is up); they all move together with Benny's chair
  const ca = ss(vprog(t, build + 2.5, build + 3.0)); if (ca > 0) { ctx.save(); ctx.globalAlpha = ca; const cols = ['#e67e22', '#2980b9', '#16a085', '#8e44ad'];
    for (let q = 0; q < 6; q++) { const f = (q / 6 + rideP) % 1; if (f < .03 || f > .97) continue; const [x, y] = liftAt(f); chairAt(x, y, q === 0 ? (bennyOn ? 'benny' : null) : (q % 2 ? cols[q % 4] : cols[(q + 1) % 4]), t); }
    ctx.restore(); }
}
/* ---------- S1 poll result ---------- */
function sceneResult(t) {
  bgSnow(t, { seed: 4, n: 40 });
  benny(540, FEET + 80, 1.05, { mood: 'happy', look: [0, -.4], talk: talkAt(t), armsUp: t > T.eighty + .4 });
  const k = eBack(vprog(t, .1, .5)); ctx.save(); ctx.translate(540, 760); ctx.scale(k, k);
  panel(-460, -280, 920, 560, 40, 'rgba(10,12,26,.95)', 'rgba(255,255,255,.25)', 3); otxt('🗳️ HOW DO WE GET UP?', 0, -220, 50, '#ffd23f', 7);
  const g = ss(vprog(t, .6, T.eighty));
  [['🚡', 'Real ski lift', 85], ['🪢', 'Rope tow', 15], ['🛻', 'Snowmobile taxi', 0], ['🚶', 'Keep walking', 0]].forEach(([e, s, p], i) => {
    const y = -110 + i * 100, win = i === 0 && t > T.eighty - .1; ctx.save(); ctx.translate(0, y); if (win) { const pk = 1 + .05 * eBack(vprog(t, T.eighty - .1, T.eighty + .2)); ctx.scale(pk, pk); }
    rrect(ctx, -420, -40, 840, 80, 26); ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fill(); if (p * g > 0) { rrect(ctx, -420, -40, 840 * p / 100 * g, 80, 26); ctx.fillStyle = win ? 'rgba(70,224,138,.55)' : 'rgba(255,255,255,.22)'; ctx.fill(); }
    if (win) { rrect(ctx, -420, -40, 840, 80, 26); ctx.strokeStyle = '#46e08a'; ctx.lineWidth = 5; ctx.stroke(); }
    emoji(ctx, e, -370, 2, 46); txt(s, -320, 2, 40, '#fff', 'left', 'middle'); txt(Math.round(p * g) + '%', 390, 2, 42, win ? '#46e08a' : '#fff', 'right', 'middle'); ctx.restore(); });
  ctx.restore();
  vstamp('🗳️ YOU VOTED!', 540, 300, t, .1, T.eighty - .2, 74, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('🚡 85% — REAL SKI LIFT!', 540, 300, t, T.eighty - .2, T.ninety - .3, 64, '#46e08a', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S2 pay ---------- */
function sceneBank(t) {
  bgSnow(t, { seed: 6, n: 40 });
  const p = ss(vprog(t, T.ninety + .2, T.ninety + 1.4)), c = Math.round(lerp(37210, 28210, p));
  bankPanel(c, 1, Math.sin(Math.PI * p) * .6, p > .02 ? '−€90.00 → 🚡 SKI LIFT' : '');
  benny(540, FEET + 80, 1.1, { mood: 'happy', look: [0, -.4], talk: talkAt(t) });
  const k = eBack(vprog(t, T.ninety + .5, T.ninety + .9)); if (t > T.ninety + .5) { ctx.save(); ctx.translate(540, 800); ctx.scale(k, k); circle(ctx, 0, 0, 170, 'rgba(255,255,255,.85)', O_, 8); emoji(ctx, '🚡', 0, 10, 200); ctx.restore(); }
}
/* ---------- S3 build + first ride + sled down ---------- */
function sceneLift(t) {
  const rp = ss(vprog(t, T.mittens - .2, T.down - .3)) * (5 / 6), on = t < T.down - .1;
  liftScene(t, T.here, rp, on);
  // Benny sleds down from the top station after the ride
  if (t >= T.down - .1) { const d = ss(vprog(t, T.down, T.down + 2.2)), x = lerp(LX1 + 40, 900, Math.pow(d, 1.3)), y = hillY(x), a = hillA(x), mv = d > 0 && d < 1;
    if (mv) for (let q = 0; q < 9; q++) { const ph = (t * 3.2 + q / 9) % 1, bx = x - Math.cos(a) * (90 + ph * 110), by = y - Math.sin(a) * (90 + ph * 110) - ph * 40; ctx.save(); ctx.globalAlpha = (1 - ph) * .85; circle(ctx, bx + Math.sin(q * 3) * 10, by, 8 + ph * 14, '#ffffff', '#cfdcf0', 2); ctx.restore(); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); sledSide(0, -8, .9, 0, '#d8343a'); benny(-10, -26, .68, { mood: 'happy', look: [1, -.2], talk: talkAt(t), pose: 'sit' }); drawKitten(-14, -26 - 205, .36, { t, look: [1, 0], face: 1 }); ctx.restore(); }
  vstamp('🚡 HERE IT IS!', 540, 300, t, T.here - .2, T.mittens - .3, 74, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('🐱 FIRST RIDE: MITTENS', 540, 300, t, T.mittens - .3, T.first - .2, 60, '#8fd3ff', .02, 'rgba(10,12,26,.92)');
  vstamp('🙌 NOBODY WALKS UP', 540, 300, t, T.first - .2, T.up - .2, 64, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('⬆️ UP: 1 MINUTE', 540, 300, t, T.up - .2, T.down - .2, 68, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp('⬇️ DOWN: 9 SECONDS', 540, 300, t, T.down - .2, T.hod - .3, 68, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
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
    vstamp('📅 SINCE DAY 3 · 🌷🏡💡', 540, 300, t, T.since - .2, T.want - .3, 58, '#ffffff', .02, 'rgba(10,12,26,.92)');
    vstamp('🏆 WANT TO BE NEXT?', 540, 300, t, T.want - .3, T.follow - .2, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  });
}
function endCards(t) {
  if (t >= T.follow - .2) { const kk = eBack(vprog(t, T.follow - .2, T.follow + .1)); ctx.save(); ctx.translate(540, 1720); ctx.scale(kk, kk);
    const g = ctx.createLinearGradient(-470, 0, 470, 0); g.addColorStop(0, '#ff2e63'); g.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -95, 940, 190, 40); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt('…and a free lift ride 🚡', 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}
