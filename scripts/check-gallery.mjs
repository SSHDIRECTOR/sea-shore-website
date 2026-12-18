// Run against a static preview. Changing the hero must not change the
// lightbox's index, even with multiple inputs during a photo transition.
import { chromium, expect } from '@playwright/test';

const url = process.argv[2] || 'http://127.0.0.1:4321/';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const [width, reducedMotion] of [[390, 'no-preference'], [1280, 'reduce']]) {
    const page = await browser.newPage({ viewport: { width, height: 820 }, reducedMotion });
    await page.goto(url);
    await page.getByRole('button', { name: 'Step 3: Rooms' }).click();
    const controls = page.locator('.room-picker');
    await expect(controls.locator('[aria-pressed=true]')).toHaveAccessibleName(/lounge/i);
    await controls.getByRole('button', { name: 'Kitchen' }).click();
    await expect(controls.locator('[aria-pressed=true]')).toHaveAccessibleName(/kitchen/i);
    await page.getByRole('link', { name: 'See real photos' }).click();
    await expect(page.locator('#homes-h')).toBeInViewport();

    await page.locator('.enlarge').first().click();
    const viewer = page.getByRole('dialog');
    const caption = viewer.locator('figcaption');
    await expect(caption).toHaveText('Bedroom · 1 of 5');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowRight');
    await expect(caption).toHaveText('Bathroom · 5 of 5');
    await expect(viewer.locator('.face')).toHaveCount(1);
    await viewer.getByRole('button', { name: 'Next' }).click();
    await expect(caption).toHaveText('Bedroom · 1 of 5');
    await page.keyboard.press('Escape');
    await expect(viewer).toBeHidden();
    await expect(page.locator('.enlarge').first()).toBeFocused();
    await page.close();
  }
} finally {
  await browser.close();
}
