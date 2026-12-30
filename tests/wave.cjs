const { writeFileSync } = require('node:fs')
const assert = require('node:assert/strict')
module.exports = async function (p, errors, base) {
  const ids = Object.values(require('../dist/data/atlas.json'))
    .filter(
      (x) =>
        (process.env.WAVE === 'all' ? !!x.wave : x.wave === process.env.WAVE) &&
        (!process.env.SUBSET || process.env.SUBSET.split(',').includes(x.id)),
    )
    .map((x) => x.id)
  assert(ids.length > 0)
  await p.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (kind, options) {
      return original.call(
        this,
        kind,
        kind === 'webgl2' ? { ...options, preserveDrawingBuffer: true } : options,
      )
    }
  })
  if (process.env.THUMBS)
    await p.route('**/thumbs/*.webp', (r) =>
      r.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg"/>' }),
    )
  await p.goto(base + '/#V001')
  await p.waitForSelector('canvas')
  await p.click('[data-a=shelf]')
  await p.addStyleTag({
    content:
      '#space{width:260px!important;height:212px!important;} aside,#shelf,header{display:none!important} .rail{scroll-behavior:auto!important}',
  })
  const start = Date.now()
  for (const id of ids) {
    if (process.env.RESUME && id < process.env.RESUME) continue
    const result = await p.evaluate(async (id) => {
      const el = (q) => document.querySelector(q)
      const click = (k) => el('[data-a="' + k + '"]').click()
      const wait = () =>
        new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))
      async function ready() {
        for (let j = 0; j < 100; j++) {
          if (el('.meta b')?.textContent === id && !el('#status').textContent) {
            await wait()
            return
          }
          await wait()
        }
        throw Error(id + ' ' + el('#status').textContent)
      }
      click('go:' + id)
      await ready()
      const c = document.createElement('canvas'),
        g = c.getContext('2d', { willReadFrequently: true })
      c.width = 260
      c.height = 212
      const snapshot = () => {
        g.fillStyle = '#111625'
        g.fillRect(0, 0, 260, 212)
        g.drawImage(el('#space canvas'), 0, 0, 260, 212)
        return c.toDataURL('image/webp', 0.89)
      }
      if (['V401', 'V441', 'V400', 'V416'].includes(id)) {
        el('#time').value = 2.35
        el('#time').dispatchEvent(new Event('input', { bubbles: true }))
        await wait()
      }
      const img = snapshot(),
        info = el('#readout').textContent
      const f = el('[data-key=a]')
      f.value = 23
      for (const k of ['input', 'change']) f.dispatchEvent(new Event(k, { bubbles: true }))
      await wait()
      const diff = snapshot() !== img
      const output = async (k) => {
        click('copy')
        click('copyout:' + k)
        await wait()
        const value = el('textarea').value
        click('close')
        for (let i = 0; i < 30 && el('dialog').open; i++) await wait()
        if (el('dialog').open) throw Error('close')
        return value
      }
      const data = JSON.parse(await output('json'))
      if (data.id !== id || data.values.a !== 23 || !data.conditions.includes('game-production-skills'))
        throw Error(id + ' export')

      el('[data-key=guide]').click()
      await wait()

      if (!el('aside article').innerText.includes(id)) throw Error(id + ' info')
      if (el('#status').textContent) throw Error(id + ' failed')
      return { img, info, diff }
    }, id)
    if (['V417', 'V418', 'V425', 'V278', 'V290', 'V331', 'V386', 'V387', 'V389'].includes(id)) {
      const button = p.locator('#toolbar [data-a=interact]')
      await button.evaluate((el) => el.click())
      const pos = await p.locator('#space canvas').boundingBox()
      await p.touchscreen.tap(pos.x + pos.width / 2, pos.y + pos.height * 0.68)
      await p.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
      )
      await button.evaluate((el) => el.click())
    }
    if (process.env.THUMBS)
      writeFileSync('public/thumbs/' + id + '.webp', Buffer.from(result.img.split(',')[1], 'base64'))
    console.log(id, result.img.length, result.diff ? 'changed' : 'check slider', result.info)
    assert(result.img.length > 560, id + ' blank?')
    assert.deepEqual(errors, [])
  }
  const click = (k) =>
    p
      .locator('[data-a="' + k + '"]')
      .first()
      .evaluate((e) => e.click())
  for (const k of ['tech', 'prompt']) {
    await click('copy')
    await click('copyout:' + k)
    assert((await p.locator('textarea').inputValue()).includes(ids.at(-1)))
    await click('close')
    await p.waitForSelector('dialog', { state: 'hidden' })
  }
  await click('save')
  await p.locator('#name').fill('試験')
  await click('new')
  await p.waitForSelector('dialog', { state: 'hidden' })
  await p.reload()
  await p.waitForSelector('canvas')
  await click('shelf')
  await click('library')
  await click('work:0')
  await p.waitForFunction(() => document.querySelector('[data-key=a]')?.value === '23')
  assert.equal(await p.locator('.meta b').innerText(), ids.at(-1))
  for (const w of new Set(
    Object.values(require('../dist/data/atlas.json'))
      .map((v) => v.wave)
      .filter((w) => w && w < process.env.WAVE),
  )) {
    const prev = Object.values(require('../dist/data/atlas.json')).find((v) => v.wave === w).id
    await click('go:' + prev)
    await p.waitForFunction(
      (id) =>
        document.querySelector('.meta b').textContent === id &&
        !document.querySelector('#status').textContent,
      prev,
    )
    await click('dice')
    await p.evaluate(
      () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r()))),
    )
    console.log('regression', prev)
  }
  await click('go:V059')
  await p.waitForSelector('[data-key=rings]', { state: 'attached' })
  await p.waitForFunction(() => !document.querySelector('#status').textContent)
  assert.deepEqual(errors, [])
  console.log(process.env.WAVE, ids.length, 'passed', Date.now() - start, 'ms')
}
