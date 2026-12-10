/* ---------- Benny's cabin interior seen INTO A CORNER (two walls + floor), warm light ---------- */
// room coords: a = along the LEFT wall (0 = corner), b = along the RIGHT wall, z = height (0 floor .. 1 ceiling)
const RC = { x: 540, y: 1180 };
function P3(a, b, z) { const hp = (920 + 840 * Math.min(1.6, a + b)) * .45; return [RC.x - 540 * a + 540 * b, RC.y + 380 * a + 380 * b - z * hp]; }
function quad(ps, fill, st, lw) { poly(ctx, ps, fill, st || null, lw || 0); }
// affine map of a local w x h box onto a wall/face: o = origin corner (top-left), ex = point at local (w,0), ey = point at local (0,h)
function onFace(o, ex, ey, w, h, fn) { ctx.save(); ctx.transform((ex[0] - o[0]) / w, (ex[1] - o[1]) / w, (ey[0] - o[0]) / h, (ey[1] - o[1]) / h, o[0], o[1]); fn(); ctx.restore(); }
const leftWall = (a0, a1, z0, z1, w, h, fn) => onFace(P3(a0, 0, z1), P3(a1, 0, z1), P3(a0, 0, z0), w, h, fn);   // local x runs away from the corner
const rightWall = (b0, b1, z0, z1, w, h, fn) => onFace(P3(0, b0, z1), P3(0, b1, z1), P3(0, b0, z0), w, h, fn);
const onFloor = (a0, a1, b0, b1, w, h, fn) => onFace(P3(a0, b0, 0), P3(a1, b0, 0), P3(a0, b1, 0), w, h, fn);
// a 3D box with its three visible faces (+a side, +b side, top)
function box3(a0, a1, b0, b1, z0, z1, col, o) { o = o || {}; const sh = (c, k) => mixc(c, '#1b1728', k);
  quad([P3(a1, b0, z0), P3(a1, b1, z0), P3(a1, b1, z1), P3(a1, b0, z1)], o.sideA || sh(col, .18), O_, o.lw || 4);
  quad([P3(a0, b1, z0), P3(a1, b1, z0), P3(a1, b1, z1), P3(a0, b1, z1)], o.sideB || sh(col, .08), O_, o.lw || 4);
  quad([P3(a0, b0, z1), P3(a1, b0, z1), P3(a1, b1, z1), P3(a0, b1, z1)], o.top || col, O_, o.lw || 4); }
function cozyRoom(t, warm) {
  // walls (log rows) + floor planks
  quad([P3(0, 0, 0), P3(1.7, 0, 0), P3(1.7, 0, 2.6), P3(0, 0, 2.6)], '#8a5a33');
  quad([P3(0, 0, 0), P3(0, 1.7, 0), P3(0, 1.7, 2.6), P3(0, 0, 2.6)], '#7d512f');
  for (let k = 1; k < 34; k++) { const z = k / 13; line(ctx, ...P3(0, 0, z), ...P3(1.7, 0, z), 'rgba(50,28,14,.45)', 4); line(ctx, ...P3(0, 0, z), ...P3(0, 1.7, z), 'rgba(50,28,14,.45)', 4);
    line(ctx, ...P3(0, 0, z - .018), ...P3(1.7, 0, z - .018), 'rgba(255,220,170,.12)', 5); line(ctx, ...P3(0, 0, z - .018), ...P3(0, 1.7, z - .018), 'rgba(255,220,170,.10)', 5); }
  line(ctx, ...P3(0, 0, 0), ...P3(0, 0, 2.6), 'rgba(40,22,10,.55)', 6);
  quad([P3(0, 0, 0), P3(1.8, 0, 0), [-300, 2000], [1400, 2000], P3(0, 1.8, 0)], '#6b4428');
  for (let k = 1; k < 12; k++) { const b = k / 7; line(ctx, ...P3(0, b, 0), ...P3(1.8, b, 0), 'rgba(40,22,10,.35)', 3); }
  // ceiling beams
  // window on the left wall (snowy evening outside)
  leftWall(.5, .82, .42, .78, 300, 300, () => { rrect(ctx, -14, -14, 328, 328, 14); ctx.fillStyle = '#4a2f1c'; ctx.fill(); const g = ctx.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, '#1d2a55'); g.addColorStop(1, '#6a7fb3'); ctx.fillStyle = g; ctx.fillRect(0, 0, 300, 300);
    ctx.fillStyle = '#e8eef8'; ctx.fillRect(0, 230, 300, 70); for (let k = 0; k < 4; k++) pine(30 + k * 80, 240, 90, '#16271f', true); for (let k = 0; k < 14; k++) circle(ctx, rnd(k + 2) * 300, (rnd(k + 7) * 300 + t * 40) % 230, 3, 'rgba(255,255,255,.8)');
    line(ctx, 150, 0, 150, 300, '#4a2f1c', 14); line(ctx, 0, 150, 300, 150, '#4a2f1c', 14); rrect(ctx, -24, 296, 348, 26, 8); ctx.fillStyle = '#5b3a24'; ctx.fill(); });
}
function coldWarm(warm) { // cold blue dusk -> warm orange glow (drawn over the room)
  ctx.fillStyle = `rgba(30,45,95,${.38 * (1 - warm)})`; ctx.fillRect(0, 0, 1080, 1920);
  ctx.fillStyle = `rgba(255,140,50,${.14 * warm})`; ctx.fillRect(0, 0, 1080, 1920); }
