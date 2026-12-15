// Captures the GSAP showcase at set scroll positions (desktop + phone + reduced
// motion) and reports console errors. Usage: node scripts/showcase-shots.mjs <outDir> [baseUrl]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
const base = process.argv[3] ?? 'http://localhost:4321';
if (!out) throw new Error('Pass an output directory');
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const errors = [];

async function run(name, ctxOpts, stops) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${name}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2600); // let the hero arrival finish
  for (const [label, target] of stops) {
    // Scroll to a section (or a fraction of the page) and let scrubbed tweens settle.
    await page.evaluate((t) => {
      const el = typeof t === 'string' ? document.querySelector(t) : null;
      const y = el ? el.getBoundingClientRect().top + scrollY + (t.endsWith('|mid') ? 0 : 0) : t;
      window.scrollTo({ top: y, behavior: 'instant' });
    }, target);
    await page.waitForTimeout(1400);
    await page.screenshot({ path: join(out, `${name}-${label}.png`) });
  }
  await ctx.close();
}

const vh = 900;
await run('desktop', { viewport: { width: 1440, height: vh } }, [
  ['01-hero', 0],
  ['02-hero-shrinking', vh * 0.5],
  ['03-circle-start', '[data-circle]'],
]);
// Deep positions inside pinned sections need their computed scroll offsets.
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: vh } });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(`desktop-pinned: ${e.message}`));
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2600);
  const pins = await page.evaluate(() => {
    // ScrollTrigger exposes no global in the bundle; derive from pin-spacer offsets.
    return Array.from(document.querySelectorAll('.pin-spacer')).map((s) => ({ top: s.getBoundingClientRect().top + scrollY, h: s.offsetHeight, cls: s.firstElementChild?.className ?? '' }));
  });
  let i = 0;
  for (const p of pins) {
    for (const f of [0.35, 0.7]) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), p.top + (p.h - vh) * f);
      await page.waitForTimeout(1500);
      await page.screenshot({ path: join(out, `desktop-04-pin${i}-${String(f).replace('.', '')}-${String(p.cls).split(' ')[0]}.png`) });
    }
    i++;
  }
  await ctx.close();
}
await run('phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }, [
  ['01-hero', 0],
  ['02-circle', '[data-circle]'],
]);
await run('reduced', { viewport: { width: 1440, height: vh }, reducedMotion: 'reduce' }, [
  ['01-hero', 0],
  ['02-circle', '[data-circle]'],
]);

await browser.close();
console.log(errors.length ? 'CONSOLE ERRORS:\n' + errors.join('\n') : 'No console errors');
