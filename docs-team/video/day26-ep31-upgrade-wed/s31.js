function grownHouse(x, y, s, n, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  const fl = n >= 4 ? 1 : 0, H = 220 + fl * 180, roofY = -H;
  if (n >= 5) { rrect(ctx, 250, -10, 300, 40, 18); ctx.fillStyle = '#4dc3ff'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke(); line(ctx, 280, 4, 330, 4, 'rgba(255,255,255,.7)', 5); line(ctx, 400, 12, 470, 12, 'rgba(255,255,255,.7)', 5); }
  if (n >= 2) { ellipse(ctx, -380, -6, 70, 14, 'rgba(0,0,0,.15)'); rrect(ctx, -392, -150, 24, 150, 6); ctx.fillStyle = '#7a4f2e'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); circle(ctx, -380, -200, 90, '#4f9a5a', O_, 5); circle(ctx, -420, -160, 50, '#5aa868'); }
  rrect(ctx, -200, roofY, 400, H, 10); ctx.fillStyle = '#f4d7a8'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 7; ctx.stroke();
  if (fl) { line(ctx, -200, -220, 200, -220, O_, 5); for (const wx of [-110, 110]) { rrect(ctx, wx - 44, -350, 88, 80, 8); ctx.fillStyle = '#ffe58a'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke(); } }
  rrect(ctx, -40, -140, 80, 140, 8); ctx.fillStyle = '#c0392b'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke();
  for (const wx of [-130, 130]) { rrect(ctx, wx - 44, -170, 88, 80, 8); ctx.fillStyle = '#ffe58a'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 5; ctx.stroke(); }
  poly(ctx, [[-240, roofY + 6], [0, roofY - 170], [240, roofY + 6]], '#5b6fd6', O_, 7);
  if (n >= 6) { ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-240, roofY + 6); ctx.lineTo(0, roofY - 170); ctx.lineTo(240, roofY + 6); ctx.stroke(); for (let q = 0; q < 6; q++) { const ph = (t * .9 + q / 6) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); emoji(ctx, '✨', -200 + q * 80, roofY - 60 - ph * 80, 36); ctx.restore(); } }
  if (n >= 1) for (let q = 0; q < 7; q++) { const fx = -190 + q * 26 + (q > 3 ? 120 : 0); line(ctx, fx, 0, fx, -26, '#3f8a4e', 4); circle(ctx, fx, -30, 11, ['#ff6b8b', '#ffd23f', '#c38bff'][q % 3], O_, 2.5); }
  if (n >= 2) { for (let q = 0; q < 13; q++) { const px = -560 + q * 40; if (px > -60 && px < 60) continue; rrect(ctx, px - 8, -80, 16, 80, 4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 3; ctx.stroke(); } line(ctx, -560, -56, -70, -56, '#fff', 8); }
  if (n >= 3) { rrect(ctx, 228, -230, 14, 230, 5); ctx.fillStyle = '#2d2d3a'; ctx.fill(); rrect(ctx, 210, -270, 50, 50, 10); ctx.fillStyle = '#ffe58a'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke();
    const gl = ctx.createRadialGradient(235, -245, 10, 235, -245, 150); gl.addColorStop(0, 'rgba(255,230,140,.5)'); gl.addColorStop(1, 'rgba(255,230,140,0)'); ctx.fillStyle = gl; ctx.fillRect(85, -395, 300, 300);
    rrect(ctx, 270, -60, 140, 18, 6); ctx.fillStyle = '#8a5c34'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); line(ctx, 290, -42, 290, 0, O_, 5); line(ctx, 390, -42, 390, 0, O_, 5); }
  if (n >= 7) { rrect(ctx, -620, -60, 120, 60, 6); ctx.fillStyle = '#b9b3a6'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); ctx.save(); ctx.translate(-560, -60); ctx.filter = 'grayscale(1) brightness(1.1)'; drawBenny(ctx, 0, 0, .55, { mood: 'happy', shortLegs: true, armsUp: true }); ctx.restore(); }
  ctx.restore();
}
function sparkleBurst(x, y, t, t0, r) { if (t < t0 || t > t0 + 1.4) return; const k = (t - t0) / 1.4; for (let q = 0; q < 16; q++) { const a = q / 16 * Math.PI * 2, d = r * (.3 + k); ctx.save(); ctx.globalAlpha = 1 - k; emoji(ctx, '✨', x + Math.cos(a) * d, y + Math.sin(a) * d * .7, 46); ctx.restore(); } }
function sceneHook(t) {
  bgSnow(t, { seed: 3, n: 40 });
  const ts = [T.longer + .4, T.nicer, T.nicer + 1.0]; let n = 0; ts.forEach((x, i) => { if (t >= x) n = i + 1; });
  const pop = n ? eBack(vprog(t, ts[n - 1], ts[n - 1] + .3)) : 1;
  grownHouse(600, 1440, 1.3 * (.96 + .04 * pop), n, t); if (n) sparkleBurst(600, 1150, t, ts[n - 1], 380);
  benny(150, 1520, .95, { mood: 'happy', look: [1, -.3], talk: talkAt(t), armsUp: t < 1.6 });
  vstamp('⬆️ UPGRADE WEDNESDAY', 540, 300, t, 0, T.longer - .2, 74, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('⏳ FOLLOW LONGER = NICER HOUSE', 540, 300, t, T.longer - .2, T.today - .3, 52, '#ffffff', .02, 'rgba(10,12,26,.92)');
}
function sceneToday(t) {
  bgSnow(t, { seed: 5, n: 40 });
  const k = eBack(vprog(t, T.today - .3, T.today + .1)), n = Math.round(194 * ss(vprog(t, T.today, T.today + 1.4)));
  ctx.save(); ctx.translate(540, 360); ctx.scale(k, k); panel(-400, -120, 800, 240, 40, 'rgba(10,12,26,.93)', '#ffd23f', 5); otxt(String(n), 0, -20, 130, '#ffd23f', 12, '#2a1a00'); txt('HOUSES UPGRADED TODAY', 0, 78, 40, '#ffffff', 'center', 'middle'); ctx.restore();
  [[T.f13, 1, '🌷 13', 'FLOWERS'], [T.f32, 2, '🏡 32', 'FENCE + GARDEN'], [T.f149, 3, '💡 149', 'LANTERN + BENCH']].forEach(([tt, tier, a, b], i) => {
    if (t < tt - .2) return; const kk = eBack(vprog(t, tt - .2, tt + .15)), y = 860 + i * 290;
    ctx.save(); ctx.translate(540, y - 90); ctx.scale(kk, kk); panel(-500, -130, 1000, 250, 34, 'rgba(255,255,255,.75)', 'rgba(27,23,40,.2)', 3); ctx.restore();
    ctx.save(); ctx.translate(310, y + 20); ctx.scale(kk, kk); grownHouse(0, 0, .42, tier, t); ctx.restore();
    ctx.save(); ctx.translate(640, y - 90); ctx.scale(kk, kk); otxt(a, 0, -30, 76, '#ffffff', 9); txt(b, 0, 50, 34, '#1b1728', 'center', 'middle'); ctx.restore(); sparkleBurst(310, y - 60, t, tt - .1, 150); });
}
function sceneBig(t) {
  bgSnow(t, { seed: 7, n: 50 });
  const n = t >= T.floor ? 4 : 3, pop = n === 4 ? eBack(vprog(t, T.floor, T.floor + .35)) : 1;
  grownHouse(600, 1460, 1.2 * (.96 + .04 * pop), n, t); sparkleBurst(600, 1000, t, T.floor, 460);
  vstamp('👀 THE BIG ONE IS COMING', 540, 300, t, T.big - .2, T.five - .2, 64, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('📅 IN 5 DAYS: 1 MONTH', 540, 300, t, T.five - .2, T.floor - .2, 66, '#ffd23f', .02, 'rgba(10,12,26,.92)');
  vstamp('⭐ SECOND FLOOR!', 540, 300, t, T.floor - .2, T.after - .3, 84, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  if (t > T.after - .3) { const k = eBack(vprog(t, T.after - .3, T.after)); ctx.save(); ctx.translate(540, 400); ctx.scale(k, k);
    panel(-420, -200, 840, 400, 40, 'rgba(10,12,26,.93)', '#ffd23f', 5); otxt('⭐ 2ND FLOORS', 0, -140, 54, '#ffd23f', 7);
    [['DEC 14', '35 houses', T.after - .3], ['DEC 15', '2,122 houses', T.after], ['DEC 16', '2,505 houses', T.then]].forEach(([d, h, tt], i) => { if (t < tt) return; const kk = eBack(vprog(t, tt, tt + .25)), y = -50 + i * 90;
      ctx.save(); ctx.translate(0, y); ctx.scale(kk, kk); txt(d, -360, 0, 46, '#8fd3ff', 'left', 'middle'); txt(h, 360, 0, 50, '#ffffff', 'right', 'middle'); ctx.restore(); });
    ctx.restore(); }
}
function sceneCta(t) {
  bgSnow(t, { seed: 9, n: 50 });
  const g = ss(vprog(t, T.grow, T.grow + 2.2)), n = Math.floor(g * 4.99);
  grownHouse(620, 1440, 1.2, n, t); if (n) sparkleBurst(620, 1150, t, T.grow + (n - 1) * .45, 340);
  benny(150, 1520, .95, { mood: 'happy', look: [1, -.3], talk: talkAt(t), armsUp: t > T.follow + .5 });
  vstamp('👉 FOLLOW TODAY', 540, 300, t, T.follow - .2, VDUR, 80, '#ffffff', -.02, 'rgba(255,46,99,.95)');
}
function endCards(t) {
  if (t >= T.follow + .6) { const kk = eBack(vprog(t, T.follow + .6, T.follow + .9)); ctx.save(); ctx.translate(540, 1740); ctx.scale(kk, kk);
    const gg = ctx.createLinearGradient(-470, 0, 470, 0); gg.addColorStop(0, '#ff2e63'); gg.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -90, 940, 180, 40); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -24, 50, '#fff', 9, 'rgba(90,0,30,.6)'); txt('…and it grows the longer you stay ⬆️', 0, 46, 32, '#fff', 'center', 'middle'); ctx.restore(); }
}
