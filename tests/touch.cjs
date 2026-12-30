const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { mount, origin } = require('./build-fixture.cjs')

async function test(browser) {
  const page = await browser.newPage({
    viewport: { width: 360, height: 740 },
    isMobile: true,
    hasTouch: true,
  })
  await mount(page)
  await page.addInitScript(() =>
    localStorage.setItem('skill-atlas.display.v1', JSON.stringify({ quality: '静止見本' })),
  )
  await page.goto(origin + '/#V001')
  const session = await page.context().newCDPSession(page)
  const touch = (type, x, y) =>
    session.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: type === 'touchEnd' ? [] : [{ x, y }],
    })
  async function swipe(x, y, dx, dy) {
    await touch('touchStart', x, y)
    for (let i = 1; i <= 8; i++) {
      await touch('touchMove', x + (dx * i) / 8, y + (dy * i) / 8)
      await page.waitForTimeout(24)
    }
    await touch('touchEnd')
  }
  const width = page.locator('[data-key=width]')
  const r = await width.boundingBox()
  const before = await width.inputValue()
  await swipe(r.x + r.width * 0.61, r.y + r.height / 2, -r.width * 0.28, 0)
  assert.notEqual(await width.inputValue(), before)
  assert.equal(await page.locator('.scroll').evaluate((e) => e.scrollTop), 0)
  await swipe(47, 638, 2, -165)
  await page.waitForFunction(() => document.querySelector('.scroll').scrollTop > 50)
  await page.tap('[data-a=shelf]')
  const rail = page.locator('.rail')
  const box = await rail.boundingBox()
  await swipe(box.x + box.width * 0.82, box.y + box.height / 2, -210, 0)
  await page.waitForFunction(() => document.querySelector('.rail').scrollLeft > 60)
  assert.equal(await page.locator('.meta b').innerText(), 'V001')
  await page.tap('[data-a=shelf]')
  assert.equal(await page.locator('#tray').evaluate((e) => e.offsetHeight), 0)
  console.log('touch drag, vertical scroll and horizontal tray scroll passed')
  await page.close()
}
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/chromium',
    args: ['--disable-dev-shm-usage'],
  })
  try {
    await test(browser)
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
