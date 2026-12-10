/* PREVIEW Folge 33 — how each poll option would be animated (no voice) */
/* ---------- Benny's log cabin with an optional second floor ---------- */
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
/* ---------- living-room furniture ---------- */
function rug(x, y, w, k) { if (k <= 0) return; ctx.save(); ctx.translate(x - w / 2, y); ctx.beginPath(); ctx.ellipse(w * k / 2, 0, w * k / 2, 46, 0, 0, Math.PI * 2); ctx.fillStyle = '#c0392b'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(w * k / 2, 0, Math.max(1, w * k / 2 - 26), 28, 0, 0, Math.PI * 2); ctx.strokeStyle = '#f5d76e'; ctx.lineWidth = 6; ctx.stroke();
  if (k < 1) { ctx.beginPath(); ctx.ellipse(w * k, 0, 22, 46, 0, 0, Math.PI * 2); ctx.fillStyle = '#a93226'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke(); } ctx.restore(); }
function sofa(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 6, 230, 20, 'rgba(0,0,0,.25)');
  rrect(ctx, -210, -190, 420, 120, 40); ctx.fillStyle = '#3f8ae0'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  rrect(ctx, -200, -100, 400, 80, 24); ctx.fillStyle = '#5aa0ef'; ctx.fill(); ctx.stroke(); line(ctx, 0, -96, 0, -24, O_, 4);
  for (const sx of [-1, 1]) { rrect(ctx, sx * 220 - 40, -140, 80, 130, 34); ctx.fillStyle = '#2f74c6'; ctx.fill(); ctx.stroke(); }
  for (const sx of [-170, 150]) line(ctx, sx, -20, sx, 0, O_, 10);
  rrect(ctx, 90, -170, 80, 70, 20); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
function floorLamp(x, y, s, on) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (on > 0) { const g = ctx.createRadialGradient(0, -330, 10, 0, -330, 420); g.addColorStop(0, `rgba(255,220,140,${.45 * on})`); g.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = g; ctx.fillRect(-420, -750, 840, 840); }
  ellipse(ctx, 0, 0, 50, 12, '#3b3f4f', O_, 4); line(ctx, 0, 0, 0, -300, O_, 12); line(ctx, 0, 0, 0, -300, '#8a93a6', 6);
  poly(ctx, [[-70, -280], [70, -280], [40, -380], [-40, -380]], on > 0 ? mixc('#e8d8b0', '#fff2c4', on) : '#e8d8b0', O_, 5); ctx.restore(); }
function shelf(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -420, 220, 420, 10); ctx.fillStyle = '#6b4226'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  const cols = ['#e43b4f', '#3f8ae0', '#2e8b57', '#ffd23f', '#8e44ad', '#e67e22'];
  for (let r = 0; r < 3; r++) { const yy = -40 - r * 130; line(ctx, -100, yy, 100, yy, O_, 6); for (let b = 0; b < 6; b++) { rrect(ctx, -92 + b * 31, yy - 90 + (b % 3) * 8, 26, 88 - (b % 3) * 8, 4); ctx.fillStyle = cols[(b + r * 2) % 6]; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 3; ctx.stroke(); } }
  emoji(ctx, '🪴', 0, -440, 70); ctx.restore(); }
