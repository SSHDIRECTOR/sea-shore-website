// Serve the private static build on loopback as described in README.md.
import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  for (const width of [390, 1360]) {
    const page = await browser.newPage({ viewport: { width, height: 810 }, reducedMotion: 'reduce' })
    page.setDefaultTimeout(5000)
    const go = path => page.goto('http://127.0.0.1:4813/' + path, { waitUntil: 'domcontentloaded' })
    await go('')
    if (width === 390) {
      await page.click('.menu summary')
      await page.waitForSelector('.menu[open]')
      await page.keyboard.press('Escape')
      assert.equal(await page.locator('.menu:not([open]) summary:focus').count(), 1)
    }

    await page.click('[data-next]')
    await page.waitForFunction(() => document.querySelector('.gallery-controls span').textContent === '2 of 5')
    await page.locator('.enlarge').nth(1).click()
    assert.equal(await page.locator('dialog[open]').count(), 1)
    await page.keyboard.press('Escape')
    assert.equal(await page.locator('.enlarge:focus').count(), 1)

    await go('faqs/')
    await page.locator('[data-answers] summary').first().click()
    await page.fill('[data-answers] input', 'complaint')
    assert.equal(await page.locator('[data-answers] details:visible').count(), 1)
    await page.fill('[data-answers] input', '')
    assert.equal(await page.locator('[data-answers] details[open]').count(), 1)

    for (const path of ['policies/', 'find-housing/']) {
      await go(path)
      const link = page.locator('.topic-links a').nth(1)
      await link.click()
      await page.waitForFunction(
        hash => document.querySelector('.topic-links a[aria-current]')?.hash === hash,
        await link.getAttribute('href')
      )
    }
    await go('accommodation/')
    assert.equal(await page.locator('[data-directory]').count(), 0)
    await go('request-a-callback/')
    assert.equal(await page.locator('form').count(), 0)
    console.log(width, 'checks passed')
    await page.close()
  }
} finally {
  await browser.close()
}
