// v2.7 E: el rodante horizontal de mobile tiene 7 slides, cambia solo cada ~5 s y respeta prefers-reduced-motion. node test-v27-rodante.mjs   (BASE=file:///.../)
import { chromium } from 'playwright';
const b = await chromium.launch();
for (const reduce of [false, true]) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: reduce ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage(); await p.goto(process.env.BASE + 'index.html'); await p.waitForTimeout(500);
  await p.locator('.strip__ad').scrollIntoViewIfNeeded();
  const st = () => p.evaluate(() => { const z = document.querySelector('.strip__ad .adz'); const sl = [...z.querySelectorAll('.adr__slide')]; return { slides: sl.length, active: sl.findIndex(x => x.classList.contains('is-active')), h: Math.round(z.querySelector('.adr__view').getBoundingClientRect().height), vis: !!z.offsetParent }; });
  const a = await st(); await p.waitForTimeout(5600); const c = await st();
  console.log(reduce ? 'reduced-motion' : 'normal', JSON.stringify(a), '->', JSON.stringify(c), c.active !== a.active ? 'ROTA' : 'NO ROTA');
  await ctx.close();
}
await b.close();
