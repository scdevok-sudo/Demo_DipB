// v2.7 J: capturas comparativas antes (v2.6, carpeta A) y despues (actual, carpeta B) a 390 px, 1x, en JPEG liviano, para auditorias/img-v2-7/.
// node audit-v27-shots.mjs <carpetaV26> <carpetaActual> <salidaDir>
import { chromium } from 'playwright'; import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [A, B, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const ITEMS = [
  { n: '01-tapa-lupa', page: 'index', clip: [0, 0, 390, 700] },
  { n: '02-legisladores', page: 'index', sel: '.legband >> nth=0', extra: [['celeste', 'legis=celeste']] },
  { n: '03-chicas-tras-modulo', page: 'index', sel: '.udband >> nth=1' },
  { n: '04-grandes', page: 'index', sel: '.f2band >> nth=0', maxh: 900 },
  { n: '05-recomendadas', page: 'index', sel: '.recomband', maxh: 900 },
  { n: '06-secciones', page: 'index', sel: '.stripband', maxh: 1300 },
  { n: '07-banner-cuadrado', page: 'index', sel: 'main.home>.adz', extra: [['grande', 'banner_m=grande']] },
  { n: '08-banner-horizontal', page: 'index', selA: 'main.home>.adband', selB: '.strip__ad' },
  { n: '09-zocalo', page: 'index', sel: 'footer.ftr', maxh: 900 },
  { n: '10-nota-meta', page: 'nota-413361', clipEl: ['.art__head', '.art__meta'] },
  { n: '11-nota-compartir-etiquetas', page: 'nota-413361', clipEl: ['.share', '.art__tags'], bAlso: true },
  { n: '12-legisladores-pagina', page: 'diputados', clip: [0, 60, 390, 520] },
  { n: '13-perfil', page: 'legislador', clip: [0, 60, 390, 620] },
];
const b = await chromium.launch();
const shot = async (dir, it, file, q, which) => {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); const p = await ctx.newPage();
  await p.goto(pathToFileURL(path.resolve(dir, it.page + '.html')).href + (q ? '?' + q : '')); await p.addStyleTag({ content: '*{content-visibility:visible!important}' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } scrollTo(0, 0); document.querySelectorAll('img[data-src]').forEach(i => { i.src = i.dataset.src; }); document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); await Promise.all([...document.querySelectorAll('.avatar__img')].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 2000); }))); });
  await p.waitForTimeout(400); await p.evaluate(() => document.querySelectorAll('*').forEach(h => { const s = getComputedStyle(h).position; if (s === 'fixed') h.style.display = 'none'; else if (s === 'sticky') h.style.position = 'static'; }));
  const opt = { path: file, type: 'jpeg', quality: 72, fullPage: true };
  if (it.clip) await p.screenshot({ ...opt, clip: { x: it.clip[0], y: it.clip[1], width: it.clip[2], height: it.clip[3] } });
  else if (it.clipEl) { const bx = await p.evaluate(([s1, s2]) => { const a = document.querySelector(s1), z = document.querySelector(s2); if (!a || !z) return null; const r1 = a.getBoundingClientRect(), r2 = z.getBoundingClientRect(); return { y: r1.top + scrollY, h: r2.bottom + scrollY - (r1.top + scrollY) }; }, it.clipEl);
    if (!bx) { fs.writeFileSync(file.replace('.jpg', '.txt'), 'no existe en el HTML visible (' + it.clipEl.join(' / ') + ')'); await ctx.close(); return; }
    await p.screenshot({ ...opt, clip: { x: 0, y: Math.max(0, bx.y - 8), width: 390, height: Math.min(bx.h + 16, 900) } }); }
  else { const sel = (which === 'a' && it.selA) || (which === 'b' && it.selB) || it.sel; const el = p.locator(sel).first(); const bb = await el.boundingBox(); const y = await p.evaluate(() => scrollY);
    if (!bb) { fs.writeFileSync(file.replace('.jpg', '.txt'), 'no existe (' + sel + ')'); await ctx.close(); return; }
    await p.screenshot({ ...opt, clip: { x: 0, y: bb.y + y, width: 390, height: Math.min(bb.height, it.maxh || 900) } }); }
  await ctx.close(); console.log('ok', path.basename(file));
};
for (const it of ITEMS) {
  await shot(A, it, path.join(out, it.n + '-antes.jpg'), '', 'a'); await shot(B, it, path.join(out, it.n + '-despues.jpg'), '', 'b');
  for (const [nm, q] of it.extra || []) await shot(B, it, path.join(out, it.n + '-despues-' + nm + '.jpg'), q, 'b');
}
await b.close();
