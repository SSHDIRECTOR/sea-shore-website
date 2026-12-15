// Preview screenshots of key pages. Usage: node scripts/screenshots.mjs <outDir> [baseUrl]
// Uses fictional data only.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
const base = process.argv[3] ?? 'http://localhost:4321';
if (!out) throw new Error('Pass an output directory');
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const desktop = await browser.newContext({ viewport: { width: 1280, height: 900 } });

async function shot(ctx, path, name) {
  const page = await ctx.newPage();
  await page.goto(base + path, { waitUntil: 'networkidle' });
  await page.screenshot({ path: join(out, name), fullPage: true });
  await page.close();
}

await shot(desktop, '/', '01-home-desktop.png');
await shot(mobile, '/', '02-home-mobile.png');
await shot(mobile, '/find-housing/', '03-find-housing-mobile.png');
await shot(desktop, '/find-housing/', '07-find-housing-desktop.png');
await shot(mobile, '/residents/', '08-residents-mobile.png');
{
  const page = await mobile.newPage();
  await page.goto(base + '/');
  await page.click('.menu summary');
  await page.screenshot({ path: join(out, '09-menu-open-mobile.png') });
  await page.close();
}
await shot(mobile, '/holding/', '05-holding-page-mobile.png');

// Callback form: submit with missing answers to show the error summary.
{
  const page = await mobile.newPage();
  await page.goto(base + '/request-a-callback/');
  await page.fill('#preferredName', 'Sam Example');
  await page.click('button[type=submit]');
  await page.waitForSelector('#error-summary');
  await page.screenshot({ path: join(out, '04-callback-errors-mobile.png'), fullPage: true });
  // Then complete it to show the confirmation.
  await page.check('#contactMethod-phone');
  await page.fill('#contactValue', '07700 900 982');
  await page.selectOption('#safeTime', 'morning');
  await page.check('#leaveMessage-no');
  await page.click('button[type=submit]');
  await page.waitForSelector('.panel-success');
  await page.screenshot({ path: join(out, '06-callback-confirmation-mobile.png'), fullPage: true });
  await page.close();
}

await browser.close();
console.log('Screenshots written to', out);
