// v2.6 C: mide el titulo de la nota grande de la tapa (lineas, caracteres/linea, % ancho de la foto) y el ancho/padding de los titulos de las 2 chicas. node audit-v26-tapa.mjs [query]
import { chromium } from 'playwright';
const q = process.argv[2] || ''; const b = await chromium.launch();
for (const w of [1024, 1280, 1440]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage();
  await p.goto('http://127.0.0.1:8765/index.html' + (q ? '?' + q : '')); await p.waitForTimeout(400);
  const r = await p.evaluate(() => {
    const lines = el => { const rg = document.createRange(); rg.selectNodeContents(el); const ys = new Map(); for (const rc of rg.getClientRects()) { const k = Math.round(rc.top / 4); ys.set(k, Math.max(ys.get(k) || 0, rc.right - rc.left)); } return ys.size; };
    const h = document.querySelector('.tapa__lead h2'), a = h.querySelector('a'), t = a.textContent.trim(), n = lines(a);
    const fig = document.querySelector('.tapa__lead .fig'), lead = document.querySelector('.tapa__lead');
    const cs = getComputedStyle(h);
    const two = [...document.querySelectorAll('.tapa__two .card--tapa2')].map(c => { const h3 = c.querySelector('h2,h3'), ct = c.querySelector('.card__txt'), a = h3.querySelector('a'), rg = document.createRange(); rg.selectNodeContents(a); const rs = [...rg.getClientRects()]; const col = c.parentElement; const cr = col.getBoundingClientRect(), hr = h3.getBoundingClientRect(), fr = c.querySelector('.fig').getBoundingClientRect(); return { colL: Math.round(cr.left), colR: Math.round(cr.right), fotoL: Math.round(fr.left), fotoR: Math.round(fr.right), h3L: Math.round(hr.left), h3R: Math.round(hr.right), textoR: Math.round(Math.max(...rs.map(x => x.right))), padL: getComputedStyle(col).paddingLeft, padR: getComputedStyle(col).paddingRight, wrap: getComputedStyle(h3).textWrap, lineas: lines(a) }; });
    return { w: innerWidth, fotoPct: Math.round(fig.getBoundingClientRect().width / lead.getBoundingClientRect().width * 100), fotoPx: Math.round(fig.getBoundingClientRect().width), textoPx: Math.round(h.getBoundingClientRect().width), fs: cs.fontSize, lineas: n, charsPorLinea: +(t.length / n).toFixed(1), len: t.length, two };
  });
  console.log(JSON.stringify(r));
}
await b.close();
