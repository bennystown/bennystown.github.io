/* ======================= FOLGE 28 — Mittags-Rundgang (Tue 8.12.) ======================= */
const XM = () => W3.XMAS;
function mapAt2(t, u, v, z) { const [x, y] = isoW(u, v); camXY(x, y, z); setHash('hour=12.5&weather=snow&advday=8'); S.T = 500 + t; draw(); OC.drawImage(cv, 0, 0, 1080, 1920); }
// camera keyframes [t, u, v, zoom]; long hops fly out and back in (no hard cuts)
let KF = null;
function keyframes() { if (KF) return KF; const X = XM(), mk = X.drinks[0], ice = X.ice[0], sl = X.sleigh[0], sk = W3.SKI_C, c2 = W3.C2;
  return KF = [[0, 3, 3, .55], [T.new0 - .3, 3.2, 3.4, 1.0], [T.first - .3, 4.5, 5.5, 1.35], [T.cocoa - .4, mk[0] + .2, mk[1] + .35, 3.3], [T.next - .2, mk[0] + .25, mk[1] + .4, 3.6],
    [T.wait - .3, ice[0] + .5, ice[1] + .5, 1.2], [T.me - .1, ice[0] + .1, ice[1] + .15, 3.2], [T.hall - .2, ice[0] + .1, ice[1] + .15, 3.4], [T.nick - .2, sl[0], sl[1] - .25, 3.6], [T.walk - .5, sl[0], sl[1] - .25, 4.0],
    [T.outside - .3, c2[0] + 20, c2[1] - 40, .16], [T.giant + .2, sk[0] - 30, sk[1] + 35, .075], [T.follow - .3, sk[0] - 25, sk[1] + 28, .085], [99, sk[0] - 25, sk[1] + 28, .09]]; }
function camAt(t) { const K = keyframes(); let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = ss(clamp((t - a[0]) / (b[0] - a[0]), 0, 1));
  const d = Math.hypot(b[1] - a[1], b[2] - a[2]), zA = Math.log(a[3]), zB = Math.log(b[3]), dip = d > 8 ? Math.log(Math.min(a[3], b[3])) - Math.log(Math.max(1, d / 6)) : null;
  let z = lerp(zA, zB, k); if (dip != null) z = Math.min(z, lerp(zA, zB, k) - Math.sin(k * Math.PI) * (Math.max(zA, zB) - dip) * .9);
  return [lerp(a[1], b[1], k), lerp(a[2], b[2], k), Math.exp(z)]; }
const W3A = T => [T.walk - .1, T.outside - .35];   // 3D segment
function shot3D(t) { const [a, b] = W3A(T), k = ss(vprog(t, a, b)); return W3D.shot({ x: 3.2, z: lerp(7.3, 5.6, k), yaw: Math.PI + Math.sin(k * 2.2) * .18, pitch: -.06, t: t, w: 1080, h: 1920, bob: Math.sin(t * 7) * .012 }); }
function sceneMap(t) { const [u, v, z] = camAt(t); mapAt2(t, u, v, z); }
function overlays(t) {
  // little talking Benny in the corner (map parts only)
  const [a, b] = W3A(T); const inMap = t < a - .2 || t > b + .2;
  vstamp('🗺️ QUICK TOUR!', 540, 300, t, 0, T.new0 - .2, 84, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp("👋 I'M BENNY", 540, 300, t, T.new0 - .2, T.every - .1, 80, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp('🏠 FOLLOW = YOUR OWN HOUSE', 540, 300, t, T.every - .1, T.first - .2, 60, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('🎪 STOP 1: THE MARKET', 540, 300, t, T.first - .2, T.cocoa - .3, 64, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp('☕ HOT COCOA HUT', 540, 300, t, T.cocoa - .3, T.next - .2, 74, '#ffd23f', -.02, 'rgba(10,12,26,.92)');
  vstamp('2€ A CUP', 540, 440, t, T.two - .1, T.next - .2, 60, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp('🌳 STOP 2: THE PARK', 540, 300, t, T.next - .2, T.me - .2, 64, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('😳 IS THAT ME?!', 540, 300, t, T.me - .2, T.ice - .3, 80, '#8fd3ff', .02, 'rgba(10,12,26,.92)');
  vstamp('🧊 ICE BENNY!', 540, 300, t, T.ice - .3, T.hall - .2, 84, '#8fd3ff', -.02, 'rgba(10,12,26,.92)');
  vstamp('🏛️ STOP 3: TOWN HALL', 540, 300, t, T.hall - .2, T.nick - .2, 62, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp("🎅 ST. NICHOLAS' SLEIGH", 540, 300, t, T.nick - .2, T.walk - .2, 60, '#ff6b6b', -.02, 'rgba(10,12,26,.92)');
  vstamp('🚶 WALK IT IN 3D', 540, 300, t, T.walk, T.snowy - .1, 72, '#ffffff', .02, 'rgba(10,12,26,.88)');
  vstamp('❄️ SNOW UNTIL NEW YEAR', 540, 300, t, T.snowy - .1, T.outside - .4, 62, '#8fd3ff', -.02, 'rgba(10,12,26,.88)');
  vstamp('⛰️ OUTSIDE THE TOWN…', 540, 300, t, T.outside - .2, T.giant - .1, 64, '#ffffff', .02, 'rgba(10,12,26,.92)');
  vstamp('A GIANT SNOW HILL!', 540, 300, t, T.giant - .1, T.build - .1, 76, '#ffffff', -.02, 'rgba(10,12,26,.92)');
  vstamp('💬 WHAT SHOULD WE BUILD?', 540, 300, t, T.build - .1, T.follow - .2, 58, '#ffd23f', .02, 'rgba(10,12,26,.92)');
  if (t >= T.follow - .2) { const kk = eBack(vprog(t, T.follow - .2, T.follow + .1)); ctx.save(); ctx.translate(540, 1720); ctx.scale(kk, kk);
    const g = ctx.createLinearGradient(-470, 0, 470, 0); g.addColorStop(0, '#ff2e63'); g.addColorStop(1, '#ff8a3d'); rrect(ctx, -470, -95, 940, 190, 40); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke();
    otxt('FOLLOW = YOUR OWN HOUSE 🏠', 0, -26, 52, '#fff', 9, 'rgba(90,0,30,.6)'); txt('comment your idea for the hill 👇', 0, 48, 34, '#fff', 'center', 'middle'); ctx.restore(); }
}
