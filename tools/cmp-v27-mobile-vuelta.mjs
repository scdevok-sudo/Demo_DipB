// v2.7 J: con home_m=anterior&legis=celeste&lupa=oscura&banner_m=grande&zocalo_m=largo&etiquetas=visibles el mobile debe verse como v2.6 (salvo la bajada de la tapa, que es siempre). node cmp-v27-mobile-vuelta.mjs <carpetaV26> <carpetaActual>
import { chromium } from 'playwright'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [A, B] = process.argv.slice(2); const b = await chromium.launch(); const Q = 'home_m=anterior&legis=celeste&lupa=oscura&banner_m=grande&zocalo_m=largo&etiquetas=visibles';
for (const pg of ['index', 'nota-413361', 'diputados', 'legislador']) {
  const hs = [];
  for (const [dir, q] of [[A, ''], [B, Q]]) { const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage(); await p.goto(pathToFileURL(path.resolve(dir, pg + '.html')).href + (q ? '?' + q : '')); await p.addStyleTag({ content: '*{content-visibility:visible!important}' }); await p.waitForTimeout(500); hs.push(await p.evaluate(() => document.documentElement.scrollHeight)); await p.context().close(); }
  console.log(pg.padEnd(12), 'v2.6:', hs[0], ' actual con parametros de vuelta:', hs[1], ' dif:', hs[1] - hs[0]);
}
await b.close();
