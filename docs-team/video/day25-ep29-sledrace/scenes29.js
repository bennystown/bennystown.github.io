/* ======================= FOLGE 29 — sleds for everyone + first race on the giant hill (Tue 8.12. evening) ======================= */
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
function bigHill(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-620, 40); ctx.quadraticCurveTo(-300, 20, -160, -380); ctx.quadraticCurveTo(-60, -470, 60, -380); ctx.quadraticCurveTo(260, -60, 620, 40); ctx.closePath();
  const g = ctx.createLinearGradient(0, -460, 0, 40); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#cfdcf0'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 7; ctx.stroke();
  ctx.strokeStyle = 'rgba(120,150,200,.6)'; ctx.lineWidth = 6; for (const o of [-14, 14]) { ctx.beginPath(); ctx.moveTo(-50 + o, -420); ctx.quadraticCurveTo(120 + o, -180, 520 + o, 20); ctx.stroke(); }
  line(ctx, -50, -440, -50, -620, '#6b4a2b', 10); poly(ctx, [[-50, -620], [60, -590], [-50, -560]], '#ffd23f', O_, 5);
  ctx.restore(); }

function mapAt2(t, u, v, z, hash) { const [x, y] = isoW(u, v); camXY(x, y, z); setHash(hash || 'hour=17&weather=snow&advday=8'); S.T = 500 + t; draw(); OC.drawImage(cv, 0, 0, 1080, 1920); }
/* a red wooden sled seen from the side; rot follows the slope */
function sledSide(x, y, s, rot, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.strokeStyle = O_; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-95, 8); ctx.lineTo(70, 8); ctx.bezierCurveTo(100, 8, 112, -6, 104, -24); ctx.stroke();
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 6; ctx.stroke();
  for (const sx of [-70, -10, 50]) line(ctx, sx, 6, sx + 4, -16, '#6b4a2b', 7);
  rrect(ctx, -100, -30, 190, 18, 6); ctx.fillStyle = col || '#d8343a'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke();
  for (const sx of [-60, 0, 60]) line(ctx, sx, -29, sx, -13, 'rgba(0,0,0,.18)', 3);
  ctx.restore(); }