let GLQ = null; function flushGlow() { const q = GLQ || []; GLQ = null; ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const g of q) glowAt(...g); ctx.restore(); }
function glowAt(x, y, r, a, col) { if (a <= 0) return; if (GLQ) { GLQ.push([x, y, r, a * .6, col]); return; } const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${col || '255,190,110'},${a})`); g.addColorStop(1, `rgba(${col || '255,190,110'},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
function vignette() { const g = ctx.createRadialGradient(540, 1100, 400, 540, 1100, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(20,8,0,.55)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); }
/* ---- living-room pieces ---- */
function cozyRug(k) { if (k <= 0) return; onFloor(.2, .2 + .62 * k, .28, .82, 600, 520, () => { rrect(ctx, 0, 0, 600, 520, 60); ctx.fillStyle = '#b5452e'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
  rrect(ctx, 34, 34, 532, 452, 44); ctx.strokeStyle = '#f2c46d'; ctx.lineWidth = 10; ctx.stroke(); for (let q = 0; q < 5; q++) { ctx.beginPath(); ctx.moveTo(300, 90 + q * 85); ctx.lineTo(380, 130 + q * 85); ctx.lineTo(300, 170 + q * 85); ctx.lineTo(220, 130 + q * 85); ctx.closePath(); ctx.strokeStyle = 'rgba(242,196,109,.7)'; ctx.lineWidth = 6; ctx.stroke(); } }); }
function cozyCouch(drop, t) { // big velvet couch against the left wall, drops in with a squash
  const dz = drop, sq = 1; const C = '#2f6b4f', Cl = '#3d8562';
  const z = v => v + dz;
  box3(.12, .9, .03, .3, z(0), z(.06), '#3b2416');                   // base
  box3(.12, .9, .03, .12, z(.06), z(.36), C, { top: Cl });            // backrest
  box3(.18, .51, .12, .3, z(.06), z(.17), Cl, { top: '#4f9a72' });    // seat cushions
  box3(.51, .84, .12, .3, z(.06), z(.17), Cl, { top: '#4f9a72' });
  box3(.08, .18, .03, .3, z(.06), z(.24), C, { top: Cl });           // arms
  box3(.84, .94, .03, .3, z(.06), z(.24), C, { top: Cl });
  // pillows + knitted throw
  for (const [a, col] of [[.3, '#f2b43c'], [.42, '#e9e1cf'], [.68, '#c0582f']]) { const p = P3(a, .15, z(.27)); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(-.35); rrect(ctx, -46, -40, 92, 80, 26); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  quad([P3(.58, .1, z(.2)), P3(.74, .1, z(.2)), P3(.74, .3, z(.17)), P3(.76, .31, z(.04)), P3(.6, .31, z(.04)), P3(.58, .3, z(.17))], '#d9c3a0', O_, 4);
  for (let q = 1; q < 5; q++) line(ctx, ...P3(.58 + q * .035, .11, z(.19)), ...P3(.6 + q * .035, .3, z(.05)), 'rgba(140,110,70,.6)', 3); }
function cozyLamp(a, b, on, k) { if (k <= 0) return; const base = P3(a, b, 0), top = P3(a, b, .5); ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.5);
  ellipse(ctx, base[0], base[1], 40, 12, '#2b2b36', O_, 4); line(ctx, base[0], base[1], top[0], top[1], O_, 12); line(ctx, base[0], base[1], top[0], top[1], '#c9a24a', 6);
  poly(ctx, [[top[0] - 62, top[1] + 10], [top[0] + 62, top[1] + 10], [top[0] + 38, top[1] - 80], [top[0] - 38, top[1] - 80]], on > 0 ? mixc('#e9d7b0', '#ffe9b0', on) : '#d8c8a8', O_, 5); ctx.restore();
  glowAt(top[0], top[1] - 30, 520, .55 * on); }
function fairyLights(t, k) { if (k <= 0) return; const n = 16; ctx.strokeStyle = '#2b2b36'; ctx.lineWidth = 3; ctx.beginPath();
  for (let q = 0; q <= n; q++) { const b = .05 + q / n * 1.1, p = P3(0, b, .9 - .03 * Math.sin(q / n * Math.PI * 4)); q ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
  for (let q = 0; q <= n; q++) { if (q / n > k) break; const b = .05 + q / n * 1.1, p = P3(0, b, .9 - .03 * Math.sin(q / n * Math.PI * 4)), tw = .75 + .25 * Math.sin(t * 3 + q * 1.7); glowAt(p[0], p[1] + 8, 60, .5 * tw); circle(ctx, p[0], p[1] + 8, 9, ['#ffd56b', '#ff8a5c', '#ffe9a8'][q % 3], O_, 2); } }
function frames(k) { const items = [[.2, .4, '🏔️', '#c8a165'], [.33, .44, '🐱', '#8a5a33'], [.24, .62, '🏠', '#c8a165']];
  items.forEach(([a, z, e, col], i) => { const kk = ss(clamp(k * 3 - i, 0, 1)); if (kk <= 0) return; leftWall(a, a + .1, z, z + .16, 160, 160, () => { ctx.globalAlpha = kk; rrect(ctx, 0, 0, 160, 160, 8); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = '#f4ead6'; ctx.fillRect(18, 18, 124, 124); emoji(ctx, e, 80, 84, 90); }); }); }
function wallShelf(k, t) { if (k <= 0) return; rightWall(.25, .62, .5, .56, 400, 60, () => { ctx.globalAlpha = Math.min(1, k * 1.5); rrect(ctx, 0, 30, 400, 26, 6); ctx.fillStyle = '#5b3a24'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); });
  const it = [[.3, '🪴', 70], [.4, '📚', 60], [.5, '🕯️', 50], [.57, '🕯️', 40]]; it.forEach(([b, e, s]) => { const p = P3(0, b, .56); ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.5); emoji(ctx, e, p[0], p[1] - s * .45, s); ctx.restore(); if (e === '🕯️') glowAt(p[0], p[1] - s, 90, .35 * k * (.85 + .15 * Math.sin(t * 9 + b * 20))); }); }
