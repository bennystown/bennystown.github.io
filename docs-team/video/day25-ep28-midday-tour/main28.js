/* ======================= MASTER ======================= */
async function frame(t) {
  OC.setTransform(1, 0, 0, 1, 0, 0); OC.globalAlpha = 1; OC.filter = 'none';
  const [a, b] = W3A(T), f = .35;
  const in3 = t > a && t < b, fadeIn = vprog(t, a, a + f), fadeOut = 1 - vprog(t, b - f, b);
  if (!in3 || fadeIn < 1 || fadeOut < 1) sceneMap(t);
  if (in3) { const c = shot3D(t); OC.save(); OC.globalAlpha = Math.min(fadeIn, fadeOut); OC.drawImage(c, 0, 0, 1080, 1920); OC.restore(); }
  withCtx(OC, () => {
    overlays(t);
    if (t < T.follow - .2) vCaption(t);
    if (t < .15) { ctx.fillStyle = `rgba(0,0,0,${1 - t / .15})`; ctx.fillRect(0, 0, 1080, 1920); }
    if (t > VDUR - .5) { ctx.fillStyle = `rgba(0,0,0,${(t - (VDUR - .5)) / .5})`; ctx.fillRect(0, 0, 1080, 1920); }
  });
  return OUT.toDataURL('image/jpeg', .92);
}
window.EP = {
  DUR: VDUR, T,
  async init(caps, mouth, nNew) {
    await loadThree(); if (!W3D.built) build3D();
    CAPS = caps; P.mouth = mouth; bennyNow = () => null;
    OUT = document.createElement('canvas'); OUT.width = 1080; OUT.height = 1920; OC = OUT.getContext('2d');
    DPR = 1; VW = 1080; VH = 1920; cv.width = 1080; cv.height = 1920; cv.style.width = '1080px'; cv.style.height = '1920px'; FX = 540; FY = 960;
    window.__globe = true; window.__noBenny = true;
    P.nNew = nNew; const pool0 = HOUSES.slice(-Math.max(nNew, 3)).filter(h => h.name !== 'ella67004'), L = pool0[pool0.length - 1]; let mi = L.i, mj = L.j;
    P.newH = HOUSES.slice(-300).filter(h => h.name !== 'ella67004').map(h => [h, Math.hypot(h.i - mi, h.j - mj)]).sort((x, y) => x[1] - y[1]).slice(0, 24).map(x => x[0]);
    mi = P.newH.reduce((a, h) => a + h.i, 0) / P.newH.length; mj = P.newH.reduce((a, h) => a + h.j, 0) / P.newH.length; P.newC = isoW(mi, mj); P.you = P.newH[0];
    P.bank = TOWN.bankCents;
    return JSON.stringify({ n: HOUSES.length, you: P.you.name, bank: P.bank, adv: adventDay() });
  },
  frame,
};
})();
