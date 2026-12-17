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
    assert.equal(await page.locator('.choices a').count(), 3)
    assert.equal(await page.locator('.motion').isVisible(), false)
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

    for (const path of ['policies/', 'find-housing/', 'residents/']) {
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
    const rooms = page.locator('[data-rooms] a')
    assert.equal(await rooms.count(), 4)
    for (const room of await rooms.all()) {
      await room.focus()
      if (width > 900) {
        const title = await room.locator('.prop-index__title').textContent()
        await page.waitForFunction(name => document.querySelector('.area-preview figcaption')?.textContent === name, title)
        assert.equal(await page.locator('.area-preview img').count(), 1)
      }
      await room.press('Enter')
      await page.waitForSelector('.room-view[open]')
      await page.waitForFunction(src => {
        const img = document.querySelector(".room-view img")
        return img?.currentSrc === src && img.complete && img.naturalWidth > 0
      }, await room.evaluate(link => link.href))
      await page.keyboard.press('Escape')
      await page.waitForSelector('[data-rooms] a:focus')
    }
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    for (const path of ['support/', 'refer-someone/', 'policies/']) {
      await go(path)
      const block = page.locator('[data-fx="feature-tour"], [data-fx="journal-edition"]').first()
      await block.locator('summary').first().click()
      await block.locator('summary').nth(1).click()
      assert.equal(await block.locator('details[open]').count(), 2)
      assert.match(await block.locator('output').textContent(), /expanded/)
      await page.click('.footer-utility button')
      assert.equal(await page.locator('h1:focus').count(), 1)
    }
    await go('request-a-callback/')
    assert.equal(await page.locator('form').count(), 0)
    console.log(width, 'checks passed')
    await page.close()
  }
} finally {
  await browser.close()
}

const atlasBrowser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  for (const width of [320, 1360]) {
    const page = await atlasBrowser.newPage({ viewport: { width, height: 820 }, hasTouch: width === 320 })
    page.setDefaultTimeout(6000)
    await page.goto('http://127.0.0.1:4813/')
    const gallery = page.locator('[data-gallery]')
    await gallery.scrollIntoViewIfNeeded()
    await gallery.locator('img').first().evaluate(img => img.decode())
    await gallery.locator('.enlarge').first().click()
    await page.waitForSelector('.room-view .slice')
    await page.keyboard.press('ArrowRight')
    assert.equal(await page.locator('.slice').count(), 0)
    await page.keyboard.press('Escape')
    await page.waitForSelector('.enlarge:focus')
    await page.goto('http://127.0.0.1:4813/accommodation/')
    const rows = page.locator('[data-atlas] li button')
    const pins = page.locator('[data-place]')
    assert.equal(await rows.count(), 8)
    assert.equal(await pins.count(), 8)
    assert(await page.locator('[data-instructions]').isVisible())
    const labels = await rows.locator('.value > span').allTextContents()
    const miles = (await rows.locator('b').allTextContents()).map(parseFloat)
    assert.deepEqual(miles, miles.slice().sort((a,b) => a-b))
    for (let i = 0; i < 8; i++) {
      const row = rows.nth(i)
      if (width === 320) await row.tap()
      else await row.hover()
      assert.equal(await pins.nth(i).getAttribute('class'), 'selected')
      assert.equal(await page.locator('.plot output span').innerText(), labels[i])
      assert.equal(await page.locator('.plot output strong').innerText(), miles[i].toFixed(1))
    }
    await rows.first().focus()
    assert.equal(await rows.first().getAttribute('aria-pressed'), 'true')
    await page.waitForSelector('.fx-bars.is-in')
    await page.waitForTimeout(420)
    assert.equal(await rows.first().evaluate(row => getComputedStyle(row.parentElement, '::before').opacity), '1')
    for (let i = 0; i < 8; i++) {
      if (width === 320) await pins.nth(i).tap()
      else await pins.nth(i).hover()
      assert.equal(await rows.nth(i).getAttribute('aria-pressed'), 'true')
    }
    const trigger = page.locator(width === 320 ? '[data-rooms] a' : '.area-preview img').first()
    await trigger.scrollIntoViewIfNeeded()
    await trigger.locator('xpath=self::img | .//img').first().evaluate(img => img.decode())
    await trigger.click()
    await page.waitForSelector('.room-view .slice')
    await page.waitForSelector('.room-view .slice', { state: 'detached' })
    assert.match(await page.innerText('.room-view figcaption'), /Bedroom/)
    await page.keyboard.press('ArrowRight')
    assert.match(await page.innerText('.room-view figcaption'), /Shared lounge/)
    await page.click('[data-back]')
    await page.click('[data-close]')
    await page.waitForSelector('[data-rooms] a:focus')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await trigger.click()
    assert.equal(await page.locator('.slice').count(), 0)
    await page.keyboard.press('Escape')
    await page.close()
    console.log(width, 'atlas and photo checks passed')
  }
  const plain = await atlasBrowser.newPage({ javaScriptEnabled: false })
  await plain.goto('http://127.0.0.1:4813/accommodation/')
  assert.equal(await plain.locator('.fx-bars b:visible').count(), 8)
  assert.equal(await plain.locator(".fx-bars button, .plot .selected, .plot output:visible, [data-instructions]:visible").count(), 0)
  assert.equal(await plain.locator('[data-rooms] a[href]').count(), 4)
  await plain.close()
} finally {
  await atlasBrowser.close()
}