function coffeeTable(k, t) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.5); box3(.38, .62, .42, .6, 0, .02, '#5b3a24'); for (const [a, b] of [[.4, .44], [.6, .44], [.4, .58], [.6, .58]]) { const p0 = P3(a, b, 0), p1 = P3(a, b, .13); line(ctx, p0[0], p0[1], p1[0], p1[1], O_, 9); line(ctx, p0[0], p0[1], p1[0], p1[1], '#6b4428', 5); }
  box3(.36, .64, .4, .62, .13, .155, '#8a5a33', { top: '#a06a3c' }); const m = P3(.48, .5, .155); emoji(ctx, '☕', m[0], m[1] - 26, 56);
  for (let q = 0; q < 3; q++) { const ph = (t * .6 + q / 3) % 1; circle(ctx, m[0] + Math.sin(ph * 6 + q) * 8, m[1] - 60 - ph * 90, 8 + ph * 10, `rgba(255,255,255,${.5 * (1 - ph)})`); } ctx.restore(); }
/* ---- fireplace on the right wall: the whole stone face is drawn, THEN the opening, so no stone is missing ---- */
function stoneFace(w, h, rowsShown, seed) { const rh = 46, rows = Math.ceil(h / rh); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
  for (let r = 0; r < rows; r++) { const part = clamp(rowsShown - r, 0, 1); if (part <= 0) continue; const drop = (1 - ss(part)) * 80, y = h - (r + 1) * rh - drop; ctx.globalAlpha = Math.min(1, part * 1.6);
    let x = r % 2 ? -36 : 0; let c = 0; while (x < w) { const sw = 62 + rnd(seed + r * 13 + c) * 30; rrect(ctx, x + 3, y + 3, sw - 6, rh - 6, 12); ctx.fillStyle = ['#9a948a', '#aca59a', '#857e74', '#b4ada2'][(r + c) % 4]; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); x += sw; c++; } }
  ctx.restore(); ctx.globalAlpha = 1; }
