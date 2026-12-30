// Local reference measurement, separate from Android verification.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
async function measure(page) {
  const failures = []
  page.on('pageerror', (e) => failures.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') failures.push(m.text().slice(0, 300))
  })
  await page.goto('http://127.0.0.1:5190/')
  await page.waitForSelector('canvas')
  const action = (k) =>
    page
      .locator('[data-a="' + k + '"]')
      .first()
      .evaluate((el) => el.click())
  await action('shelf')
  for (const quality of ['標準', '軽量']) {
    await action('settings')
    await page.check('#perf')
    await action('quality:' + quality)
    await action('close')
    await page.waitForSelector('dialog', { state: 'hidden' })
    for (const id of process.env.STAGE5
      ? ['V278', 'V297', 'V362', 'V368']
      : process.env.CLOUD_ONLY
        ? ['V317']
        : ['V273', 'V282', 'V317', 'V360', 'V385', 'V377']) {
      await action('go:' + id)
      await page.waitForFunction((k) => document.querySelector('.meta b').textContent === k, id)
      await page.waitForFunction(() => document.querySelector('#readout').textContent.includes('draws'))
      await page.waitForTimeout(850)
      const result = await page.evaluate(async () => {
        const frames = []
        let last = await new Promise(requestAnimationFrame)
        const start = last
        while (last - start < 3000) {
          const next = await new Promise(requestAnimationFrame)
          frames.push(next - last)
          last = next
        }
        frames.sort((a, b) => a - b)
        return {
          n: frames.length,
          rate: +((frames.length * 1000) / (last - start)).toFixed(1),
          median: Math.round(frames[Math.floor(frames.length / 2)]),
          p95: Math.round(frames[Math.ceil(0.95 * frames.length) - 1]),
          readout: document.querySelector('#readout').innerText,
        }
      })
      console.log(id, quality, JSON.stringify(result))
      if (id === 'V317' && quality === '標準') {
        await page.locator('#space').screenshot({ path: '.test/cloud-screen.png' })
      }
    }
  }
  await action('go:V001')
  await page.waitForFunction(() => document.querySelector('#readout').textContent.includes('draws'))
  const available = await page.evaluate(() => {
    window.loss = document
      .querySelector('canvas')
      .getContext('webgl2')
      .getExtension('WEBGL_lose_context')
    window.loss?.loseContext()
    return !!window.loss
  })
  if (available) {
    await page.waitForFunction(() => document.querySelector('#status').textContent.includes('休止'))
    await page.waitForTimeout(500)
    await page.evaluate(() => window.loss.restoreContext())
    await page.waitForFunction(() => !document.querySelector('#status').textContent)
    await action('plus')
    await page.waitForTimeout(600)
    console.log('Context restoration', await page.locator('#readout').innerText())
  }
  assert.deepEqual(failures, [])
}
;(async () => {
  require('node:fs').mkdirSync('.test', { recursive: true })
  const { preview } = await import('vite')
  const server = await preview({
    build: { outDir: process.env.TEST_DIST || 'dist' },
    preview: { host: '127.0.0.1', port: 5190, strictPort: true },
  })
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
  })
  try {
    await measure(await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true }))
  } finally {
    await browser.close()
    server.httpServer.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
