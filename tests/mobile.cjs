const { mount, origin } = require('./build-fixture.cjs')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { chromium } = require('playwright')
async function check(page) {
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.setDefaultTimeout(30000)
  const $ = (s) => page.locator(s)
  const tap = (k) => page.tap('[data-a="' + k + '"]:visible')
  const screen = (name) => page.screenshot({ path: '.test/ui-' + name + '.png' })
  const closed = () => $('dialog').waitFor({ state: 'hidden' })
  const back = async (selector) => {
    await page.evaluate(() => history.back())
    await $(selector).first().waitFor()
  }
  const close = async () => {
    await tap('close')
    await closed()
  }
  const ready = async (id) =>
    page.waitForFunction(
      (id) =>
        document.querySelector('.meta b')?.textContent === id &&
        !document.querySelector('#status').textContent,
      id,
    )
  const read = () => page.evaluate(() => JSON.parse(localStorage.getItem('skill-atlas.collection.v1')))
  const upload = async (data) => {
    await $('#file').setInputFiles({
      name: 'note.json',
      mimeType: 'application/json',
      buffer: Buffer.from(typeof data === 'string' ? data : JSON.stringify(data)),
    })
  }
  await page.addInitScript(() => {
    const prototype = WebGL2RenderingContext.prototype
    window.glStats = { draws: 0, deleted: 0 }
    for (const key of ['drawElements', 'drawArrays', 'deleteBuffer']) {
      const original = prototype[key]
      prototype[key] = function (...args) {
        window.glStats[key === 'deleteBuffer' ? 'deleted' : 'draws']++
        return original.apply(this, args)
      }
    }
  })
  await mount(page)
  await page.goto(origin + '/#V001')
  await ready('V001')
  assert.equal(await $('#shelf').isVisible(), false)
  const actions = (q) => $(q + ' button').evaluateAll((list) => list.map((b) => b.dataset.a))
  assert.equal(await $('header,.brand,aside details,aside summary').count(), 0)
  assert.deepEqual(await actions('#stageTools'), ['reset'])
  assert.deepEqual(await actions('#toolbar'), ['orbit', 'camera', 'minus', 'plus', 'fs'])
  assert.deepEqual(await actions('.scroll > :last-child'), ['save', 'copy', 'star'])
  assert.equal(await $('#tray').evaluate((e) => e.offsetHeight), 0)
  const selected = async (id) =>
    assert.equal(await $('nav [aria-current=page]').getAttribute('data-a'), id)
  await selected('lab')
  assert.deepEqual(await $('nav button').allTextContents(), [
    'スキル',
    '図鑑',
    '実験室',
    'ノート',
    '設定',
  ])
  assert.equal(await $('canvas').count(), 1)
  const manifest = await page.evaluate(async () => {
    const link = document.querySelector('link[rel=manifest]')
    const response = await fetch(link.href, { credentials: 'include' })
    return [link.crossOrigin, response.headers.get('content-type'), await response.json()]
  })
  assert.equal(manifest[0], 'use-credentials')
  assert.match(manifest[1], /json|manifest/)
  assert.equal(manifest[2].name, 'スキル図鑑')
  assert.equal(manifest[2].display, 'standalone')
  assert.equal(manifest[2].icons.length, 3)
  for (const icon of manifest[2].icons) {
    assert.equal(
      await page.evaluate(async (url) => {
        const img = new Image()
        img.src = url
        await img.decode()
        return img.naturalWidth
      }, icon.src),
      parseInt(icon.sizes),
    )
  }
  const height = await $('.scroll').evaluate((e) => e.clientHeight)
  console.log('panel px', height)
  await tap('shelf')
  await tap('atlas')
  await $('.cards img').first().waitFor()
  assert.equal(await $('.cards button').count(), 18)
  assert.equal(
    (await $('.cards small').allTextContents()).reduce((a, b) => a + parseInt(b), 0),
    468,
  )
  await page.waitForTimeout(350)
  await screen('atlas')
  await tap('category:K01')
  await selected('atlas')
  await tap('lesson:V002')
  await closed()
  await ready('V002')
  await selected('lab')
  assert.equal(await $('aside article').count(), 1)
  assert(!(await $('body').innerText()).includes('実演を開く'))
  assert(await $('#shelf').isVisible())
  await page.evaluate(() => history.back())
  await $('#shelf').waitFor({ state: 'hidden' })
  await selected('lab')
  await back('.result')
  await back('.cards')
  await page.evaluate(() => history.back())
  await closed()
  await tap('skills')
  await $('.pairs').waitFor()
  assert.equal(await $('.pairs button').count(), 10)
  await screen('groups')
  await tap('group:1')
  await tap('detail:S60')
  await selected('skills')
  await screen('skill')
  await tap('lesson:V153')
  await ready('V153')
  await back('[data-a="skillCopy:S60"]')
  assert((await $('dialog').evaluate((e) => e.scrollTop)) > 0)
  assert.equal(await $('dialog details').count(), 1)
  await tap('skillCopy:S60')
  assert((await $('textarea').inputValue()).includes('threejs-materials/SKILL.md'))
  await back('dialog article')
  await back('dialog .result em')
  await back('.pairs')
  await close()
  console.log('navigation OK')
  await tap('atlas')
  await tap('category:K01')
  await tap('lesson:V001')
  await ready('V001')
  await tap('settings')
  await $('#perf').waitFor()
  await selected('settings')
  await tap('library')
  await selected('library')
  await tap('lab')
  await closed()
  await tap('settings')
  assert.equal(await $('#perf').isChecked(), false)
  await screen('settings')
  await $('#perf').check()
  await tap('quality:軽量')
  await close()
  await page.waitForFunction(() => document.querySelector('#readout').innerText.includes('軽量'))
  await tap('settings')
  await $('#perf').uncheck()
  await tap('quality:自動')
  await close()
  await page.tap('#preset')
  await tap('choose:1')
  await closed()
  assert.equal(await $('#preset').evaluate((e) => e.value), '薄い板')
  await tap('reset')
  await ready('V001')

  await page.tap('[data-key=coat]')
  await tap('choose:1')
  await closed()
  assert.equal(await $('[data-key=coat]').evaluate((e) => e.value), '薄膜干渉')
  await $('.scroll').evaluate((e) => (e.scrollTop = 0))
  const f = await $('.field input').first().boundingBox()
  await page.mouse.move(f.x + f.width * 0.4, f.y + f.height / 2)
  await page.mouse.down()
  await page.mouse.move(f.x + f.width * 0.63, f.y + f.height / 2, { steps: 5 })
  await page.mouse.up()
  const width = await $('.field input').first().inputValue()
  await tap('shelf')
  assert(await $('#shelf').isVisible())
  assert.equal(await $('.field input').first().inputValue(), width)
  assert((await $('.scroll').evaluate((e) => e.clientHeight)) < height)
  await screen('shelf')
  await page.tap('[data-a="go:V001"]')
  await ready('V001')

  await $('[data-auto=width]').check()
  await page.tap('[data-track="width:mode"]')
  await tap('choose:2')
  await closed()
  assert.equal(await $('[data-track="width:mode"]').evaluate((e) => e.value), '直線')
  await page.tap('#speed')
  await tap('choose:3')
  await closed()
  assert.equal(await $('#speed').evaluate((e) => e.value), '1.5×')
  const before = await page.evaluate(() => window.glStats.deleted)
  await tap('go:V058')
  await ready('V058')
  assert((await page.evaluate(() => window.glStats.deleted)) > before)
  await tap('orbit')
  await tap('settings')
  await $('#perf').waitFor()
  const paused = await page.evaluate(() => window.glStats.draws)
  await page.waitForTimeout(400)
  assert.equal(await page.evaluate(() => window.glStats.draws), paused)
  await close()
  await page.waitForFunction((n) => window.glStats.draws > n, paused)
  await tap('orbit')
  console.log('manifest, buffer release and modal suspension OK')
  assert(await $('#shelf').isVisible())
  await tap('go:V001')
  await ready('V001')
  await page.evaluate(() => history.back())
  await $('#shelf').waitFor({ state: 'hidden' })
  assert.equal(await $('.scroll').evaluate((e) => e.clientHeight), height)
  await tap('fs')
  await $('body.full').waitFor()
  await tap('fs')
  await $('body.full').waitFor({ state: 'detached' })

  await tap('fs')
  await $('body.full').waitFor()
  await page.evaluate(() => history.back())
  await $('body.full').waitFor({ state: 'detached' })
  await tap('camera')
  await tap('bg:#d8d0c2')
  await $('#pattern').uncheck()
  await $('#hex').fill('#aabbcc')
  assert.equal(
    await $('#space').evaluate((e) => getComputedStyle(e).backgroundColor),
    'rgb(170, 187, 204)',
  )
  assert.equal(await $('#space').evaluate((e) => getComputedStyle(e, ':before').display), 'none')
  await screen('bg')
  await back('[data-a=resume]')
  assert((await $('dialog').innerText()).includes('保存していない'))
  const length = await page.evaluate(() => history.length)
  await tap('resume')
  await back('[data-a=resume]')
  assert.equal(await page.evaluate(() => history.length), length)
  await tap('resume')
  assert.equal(await $('#hex').inputValue(), '#aabbcc')
  await tap('copy')
  await tap('copyout:tech')
  await back('dialog [data-a="copyout:tech"]')
  await page.evaluate(() => history.back())
  await closed()
  await tap('star')
  assert.deepEqual((await read()).stars, ['V001'])
  await tap('star')
  assert.deepEqual((await read()).stars, [])
  await tap('star')
  await tap('save')
  await $('#name').fill('しおり <A>')
  await tap('new')
  await closed()
  await tap('library')
  await $('.work').waitFor()
  await screen('note')
  const pending = page.waitForEvent('download')
  await tap('export')
  const file = await pending
  assert(file.suggestedFilename().includes('スキル図鑑'))
  const note = JSON.parse(readFileSync(await file.path()))
  assert.deepEqual(note.stars, ['V001'])
  assert(note.works[0].thumb.startsWith('data:image/webp;'))
  assert.equal(note.works[0].data.pattern, false)
  assert.equal(note.works[0].data.values.bg, '#aabbcc')
  await tap('import')
  const previous = await read()
  const bad = structuredClone(note)
  bad.works[0].data.speed = -1
  for (const invalid of ['{', { ...note, stars: ['V999'] }, bad]) {
    await upload(invalid)
    await $('#validation').filter({ hasText: '読み込めません' }).waitFor()
    assert.deepEqual(await read(), previous)
  }
  await upload({
    ...note,
    stars: ['V001', 'V059'],
    works: [...note.works, { ...note.works[0], name: '別名' }],
  })
  await tap('add')
  await closed()
  assert.equal((await read()).works.length, 2)
  assert.equal((await read()).stars.length, 2)
  await tap('library')
  await tap('import')
  await upload(note)
  await tap('replace')
  assert.equal((await read()).works.length, 2)
  await tap('confirm')
  await closed()
  assert.deepEqual((await read()).works, note.works)
  await tap('library')
  await tap('work:0')
  await closed()
  assert.equal(await $('#pattern').isChecked(), false)
  const legacy = await read()
  delete legacy.works[0].data.pattern
  delete legacy.works[0].thumb
  await page.evaluate(
    (data) => localStorage.setItem('skill-atlas.collection.v1', JSON.stringify(data)),
    legacy,
  )
  await page.reload()
  await ready('V001')
  await tap('library')
  await tap('work:0')
  await closed()
  assert.equal(await $('#pattern').isChecked(), true)
  assert.deepEqual(await read(), legacy)
  console.log('backup, merge, replace, invalid, v1 OK')
  for (const [width, height] of [
    [320, 640],
    [360, 740],
    [844, 390],
    [1280, 720],
  ]) {
    await page.setViewportSize({ width, height })
    assert(
      await page.evaluate(() =>
        ['nav', '#stageTools', '#toolbar', 'aside .scroll'].every((s) => {
          const e = document.querySelector(s),
            r = e.getBoundingClientRect()
          return r.left >= 0 && r.right <= innerWidth + 1 && e.scrollWidth <= e.clientWidth + 1
        }),
      ),
      width + ' overflow',
    )
  }
  await back('[data-a=resume]')
  await tap('exit')
  await page.waitForURL('about:blank')
  assert.deepEqual(errors, [])
  console.log('viewport, mobile tests OK')
}
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/chromium',
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-dev-shm-usage'],
  })
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    permissions: ['clipboard-write', 'clipboard-read'],
  })
  try {
    await check(page)
  } catch (e) {
    await page.screenshot({ path: '.test/ui-error.png' })
    throw e
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
