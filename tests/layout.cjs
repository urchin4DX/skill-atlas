const { chromium } = require('playwright')
const { mount, origin } = require('./build-fixture.cjs')
const assert = require('node:assert/strict')
const sizes = [
  [390, 844],
  [360, 740],
  [844, 390],
  [320, 640],
  [740, 360],
  [640, 320],
  [1280, 720],
]
async function measure(browser, dir, baseline) {
  const p = await browser.newPage({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 390, height: 844 },
  })
  await mount(p, dir)
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.goto(origin + '/#V001')
  await p.waitForSelector('canvas')
  await p.waitForFunction(() => !document.querySelector('#status').textContent)
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height })
    const values = await p.evaluate(() => {
      const h = (selector) => document.querySelector(selector).getBoundingClientRect().height
      return [h('#stage'), h('.scroll'), h('header,nav'), h('#shelf')]
    })
    console.log(dir, width, height, values)
    if (baseline) continue
    assert.equal(values[3], 0)
    await p.locator('.scroll').evaluate((e) => (e.scrollTop = 0))
    if ([390, 360, 844].includes(width)) await p.screenshot({ path: '.test/p2-' + width + '.png' })
    for (const expanded of [true, false]) {
      await p.tap('[data-a=shelf]')
      assert.equal(await p.isVisible('#shelf'), expanded)
      await p.locator('.scroll').evaluate((el) => (el.scrollTop = 0))
      await p.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve))),
          ),
      )
      const check = await p.evaluate(() => {
        const rect = (e) => e.getBoundingClientRect()
        const nav = rect(document.querySelector('nav'))
        const tray = rect(document.querySelector('#tray'))
        const toggle = rect(document.querySelector('[data-a=shelf]'))
        const errors = []
        if (nav.bottom !== innerHeight || tray.bottom !== nav.top || toggle.bottom !== tray.top)
          errors.push('dock')
        for (const input of document.querySelectorAll('.field input[type=range]')) {
          const r = rect(input)
          if (r.bottom > toggle.top && r.top < toggle.bottom && r.right > toggle.left)
            errors.push([input.id, input.parentElement.className, r.toJSON(), toggle.toJSON()])
        }
        for (const q of ['#toolbar button', 'nav button', '.endActions button']) {
          const list = [...document.querySelectorAll(q)]
          if (q.includes('endActions')) document.querySelector('.scroll').scrollTop = 1e6
          for (const [i, b] of list.entries()) {
            const r = rect(b)
            if (
              r.left < 0 ||
              r.right > innerWidth + 0.1 ||
              r.width < 36 ||
              r.height < 36 ||
              (i && rect(list[i - 1]).right > r.left)
            )
              errors.push([q, i, 'bounds'])
            if (!b.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)))
              errors.push([q, i, 'obscured'])
            if (q.includes('endActions') && (r.bottom > tray.top || r.right > toggle.left))
              errors.push('action')
          }
        }
        if (
          document.querySelector('.scroll').scrollWidth > document.querySelector('.scroll').clientWidth
        )
          errors.push('overflow')
        return errors
      })
      assert.deepEqual(check, [], width + 'x' + height + JSON.stringify(check))
      if (width === 390 && expanded) await p.screenshot({ path: '.test/p2-actions.png' })
    }
  }
  assert.deepEqual(errors, [])
  await p.close()
}
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
  })
  try {
    if (process.env.BASELINE) await measure(browser, process.env.BASELINE, true)
    await measure(browser, process.env.TEST_DIST || 'dist', false)
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
