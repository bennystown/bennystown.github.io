/* ======================= FOLGE 25 — fire pit wins + door 2 cookies (Wed 2.12.) ======================= */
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
    if (i < n - 1) { rrect(ctx, dx, dy, 40, 56, 6); ctx.fillStyle = '#7a1f17'; ctx.fill(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2.5; ctx.stroke(); emoji(ctx, ['⛄','🍪','🛷'][i], dx + 20, dy + 30, 24); continue; }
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

function bigFire(x, y, s, t, k) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (k > 0) { ctx.save(); ctx.globalAlpha = .6 * k; const g = ctx.createRadialGradient(0, -80, 10, 0, -80, 420); g.addColorStop(0, 'rgba(255,190,80,.9)'); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 1000, 700); ctx.restore(); }
  ellipse(ctx, 0, 0, 170, 60, '#3a332d');
  const st = []; for (let q = 0; q < 16; q++) { const a = q / 16 * 6.2832; st.push([Math.cos(a) * 170, Math.sin(a) * 60]); }
  for (const [sx, sy] of st) if (sy <= 0) ellipse(ctx, sx, sy, 34, 24, '#a59c8c', O_, 5);
  line(ctx, -90, 10, 90, -20, '#6b4a2b', 30); line(ctx, -90, -20, 90, 10, '#7a5532', 30);
  if (k > 0) for (const [c, w, h, ph] of [['#ff5a1a', 95, 260, 0], ['#ffa62e', 66, 190, 1.7], ['#fff1a0', 34, 110, 3.1]]) { const f = k * (1 + .12 * Math.sin(t * 9 + ph)), sw = Math.sin(t * 6 + ph) * 14;
    ctx.beginPath(); ctx.moveTo(-w, -5); ctx.quadraticCurveTo(-w * 1.05, -h * .55 * f, sw, -h * f); ctx.quadraticCurveTo(w * 1.05, -h * .55 * f, w, -5); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
  if (k > 0) for (let q = 0; q < 10; q++) { const p = (t * .6 + q * .1) % 1; ctx.globalAlpha = (1 - p) * k; circle(ctx, Math.sin(q * 2.3 + t * 2) * 60, -180 - p * 300, 7, '#ffd23f'); ctx.globalAlpha = 1; }
  for (const [sx, sy] of st) if (sy > 0) ellipse(ctx, sx, sy, 34, 24, '#b3aa9a', O_, 5);
  ctx.restore(); }
function tempTxt(t) { const k = vprog(t, T.minus, T.plus + .5), v = Math.round(lerp(-15, 5, ss(k))); return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '°C'; }
const D2P = () => { const C = W3.C2; return [C[0] + Math.cos(5.49) * 1.75, C[1] + Math.sin(5.49) * 1.75]; };
/* ---------- S1 hook: the result ---------- */
function sceneHook(t) {
  bgSnow(t, { seed: 5, dusk: .7, n: 50 });
  benny(540, FEET + 60, 1.25, { mood: 'happy', look: [0, -.4], talk: talkAt(t), armsUp: t > T.won });
  const k = eBack(vprog(t, .1, .5)); ctx.save(); ctx.translate(540, 820); ctx.scale(k, k);
  panel(-460, -250, 920, 470, 40, 'rgba(10,12,26,.95)', 'rgba(255,255,255,.25)', 3); otxt('🗳️ YOU VOTED', 0, -190, 56, '#ffd23f', 7);
  [['☕', 'Hot cocoa stand', 42], ['🔥', 'Fire pit square', 53], ['⛸️', 'Ice skating rink', 5]].forEach(([e, s, p], i) => { const y = -90 + i * 100, w = 840 * p / 100 * ss(vprog(t, .4, 1.6)), win = i === 1 && t > T.won;
    rrect(ctx, -420, y - 40, 840, 80, 26); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill(); rrect(ctx, -420, y - 40, Math.max(52, w), 80, 26); ctx.fillStyle = win ? 'rgba(255,140,40,.85)' : 'rgba(255,255,255,.22)'; ctx.fill();
    emoji(ctx, e, -370, y + 2, 46); txt(s, -320, y + 2, 42, '#fff', 'left', 'middle'); txt(p + '%', 390, y + 2, 42, win ? '#fff' : '#cfd3e0', 'right', 'middle'); });
  ctx.restore();
  vstamp('🔥 THE FIRE PIT WON!', 540, 300, t, T.won - .1, T.new0 - .2, 80, '#ffb02e', -.02, 'rgba(10,12,26,.92)');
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
    vstamp('🗳️ YOU DECIDE WHAT I BUY', 540, 300, t, T.decide - .2, T.yest - .3, 64, '#ffffff', .02, 'rgba(10,12,26,.92)');
  });
}

