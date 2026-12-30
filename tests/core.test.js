import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import defs, { register } from '../src/spec.js'
import { initial, restore, active, pack, randomize, modes } from '../src/state.js'
import { section } from '../src/section.js'
const { pilots, more } = JSON.parse(readFileSync('public/data/pilots.json'))
const items = JSON.parse(readFileSync('public/data/atlas.json'))
register(items)
test('registered IDs, skill sources, composition and JSON round trip', () => {
  assert.equal(pilots.length, 12)
  assert.deepEqual(Object.keys(defs).sort(), [...pilots, ...Object.keys(more)].sort())
  for (const id of [...pilots, ...Object.keys(more)]) {
    const d = defs[id],
      s = initial(id)
    assert.equal(new Set(d.all.map((p) => p.key)).size, d.all.length)
    for (const preset of [{}, ...Object.values(d.presets)]) {
      s.values = { ...d.defaults, ...preset }
      const data = pack(s, items)
      assert.ok(data.conditions.includes(items[id].en))
      for (const p of d.all) assert.equal(data.parameters[p.key].label, p.label)
      for (const k of items[id].related) assert.ok(data.conditions.includes(items[k].en))
      assert.deepEqual(restore(JSON.parse(JSON.stringify(data))), s)
    }
    for (let j = 0; j < 100; j++) {
      randomize(s, new Set())
      restore(s)
    }
  }
})
test('only permitted settings, types and ranges', () => {
  for (const change of [
    { id: 'V999' },
    { version: 2 },
    { camera: [0, 0, 0] },
    { auto: { rings: {} } },
    { auto: { hue: { rate: 100 } } },
    { time: -1 },
    { values: { ...defs.V059.defaults, rings: 1e6 } },
  ]) {
    assert.throws(() => restore({ ...initial('V059'), ...change }))
  }
  const s = initial('V059')
  for (let i = 0; i < 100; i++) randomize(s, new Set(['rings']))
  assert.equal(s.values.rings, 36)
})
test('four automation functions and synchronized phase', () => {
  const s = initial('V001')
  for (const mode of modes) {
    s.auto.height = s.auto.depth = s.auto.body = { mode, rate: 1, phase: 90, amp: 0.9 }
    for (let i = 0; i < 30; i++) {
      s.time = i * 0.071
      const v = active(restore(s))
      assert.equal(v.height, v.depth)
      assert.ok(v.height >= 0.4 && v.height <= 3)
      assert.match(v.body, /^#[a-f0-9]{6}$/)
    }
  }
})
test('4D edge intersections and degenerate cuts', () => {
  for (const [d, n] of [
    [0, 6],
    [0.5, 12],
    [1, 4],
    [1.5, 4],
    [2, 1],
  ]) {
    for (const sign of [1, -1]) {
      const { points, faces } = section(sign * d)
      assert.equal(points.length, n)
      assert.equal(new Set(points.map((p) => p.join())).size, n)
      if (n > 1) assert.equal(n - faces.reduce((t, f) => t + f.length / 2, 0) + faces.length, 2)
      else assert.equal(faces.length, 0)
    }
  }
})
