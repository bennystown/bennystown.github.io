import json
T=json.load(open('/tmp/ep28/T.json'))
head='''/* ===================== FOLGE 24 — door 1 snowman + freeze poll (Tue 1.12.) ===================== */
(() => {
const VDUR = %s;
const vprog = (t, a, b) => clamp((t - a) / (b - a), 0, 1), vin = (t, a, b) => t >= a && t < b, ss = x => x * x * (3 - 2 * x);
const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const T = %s;
let CAPS = [], OUT, OC, P = {};
''' % (T['dur'], json.dumps(T))
D='/tmp/ep28/'
src=head+''.join(open(D+f).read() for f in ['helpers15.js','art15.js','art16.js','rooms17.js','art19.js','scenes28.js','main28.js'])
open(D+'vid28.js','w').write(src)
s2=open('/home/claude/bennystown.github.io/index.html').read()
x="drawBenny(ctx, x, y + 4 * z, .25 * z, { pose: 'sit'"; assert x in s2; s2=s2.replace(x,"window.__noBenny || "+x)
y="if (z > .45) tag(bx, by - (BNl"; assert y in s2; s2=s2.replace(y,"if (z > .45 && !window.__noBenny) tag(bx, by - (BNl")
a="for (const sd of [-1, 1]) { armLine(c, sd * 48, ty + 22, sd * 40, ty - 100, HOOD); circle(c, sd * 40, ty - 108, 16, SKIN, OUT, lw); }"
assert s2.count(a)==1
s2=s2.replace(a,"for (const sd of [-1, 1]) { armLine(c, sd * 50, ty + 22, sd * 116, ty - 62, HOOD); circle(c, sd * 122, ty - 72, 16, SKIN, OUT, lw); }")
x2="if (z > .22 && !fade && xmasOn()) drawXmasLights(h, sx, sy, z * bk);"; assert x2 in s2; s2=s2.replace(x2,"if (z > .22 && !fade && xmasOn() && (window.__xmasR == null || Math.hypot(h.i - 3, h.j - 3) < window.__xmasR)) drawXmasLights(h, sx, sy, z * bk);")
g="const go = () => CONTROL ? startControl() : LIVE ? startLive() : start();"; assert g in s2
open(D+'page/index.html','w').write(s2.replace(g,src+"\n"+g).replace("https://bennystown.goatcounter.com","about:blank"))
print('built', len(src))
