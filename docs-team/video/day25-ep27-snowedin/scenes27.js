/* ======================= FOLGE 27 — snowed in comeback + doors 4-8 + one-sled poll (Tue 8.12.) ======================= */
const GROUND = 1250, FEET = 1440;
function bgSnow(t, o) {
  o = o || {}; const d = o.dusk || 0;
  sky(mixc('#a9c4e2', '#121a3a', d), mixc('#eaf1f8', '#3a3f6a', d), GROUND);
  if (d > .6) for (let k = 0; k < 40; k++) circle(ctx, rnd(k + 2) * 1080, rnd(k + 7) * 900, 2.5, `rgba(255,255,255,${.7 * (d - .6) / .4})`);
  forest(GROUND - 20, mixc('#4d6f63', '#16261f', d), true, o.seed || 3);
  snowGround(GROUND, mixc('#f4f7fb', '#9aa3c0', d)); if (o.n !== 0) snowfall(t, o.n || 50, 'rgba(255,255,255,.85)', o.sp || .4);
}
function mapAt(t, x, y, z, hash) { camXY(x, y, z); setHash((hash || 'hour=13&weather=clear') + '&advday=1'); S.T = 500 + t; draw(); OC.drawImage(cv, 0, 0, 1080, 1920); }
const XC = ['#ff4d4d', '#ffd23f', '#46e08a', '#4da3ff', '#ff8fd0'];
function bulbs(x0, y0, x1, y1, n, t, sag, r) { ctx.save(); ctx.strokeStyle = '#1b1728'; ctx.lineWidth = 3; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke();
  for (let q = 0; q <= n; q++) { const u = q / n, x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1 + r * .8, on = .6 + .4 * Math.sin(t * 4 + q * 1.7);
    ctx.globalAlpha = .35 * on; circle(ctx, x, y, r * 2.4, XC[q % 5]); ctx.globalAlpha = 1; circle(ctx, x, y, r, XC[q % 5], '#1b1728', 2); } ctx.restore(); }