/* ---------- S3 yesterday freezing → buy ---------- */
function sceneBuy(t) {
  bgSnow(t, { seed: 6, dusk: .75, n: 120, sp: 1.4 }); ctx.save(); ctx.fillStyle = 'rgba(120,170,255,.16)'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
  if (t < T.sixty - .3) { bigSnowman(760, FEET + 40, 1.0, t, 1); benny(300, FEET + 60, 1.2, { mood: 'sad', look: [1, -.3], talk: talkAt(t) });
    vstamp('🥶 YESTERDAY: −15°C', 540, 300, t, T.yest - .2, T.sixty - .3, 72, '#8fd3ff', -.02, 'rgba(10,12,26,.92)'); return; }
  bigFire(700, FEET + 30, .9, t, 0); benny(300, FEET + 60, 1.2, { mood: 'happy', look: [1, -.3], talk: talkAt(t) });
  bankPanel(t < T.sixty + .6 ? 45370 : 39370, 1, vin(t, T.sixty + .6, T.sixty + 1) ? 1 : 0, ''); floatTxt('−€60 🔥', 540, 560, t, T.sixty + .6, '#ff4d6d', 70);
}
/* ---------- S4 map: one in every district ---------- */
function sceneDistricts(t) {
  const [u1, v1] = [3.8, 2.3], [u2, v2] = D2P(), [ax, ay] = isoW(u1, v1), [bx, by] = isoW(u2, v2), k = ss(vprog(t, T.everyd - .6, T.everyd + .6));
  const zz = k > 0 && k < 1 ? Math.exp(lerp(Math.log(1.7), Math.log(.18), Math.sin(k * Math.PI))) : 1.7;
  mapAt(t, lerp(ax, bx, k), lerp(ay, by, k) - 30, zz, 'hour=18.5&weather=clear&advday=2');
  withCtx(OC, () => {
    vstamp('🔥 OLD TOWN', 540, 300, t, T.notone - .2, T.everyd - .4, 70, '#ffb02e', -.02, 'rgba(10,12,26,.92)');
    vstamp('🔥 DISTRICT 2 TOO!', 540, 300, t, T.everyd + .4, T.nobody - .1, 70, '#ffb02e', .02, 'rgba(10,12,26,.92)');
    vstamp('NOBODY GETS LEFT OUT 🤝', 540, 300, t, T.nobody - .1, T.three - .3, 58, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S5 ignite + warm up ---------- */
function sceneFire(t) {
  const fk = ss(vprog(t, T.one + .2, T.one + .8)), wk = vprog(t, T.minus, T.plus + .6);
  bgSnow(t, { seed: 8, dusk: .8, n: lerp(90, 25, wk) });
  ctx.save(); ctx.fillStyle = `rgba(120,170,255,${.16 * (1 - wk)})`; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
  if (t < T.snowstop - .3) { bigFire(560, FEET - 10, 1.1, t, fk); benny(200, FEET + 60, 1.1, { mood: t > T.warm - .3 ? 'happy' : 'hope', look: [1, -.3], talk: talkAt(t), armsUp: vin(t, T.warm - .2, T.warm + 1.2) });
    for (const [w, a] of [['3', T.three], ['2', T.two], ['1', T.one]]) if (vin(t, a - .1, a + .9)) { const kk = eBack(vprog(t, a - .1, a + .15)); ctx.save(); ctx.translate(540, 650); ctx.scale(kk, kk); otxt(w, 0, 0, 300, '#ffd23f', 18, '#2a0a00'); ctx.restore(); }
    if (t > T.minus - .2) { thermo(900, FEET - 80, 1.0, 1 - ss(wk)); const kk = eBack(vprog(t, T.minus - .2, T.minus + .1)); ctx.save(); ctx.translate(540, 620); ctx.scale(kk, kk); otxt(tempTxt(t), 0, 0, 220, wk > .6 ? '#ffb02e' : '#8fd3ff', 18, '#06122a'); ctx.restore(); }
    vstamp("🔥 IT'S WARM!", 540, 300, t, T.warm - .2, T.minus - .2, 84, '#ffb02e', -.02, 'rgba(10,12,26,.92)');
    return; }
  bigFire(540, FEET + 120, .75, t, 1);
  if (t < T.neigh - .3) { bigSnowman(800, FEET + 20, 1.05, t, 0); benny(260, FEET + 60, 1.05, { mood: 'happy', look: [1, -.3], talk: talkAt(t) });
    vstamp('⛄ NO MORE SHIVERING', 540, 300, t, T.snowstop - .2, T.neigh - .3, 66, '#ffffff', .02, 'rgba(10,12,26,.92)'); return; }
  const cols = ['#e74c3c', '#2e8b57', '#8e44ad', '#e67e22'];
  [[150, 1.25, 1], [330, 1.35, 1], [760, 1.35, -1], [940, 1.25, -1]].forEach(([x, s, d], i) => neighbor(x, FEET + 40 + (i % 2) * 40, s, cols[i], t, i * 2, true, d));
  vstamp('🙌 EVERYONE WARMS UP', 540, 300, t, T.neigh - .2, T.door2 - .3, 64, '#ffb02e', -.02, 'rgba(10,12,26,.92)');
}
/* ---------- S6 door 2: cookies ---------- */
function sceneCookies(t) {
  bgSnow(t, { seed: 2, dusk: .6, n: 30 });
  if (t < T.cookies - .3) { adventBox(600, FEET + 40, 2.2, ss(vprog(t, T.door2 + .2, T.cookies - .4)), 1, 2, '🍪'); benny(200, FEET + 60, 1.05, { mood: 'hope', look: [1, -.4], talk: talkAt(t) });
    vstamp('🎄 DOOR #2', 540, 300, t, T.door2 - .2, T.cookies - .3, 80, '#ffffff', -.02, 'rgba(10,12,26,.92)'); return; }
  bigFire(540, FEET + 260, .6, t, 1);
  const pk = eBack(vprog(t, T.cookies - .3, T.cookies + .1)); ctx.save(); ctx.translate(540, 1050); ctx.scale(pk, pk);
  ellipse(ctx, 0, 30, 300, 70, 'rgba(0,0,0,.2)'); ellipse(ctx, 0, 0, 290, 110, '#ffffff', '#9aa6c0', 8); ellipse(ctx, 0, -6, 230, 80, '#f1f3f8');
  [[-120, -20], [0, -40], [120, -15], [-60, 30], [70, 30], [0, 0]].forEach(([cx, cy], i) => { ellipse(ctx, cx, cy - 10 * i % 3, 80, 40, '#d9a05b', '#7a4a1f', 6); for (let q = 0; q < 4; q++) circle(ctx, cx - 40 + q * 26, cy - 8 + (q % 2) * 14, 8, '#4a2a12'); });
  ctx.restore();
  benny(200, FEET + 60, 1.05, { mood: 'happy', look: [1, -.4], talk: talkAt(t), armsUp: true });
  for (let s = 0; s < 10; s++) { const ph = (t * .8 + rnd(s)) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); emoji(ctx, '🍪', 150 + rnd(s + 3) * 780, 600 + rnd(s + 9) * 300 - ph * 80, 50); ctx.restore(); }
  vstamp('🍪 COOKIES FOR EVERYONE!', 540, 300, t, T.cookies - .2, T.look - .3, 64, '#ffd23f', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S7 Mittens comes out ---------- */
function sceneMittens(t) {
  bgSnow(t, { seed: 4, dusk: .8, n: 15 });
  bigFire(380, FEET + 60, .8, t, 1);
  const k = ss(vprog(t, T.look + .2, T.mittens + .4)), kx = lerp(1150, 760, k), ky = FEET + 40;
  drawKitten(kx, ky, 1.6, { t, look: t > T.she ? [-1, -.2] : [-1, 0], face: -1 });
  if (t > T.she) { for (let q = 0; q < 3; q++) { const ph = (t * .5 + q / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); txt('z', 860 + q * 20, 1180 - ph * 140, 50 + q * 10, '#ffffff', 'center', 'middle'); ctx.restore(); } emoji(ctx, '❤️', 760 + Math.sin(t * 2) * 10, 1150, 60); }
  vstamp('🐱 MITTENS CAME OUT!', 540, 300, t, T.mittens - .3, T.she - .2, 70, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('THE WARMEST SPOT IN TOWN 🔥', 540, 300, t, T.she - .2, T.hod - .3, 54, '#ffb02e', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S8 house of the day ---------- */
function sceneHOD(t) {
  const h = P.hod, [hx, hy] = isoW(h.i, h.j), k = ss(vprog(t, T.hod - .3, T.pick));
  mapAt(t, hx, hy - 20, Math.exp(lerp(Math.log(.35), Math.log(2.6), k)), 'hour=18.5&weather=clear&advday=2');
  withCtx(OC, () => {
    if (t > T.pick - .2) { const [sx, sy] = uvS(h.i, h.j), kk = eBack(vprog(t, T.pick - .2, T.pick + .1)); ctx.save(); ctx.translate(sx, sy - 140 * cam.z); ctx.scale(2.8 * kk, 2.8 * kk); tag(0, 0, '@' + h.name + ' 🏆', '#ffd23f', 1); ctx.restore();
      for (let s = 0; s < 14; s++) { const ph = (t * .8 + rnd(s)) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); emoji(ctx, '✨', 150 + rnd(s + 3) * 780, 700 + rnd(s + 9) * 600 - ph * 60, 44); ctx.restore(); } }
    vstamp('🏠 HOUSE OF THE DAY', 540, 300, t, T.hod - .2, T.follow - .2, 72, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('🎲 RANDOM PICK', 540, 440, t, T.hod + 1.5, T.pick - .1, 52, '#ffffff', .02, 'rgba(10,12,26,.92)');
  });
}
function endCards(t) {
  if (t >= T.follow - .2) { const kk = eBack(vprog(t, T.follow - .2, T.follow + .1)); ctx.save(); ctx.translate(540, 1720); ctx.scale(kk, kk);
    const g = ctx.createLinearGradient(-470, 0, 470, 0); g.addColorStop(0, '#ff2e63'); g.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -95, 940, 190, 40); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt('right by the fire 🔥', 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}