/* ---------- fireplace (stones stack row by row, then the fire is lit) ---------- */
function fireplace(x, y, s, build, fire, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const rows = 7, rh = 52, nR = build * rows;
  for (let r = 0; r < Math.ceil(nR); r++) { const part = Math.min(1, nR - r), drop = (1 - ss(part)) * 90; ctx.save(); ctx.globalAlpha = Math.min(1, part * 1.6);
    for (let c = 0; c < 5; c++) { const w = 300 / 5, sx = -150 + c * w + (r % 2 ? w / 2 : 0); if (sx > 150 - 10) continue; const inOpen = r < 4 && sx + w > -90 && sx < 90; if (inOpen) continue;
      rrect(ctx, sx + 2, -(r + 1) * rh - drop + 2, Math.min(w, 150 - sx) - 4, rh - 4, 12); ctx.fillStyle = ['#8f8a80', '#a39d92', '#7d776d'][(r + c) % 3]; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); }
    ctx.restore(); }
  if (build >= .99) { rrect(ctx, -90, -4 * rh, 180, 4 * rh, 14); ctx.fillStyle = '#1e1414'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke();
    rrect(ctx, -185, -rows * rh - 26, 370, 30, 8); ctx.fillStyle = '#6b4226'; ctx.fill(); ctx.stroke(); }
  if (fire > 0) { for (let q = 0; q < 3; q++) line(ctx, -60 + q * 40, -14, -40 + q * 40, -30, '#6b4226', 14);
    for (let q = 0; q < 7; q++) { const ph = (t * 2.3 + q * .37) % 1, fx = -50 + q * 16 + Math.sin(t * 7 + q) * 6, h = (110 + 40 * Math.sin(t * 5 + q * 2)) * fire;
      ctx.beginPath(); ctx.moveTo(fx - 22, -22); ctx.quadraticCurveTo(fx - 18, -22 - h * .6, fx, -22 - h); ctx.quadraticCurveTo(fx + 18, -22 - h * .6, fx + 22, -22); ctx.closePath(); ctx.fillStyle = q % 2 ? '#ffb02e' : '#ff6a2b'; ctx.globalAlpha = .9; ctx.fill(); ctx.globalAlpha = 1; } }
  ctx.restore();
  if (fire > 0) { const g = ctx.createRadialGradient(x, y - 80 * s, 20, x, y - 80 * s, 700); g.addColorStop(0, `rgba(255,150,60,${.32 * fire})`); g.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); } }
function puff(x, y, t, t0) { if (t < t0 || t > t0 + .9) return; const k = (t - t0) / .9; for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI * 2; ctx.save(); ctx.globalAlpha = .7 * (1 - k); circle(ctx, x + Math.cos(a) * 120 * k, y - 20 + Math.sin(a) * 30 * k - 30 * k, 20 + 30 * k, '#ffffff', '#d9dde6', 2); ctx.restore(); } }
function label(t, a, b, e, s, price) { vstamp(e + ' ' + s + '  ' + price, 540, 230, t, a, b, 54, '#ffd23f', -.02, 'rgba(10,12,26,.92)'); }
function room(t) { cabinRoom(t, false); realBed(130, 1470, .7); }
/* ---------- preview scenes ---------- */
function sNow(t) { bgSnow(t, { seed: 2, n: 40 }); grownHouse(780, 1420, 1.0, 3, t); cabin2(250, 1440, .42, t, 0, 0, 0); benny(90, 1530, .75, { mood: 'happy', look: [1, -.3] });
  label(t, .1, 4.4, '🏚️', 'NOW: Benny\'s tiny cabin', ''); }
function bennyOnCouch(t, k) { if (k <= 0) return; const p = P3(.5, .2, .17); ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.6); benny(p[0], p[1] + 16, .74, { mood: 'happy', look: [1, .1], pose: 'sit' }); ctx.restore(); }
function sLiving(t) { const a = 4.8; GLQ = [];
  cozyRoom(t); const lampOn = ss(vprog(t, a + 2.4, a + 2.9)), fl = vprog(t, a + 2.7, a + 3.6);
  fairyLights(t, fl); frames(vprog(t, a + 3.1, a + 3.9)); wallShelf(ss(vprog(t, a + 3.5, a + 3.9)), t);
  if (t > a + 2.0) cozyLamp(.08, .1, lampOn, eBack(vprog(t, a + 2.0, a + 2.3)));
  cozyRug(ss(vprog(t, a + .3, a + 1.1)));
  if (t > a + 1.1) { const k = vprog(t, a + 1.1, a + 1.55), dz = (1 - eio(k)) * .7; cozyCouch(dz, t); const fp = P3(.5, .32, 0); puff(fp[0], fp[1], t, a + 1.55); }
  bennyOnCouch(t, vprog(t, a + 4.3, a + 4.7));
  coffeeTable(eBack(vprog(t, a + 3.9, a + 4.2)), t);
  if (t > a + 4.6) { const p = P3(.55, .72, 0), k = eBack(vprog(t, a + 4.6, a + 5.0)); drawKitten(p[0], p[1] - 10, .5 * k, { t, look: [0, 0], face: 1 }); }
  const warm = Math.max(lampOn * .7, fl); const q = GLQ; GLQ = null; coldWarm(warm); GLQ = q; flushGlow(); vignette();
  label(t, a, 10.6, '🛋️', 'Cozy living room', '€30'); }