/* advent box with door 1 able to swing open (k 0..1) */
function adventBox(x, y, s, k, glow, n, gift) { n = n || 1; gift = gift || '⛄'; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 6, 170, 20, 'rgba(0,0,0,.25)');
  rrect(ctx, -160, -300, 320, 300, 18); ctx.fillStyle = '#c0392b'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 24; i++) { const c = i % 6, r = Math.floor(i / 6), dx = -138 + c * 46, dy = -280 + r * 66;
    if (i < n - 1) { rrect(ctx, dx, dy, 40, 56, 6); ctx.fillStyle = '#7a1f17'; ctx.fill(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2.5; ctx.stroke(); emoji(ctx, ['⛄','🍪','🛷','🎶','🧦','🎅','❄️','☕'][i], dx + 20, dy + 30, 24); continue; }
    if (i === n - 1 && k > 0) { rrect(ctx, dx, dy, 40, 56, 6); ctx.fillStyle = '#fff3c4'; ctx.fill(); if (glow) { ctx.save(); ctx.globalAlpha = glow; circle(ctx, dx + 20, dy + 28, 60, 'rgba(255,230,140,.55)'); ctx.restore(); } emoji(ctx, gift, dx + 20, dy + 30, 30);
      const w = 40 * Math.cos(k * Math.PI * .85); rrect(ctx, dx + (w < 0 ? w : 0), dy, Math.max(3, Math.abs(w)), 56, 6); ctx.fillStyle = w < 0 ? '#a93226' : '#e74c3c'; ctx.fill(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2.5; ctx.stroke(); continue; }
    rrect(ctx, dx, dy, 40, 56, 6); ctx.fillStyle = '#e74c3c'; ctx.fill(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2.5; ctx.stroke(); txt(String(i + 1), dx + 20, dy + 30, 20, '#ffe9b0', 'center', 'middle'); }
  rrect(ctx, -170, -320, 340, 30, 10); ctx.fillStyle = '#2e8b57'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
/* big snowman; shiver 0..1 */
function bigSnowman(x, y, s, t, shiver) { const jx = shiver ? Math.sin(t * 55) * 5 * shiver : 0; ctx.save(); ctx.translate(x + jx, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ellipse(ctx, 0, 8, 170, 26, 'rgba(0,0,0,.18)');
  circle(ctx, 0, -110, 120, '#ffffff', '#9aa6c0', 6); circle(ctx, 0, -300, 90, '#ffffff', '#9aa6c0', 6); circle(ctx, 0, -450, 70, '#ffffff', '#9aa6c0', 6);
  for (const sd of [-1, 1]) { line(ctx, sd * 80, -310, sd * 190, shiver ? -250 : -400, '#6b4a2b', 10); line(ctx, sd * 165, shiver ? -262 : -380, sd * 200, shiver ? -235 : -405, '#6b4a2b', 7); }
  rrect(ctx, -55, -585, 110, 80, 8); ctx.fillStyle = '#1b1728'; ctx.fill(); rrect(ctx, -80, -515, 160, 20, 6); ctx.fill(); rrect(ctx, -55, -540, 110, 14, 0); ctx.fillStyle = '#d63031'; ctx.fill();
  poly(ctx, [[0, -455], [80, -440], [0, -430]], '#ff8a3d', O_, 3);
  for (const sd of [-1, 1]) circle(ctx, sd * 26, -475, 9, '#1b1728');
  if (shiver) { ctx.save(); ctx.strokeStyle = '#1b1728'; ctx.lineWidth = 6; ctx.beginPath(); for (let q = 0; q <= 8; q++) { const xx = -36 + q * 9, yy = -410 + (q % 2 ? -7 : 7); q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore();
    ellipse(ctx, -40, -445, 14, 8, 'rgba(120,170,255,.6)'); ellipse(ctx, 40, -445, 14, 8, 'rgba(120,170,255,.6)'); }
  else { ctx.save(); ctx.strokeStyle = '#1b1728'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -435, 30, .2 * Math.PI, .8 * Math.PI); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = '#d63031'; rrect(ctx, -85, -385, 170, 34, 14); ctx.fill(); rrect(ctx, 30, -370, 36, 110, 12); ctx.fill();
  for (const yy of [-320, -270, -220]) circle(ctx, 0, yy, 10, '#1b1728');
  ctx.restore(); }
/* a bundled-up neighbor, shivering */
function neighbor(x, y, s, col, t, ph, warm, dir) { const jx = warm ? 0 : Math.sin(t * 50 + ph) * 3; ctx.save(); ctx.translate(x + jx, y); ctx.scale(s, s);
  ellipse(ctx, 0, 4, 60, 12, 'rgba(0,0,0,.2)'); rrect(ctx, -50, -190, 100, 190, 44); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke();
  circle(ctx, 0, -230, 50, '#f2c9a0', O_, 5); rrect(ctx, -56, -196, 112, 30, 12); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -240, 52, Math.PI, 0); ctx.fillStyle = '#4da3ff'; ctx.fill(); ctx.stroke(); circle(ctx, 0, -296, 14, '#fff', O_, 3);
  if (warm) { for (const sd of [-1, 1]) circle(ctx, sd * 16, -232, 5, '#1b1728'); ctx.save(); ctx.strokeStyle = '#1b1728'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -214, 12, .15 * Math.PI, .85 * Math.PI); ctx.stroke(); ctx.restore(); circle(ctx, -28, -214, 8, 'rgba(255,120,120,.45)'); circle(ctx, 28, -214, 8, 'rgba(255,120,120,.45)');
    const d = dir || 1, wv = Math.sin(t * 3 + ph) * 4; line(ctx, d * 30, -130, d * 105, -150 + wv, col, 20); circle(ctx, d * 110, -150 + wv, 14, '#f2c9a0', O_, 3); }
  else { for (const sd of [-1, 1]) line(ctx, sd * 16 - 6, -232, sd * 16 + 6, -226, '#1b1728', 5);
  ctx.save(); ctx.strokeStyle = '#1b1728'; ctx.lineWidth = 4; ctx.beginPath(); for (let q = 0; q <= 6; q++) { const xx = -18 + q * 6, yy = -205 + (q % 2 ? -4 : 4); q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
function thermo(x, y, s, k) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -40, -420, 80, 440, 40); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  circle(ctx, 0, 0, 60, '#4da3ff', O_, 6); const h = lerp(300, 60, k); rrect(ctx, -18, -h, 36, h, 18); ctx.fillStyle = '#4da3ff'; ctx.fill();
  for (let q = 0; q < 8; q++) line(ctx, 20, -380 + q * 44, 40, -380 + q * 44, O_, 4); ctx.restore(); }
function bigHill(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-620, 40); ctx.quadraticCurveTo(-300, 20, -160, -380); ctx.quadraticCurveTo(-60, -470, 60, -380); ctx.quadraticCurveTo(260, -60, 620, 40); ctx.closePath();
  const g = ctx.createLinearGradient(0, -460, 0, 40); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#cfdcf0'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 7; ctx.stroke();
  ctx.strokeStyle = 'rgba(120,150,200,.6)'; ctx.lineWidth = 6; for (const o of [-14, 14]) { ctx.beginPath(); ctx.moveTo(-50 + o, -420); ctx.quadraticCurveTo(120 + o, -180, 520 + o, 20); ctx.stroke(); }
  line(ctx, -50, -440, -50, -620, '#6b4a2b', 10); poly(ctx, [[-50, -620], [60, -590], [-50, -560]], '#ffd23f', O_, 5);
  ctx.restore(); }
function sledAt(k) { const u = k, x = lerp(-50, 520, u), y = -420 + 440 * (1 - Math.pow(1 - u, 1.6)); return [x, y]; }
function sled(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); rrect(ctx, -80, -24, 160, 34, 12); ctx.fillStyle = '#e74c3c'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  ctx.strokeStyle = '#1b1728'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-90, 26); ctx.lineTo(80, 26); ctx.quadraticCurveTo(110, 26, 105, 0); ctx.stroke(); ctx.restore(); }

function snowMound(x, y, s, t, k) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  const h = 520 * k; rrect(ctx, -40, -h - 160, 60, 140, 6); ctx.fillStyle = '#8a8f98'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  for (let q = 0; q < 4; q++) { const p = (t * .5 + q / 4) % 1; ctx.globalAlpha = (1 - p) * .7; circle(ctx, -10 + Math.sin(p * 5 + q) * 20, -h - 180 - p * 220, 26 + p * 30, '#e8ecf2'); ctx.globalAlpha = 1; }
  ctx.beginPath(); ctx.moveTo(-560, 40); ctx.bezierCurveTo(-520, -h * .9, -250, -h * 1.05, 0, -h); ctx.bezierCurveTo(250, -h * 1.05, 520, -h * .9, 560, 40); ctx.closePath();
  const g = ctx.createLinearGradient(0, -h, 0, 40); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#cfdcf0'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 7; ctx.stroke();
  ctx.restore(); }