/* the race hill: a long slope from top-left to bottom-right */
const HX0 = 110, HY0 = 700, HX1 = 1000, HY1 = 1290;
function hillY(x) { const u = clamp((x - HX0) / (HX1 - HX0), 0, 1); return HY0 + (HY1 - HY0) * (1 - Math.pow(1 - u, 1.7)); }
function hillA(x) { return Math.atan2(hillY(x + 4) - hillY(x - 4), 8); }
function raceBg(t) {
  sky('#a9c4e2', '#eaf1f8', 1300); for (let k = 0; k < 3; k++) { ctx.fillStyle = ['#dfe8f4', '#e9f0f8', '#f3f7fc'][k]; ctx.beginPath(); ctx.moveTo(0, 900 + k * 80); for (let x = 0; x <= 1080; x += 60) ctx.lineTo(x, 900 + k * 80 - 90 * Math.sin(x * .006 + k * 2) - 40 * Math.sin(x * .017 + k)); ctx.lineTo(1080, 1920); ctx.lineTo(0, 1920); ctx.fill(); }
  forest(1150, '#4d6f63', true, 9);
  // the giant hill itself
  ctx.beginPath(); ctx.moveTo(-40, HY0 - 40); ctx.lineTo(HX0, HY0); for (let x = HX0; x <= HX1 + 100; x += 10) ctx.lineTo(x, hillY(x)); ctx.lineTo(1080, HY1); ctx.lineTo(1080, 1920); ctx.lineTo(-40, 1920); ctx.closePath();
  const g = ctx.createLinearGradient(0, HY0, 0, 1920); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#d6e2f2'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  ctx.save(); ctx.strokeStyle = 'rgba(140,165,205,.35)'; ctx.lineWidth = 4; for (const o of [30, 75, 120]) { ctx.beginPath(); for (let x = HX0 + 20; x <= HX1; x += 14) { const y = hillY(x) + o; x === HX0 + 20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); } ctx.restore();
  // start gate + finish banner
  line(ctx, 170, hillY(170) - 4, 170, hillY(170) - 170, '#6b4a2b', 9); line(ctx, 330, hillY(330) - 4, 330, hillY(330) - 170, '#6b4a2b', 9);
  rrect(ctx, 150, hillY(170) - 210, 200, 54, 12); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke(); txt('START', 250, hillY(170) - 182, 36, '#1b1728', 'center', 'middle');
  const fx = 905, fy = hillY(fx); line(ctx, fx - 60, fy + 140, fx - 60, fy - 150, '#6b4a2b', 9); line(ctx, fx + 80, fy + 140, fx + 80, fy - 150, '#6b4a2b', 9);
  for (let k = 0; k < 8; k++) for (let r = 0; r < 2; r++) { ctx.fillStyle = (k + r) % 2 ? '#1b1728' : '#ffffff'; ctx.fillRect(fx - 60 + k * 17.5, fy - 190 + r * 20, 17.5, 20); }
  ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.strokeRect(fx - 60, fy - 190, 140, 40);
}
// racer progress: 0 = start, 1 = finish line, >1 = run-out
function racer(t, who) { const g = T.go, d = T.mwins - g;
  if (t < g) return 0;
  const u = (t - g) / d;
  if (who === 'benny') return Math.min(1.08, u < .78 ? .93 * Math.pow(u / .78, 1.35) * (1 - .0) : .93 + (u - .78) / .22 * .065 + Math.max(0, u - 1) * .06);
  if (who === 'cat') { const a = (T.wait - g) / d; return u < a ? .55 * Math.pow(u / a, 1.6) * .7 : Math.min(1.12, .385 + (1 - .385) * Math.pow((u - a) / (1 - a), .9) + Math.max(0, u - 1) * .1); }
  if (who === 'n1') return Math.min(1.05, .7 * Math.pow(u, 1.4));
  return Math.min(1.05, .58 * Math.pow(u, 1.4)); }
function xOf(p) { return lerp(250, 905, p); }
function drawRacer(t, who, lane) { const p = racer(t, who), x = xOf(p) + (p > 1 ? (p - 1) * 300 : 0), y = hillY(x) + lane * 72, a = hillA(x), sp = p > 0 && p < 1.05 ? 1 : 0, s = 1.0 + lane * .06;
  // snow spray behind moving sleds
  if (sp) for (let q = 0; q < 9; q++) { const ph = (t * 3.2 + q / 9) % 1, bx = x - Math.cos(a) * (90 + ph * 110) * s, by = y - Math.sin(a) * (90 + ph * 110) * s - ph * 40 * s; ctx.save(); ctx.globalAlpha = (1 - ph) * .85; circle(ctx, bx + Math.sin(q * 3) * 10, by, (8 + ph * 14) * s, '#ffffff', '#cfdcf0', 2); ctx.restore(); }
  const wob = sp ? Math.sin(t * 18 + lane) * 1.5 : 0;
  ctx.save(); ctx.translate(x, y + wob); ctx.rotate(a);
  if (who === 'cat') { sledSide(0, -6, .42 * s, 0, '#4da3ff'); drawKitten(0, -22, .62 * s, { t, look: [1, 0], face: 1 }); }
  else { sledSide(0, -8, .8 * s, 0, who === 'benny' ? '#d8343a' : who === 'n1' ? '#2e8b57' : '#8e44ad');
    if (who === 'benny') benny(-10, -26, .6 * s, { mood: 'happy', look: [1, -.2], talk: talkAt(t), pose: 'sit' });
    else neighbor(0, -18, .62 * s, who === 'n1' ? '#e67e22' : '#2980b9', t, lane, true, 1); }
  ctx.restore(); return [x, y]; }
