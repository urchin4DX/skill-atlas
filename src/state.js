import defs from './spec.js'
export const modes = ['周期', 'なめらか', '直線', '瞬間']
export function initial(id) {
  const d = defs[id]
  return {
    version: 1,
    pattern: true,
    id,
    values: { ...d.defaults },
    auto: {},
    speed: 1,
    time: 0,
    playing: !!d.time,
    orbit: false,
    input: false,
    camera: null,
  }
}
const range = (v, a, b) => Number.isFinite(v) && v >= a && v <= b
export function restore(data) {
  const id = data?.id
  if (data?.version !== 1 || typeof id !== 'string' || !Object.hasOwn(defs, id))
    throw Error('設定形式または表現IDが異なります')
  const fail = () => {
    throw Error('設定値または範囲が不正です')
  }
  const s = initial(id),
    d = defs[id]
  if (data.pattern !== undefined) {
    if (typeof data.pattern !== 'boolean') fail()
    s.pattern = data.pattern
  }
  if (
    !data.values ||
    typeof data.values !== 'object' ||
    Array.isArray(data.values) ||
    Object.keys(data.values).some((k) => !Object.hasOwn(d.defaults, k))
  )
    fail()
  if (
    data.auto !== undefined &&
    (!data.auto || typeof data.auto !== 'object' || Array.isArray(data.auto))
  )
    fail()
  for (const k of ['orbit', 'input', 'playing']) {
    if (typeof data[k] !== 'boolean') fail()
    s[k] = data[k]
  }
  if ((s.input && !d.input) || !range(data.speed, 0.1, 3) || !range(data.time, 0, 1e7)) fail()
  s.speed = data.speed
  s.time = data.time
  if (data.camera !== null) {
    const v = data.camera
    if (
      !Array.isArray(v) ||
      v.length !== 3 ||
      !v.every(Number.isFinite) ||
      !range(Math.hypot(...v), 2.2, 16)
    )
      fail()
    s.camera = [...v]
  }
  for (const p of d.all) {
    const v = data.values?.[p.key]
    if (
      !(p.flag
        ? typeof v === 'boolean'
        : p.color
          ? typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)
          : p.options
            ? p.options.includes(v)
            : range(v, p.min, p.max) &&
              Math.abs((v - p.min) / p.step - Math.round((v - p.min) / p.step)) < 0.0001)
    )
      fail()
    s.values[p.key] = v
  }
  for (const [k, a] of Object.entries(data.auto ?? {})) {
    if (
      !d.all.some((p) => p.key === k && p.animate) ||
      !modes.includes(a?.mode) ||
      !range(a.rate, 0.05, 2) ||
      !range(a.amp, 0, 1) ||
      !range(a.phase, 0, 360)
    )
      fail()
    s.auto[k] = { mode: a.mode, rate: a.rate, amp: a.amp, phase: a.phase }
  }
  return s
}
export function wave({ mode, phase, rate }, t) {
  const f = (t * rate + phase / 360) % 1
  if (mode === '瞬間') return f < 0.5 ? 1 : -1
  if (mode === '直線') return f * 2 - 1
  if (mode === 'なめらか') return Math.sin(2 * Math.PI * f) ** 3
  return Math.sin(2 * Math.PI * f)
}
export function active(s) {
  const v = { ...s.values }
  for (const [k, a] of Object.entries(s.auto)) {
    const p = defs[s.id].all.find((p) => p.key === k)
    const f = wave(a, s.time) * a.amp
    if (p.color) {
      const rgb = v[k]
        .slice(1)
        .match(/../g)
        .map((x) => parseInt(x, 16))
      v[k] =
        '#' +
        rgb
          .map((x, i) =>
            Math.round(x + (rgb[(i + (f > 0 ? 1 : 2)) % 3] - x) * Math.abs(f))
              .toString(16)
              .padStart(2, '0'),
          )
          .join('')
    } else v[k] = Math.max(p.min, Math.min(p.max, v[k] + (f * (p.max - p.min)) / 2))
  }
  return v
}
export const enabled = (p, v) => {
  if (['film', 'ior'].includes(p.key) && v.coat && v.coat !== '薄膜干渉') return false
  if (['emit', 'glow'].includes(p.key) && v.sparks === false) return false
  if (['rough', 'metal'].includes(p.key) && ['マット', '金属'].includes(v.coat)) return false
  return true
}
export function randomize(s, locks) {
  for (const p of defs[s.id].fields) {
    if (locks.has(p.key) || p.flag || p.options) continue
    const f = 0.18 + Math.random() * 0.64
    s.values[p.key] = p.color
      ? '#' +
        Math.floor(Math.random() * 16777216)
          .toString(16)
          .padStart(6, '0')
      : +(p.min + p.step * Math.round((f * (p.max - p.min)) / p.step)).toFixed(4)
  }
  if (s.id === 'V059' && !locks.has('tube')) s.values.tube = Math.min(s.values.tube, 0.032)
}
export function techniques(s) {
  const v = s.values,
    ids = [s.id]
  if (v.sparks) ids.push('V360')
  if (v.coat === '薄膜干渉') ids.push('V153')
  if (v.shape) ids.push({ 結び目: 'V011', 円環: 'V010', 球体: 'V002' }[v.shape])
  if (['V001', 'V377', 'V385'].includes(s.id) || (s.id === 'V058' && !v.cells)) ids.push('V143')
  if (v.coat === '金属') ids.push('V106')
  if (s.id === 'V073' && !v.single) ids.push('V085')
  if (s.id === 'V273' && !v.still) ids.push('V277')
  if (s.id === 'V282') ids.push('V283', ...(v.flat ? [] : ['V280', 'V290']))
  if (s.id === 'V317') ids.push('V313', 'V319')
  return ids
}
export function describe(s, items) {
  return (
    'Skill Atlas ／ Three.js r180・WebGL2 ／ 調査基準 cefd27c6b57d3d2ced83a9882031103e88ce2704' +
    '\n\n' +
    techniques(s)
      .map((id) => {
        const v = items[id]
        return [
          id + '｜' + v.ja + '（' + v.en + '）',
          v.summary,
          ...v.related.map((k) => {
            const a = items[k]
            return (
              k +
              '｜' +
              a.ja +
              '（' +
              a.en +
              '）\n参照元　game-production-skills/' +
              a.path.split(' / ').join('\n参照元　game-production-skills/')
            )
          }),
          '技術資料　game-production-skills/' + v.path + ' L' + v.line,
          v.url,
          '再現区分 ' + v.grade + '　' + v.needs,
          defs[id]?.note,
        ]
          .filter(Boolean)
          .join('\n')
      })
      .join('\n\n') +
    '\n' +
    (defs[s.id].wave
      ? '教材の計算と制約　urchin4DX/skill-atlas の src/lessons/' +
        defs[s.id].wave +
        '.js と docs/stage5/' +
        defs[s.id].wave +
        '.md を参照。縮小模型や近似を含みます。'
      : '先行教材の第4工程版はAndroid実機確認済み。') +
    '第6工程版のAndroid実機は未検証。元資料の再現区分と本教材の実装範囲は別です。\n現在の設定（形式 ' +
    s.version +
    '）\n' +
    '背景模様 ' +
    (s.pattern ? 'オン' : 'オフ') +
    '\n' +
    defs[s.id].all
      .filter((p) => enabled(p, s.values))
      .map((p) => p.label + ' (' + p.key + ') ' + s.values[p.key] + (p.unit || ''))
      .join('\n')
  )
}
export function pack(s, items) {
  return {
    ...s,
    techniques: techniques(s),
    effective: active(s),
    parameters: Object.fromEntries(
      defs[s.id].all.map((p) => [
        p.key,
        { label: p.label, unit: p.unit, initial: p.val, min: p.min, max: p.max },
      ]),
    ),
    conditions: describe(s, items),
    interaction: defs[s.id].input || '視点のみ',
  }
}