function shovel(x, y, s, t, ph) { const a = Math.sin(t * 7 + ph) * .5; ctx.save(); ctx.translate(x, y); ctx.rotate(a - .6); ctx.scale(s, s); line(ctx, 0, 0, 0, -140, '#8a5a32', 10); rrect(ctx, -26, -10, 52, 46, 8); ctx.fillStyle = '#9aa6b8'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
/* ---------- S1 hook: snowed in ---------- */
function sceneHook(t) {
  bgSnow(t, { seed: 5, n: 140, sp: 1.6 });
  const z = lerp(1.15, 1.0, vprog(t, 0, 3)); ctx.save(); zoomAbout(540, 1100, z); snowMound(540, FEET + 40, 1.0, t, 1); ctx.restore();
  if (t < T.sorry - .2) { const k = eBack(vprog(t, 0, .3)); ctx.save(); ctx.translate(560, 980); ctx.scale(k, k); panel(-210, -80, 420, 160, 50, '#ffffff', O_, 6); txt('HELLO?! 😩', 0, 0, 64, '#1b1728', 'center', 'middle'); ctx.restore(); }
  vstamp('❄️ SNOWED IN FOR 4 DAYS', 540, 300, t, T.sorry - .2, T.roof - .3, 64, '#8fd3ff', -.02, 'rgba(10,12,26,.92)');
  vstamp('🏠 UP TO MY ROOF!', 540, 300, t, T.roof - .3, T.new0 - .2, 72, '#ffffff', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S2 for new viewers ---------- */
function sceneWhat(t) {
  const h = P.you, [hx, hy] = isoW(h.i, h.j), k = ss(vprog(t, T.new0 - .2, T.every + .5));
  mapAt(t, hx, hy - 30 * k, Math.exp(lerp(Math.log(.5), Math.log(2.4), k)), 'hour=12.5&weather=clear');
  withCtx(OC, () => {
    if (t > T.name - .2) { const [sx, sy] = uvS(h.i, h.j), kk = eBack(vprog(t, T.name - .2, T.name + .1)); ctx.save(); ctx.translate(sx, sy - 125 * cam.z); ctx.scale(2.6 * kk, 2.6 * kk); tag(0, 0, '@YOUR_NAME 🏠', '#ffd23f', 1); ctx.restore(); }
    vstamp("👋 I'M BENNY", 540, 300, t, T.new0, T.homeless + .9, 86, '#ffffff', -.02, 'rgba(10,12,26,.92)');
    vstamp('I WAS HOMELESS… SO I BUILT A TOWN', 540, 440, t, T.homeless - .1, T.every - .2, 46, '#ffd23f', .02, 'rgba(10,12,26,.92)');
    vstamp('🏠 FOLLOW = YOUR OWN HOUSE', 540, 300, t, T.every - .2, T.decide - .2, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('🗳️ YOU DECIDE WHAT I BUY', 540, 300, t, T.decide - .2, T.then - .3, 64, '#ffffff', .02, 'rgba(10,12,26,.92)');
  });
}


/* ---------- S3 neighbors dig Benny out ---------- */
function sceneDig(t) {
  bgSnow(t, { seed: 3, n: 40 });
  const k = 1 - .55 * ss(vprog(t, T.then, T.dug + .2)); snowMound(540, FEET + 40, 1.0, t, k);
  const cols = ['#e74c3c', '#2e8b57', '#8e44ad', '#e67e22'];
  [[130, 1, 0], [310, 1, 1], [770, -1, 2], [950, -1, 3]].forEach(([x, d, i]) => { neighbor(x, FEET + 70, .9, cols[i], t, i, true, d); shovel(x + d * 70, FEET - 60, .9, t, i * 1.3); });
  for (let q = 0; q < 14; q++) { const p = (t * 1.3 + rnd(q)) % 1; ctx.save(); ctx.globalAlpha = 1 - p; circle(ctx, 540 + (rnd(q + 2) - .5) * 700, 1200 - Math.sin(p * Math.PI) * 300, 12, '#ffffff', '#cfdcf0', 2); ctx.restore(); }
  if (t > T.dug) { const kk = eBack(vprog(t, T.dug, T.dug + .35)); ctx.save(); ctx.translate(540, FEET - 120 + 200 * (1 - kk)); benny(0, 0, 1.15 * kk, { mood: 'happy', look: [0, -.3], talk: talkAt(t), armsUp: true }); ctx.restore();
    for (let s = 0; s < 10; s++) { const ph = (t * .8 + rnd(s)) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); emoji(ctx, '❤️', 200 + rnd(s + 3) * 680, 700 + rnd(s + 9) * 300 - ph * 60, 46); ctx.restore(); } }
  vstamp('🫡 MY NEIGHBORS DUG ME OUT', 540, 300, t, T.then - .2, T.thanks - .2, 56, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('THANK YOU GUYS! 🙏', 540, 300, t, T.thanks - .2, T.missed - .3, 70, '#ffd23f', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S4 five doors at once ---------- */
const DOORS = [['d4', '🎶', 'CHRISTMAS MUSIC'], ['d5', '🧦', 'STOCKINGS FOR EVERY HOUSE'], ['d6', '🎅', 'ST. NICHOLAS CAME BY'], ['d7', '❄️', 'AN ICE SCULPTURE'], ['d8', '☕', 'HOT DRINKS STAND']];
function sceneDoors(t) {
  bgSnow(t, { seed: 2, n: 40 });
  let cur = -1; DOORS.forEach((d, i) => { if (t >= T[d[0]] - .2) cur = i; });
  if (cur < 0) { adventBox(560, FEET + 40, 2.3, 0, 0, 4, '🎶'); benny(200, FEET + 60, 1.1, { mood: 'happy', look: [1, -.4], talk: talkAt(t), armsUp: t > T.openall });
    vstamp('😬 I MISSED 5 DOORS', 540, 300, t, T.missed - .2, T.openall - .2, 70, '#ffffff', -.02, 'rgba(10,12,26,.92)');
    vstamp("LET'S OPEN THEM ALL! 🎄", 540, 300, t, T.openall - .2, T.d4 - .2, 64, '#ffd23f', .02, 'rgba(10,12,26,.92)'); return; }
  const [key, em, lab] = DOORS[cur], a = T[key], k = ss(vprog(t, a, a + .5)), nx = cur + 1 < DOORS.length ? T[DOORS[cur + 1][0]] - .2 : T.look - .3;
  adventBox(440, FEET + 40, 1.3, k, k, cur + 4, em); benny(125, FEET + 60, .85, { mood: 'happy', look: [1, -.4], talk: talkAt(t), armsUp: true });
  const pk = eBack(vprog(t, a + .25, a + .55)); ctx.save(); ctx.translate(820, 880); ctx.scale(pk, pk); circle(ctx, 0, 0, 170, 'rgba(255,255,255,.85)', O_, 8); emoji(ctx, em, 0, 8, 210); ctx.restore();
  txt('DOOR ' + (cur + 4), 820, 650, 60, '#1b1728', 'center', 'middle');
  vstamp(em + ' ' + lab, 540, 300, t, a - .1, nx, lab.length > 18 ? 52 : 64, '#ffd23f', (cur % 2 ? .02 : -.02), 'rgba(10,12,26,.92)');
  if (cur === 4) vstamp('☕ COCOA FANS, YOU WON!', 540, 440, t, T.cocoa - .1, T.look - .3, 54, '#ffffff', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S4 map: snowman on the plaza → new neighbors ---------- */
function sceneTown(t) {
  const a = T.look - .3, b = T.look - .3, c = P.newC;
  if (t < b) { const [sx, sy] = isoW(2.35, 3.75), k = ss(vprog(t, a, b));
    mapAt(t, sx, sy - 20, Math.exp(lerp(Math.log(3.2), Math.log(1.8), k)), 'hour=12.5&weather=snow&advday=8');
    withCtx(OC, () => vstamp('⛄ FOR THE WHOLE TOWN!', 540, 300, t, a, b, 70, '#ffd23f', -.02, 'rgba(10,12,26,.92)'));
    return; }
  const k = ss(vprog(t, b, T.problem - .3));
  mapAt(t, lerp(c[0] - 40, c[0] + 40, k), lerp(c[1] - 20, c[1] + 20, k), Math.exp(lerp(Math.log(2.2), Math.log(1.6), k)), 'hour=12.5&weather=snow&advday=8');
  withCtx(OC, () => {
    P.newH.forEach((h, q) => { const tq = b + .3 + q * .1; if (t < tq) return; const [x, y] = uvS(h.i, h.j); if (x < 60 || x > 1020 || y < 220 || y > 1480) return;
      const kk = eBack(vprog(t, tq, tq + .25)); ctx.save(); ctx.translate(x, y - 85 * cam.z); ctx.scale(1.8 * kk, 1.8 * kk); tag(0, 0, '@' + trunc(h.name, 14), q % 3 ? '#ffffff' : '#ffd23f', 1); ctx.restore(); });
    vstamp('🏠 ' + (P.nNew ? P.nNew + ' ' : '') + 'NEW NEIGHBORS!', 540, 300, t, b + .1, T.could - .2, 66, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('THIS COULD BE YOUR HOUSE 👀', 540, 300, t, T.could - .2, T.problem - .3, 58, '#ffffff', .02, 'rgba(10,12,26,.92)');
    vstamp('👉 FOLLOW = I BUILD IT', 540, 440, t, T.justf - .1, T.problem - .3, 56, '#ff8fa3', -.02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S5 problem: one sled, huge line ---------- */
function sceneLine(t) {
  bgSnow(t, { seed: 7, n: 40 });
  if (t < T.onesled - .3) { bigHill(700, FEET + 60, .8); const cols = ['#e74c3c', '#2e8b57', '#8e44ad', '#e67e22', '#2980b9'];
    for (let q = 0; q < 5; q++) neighbor(120 + q * 95, FEET + 70, .8, cols[q], t, q, true, 1);
    vstamp('⚠️ ONE PROBLEM…', 540, 300, t, T.problem - .2, T.everyone - .3, 76, '#ff4d6d', -.02, 'rgba(10,12,26,.92)');
    vstamp('EVERYONE WANTS TO SLED 🛷', 540, 300, t, T.everyone - .3, T.onesled - .3, 58, '#ffffff', .02, 'rgba(10,12,26,.92)'); return; }
  if (t < T.onesled + .9) { const k = eBack(vprog(t, T.onesled - .3, T.onesled + .1)); ctx.save(); ctx.translate(540, 1150); ctx.scale(k, k); sled(0, 0, 2.6, 0); ctx.restore();
    otxt('×1', 820, 950, 200, '#ffd23f', 16, '#2a0a00'); benny(220, FEET + 60, 1.1, { mood: 'sad', look: [1, -.3], talk: talkAt(t) });
    vstamp('ONLY ONE SLED 😩', 540, 300, t, T.onesled - .3, T.onesled + .9, 76, '#ff4d6d', -.02, 'rgba(10,12,26,.92)'); return; }
  const off = (t - T.onesled) * 140, cols = ['#e74c3c', '#2e8b57', '#8e44ad', '#e67e22', '#2980b9', '#16a085', '#c0392b', '#d35400'];
  for (let q = 0; q < 16; q++) { const x = 1150 - q * 110 + off % 110 + (off > 0 ? 0 : 0), s = .75; neighbor(x - Math.floor(off / 110) * 0, FEET + 70 - (q % 2) * 20, s, cols[q % 8], t, q, false); }
  panel(640, 900, 380, 150, 26, '#ffffff', O_, 6); txt('WAIT TIME', 830, 945, 38, '#1b1728', 'center', 'middle'); txt('3 HOURS ⏳', 830, 1005, 50, '#e74c3c', 'center', 'middle');
  vstamp('THE LINE IS ENDLESS 😭', 540, 300, t, T.onesled + .9, T.bank - .3, 62, '#ffffff', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S6 bank + the poll ---------- */
function scenePoll(t) {
  bgSnow(t, { seed: 8, n: 50 });
  benny(540, FEET + 60, 1.2, { mood: 'happy', look: [0, -.3], talk: talkAt(t), armsUp: vin(t, T.vote - .1, T.vote + 1.2) });
  bankPanel(P.bank, vprog(t, T.bank - .3, T.bank), vin(t, T.bank, T.bank + .4) ? 1 : 0, '');
  if (t > T.decide2 - .3) { const k = eBack(vprog(t, T.decide2 - .3, T.decide2 + .1)); ctx.save(); ctx.translate(540, 770); ctx.scale(k, k);
    panel(-460, -230, 920, 470, 40, 'rgba(10,12,26,.95)', 'rgba(255,255,255,.25)', 3); otxt('🗳️ YOU DECIDE', 0, -170, 56, '#ffd23f', 7);
    [['🛷', 'Sleds for everyone', '€40', T.sleds], ['🚡', 'A tiny ski lift', '€90', T.lift], ['🏂', 'Snowboard park', '€70', T.board]].forEach(([e, s, p, tt], i) => {
      const y = -70 + i * 100, on = t > tt - .2, hi = vin(t, tt - .2, tt + 1.0), kk = eBack(vprog(t, tt - .2, tt + .1)); if (!on) return;
      ctx.save(); ctx.translate(0, y); ctx.scale(hi ? 1.06 : kk, hi ? 1.06 : kk); rrect(ctx, -420, -40, 840, 80, 26); ctx.fillStyle = hi ? 'rgba(255,210,63,.3)' : 'rgba(255,255,255,.1)'; ctx.fill();
      emoji(ctx, e, -370, 2, 46); txt(s, -320, 2, 42, '#fff', 'left', 'middle'); txt(p, 390, 2, 42, '#46e08a', 'right', 'middle'); ctx.restore(); });
    ctx.restore(); }
  vstamp('👇 VOTE IN THE POLL!', 540, 1110, t, T.vote - .2, T.follow - .2, 70, '#ffffff', -.02, 'rgba(255,46,99,.95)');
}

/* ---------- S7 bank + poll ---------- */
function scenePoll(t) {
  bgSnow(t, { seed: 8, n: 50 });
  benny(540, FEET + 60, 1.2, { mood: 'happy', look: [0, -.3], talk: talkAt(t), armsUp: vin(t, T.vote - .1, T.vote + 1.2) });
  bankPanel(P.bank, vprog(t, T.bank - .3, T.bank), vin(t, T.bank, T.bank + .4) ? 1 : 0, '');
  if (t > T.decide2 - .3) { const k = eBack(vprog(t, T.decide2 - .3, T.decide2 + .1)); ctx.save(); ctx.translate(540, 770); ctx.scale(k, k);
    panel(-460, -230, 920, 470, 40, 'rgba(10,12,26,.95)', 'rgba(255,255,255,.25)', 3); otxt('🗳️ YOU DECIDE', 0, -170, 56, '#ffd23f', 7);
    [['🛷', 'Sleds for everyone', '€40', T.sleds], ['🚡', 'A tiny ski lift', '€90', T.lift], ['🏂', 'Snowboard park', '€70', T.board]].forEach(([e, s, p, tt], i) => {
      const y = -70 + i * 100, on = t > tt - .2, hi = vin(t, tt - .2, tt + 1.0), kk = eBack(vprog(t, tt - .2, tt + .1)); if (!on) return;
      ctx.save(); ctx.translate(0, y); ctx.scale(hi ? 1.06 : kk, hi ? 1.06 : kk); rrect(ctx, -420, -40, 840, 80, 26); ctx.fillStyle = hi ? 'rgba(255,210,63,.3)' : 'rgba(255,255,255,.1)'; ctx.fill();
      emoji(ctx, e, -370, 2, 46); txt(s, -320, 2, 42, '#fff', 'left', 'middle'); txt(p, 390, 2, 42, '#46e08a', 'right', 'middle'); ctx.restore(); });
    ctx.restore(); }
  vstamp('👇 VOTE IN THE POLL!', 540, 1110, t, T.vote - .2, T.follow - .2, 70, '#ffffff', -.02, 'rgba(255,46,99,.95)');
}
function endCards(t) {
  if (t >= T.follow - .2) { const kk = eBack(vprog(t, T.follow - .2, T.follow + .1)); ctx.save(); ctx.translate(540, 1720); ctx.scale(kk, kk);
    const g = ctx.createLinearGradient(-470, 0, 470, 0); g.addColorStop(0, '#ff2e63'); g.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -95, 940, 190, 40); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt('before door 9 opens 🎄', 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}