function stones3(map, w, h, rowsShown, seed, dark) { const rh = 46, rows = Math.ceil(h / rh);
  for (let r = 0; r < rows; r++) { const part = clamp(rowsShown - r, 0, 1); if (part <= 0) continue; const drop = (1 - ss(part)) * 80, y0 = Math.max(0, h - (r + 1) * rh - drop), y1 = Math.max(0, h - r * rh - drop); ctx.save(); ctx.globalAlpha = Math.min(1, part * 1.6);
    let x = r % 2 ? -36 : 0, c = 0; while (x < w) { const sw = 62 + rnd(seed + r * 13 + c) * 30, xa = Math.max(0, x + 3), xb = Math.min(w, x + sw - 3);
      if (xb > xa + 4) { const col = ['#9a948a', '#aca59a', '#857e74', '#b4ada2'][(r + c) % 4]; poly(ctx, [map(xa, y0 + 3), map(xb, y0 + 3), map(xb, y1 - 3), map(xa, y1 - 3)], dark ? mixc(col, '#1b1728', .25) : col, O_, 3.5); }
      x += sw; c++; } ctx.restore(); } }
function cozyFireplace(t, build, fire) { const b0 = .4, b1 = .85, d = .16, Fw = 400, dd = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), Fh = Math.round(Fw * (P3(d, b0, 0)[1] - P3(d, b0, .42)[1]) / dd(P3(d, b0, .42), P3(d, b1, .42))), rowsF = Fh / 46;
  const n = build * (rowsF + 7);   // first the hearth (rowsF rows), then the chimney breast up to the ceiling
  // hearth body (front face at a = d, side face at b = b1)
  if (n > 0) { onFace(P3(0, b1, .42), P3(d, b1, .42), P3(0, b1, 0), 160, Fh, () => { stoneFace(160, Fh, n, 7); ctx.fillStyle = 'rgba(20,10,5,.25)'; ctx.fillRect(0, 0, 160, Fh); });
    onFace(P3(d, b0, .42), P3(d, b1, .42), P3(d, b0, 0), Fw, Fh, () => { stoneFace(Fw, Fh, n, 3);
      if (n >= rowsF) { const k = ss(clamp(n - rowsF, 0, 1)); ctx.globalAlpha = k; ctx.beginPath(); ctx.moveTo(90, Fh); ctx.lineTo(90, Fh * .45); ctx.quadraticCurveTo(200, Fh * .45 - 80, 310, Fh * .45); ctx.lineTo(310, Fh); ctx.closePath(); ctx.fillStyle = '#1a1010'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 6; ctx.stroke();
        // keystones around the arch
        for (let q = 0; q <= 6; q++) { const an = Math.PI + q / 6 * Math.PI, cx = 200 + Math.cos(an) * 128, cy = Fh * .45 + 5 + Math.sin(an) * 70; ctx.save(); ctx.translate(cx, cy); ctx.rotate(an + Math.PI / 2); rrect(ctx, -20, -16, 40, 32, 8); ctx.fillStyle = '#c4bdb1'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
        if (fire > 0) { for (let q = 0; q < 3; q++) { rrect(ctx, 120 + q * 45, Fh - 44 - (q % 2) * 14, 110, 30, 14); ctx.fillStyle = '#6b4226'; ctx.fill(); ctx.strokeStyle = O_; ctx.lineWidth = 4; ctx.stroke(); }
          for (let q = 0; q < 8; q++) { const fx = 130 + q * 20 + Math.sin(t * 7 + q) * 6, hh = (120 + 45 * Math.sin(t * 5 + q * 2)) * fire; ctx.beginPath(); ctx.moveTo(fx - 26, Fh - 40); ctx.quadraticCurveTo(fx - 20, Fh - 40 - hh * .6, fx, Fh - 40 - hh); ctx.quadraticCurveTo(fx + 20, Fh - 40 - hh * .6, fx + 26, Fh - 40); ctx.closePath(); ctx.fillStyle = ['#ff6a2b', '#ffb02e', '#ffd86b'][q % 3]; ctx.globalAlpha = .92 * k; ctx.fill(); }
          ctx.globalAlpha = 1; } } });
    // mantel shelf
    if (n >= rowsF + 1) { const k = ss(clamp(n - rowsF - 1, 0, 1)); ctx.save(); ctx.globalAlpha = k; box3(0, d + .04, b0 - .03, b1 + .03, .42, .46, '#5b3a24', { top: '#7a4f2c' }); ctx.restore(); }
    // chimney breast up to the ceiling
    const nc = n - rowsF - 1; if (nc > 0) { const c0 = .48, c1 = .77, dc = .1, Ch = Math.round(260 * (P3(dc, c0, .46)[1] - P3(dc, c0, 2.6)[1]) / dd(P3(dc, c0, .46), P3(dc, c1, .46))), rs = nc * Ch / 46 / 6;
      quad([P3(0, c1, .46), P3(dc, c1, .46), P3(dc, c1, 2.6), P3(0, c1, 2.6)], '#5e584f', O_, 4); quad([P3(dc, c0, .46), P3(dc, c1, .46), P3(dc, c1, 2.6), P3(dc, c0, 2.6)], '#6f695f', O_, 4);
      stones3((u, v) => P3(u / 100 * dc, c1, lerp(2.6, .46, v / Ch)), 100, Ch, rs, 9, true);
      stones3((u, v) => P3(dc, lerp(c0, c1, u / 260), lerp(2.6, .46, v / Ch)), 260, Ch, rs, 11); } }
  if (fire > 0) { ctx.save(); ctx.globalAlpha = fire; for (const [b, e, sz] of [[.47, '🕯️', 48], [.8, '🕯️', 40], [.62, '🎄', 52]]) { const p = P3(d * .6, b, .46); emoji(ctx, e, p[0], p[1] - sz * .45, sz); glowAt(p[0], p[1] - sz, 80, e === '🕯️' ? .4 : 0); }
    for (const b of [.54, .72]) { const p = P3(d + .03, b, .4); emoji(ctx, '🧦', p[0], p[1] + 30, 54); } ctx.restore(); }
  if (fire > 0) { const p = P3(d, (b0 + b1) / 2, .12); glowAt(p[0], p[1], 900, .55 * fire, '255,150,60'); } }
