// Captures timed frames of the home-page focal moment (normal and reduced motion)
// and of a FAQ answer opening. Usage: node scripts/motion-frames.mjs <outDir> [baseUrl]
// Written because `impeccable motion-capture` waits for all animations to stop, and
// scroll-linked animations (header lift, card reveal) never report as finished.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
const base = process.argv[3] ?? 'http://localhost:4321';
if (!out) throw new Error('Pass an output directory');
mkdirSync(out, { recursive: true });
const times = [0, 120, 260, 420, 620, 900, 1400];

const browser = await chromium.launch();
for (const motion of ['no-preference', 'reduce']) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: motion });
  const page = await ctx.newPage();
  await page.goto(base + '/find-housing/', { waitUntil: 'networkidle' });
  // Pause every animation in the next document from the first frame, then step a shared clock.
  await page.addInitScript(() => {
    const stepTo = (ms) => document.getAnimations().forEach((a) => { if (!(a.timeline instanceof ScrollTimeline || a.timeline?.constructor?.name === 'ViewTimeline')) { a.pause(); a.currentTime = ms; } });
    window.__stepTo = stepTo;
  });
  await page.click('a.brand');
  await page.waitForLoadState('domcontentloaded');
  await page.evaluate(() => document.fonts.ready);
  for (const t of times) {
    await page.evaluate((ms) => window.__stepTo(ms), t);
    await page.screenshot({ path: join(out, `home-${motion}-${String(t).padStart(4, '0')}ms.png`), clip: { x: 0, y: 0, width: 1280, height: 900 } });
  }
  await ctx.close();
}

// FAQ opening (normal motion): sample the answer region as it expands.
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const faq = page.locator('.faq');
  await faq.scrollIntoViewIfNeeded();
  await page.locator('.faq details').first().locator('summary').click();
  for (const t of [0, 80, 160, 320]) {
    await page.waitForTimeout(t === 0 ? 0 : 80);
    await faq.screenshot({ path: join(out, `faq-open-${String(t).padStart(3, '0')}ms.png`) });
  }
  await ctx.close();
}
await browser.close();
console.log('Frames written to', out);
