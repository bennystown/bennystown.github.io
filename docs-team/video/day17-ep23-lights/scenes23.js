/* ======================= FOLGE 23 — the whole town glows + advent cliffhanger (Mon 30.11.) ======================= */
const GROUND = 1250, FEET = 1440;
function bgSnow(t, o) {
  o = o || {}; const d = o.dusk || 0;
  sky(mixc('#a9c4e2', '#121a3a', d), mixc('#eaf1f8', '#3a3f6a', d), GROUND);
  if (d > .6) for (let k = 0; k < 40; k++) circle(ctx, rnd(k + 2) * 1080, rnd(k + 7) * 900, 2.5, `rgba(255,255,255,${.7 * (d - .6) / .4})`);
  forest(GROUND - 20, mixc('#4d6f63', '#16261f', d), true, o.seed || 3);
  snowGround(GROUND, mixc('#f4f7fb', '#9aa3c0', d)); if (o.n !== 0) snowfall(t, o.n || 50, 'rgba(255,255,255,.85)', o.sp || .4);
}
function mapAt(t, x, y, z, hash) { camXY(x, y, z); setHash(hash || 'hour=13&weather=clear'); S.T = 500 + t; draw(); OC.drawImage(cv, 0, 0, 1080, 1920); }
const XC = ['#ff4d4d', '#ffd23f', '#46e08a', '#4da3ff', '#ff8fd0'];
function bulbs(x0, y0, x1, y1, n, t, sag, r) { ctx.save(); ctx.strokeStyle = '#1b1728'; ctx.lineWidth = 3; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke();
  for (let q = 0; q <= n; q++) { const u = q / n, x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1 + r * .8, on = .6 + .4 * Math.sin(t * 4 + q * 1.7);
    ctx.globalAlpha = .35 * on; circle(ctx, x, y, r * 2.4, XC[q % 5]); ctx.globalAlpha = 1; circle(ctx, x, y, r, XC[q % 5], '#1b1728', 2); } ctx.restore(); }
