// v2.7: captura continua de una pagina a ancho mobile, ocultando solo para la captura los elementos fixed (barra inferior, boton subir, panel demo). node shot-v27-full.mjs <pagina.html> <ancho> <salida.png> [query] [alto-max-px]   (BASE=file:///.../ o http://127.0.0.1:8765/; guarda en ../capturas/v2-7/)
import { chromium } from 'playwright'; import path from 'node:path'; import fs from 'node:fs';
const [pg, w, out, query = '', maxh = ''] = process.argv.slice(2); const mob = +w < 768;
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +w, height: mob ? 844 : 900 }, deviceScaleFactor: mob ? 2 : 1, isMobile: mob, hasTouch: mob });
const p = await ctx.newPage(); await p.goto((process.env.BASE || 'http://127.0.0.1:8765/') + pg + (query ? '?' + query : '')); await p.waitForTimeout(500);
await p.addStyleTag({ content: '*{content-visibility:visible!important}' });
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
await p.evaluate(async () => { document.querySelectorAll('img[data-src]').forEach(i => { i.src = i.dataset.src; }); document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); await Promise.all([...document.querySelectorAll('.avatar__img')].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 3000); }))); });
await p.waitForTimeout(600);
await p.evaluate(() => { document.querySelectorAll('*').forEach(h => { if (getComputedStyle(h).position === 'fixed') h.style.display = 'none'; else if (getComputedStyle(h).position === 'sticky') h.style.position = 'static'; }); });
const f = path.resolve(import.meta.dirname, '..', 'capturas', 'v2-7', out); fs.mkdirSync(path.dirname(f), { recursive: true });
await p.screenshot({ path: f, fullPage: true }); await b.close(); console.log('ok', out);
