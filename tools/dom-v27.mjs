import { chromium } from 'playwright';
const [pg, w, q = ''] = process.argv.slice(2);
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: +w, height: 844 }, isMobile: +w < 768, hasTouch: +w < 768 });
const p = await ctx.newPage(); await p.goto((process.env.BASE) + pg + (q ? '?' + q : '')); await p.waitForTimeout(500);
const r = await p.evaluate(() => [...document.querySelectorAll('main.home>*')].map(e => ({ cls: e.className.slice(0, 40), o: getComputedStyle(e).order, disp: getComputedStyle(e).display, h: Math.round(e.getBoundingClientRect().height), cards: [...e.querySelectorAll('article.card')].map(c => c.className.replace('card ', '').slice(0, 28) + ':' + (c.querySelector('h2,h3 a')?.textContent || '').slice(0, 28)) })).sort((a, b) => a.o - b.o));
for (const x of r) console.log(x.o, x.cls, x.disp, x.h, '\n   ', x.cards.join('\n    '));
await b.close();
