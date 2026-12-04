// v2.7 J: compara pixel a pixel el desktop (1280) de la v2.6 (carpeta A) contra el actual (carpeta B). node cmp-v27-desktop.mjs <rutaA> <rutaB> <salidaDir>
import { chromium } from 'playwright'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url'; import path from 'node:path';
const [A, B, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch();
for (const pg of ['index', 'nota-413361', 'diputados', 'senadores', 'legislador', 'seccion']) for (const [k, dir] of [['a', A], ['b', B]]) {
  const p = await (await b.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  await p.goto(pathToFileURL(path.resolve(dir, pg + '.html')).href); await p.addStyleTag({ content: '*{content-visibility:visible!important}' });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } scrollTo(0, 0); document.querySelectorAll('img[data-src]').forEach(i => { i.src = i.dataset.src; }); document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
  await p.waitForTimeout(500); await p.evaluate(() => document.querySelectorAll('*').forEach(h => { const s = getComputedStyle(h).position; if (s === 'fixed') h.style.display = 'none'; else if (s === 'sticky') h.style.position = 'static'; }));
  await p.screenshot({ path: path.join(out, pg + '-' + k + '.png'), fullPage: true }); await p.context().close();
}
await b.close(); console.log('ok');