/* ---------- S1 hook: the result ---------- */
function sceneHook(t) {
  bgSnow(t, { seed: 5, dusk: .45, n: 40 });
  benny(540, FEET + 60, 1.25, { mood: 'happy', look: [0, -.4], talk: talkAt(t), armsUp: t > T.sleds });
  const k = eBack(vprog(t, .1, .5)); ctx.save(); ctx.translate(540, 820); ctx.scale(k, k);
  panel(-460, -250, 920, 470, 40, 'rgba(10,12,26,.95)', 'rgba(255,255,255,.25)', 3); otxt('🗳️ YOU VOTED', 0, -190, 56, '#ffd23f', 7);
  [['🛷', 'Sleds for everyone', 44], ['🚡', 'A tiny ski lift', 37], ['🏂', 'Snowboard park', 19]].forEach(([e, s, p], i) => { const y = -90 + i * 100, w = 840 * p / 100 * ss(vprog(t, .4, 1.4)), win = i === 0 && t > T.sleds;
    rrect(ctx, -420, y - 40, 840, 80, 26); ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fill(); rrect(ctx, -420, y - 40, Math.max(52, w), 80, 26); ctx.fillStyle = win ? 'rgba(216,52,58,.9)' : 'rgba(255,255,255,.22)'; ctx.fill();
    emoji(ctx, e, -370, y + 2, 46); txt(s, -320, y + 2, 42, '#fff', 'left', 'middle'); txt(p + '%', 390, y + 2, 42, win ? '#fff' : '#cfd3e0', 'right', 'middle'); });
  ctx.restore();
  vstamp('🛷 SLEDS FOR EVERYONE!', 540, 300, t, T.sleds - .1, T.new0 - .2, 72, '#ffffff', -.02, 'rgba(216,52,58,.95)');
}
/* ---------- S2 for new viewers ---------- */
function sceneWhat(t) {
  const h = P.you, [hx, hy] = isoW(h.i, h.j), k = ss(vprog(t, T.new0 - .2, T.every + .5));
  mapAt(t, hx, hy - 30 * k, Math.exp(lerp(Math.log(.5), Math.log(2.4), k)), 'hour=17&weather=snow&advday=8');
  withCtx(OC, () => {
    if (t > T.name - .2) { const [sx, sy] = uvS(h.i, h.j), kk = eBack(vprog(t, T.name - .2, T.name + .1)); ctx.save(); ctx.translate(sx, sy - 125 * cam.z); ctx.scale(2.6 * kk, 2.6 * kk); tag(0, 0, '@YOUR_NAME 🏠', '#ffd23f', 1); ctx.restore(); }
    vstamp("👋 I'M BENNY", 540, 300, t, T.new0, T.homeless + .9, 86, '#ffffff', -.02, 'rgba(10,12,26,.92)');
    vstamp('I WAS HOMELESS… SO I BUILT A TOWN', 540, 440, t, T.homeless - .1, T.every - .2, 46, '#ffd23f', .02, 'rgba(10,12,26,.92)');
    vstamp('🏠 FOLLOW = YOUR OWN HOUSE', 540, 300, t, T.every - .2, T.decide - .2, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('🗳️ YOU DECIDE WHAT I BUY', 540, 300, t, T.decide - .2, T.paid - .3, 64, '#ffffff', .02, 'rgba(10,12,26,.92)');
  });
}


/* ---------- S3 the sled truck ---------- */
function truck(x, y, s, t, moving) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ellipse(ctx, 0, 6, 330, 22, 'rgba(0,0,0,.18)');
  rrect(ctx, -320, -190, 400, 150, 14); ctx.fillStyle = '#3f8ae0'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 7; ctx.stroke();
  txt('SLED EXPRESS', -120, -150, 40, '#ffffff', 'center', 'middle'); for (let k = 0; k < 3; k++) sledSide(-210 + k * 95, -72 - k * 4, .42, -.05, ['#d8343a', '#2e8b57', '#ffd23f'][k]);
  rrect(ctx, 90, -170, 170, 130, 22); ctx.fillStyle = '#e74c3c'; ctx.fill(); ctx.stroke(); rrect(ctx, 150, -150, 90, 60, 10); ctx.fillStyle = '#bfe3ff'; ctx.fill(); ctx.stroke();
  rrect(ctx, -330, -50, 600, 30, 8); ctx.fillStyle = '#5a5f73'; ctx.fill(); ctx.stroke();
  for (const wx of [-230, -60, 180]) { circle(ctx, wx, -10, 44, '#1b1728'); circle(ctx, wx, -10, 22, '#9aa6b8', O_, 4); const a = moving ? t * 9 : 0; line(ctx, wx, -10, wx + Math.cos(a) * 20, -10 + Math.sin(a) * 20, O_, 4); }
  circle(ctx, 262, -70, 12, '#ffd23f', O_, 3); ctx.restore(); }
