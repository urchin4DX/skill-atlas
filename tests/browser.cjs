const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { mkdirSync } = require('node:fs')
const port = process.env.WAVE ? 5188 : 5189
const base = 'http://127.0.0.1:' + port
const errors = []
async function run(p) {
  p.setDefaultTimeout(16000)
  const loaded = []
  p.on('request', (r) => loaded.push(r.url()))
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 400))
  })
  if (process.env.WAVE) return require('./wave.cjs')(p, errors, base)
  await p.goto(base)
  const click = async (k) => {
    await p
      .locator('[data-a="' + k + '"]')
      .first()
      .evaluate((e) => e.click())
    if (['new', 'overwrite', 'parse', 'work:0', 'close'].includes(k))
      await p.waitForSelector('dialog', { state: 'hidden' })
  }
  const perf = async () => {
    await click('settings')
    await p.locator('#perf').click()
    await click('close')
  }
  const input = (selector, value) =>
    p.locator(selector).evaluate((el, v) => {
      el.value = v
      el.dispatchEvent(new Event('input', { bubbles: true }))
      el.dispatchEvent(new Event('change', { bubbles: true }))
    }, String(value))
  const draw = async () => {
    await p.waitForFunction(
      () => document.querySelector('canvas') && !document.querySelector('#status').textContent,
    )
    await p.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))),
        ),
    )
  }
  const go = async (id) => {
    await click('go:' + id)
    await draw()
  }
  const change = (key, value) => input('[data-key="' + key + '"]', value)
  const toggle = (key) => p.locator('[data-key="' + key + '"]').evaluate((el) => el.click())
  const value = (k) => p.locator('[data-key="' + k + '"]').inputValue()
  const toggleAuto = (k) => p.locator('[data-auto="' + k + '"]').evaluate((el) => el.click())
  await draw()
  console.log(await p.evaluate(() => navigator.userAgent))
  console.log(
    'initial requests',
    loaded.filter((r) => /\.js|\.json/.test(r)),
  )
  assert(!loaded.some((r) => /atlas.json|cloth-|water-|cloud-/.test(r)))
  if (!process.env.ONLY_SCENES) {
    await p.screenshot({ path: '.test/portrait.png' })
    await p.setViewportSize({ width: 844, height: 390 })
    await draw()
    await p.screenshot({ path: '.test/landscape.png' })
    await p.setViewportSize({ width: 390, height: 844 })
    await draw()
    await p.locator('[data-a=star]').tap()
    await click('lock:rings')
    await click('dice')
    assert.equal(await value('rings'), '36')
    await click('reset')
    await change('rings', 18)
    await change('rings', 15)
    await change('coat', '薄膜干渉')
    await toggle('sparks')
    await draw()
    await toggleAuto('hue')
    await toggleAuto('glow')
    await draw()
    await input('#time', 2.5)
    await click('save')
    await p.locator('#name').fill('連環と星')
    await click('new')
    const output = async (k) => {
      await click('copy')
      await click('copyout:' + k)
      const t = await p.locator('textarea').inputValue()
      await click('close')
      return t
    }
    for (const k of ['tech', 'prompt']) {
      const t = await output(k)
      assert(
        t.includes('S39') &&
          t.includes('threejs-materials') &&
          t.includes('V360') &&
          t.includes('math.md'),
      )
    }
    const json = await output('json')
    const state = JSON.parse(json)
    assert.equal(state.time, 2.5)
    assert.deepEqual(state.techniques, ['V059', 'V360', 'V153'])
    assert.equal(Object.keys(state.auto).length, 2)
    await p.reload()
    await draw()
    await click('library')
    await p.waitForSelector('dialog .work')
    assert.equal(await p.locator('dialog .favorite').count(), 1)
    await click('work:0')
    await draw()
    assert.equal(await value('rings'), '15')
    await click('save')
    await p.locator('#name').fill('変更')
    await click('overwrite')
    await click('library')
    await p.waitForSelector('dialog .work')
    await click('duplicate:0')
    await click('delete:0')
    await click('remove:0')
    await p.waitForSelector('dialog .work')
    assert.equal(await p.locator('.work').count(), 1)
    await click('import')
    await p.locator('dialog summary').click()
    await p.locator('textarea').fill(json)
    await click('parse')
    await draw()
    const restored = JSON.parse(await output('json'))
    assert.deepEqual(restored.values, state.values)
    assert.deepEqual(restored.auto, state.auto)
    await click('atlas')
    await p.click('[data-a="category:K17"]')
    await p.click('[data-a="detail:V428"]')
    await p.click('dialog [data-a="go:V428"]')
    await p.waitForSelector('dialog', { state: 'hidden' })
    await draw()
    assert.equal(await p.locator('.meta b').innerText(), 'V428')
    console.log('note, lock, automation, composition, 3 exports, restore and category OK')
  }
  await click('shelf')
  await perf()
  for (const id of [
    'V001',
    'V058',
    'V059',
    'V073',
    'V155',
    'V153',
    'V273',
    'V282',
    'V317',
    'V360',
    'V385',
    'V377',
  ]) {
    await go(id)
    await p.waitForTimeout(220)
    const read = () => p.locator('#readout').innerText()
    if (['V282', 'V360', 'V385'].includes(id)) {
      await click('interact')
      const box = await p.locator('canvas').boundingBox()
      const x = box.x + box.width / 2,
        y = box.y + box.height / 2
      if (id === 'V385') {
        await perf()
        await p.mouse.move(x, y)
        await p.mouse.down()
        await p.mouse.move(x + 17, y + 22)
        await p.waitForFunction(() => document.querySelector('#readout').textContent.includes('把持'))
        await p.mouse.up()
        await perf()
      } else await p.touchscreen.tap(x, y)
      await click('interact')
    }
    if (await p.locator('#clock button').count()) {
      await p.waitForTimeout(1450)
      console.log(id, await read())
      await click('play')
    } else console.log(id, await read())
    const first = p.locator('.scroll section:nth-child(2) [type=checkbox]').first()
    await first.evaluate((el) => el.click())
    await draw()
    assert((await p.locator('aside article').innerText()).includes(id))
    await click('reset')
  }
  await click('settings')
  await click('quality:軽量')
  await click('close')
  await draw()
  await click('settings')
  await click('quality:静止見本')
  await click('close')
  assert((await p.locator('#readout').innerText()).includes('静止'))
  await click('settings')
  await click('quality:標準')
  await click('close')
  await draw()
  assert.deepEqual(errors, [])
  console.log('12 lessons, structure, explanations, input, quality OK')
}
;(async () => {
  mkdirSync('.test', { recursive: true })
  const { preview } = await import('vite')
  const server = await preview({
    build: { outDir: process.env.TEST_DIST || 'dist' },
    preview: { host: '127.0.0.1', port, strictPort: true },
  })
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
  })
  try {
    await run(
      await browser.newPage({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        permissions: ['clipboard-write', 'clipboard-read'],
      }),
    )
  } finally {
    console.log('browser errors', errors)
    await browser.close()
    server.httpServer.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