/* ---------- S1 hook: the poll result over the dark town ---------- */
function sceneHook(t) {
  const [bx, by] = isoW(3, 3); window.__xmasR = .001;
  mapAt(t, bx, by, .42, 'hour=18.3&weather=clear');
  withCtx(OC, () => {
    ctx.fillStyle = 'rgba(6,8,24,.35)'; ctx.fillRect(0, 0, 1080, 1920);
    const k = eBack(vprog(t, .1, .45)); ctx.save(); ctx.translate(540, 640); ctx.scale(k, k);
    panel(-440, -200, 880, 400, 40, 'rgba(10,12,26,.95)', 'rgba(255,255,255,.25)', 3); otxt('YOU VOTED 🗳️', 0, -140, 54, '#ffd23f', 7);
    [['✨', 'Town lights', .64], ['🎰', 'Lotto casino', .15], ['🎄', 'Giant tree', .14], ['⛸️', 'Ice rink', .07]].forEach(([e, s, f], i) => {
      const y = -60 + i * 70, kk = vprog(t, .4 + i * .12, 1.2 + i * .12); rrect(ctx, -400, y - 28, 800, 56, 22); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fill();
      rrect(ctx, -400, y - 28, Math.max(40, 800 * f * kk), 56, 22); ctx.fillStyle = i ? 'rgba(255,255,255,.14)' : 'rgba(70,224,138,.45)'; ctx.fill();
      emoji(ctx, e, -362, y + 1, 36); txt(s, -320, y + 1, 34, '#fff', 'left', 'middle'); txt(Math.round(f * 100) + '%', 380, y + 1, 34, i ? '#9aa3c7' : '#46e08a', 'right', 'middle'); });
    ctx.restore();
    vstamp('✨ LIGHTS FOR THE WHOLE TOWN!', 540, 300, t, T.lights - .1, T.new0 - .2, 58, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S2 for new viewers ---------- */
function sceneWhat(t) {
  const h = P.you, [hx, hy] = isoW(h.i, h.j), k = ss(vprog(t, T.new0 - .2, T.every + .5)); window.__xmasR = .001;
  mapAt(t, hx, hy - 30 * k, Math.exp(lerp(Math.log(.5), Math.log(2.4), k)), 'hour=12.5&weather=clear');
  withCtx(OC, () => {
    if (t > T.name - .2) { const [sx, sy] = uvS(h.i, h.j), kk = eBack(vprog(t, T.name - .2, T.name + .1)); ctx.save(); ctx.translate(sx, sy - 125 * cam.z); ctx.scale(2.6 * kk, 2.6 * kk); tag(0, 0, '@YOUR_NAME 🏠', '#ffd23f', 1); ctx.restore(); }
    vstamp("👋 I'M BENNY", 540, 300, t, T.new0, T.homeless + .9, 86, '#ffffff', -.02, 'rgba(10,12,26,.92)');
    vstamp('I WAS HOMELESS… SO I BUILT A TOWN', 540, 440, t, T.homeless - .1, T.every - .2, 46, '#ffd23f', .02, 'rgba(10,12,26,.92)');
    vstamp('🏠 FOLLOW = YOUR OWN HOUSE', 540, 300, t, T.every - .2, T.decide - .2, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('🗳️ YOU DECIDE WHAT I BUY', 540, 300, t, T.decide - .2, T.buy - .3, 64, '#ffffff', .02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S3 buy + the main switch ---------- */
function lightBox(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-130, -200], [130, -200], [130, 0], [-130, 0]], '#c9a06a', O_, 6); line(ctx, 0, -200, 0, 0, '#d8b37a', 20);
  rrect(ctx, -100, -180, 200, 60, 12); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); txt('LIGHTS ✨', 0, -150, 34, O_, 'center', 'middle'); ctx.restore();
  bulbs(x - 160 * s, y - 210 * s, x + 160 * s, y - 220 * s, 8, S.T, 60 * s, 9 * s); }
function switchBox(x, y, s, down) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -320, 220, 320, 20); ctx.fillStyle = '#5b6573'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  rrect(ctx, -70, -280, 140, 40, 8); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.stroke(); txt('MAIN', 0, -259, 26, O_, 'center', 'middle');
  rrect(ctx, -26, -220, 52, 160, 16); ctx.fillStyle = '#2b2f38'; ctx.fill(); ctx.stroke(); const ly = down ? -90 : -190; line(ctx, 0, -140, 0, ly, '#9aa3b2', 14); circle(ctx, 0, ly, 26, down ? '#46e08a' : '#ff4d4d', O_, 5); ctx.restore(); }
function sceneSwitch(t) {
  bgSnow(t, { seed: 4, dusk: .85, n: 40 });
  if (t < T.main - .2) { lightBox(760, FEET + 20, 1.0); benny(380, FEET + 40, 1.3, { mood: 'happy', look: [1, -.3], talk: talkAt(t), armsUp: t > T.buy + .5 });
    bankPanel(t < T.buy + 1 ? 65340 : 45340, 1, vin(t, T.buy + 1, T.buy + 1.4) ? 1 : 0, ''); floatTxt('−€200 ✨', 540, 560, t, T.buy + 1, '#ff4d6d', 70); return; }
  const down = t > T.one + .4; switchBox(700, FEET + 20, 1.2, down); benny(360, FEET + 40, 1.3, { mood: 'hope', look: [1, -.2], talk: talkAt(t) });
  for (const [n, tt] of [['3', T.three], ['2', T.two], ['1', T.one]]) if (vin(t, tt - .1, tt + .8)) { const kk = eBack(vprog(t, tt - .1, tt + .2)); ctx.save(); ctx.globalAlpha = 1 - vprog(t, tt + .5, tt + .8); otxt(n, 540, 640, 300 * kk, '#ffd23f', 18); ctx.restore(); }
  if (down) otxt('KLICK!', 760, 900, 90, '#ffffff', 10);
}
/* ---------- S4 the wave of lights over the town ---------- */
function sceneWave(t) {
  const a = T.look - .2, k = ss(vprog(t, a, T.yours - .3)), [bx, by] = isoW(3, 3);
  window.__xmasR = 2 + 330 * Math.pow(vprog(t, a, a + 4.2), 1.6);
  mapAt(t, bx + 60 * k, by + 40 * k, Math.exp(lerp(Math.log(1.6), Math.log(.42), k)), 'hour=18.4&weather=clear');
  withCtx(OC, () => {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const R = window.__xmasR;
    for (const h of HOUSES) { const dd = Math.hypot(h.i - 3, h.j - 3); if (dd > R) continue; const [x, y] = uvS(h.i, h.j); if (x < -20 || x > 1100 || y < -20 || y > 1940) continue;
      const fresh = clamp((R - dd) / 20, 0, 1), on = .6 + .4 * Math.sin(t * 5 + h.idx), r = (6 + 10 * cam.z) * (1 + (1 - fresh) * 1.5);
      ctx.globalAlpha = .75 * on; circle(ctx, x, y - 14 * cam.z, r, XC[h.idx % 5]); }
    ctx.restore();
    vstamp('✨ THE WHOLE TOWN IS GLOWING!', 540, 300, t, T.house - .2, T.yours - .3, 58, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    for (let s = 0; s < 16; s++) { const ph = (t * .7 + rnd(s)) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * .8; emoji(ctx, '✨', 100 + rnd(s + 3) * 880, 500 + rnd(s + 9) * 1100 - ph * 60, 40); ctx.restore(); }
  });
}
/* ---------- S5 your house glows too ---------- */
function sceneYours(t) {
  const a = T.yours - .3, k = ss(vprog(t, a, T.mittens - .3)), c = P.newC; window.__xmasR = 0;
  mapAt(t, lerp(c[0] - 40, c[0] + 40, k), lerp(c[1] - 20, c[1] + 20, k), Math.exp(lerp(Math.log(2.2), Math.log(1.6), k)), 'hour=18.4&weather=clear');
  withCtx(OC, () => {
    P.newH.forEach((h, q) => { const tq = a + .3 + q * .12; if (t < tq) return; const [x, y] = uvS(h.i, h.j); if (x < 60 || x > 1020 || y < 220 || y > 1480) return;
      const kk = eBack(vprog(t, tq, tq + .25)); ctx.save(); ctx.translate(x, y - 85 * cam.z); ctx.scale(1.8 * kk, 1.8 * kk); tag(0, 0, '@' + trunc(h.name, 14), q % 3 ? '#ffffff' : '#ffd23f', 1); ctx.restore(); });
    vstamp('🏠 YOUR HOUSE GLOWS TOO ✨', 540, 300, t, a + .1, T.mittens - .3, 64, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
    vstamp('👉 FOLLOW = YOUR HOUSE LIGHTS UP', 540, 440, t, T.justf - .1, T.mittens - .3, 50, '#ff8fa3', .02, 'rgba(10,12,26,.92)');
  });
}
/* ---------- S6 Mittens finally comes out ---------- */
function sceneMittens(t) {
  cabinRoom(t, true);
  ctx.save(); rrect(ctx, 310, 350, 460, 360, 12); ctx.clip(); bulbs(300, 610, 780, 600, 10, t, 50, 10); bulbs(300, 470, 780, 480, 10, t + 1, 40, 8); ctx.restore();
  const gl = ctx.createRadialGradient(540, 530, 40, 540, 530, 520); gl.addColorStop(0, 'rgba(255,200,120,.25)'); gl.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, 1080, 1400);
  const door = bigTower(900, 1620, .8, t);
  const k = ss(vprog(t, T.mittens + .2, T.window)), kx = lerp(door[0], 540, k), ky = lerp(door[1] + 40, 760, k) - Math.sin(k * Math.PI) * 160;
  drawKitten(kx, ky, k > .98 ? 1.3 : 1.0, { t, look: k > .98 ? [0, -1] : [-1, -.5] });
  rrect(ctx, 280, 760, 520, 26, 8); ctx.fillStyle = '#5b3a2a'; ctx.fill();
  benny(260, 1560, 1.15, { mood: 'happy', look: [1, -.6], talk: talkAt(t) });
  if (t > T.wrote - .2) { const kk = eBack(vprog(t, T.wrote - .2, T.wrote + .1)); ctx.save(); ctx.translate(540, 1080); ctx.scale(kk, kk);
    panel(-420, -100, 840, 200, 40, '#ffffff', 'rgba(0,0,0,.2)', 3); circle(ctx, -340, -20, 44, '#9aa3c7'); emoji(ctx, '👤', -340, -20, 50);
    txt('the gloomy neighbor', -270, -50, 30, '#8a8fa8', 'left', 'middle'); txt('"it\'s beautiful 😭✨"', -270, 10, 50, '#1b1728', 'left', 'middle'); ctx.restore(); }
  vstamp('🐱 MITTENS CAME OUT!', 540, 260, t, T.mittens - .1, T.wrote - .2, 76, '#ffd23f', -.02, 'rgba(10,12,26,.9)');
}
/* ---------- S7 house of the day ---------- */
function sceneHod(t) {
  const h = P.hod, a = T.hod - .3, k = ss(vprog(t, a, a + 1.4)), [x, y] = isoW(h.i, h.j); window.__xmasR = 0;
  mapAt(t, x, y - 30, Math.exp(lerp(Math.log(.6), Math.log(2.6), k)), 'hour=18.4&weather=clear');
  withCtx(OC, () => {
    if (t > T.hod + .3) { const [sx, sy] = uvS(h.i, h.j), kk = eBack(vprog(t, T.hod + .3, T.hod + .6)); ctx.save(); ctx.translate(sx, sy - 125 * cam.z); ctx.scale(2.4 * kk, 2.4 * kk); tag(0, 0, '🏆 @' + h.name, '#ffd23f', 1); ctx.restore();
      for (let s = 0; s < 18; s++) { const ph = (t * .8 + rnd(s)) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); emoji(ctx, '✨', 200 + rnd(s + 3) * 680, 600 + rnd(s + 9) * 800 - ph * 60, 44); ctx.restore(); } }
    vstamp('🏆 HOUSE OF THE DAY', 540, 300, t, T.hod - .2, T.lantern - .2, 86, '#ffd23f', -.02, 'rgba(10,12,26,.9)');
    vstamp('💡 TOMORROW: FIRST LANTERNS', 540, 300, t, T.lantern - .2, T.gn - .3, 62, '#ffffff', .02, 'rgba(10,12,26,.9)');
  });
}
/* ---------- S8 good night → santa footprints + advent calendar ---------- */
function adventBox(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 6, 170, 20, 'rgba(0,0,0,.25)');
  rrect(ctx, -160, -300, 320, 300, 18); ctx.fillStyle = '#c0392b'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 24; i++) { const c = i % 6, r = Math.floor(i / 6), dx = -138 + c * 46, dy = -280 + r * 66; rrect(ctx, dx, dy, 40, 56, 6); ctx.fillStyle = '#e74c3c'; ctx.fill(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 2.5; ctx.stroke(); txt(String(i + 1), dx + 20, dy + 30, 20, '#ffe9b0', 'center', 'middle'); }
  rrect(ctx, -170, -320, 340, 30, 10); ctx.fillStyle = '#2e8b57'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
function sceneEnd(t) {
  const cliff = t > T.wait - .2;
  bgSnow(t, { seed: 7, dusk: cliff ? .95 : .85, n: 40 });
  ellipse(ctx, 540, GROUND + 100, 460, 60, '#e6edf6', '#c9d4e4', 4); cabinSide(540, GROUND + 100, .8, 1, t);
  const ry = GROUND + 100 - 330 * .8; bulbs(540 - 260 * .8, ry + 10, 540 + 260 * .8, ry + 10, 12, t, 26, 9);
  if (cliff) {
    const k = vprog(t, T.foot - .3, T.foot + 1.2); for (let q = 0; q < 6; q++) { if (q / 6 > k) break; const u = .12 + q * .15, x = lerp(540 - 200 * .8, 540 + 200 * .8, u), y = ry - 30 - (1 - Math.abs(u - .5) * 2) * 120 + (q % 2) * 14; ellipse(ctx, x, y, 34, 18, '#2b3350', '#ffffff', 4); ellipse(ctx, x + 26, y - 6, 12, 9, '#2b3350', '#ffffff', 3); }
    if (t > T.deer - .2) for (let q = 0; q < 10; q++) { const x = 100 + q * 92, y = FEET + 170 + (q % 2) * 22; ellipse(ctx, x, y, 14, 9, '#5d6a88'); ellipse(ctx, x + 20, y, 14, 9, '#5d6a88'); }
    if (t > T.box - .3) { const kk = eBack(vprog(t, T.box - .3, T.box + .1)); ctx.save(); ctx.translate(830, FEET + 60); ctx.scale(kk, kk); adventBox(0, 0, .9); ctx.restore(); }
    if (t > T.note - .2) { const kk = eBack(vprog(t, T.note - .2, T.note + .1)); ctx.save(); ctx.translate(540, 560); ctx.rotate(-.04); ctx.scale(kk, kk); panel(-360, -110, 720, 220, 20, '#fff7e6', '#c0392b', 6);
      txt('Nice list? 🎅', 0, -40, 60, '#c0392b', 'center', 'middle'); txt('Open door 1 tomorrow ❄️', 0, 40, 44, '#1b1728', 'center', 'middle'); ctx.restore(); }
  }
  benny(cliff ? 300 : 540, FEET + 60, 1.2, { mood: cliff ? 'sad' : 'happy', look: cliff ? [.6, -1] : [0, 0], talk: talkAt(t), armsUp: vin(t, T.box, T.note) });
  vstamp("GOOD NIGHT, BENNY'S TOWN ✨", 540, 300, t, T.gn - .2, T.wait - .2, 60, '#ffffff', -.02, 'rgba(10,12,26,.9)');
  vstamp('…WAIT 😳', 540, 300, t, T.wait - .2, T.note - .3, 96, '#ff4d6d', .02, 'rgba(10,12,26,.9)');
  vstamp('🎄 TOMORROW: DOOR 1', 540, 300, t, T.tomorrow - .2, 999, 76, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
}
function endCards(t) {
  if (t >= T.follow - .2) { const kk = eBack(vprog(t, T.follow - .2, T.follow + .1)); ctx.save(); ctx.translate(540, 1720); ctx.scale(kk, kk);
    const g = ctx.createLinearGradient(-470, 0, 470, 0); g.addColorStop(0, '#ff2e63'); g.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -95, 940, 190, 40); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt("don't miss door 1 🎄", 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}
