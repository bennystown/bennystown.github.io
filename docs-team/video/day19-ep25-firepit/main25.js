/* ======================= MASTER ======================= */
const SCENES = [['hook', 0], ['what', T.new0 - .2], ['buy', T.yest - .3], ['dist', T.notone - .3], ['fire', T.three - .3], ['cookies', T.door2 - .3], ['mittens', T.look - .3], ['hod', T.hod - .3]];
const FLASHES = SCENES.slice(1).map(s => s[1]).concat([T.sixty - .3, T.snowstop - .3, T.neigh - .3, T.cookies - .3]);
function sceneAt(t) { let s = SCENES[0][0]; for (const [n, a] of SCENES) if (t >= a) s = n; return s; }
async function frame(t) {
  OC.setTransform(1, 0, 0, 1, 0, 0); OC.globalAlpha = 1; OC.filter = 'none';
  const sc = sceneAt(t), MAP = { what: sceneWhat, dist: sceneDistricts, hod: sceneHOD };
  if (MAP[sc]) MAP[sc](t); else withCtx(OC, () => ({ hook: sceneHook, buy: sceneBuy, fire: sceneFire, cookies: sceneCookies, mittens: sceneMittens })[sc](t));
  withCtx(OC, () => {
    endCards(t);
    if (t < T.follow - .2) vCaption(t);
    for (const c of FLASHES) if (vin(t, c, c + .14)) { ctx.fillStyle = `rgba(255,255,255,${.45 * (1 - (t - c) / .14)})`; ctx.fillRect(0, 0, 1080, 1920); }
    if (t < .12) { ctx.fillStyle = `rgba(0,0,0,${1 - t / .12})`; ctx.fillRect(0, 0, 1080, 1920); }
    if (t > VDUR - .5) { ctx.fillStyle = `rgba(0,0,0,${(t - (VDUR - .5)) / .5})`; ctx.fillRect(0, 0, 1080, 1920); }
  });
  return OUT.toDataURL('image/jpeg', .92);
}
window.EP = {
  DUR: VDUR, T,
  async init(caps, mouth, nNew) {
    CAPS = caps; P.mouth = mouth; bennyNow = () => null;
    OUT = document.createElement('canvas'); OUT.width = 1080; OUT.height = 1920; OC = OUT.getContext('2d');
    DPR = 1; VW = 1080; VH = 1920; cv.width = 1080; cv.height = 1920; cv.style.width = '1080px'; cv.style.height = '1920px'; FX = 540; FY = 960;
    window.__globe = true; window.__noBenny = true;
    P.nNew = nNew; const pool0 = HOUSES.slice(-Math.max(nNew, 3)).filter(h => h.name !== 'ella67004'), L = pool0[pool0.length - 1]; let mi = L.i, mj = L.j;
    P.newH = HOUSES.slice(-300).filter(h => h.name !== 'ella67004').map(h => [h, Math.hypot(h.i - mi, h.j - mj)]).sort((x, y) => x[1] - y[1]).slice(0, 24).map(x => x[0]);
    mi = P.newH.reduce((a, h) => a + h.i, 0) / P.newH.length; mj = P.newH.reduce((a, h) => a + h.j, 0) / P.newH.length; P.newC = isoW(mi, mj); P.you = P.newH[0];
    P.bank = TOWN.bankCents; P.hod = HOUSES.find(h => h.name === 'waltuhred');
    return JSON.stringify({ n: HOUSES.length, you: P.you.name, bank: P.bank, hod: P.hod && P.hod.i, fp: TOWN.milestones.firePit });
  },
  frame,
};
})();
