// v2.7 J: scroll horizontal (scrollWidth > ancho) en 360, 390, 412, 1280 y 1440 para las paginas principales. node audit-v26-overflow.mjs [query]
import { chromium } from 'playwright';
const q = process.argv[2] ? '?' + process.argv[2] : ''; const b = await chromium.launch(); let bad = 0;
for (const w of [360, 390, 412, 1280, 1440]) for (const pg of ['index', 'seccion', 'nota-413027', 'diputados', 'senadores', 'legislador-agustina-roldan', 'index-anterior']) {
  const mob = w < 768; const p = await (await b.newContext({ viewport: { width: w, height: 844 }, isMobile: mob, hasTouch: mob })).newPage();
  await p.goto((process.env.BASE || 'http://127.0.0.1:8765/') + pg + '.html' + q); await p.addStyleTag({ content: '*{content-visibility:visible!important}' }); await p.waitForTimeout(400);
  const r = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  if (r[0] > r[1]) { bad++; console.log('SCROLL H', w, pg, r); }
  await p.close();
}
console.log(bad ? bad + ' con scroll horizontal' : 'sin scroll horizontal en 5 anchos x 7 paginas'); await b.close();
