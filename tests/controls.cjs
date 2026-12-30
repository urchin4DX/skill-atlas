// Check every lesson's visible controls against the registered specification.
// Static preview isolates UI coverage from GPU and shader checks.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const items = require('../dist/data/atlas.json')
const { mount, origin } = require('./build-fixture.cjs')
async function check(page) {
  const { default: defs, register } = await import('../src/spec.js')
  const { enabled } = await import('../src/state.js')
  register(items)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await mount(page)
  await page.addInitScript(() =>
    localStorage.setItem('skill-atlas.display.v1', JSON.stringify({ quality: '静止見本' })),
  )
  await page.goto(origin)
  await page.click('[data-a=atlas]')
  await page.waitForSelector('dialog .cards')
  await page.click('[data-a=lab]')
  await page.waitForSelector('dialog', { state: 'hidden' })
  await page.click('[data-a=shelf]')
  const ids = Object.keys(defs)
  assert.equal(ids.length, 468)
  const states = await page.evaluate(
    (ids) =>
      ids.map((id) => {
        document.querySelector('.rail [data-a="go:' + id + '"]').click()
        const list = (selector, key) =>
          Array.from(document.querySelectorAll('aside ' + selector), (el) => el.dataset[key])
        return {
          id: document.querySelector('.meta b').textContent,
          keys: list('[data-key]', 'key'),
          auto: list('[data-auto]', 'auto'),
          input: !!document.querySelector('aside [data-a=interact]'),
          details: document.querySelectorAll('aside details').length,
          background: document.querySelectorAll('aside .swatches button').length,
          ref: document.querySelector('aside article a').getAttribute('href'),
          skills: list('[data-a^="detail:S"]', 'a'),
          actions: list('.endActions button', 'a'),
        }
      }),
    ids,
  )
  let total = 0
  for (const [index, id] of ids.entries()) {
    const d = defs[id],
      s = states[index]
    const fields = d.all.filter((p) => !d.mix?.includes(p) || enabled(p, d.defaults))
    assert.equal(s.id, id)
    assert.equal(s.details, 0)
    assert.equal(s.background, 6)
    assert.equal(s.input, !!d.input, id)
    assert.deepEqual(
      s.keys,
      fields.map((p) => p.key),
      id,
    )
    assert.deepEqual(
      s.auto,
      d.all.filter((p) => p.animate && enabled(p, d.defaults)).map((p) => p.key),
      id,
    )
    assert.deepEqual(s.actions, ['save', 'copy', 'star'])
    assert.deepEqual(
      s.skills,
      items[id].related.map((k) => 'detail:' + k),
    )
    assert.equal(s.ref, items[id].url)
    total += s.keys.length
  }
  assert.deepEqual(errors, [])
  console.log(
    ids.length,
    'lessons',
    total,
    'visible fields, conditional inputs, automation, sources and links passed',
  )
}
;(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || '/usr/bin/chromium',
    args: ['--disable-dev-shm-usage'],
  })
  try {
    await check(
      await browser.newPage({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true }),
    )
  } finally {
    await browser.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