function sceneTruck(t) {
  bgSnow(t, { seed: 4, dusk: .45, n: 35 });
  const arrive = ss(vprog(t, T.truck - .9, T.truck + .5)), tx = lerp(1600, 760, arrive);
  // the unloaded sled pile grows once the truck stopped
  const pile = ss(vprog(t, T.onesled - .1, T.onesled + 1.2));
  const PILE = () => { for (let k = 0; k < 10; k++) { const kk = clamp(pile * 10 - k, 0, 1); if (kk <= 0) continue; const ex = 110 + (k % 5) * 66, ey = FEET + 130 - Math.floor(k / 5) * 26; ctx.save(); ctx.globalAlpha = kk; sledSide(ex, ey - 30 * (1 - kk), .45, -.08 + (k % 3) * .04, ['#d8343a', '#2e8b57', '#ffd23f', '#3f8ae0', '#8e44ad'][k % 5]); ctx.restore(); } };
  truck(tx, FEET + 40, .9, t, arrive < 1);
  if (t < T.onesled - .2) benny(160, FEET + 60, 1.05, { mood: 'happy', look: [1, -.3], talk: talkAt(t) });
  else { const cols = ['#e74c3c', '#2e8b57', '#8e44ad']; [[90, 1], [210, 1], [330, 1]].forEach(([x, d], i) => neighbor(x, FEET + 20, .85, cols[i], t, i, true, d)); }
  PILE();
  bankPanel(t < T.paid + .8 ? 41080 : 37080, 1, vin(t, T.paid + .8, T.paid + 1.2) ? 1 : 0, ''); floatTxt('−€40 🛷', 540, 560, t, T.paid + .8, '#ff4d6d', 70);
  vstamp('🚚 THE SLED TRUCK IS HERE!', 540, 300, t, T.truck - .2, T.onesled - .2, 56, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('🛷 ONE FOR EVERY NEIGHBOR', 540, 300, t, T.onesled - .2, T.then - .3, 58, '#ffd23f', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S4 map: to the giant hill ---------- */
function sceneToHill(t) { const sk = W3.SKI_C, k = ss(vprog(t, T.then - .3, T.race - .3)); mapAt2(t, lerp(3, sk[0] - 26, k), lerp(3, sk[1] + 30, k), Math.exp(lerp(Math.log(.6), Math.log(.085), Math.pow(k, .6))));
  withCtx(OC, () => vstamp('⛰️ TO THE GIANT HILL!', 540, 300, t, T.then - .2, T.race - .3, 66, '#ffffff', -.02, 'rgba(10,12,26,.92)')); }
/* ---------- S5 the race ---------- */
function sceneRace(t) {
  raceBg(t);
  const order = [['n1', 0], ['benny', 1], ['n2', 2], ['cat', 3]]; const pos = {};
  for (const [w, l] of order) pos[w] = drawRacer(t, w, l);
  for (const [w, a] of [['3', T.three], ['2', T.two], ['1', T.one]]) if (vin(t, a - .1, a + .8)) { const kk = eBack(vprog(t, a - .1, a + .15)); ctx.save(); ctx.translate(540, 560); ctx.scale(kk, kk); otxt(w, 0, 0, 260, '#ffd23f', 18, '#2a0a00'); ctx.restore(); }
  if (vin(t, T.go - .05, T.go + 1.0)) { const kk = eBack(vprog(t, T.go - .05, T.go + .2)); ctx.save(); ctx.translate(540, 560); ctx.scale(kk, kk); otxt('GO!', 0, 0, 240, '#46e08a', 18, '#06220f'); ctx.restore(); }
  if (t > T.mwins - .2) { for (let q = 0; q < 40; q++) { const ph = (t * .5 + rnd(q)) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.fillStyle = ['#ff4d4d', '#ffd23f', '#46e08a', '#4da3ff', '#ff8fd0'][q % 5]; ctx.translate(905 + (rnd(q + 3) - .5) * 600, hillY(905) - 260 + ph * 420); ctx.rotate(ph * 8 + q); ctx.fillRect(-7, -4, 14, 8); ctx.restore(); }
    const kk = eBack(vprog(t, T.mwins - .2, T.mwins + .2)); ctx.save(); ctx.translate(pos.cat[0], pos.cat[1] - 150); ctx.scale(kk, kk); emoji(ctx, '🏆', 0, 0, 90); ctx.restore(); }
  vstamp('🏁 THE FIRST RACE!', 540, 300, t, T.race - .3, T.three - .2, 70, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp("😎 I'M WINNING…", 540, 300, t, T.winning - .1, T.wait - .1, 66, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp('😳 WHO IS THAT?!', 540, 300, t, T.wait - .1, T.mittens - .1, 72, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('🐱 MITTENS?! ON A TINY SLED?!', 540, 300, t, T.mittens - .1, T.mwins - .2, 50, '#8fd3ff', .02, 'rgba(10,12,26,.92)');
  vstamp('🏆 MITTENS WINS!', 540, 300, t, T.mwins - .2, T.lift - .3, 80, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
}
/* ---------- S6 ski lift fans ---------- */
function sceneLift(t) {
  bgSnow(t, { seed: 8, dusk: .5, n: 30 });
  bigHill(760, FEET + 60, .9);
  const cy = (x) => lerp(650, 1180, (x - 180) / 760); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(180, 650); ctx.lineTo(940, 1180); ctx.stroke();
  line(ctx, 180, 650, 180, FEET + 40, '#5a5f73', 16); line(ctx, 940, 1180, 940, FEET + 40, '#5a5f73', 16);
  for (let k = 0; k < 3; k++) { const x = 300 + k * 240, sw = Math.sin(t * 2 + k) * .12; ctx.save(); ctx.translate(x, cy(x)); ctx.rotate(sw); line(ctx, 0, 0, 0, 70, O_, 5); rrect(ctx, -40, 70, 80, 16, 6); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); line(ctx, -40, 70, -40, 40, O_, 4); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = .55; ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 600, 1080, 640); ctx.restore();
  benny(250, FEET + 60, 1.05, { mood: 'hope', look: [1, -.3], talk: talkAt(t) });
  if (t > T.pct - .3) { const kk = eBack(vprog(t, T.pct - .3, T.pct + .1)); ctx.save(); ctx.translate(620, 860); ctx.scale(kk, kk); otxt('🚡 37%', 0, 0, 170, '#ffd23f', 16, '#2a1a00'); ctx.restore(); }
  vstamp('TO THE SKI LIFT FANS…', 540, 300, t, T.lift - .2, T.close - .2, 60, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('SO CLOSE! MAYBE ONE DAY 👀', 540, 300, t, T.close - .2, T.hod - .3, 56, '#ffd23f', .02, 'rgba(10,12,26,.92)');
}
/* ---------- S8 house of the day ---------- */
function sceneHOD(t) {
  const h = P.hod, [hx, hy] = isoW(h.i, h.j), k = ss(vprog(t, T.hod - .3, T.pick));
  mapAt(t, hx, hy - 20, Math.exp(lerp(Math.log(.35), Math.log(2.6), k)), 'hour=18.5&weather=snow&advday=8');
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
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt('…and your own sled 🛷', 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}
