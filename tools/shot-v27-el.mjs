// v2.7: captura de elementos de una pagina a ancho mobile. node shot-v27-el.mjs <pagina.html> <ancho> <selector> <salida.png> [query]   (BASE=file:///.../ o http://127.0.0.1:8765/; guarda en ../capturas/v2-7/)
import { chromium } from 'playwright'; import path from 'node:path'; import fs from 'node:fs';
const [pg, w, sel, out, query = ''] = process.argv.slice(2);
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +w, height: 844 }, deviceScaleFactor: 2, isMobile: +w < 768, hasTouch: +w < 768 });
const p = await ctx.newPage(); await p.goto((process.env.BASE || 'http://127.0.0.1:8765/') + pg + (query ? '?' + query : '')); await p.waitForTimeout(500);
await p.addStyleTag({ content: '*{content-visibility:visible!important}' });
await p.evaluate(async () => { document.querySelectorAll('img[data-src]').forEach(i => { i.src = i.dataset.src; }); document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); });
await p.waitForTimeout(600);
const f = path.resolve(import.meta.dirname, '..', 'capturas', 'v2-7', out); fs.mkdirSync(path.dirname(f), { recursive: true });
const el = p.locator(sel).first(); await el.scrollIntoViewIfNeeded(); await el.screenshot({ path: f }); await b.close(); console.log('ok', out);
