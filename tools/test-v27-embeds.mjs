// v2.7 etapa I: mide desborde horizontal de tools/embeds-test.html a 360, 390 y 412 px y lista los elementos que se pasan del ancho. Con "shots" tambien guarda capturas en capturas/v2-7/.
import { chromium } from 'playwright'; import path from 'node:path'; import fs from 'node:fs';
const tag = process.argv[2] || 'despues'; const url = 'file:///' + path.resolve(import.meta.dirname, 'embeds-test.html').replace(/\\/g, '/');
const b = await chromium.launch(); let bad = 0;
for (const w of [360, 390, 412]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 844 }, isMobile: true, hasTouch: true }); const p = await ctx.newPage(); await p.goto(url); await p.waitForTimeout(600);
  const r = await p.evaluate(() => { const vw = document.documentElement.clientWidth; const out = []; document.querySelectorAll('.art__body *').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.right > vw + 1) out.push(e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : '') + ' right=' + Math.round(r.right)); }); return { vw, sw: document.documentElement.scrollWidth, out: [...new Set(out)] }; });
  const ok = r.sw <= r.vw && !r.out.length; if (!ok) bad++;
  console.log(w + ' px: ' + (ok ? 'SIN DESBORDE' : 'DESBORDA') + ' (scrollWidth ' + r.sw + ' / ' + r.vw + ')' + (r.out.length ? '\n   ' + r.out.join('\n   ') : ''));
  if (w === 390) { const f = path.resolve(import.meta.dirname, '..', 'capturas', 'v2-7', 'i-embeds-' + tag + '.png'); fs.mkdirSync(path.dirname(f), { recursive: true }); await p.screenshot({ path: f, fullPage: true }); }
  await ctx.close();
}
await b.close(); console.log(bad ? 'FALLAN ' + bad + ' de 3 anchos' : 'OK: 360, 390 y 412 px sin desborde');