function sFire(t) { const a = 10.7, b = vprog(t, a + .3, a + 3.0), f = ss(vprog(t, a + 3.2, a + 3.8)); GLQ = [];
  cozyRoom(t); cozyFireplace(t, b, f);
  const rp = P3(.42, .62, 0); catBed(rp[0], rp[1], .65); if (f > 0) { ctx.save(); ctx.globalAlpha = f; drawKitten(rp[0], rp[1] - 16, .55, { t, look: [0, 0], face: 1 }); ctx.restore(); }
  const bp = P3(.62, .3, 0); benny(bp[0], bp[1], .8, { mood: f > .5 ? 'happy' : 'sad', look: [1, -.1] });
  const q = GLQ; GLQ = null; coldWarm(f); GLQ = q; flushGlow(); vignette();
  label(t, a, 16.6, '🔥', 'Stone fireplace', '€40'); }
function sSecond(t) { bgSnow(t, { seed: 3, n: 40 }); const a = 16.7, lift = ss(vprog(t, a + .4, a + 1.4)), logs = vprog(t, a + 1.4, a + 3.4), fin = vprog(t, a + 3.4, a + 4.4);
  ctx.save(); const z = lerp(1, .78, ss(vprog(t, a + .2, a + 1.4))); zoomAbout(540, 1500, z); cabin2(540, 1500, .9, t, lift, logs, fin); ctx.restore();
  benny(140, 1600, .85, { mood: 'happy', look: [1, -.5], armsUp: t > a + 4.4 });
  if (t > a + 4.6) { const k = eBack(vprog(t, a + 4.6, a + 5.0)); ctx.save(); ctx.globalAlpha = Math.min(1, k); drawKitten(540 + 70 * .9 * .78, 1500 - (14 + 330 + 22) * .9 * .78, .42 * k, { t, look: [0, 0], face: 1 }); ctx.restore(); }
  label(t, a, 23.1, '🏠', 'Second floor', '€250'); }
function sHumble(t) { bgSnow(t, { seed: 5, n: 40 }); const a = 23.2; cabin2(540, 1420, .72, t, 0, 0, 0);
  if (t > a + .6) { const k = vprog(t, a + .6, a + 1.2), sw = Math.sin((t - a - 1.2) * 4) * .08 * Math.exp(-Math.max(0, t - a - 1.2) * 1.5); ctx.save(); ctx.translate(540, 1420 - 255 * .72 - lerp(260, 0, eio(k))); ctx.rotate(sw);
    line(ctx, -50, -60, 0, -100, O_, 3); line(ctx, 50, -60, 0, -100, O_, 3); rrect(ctx, -130, -62, 260, 70, 12); ctx.fillStyle = '#f4e3c1'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); txt('HOME SWEET HOME', 0, -26, 28, '#5b3a2a', 'center', 'middle'); ctx.restore(); }
  benny(200, 1530, .9, { mood: 'happy', look: [1, -.2] });
  label(t, a, 27, '😇', 'Keep it humble', '€0'); }
function endCards() {}
