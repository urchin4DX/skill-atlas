import { storageKey, writeNote, mergeNotes, validateNote, download } from './notebook'
import { icon as I } from './icons'
import defs, { register } from './spec'
import { initial, restore, pack, enabled, randomize, modes } from './state'
const $ = (q) => document.querySelector(q)
const esc = (x) => String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const btn = (act, ico, label, cls = '', show = false) =>
  `<button type="button" data-a="${act}" class="${cls}" aria-label="${label}" title="${label}">${ico ? I(ico) : ''}${show ? label : ''}</button>`
const textBtn = (a, l, c = '') => btn(a, null, l, c, true)
const set = (q, x) => ($(q).innerHTML = x)
function picker(title, values, value, attrs) {
  return `<button class="picker" ${attrs} data-a="pick" aria-haspopup="dialog" aria-label="${esc(title)}" data-choices="${esc(JSON.stringify(values))}" value="${esc(value)}">${esc(value)}${I('ChevronDown', 16)}</button>`
}
const read = async (path) => {
  const res = await fetch('./data/' + path + '.json')
  if (!res.ok) throw Error('教材データを取得できません')
  return res.json()
}
const dialog = $('dialog')
let more = {},
  items,
  pilots,
  full = false,
  s,
  d,
  item,
  viewer,
  timer,
  preset = '標準',
  seq = 0,
  lastInfo = '',
  editing = -1
let saved = { stars: [], works: [] },
  stored,
  dirty = false,
  quality = '自動',
  perf = false,
  skills,
  groups
const locks = new Set(),
  prefKey = 'skill-atlas.display.v1'
const qualities = {
  自動: ['Gauge', '負荷が続くと描画の解像度を自動調整します。'],
  標準: ['Box', '細部を見たいときの通常の解像度です。'],
  軽量: ['Feather', '解像度を抑え、重い教材の負担を軽くします。'],
  静止見本: ['Image', '初期状態の画像です。設定は実演に戻すと反映されます。'],
}
try {
  const prefs = JSON.parse(localStorage.getItem(prefKey))
  if (prefs && Object.hasOwn(qualities, prefs.quality)) quality = prefs.quality
  perf = prefs?.perf === true
} catch {}
function remember() {
  try {
    localStorage.setItem(prefKey, JSON.stringify({ quality, perf }))
  } catch {
    toast('表示設定を端末に保存できません')
  }
}
try {
  const raw = localStorage.getItem(storageKey)
  if (raw !== null) {
    const data = JSON.parse(raw)
    if (
      !Array.isArray(data.stars) ||
      !Array.isArray(data.works) ||
      data.stars.some((id) => typeof id !== 'string' || !/^V[0-9]{3}$/.test(id)) ||
      data.works.some(
        (w) =>
          typeof w?.name !== 'string' ||
          typeof w?.data?.id !== 'string' ||
          !/^V[0-9]{3}$/.test(w.data.id),
      )
    )
      throw Error()
    saved = data
  }
  stored = raw
} catch {}
function persist(next, message) {
  if (stored === undefined) throw Error('保存領域を読めません。上書きを中止しました')
  stored = writeNote(next, stored)
  saved = next
  if (message) toast(message)
}
function toast(str) {
  const el = $('#toast') || Object.assign(document.createElement('div'), { id: 'toast' })
  el.role = 'status'
  ;(dialog.open ? dialog : document.body).append(el)
  $('#toast').textContent = str
  $('#toast').classList.add('on')
  clearTimeout(timer)
  timer = setTimeout(() => el.classList.remove('on'), 3000)
}
const copyState = () =>
  structuredClone({ ...s, camera: quality === '静止見本' ? s.camera : viewer?.camera() || s.camera })
const motion = () =>
  s.values.sparks ||
  Object.keys(s.auto).length > 0 ||
  (d.time && !s.values.flat && !s.values.still && s.values.cycle !== false)
const activeClass = (val) => (val ? 'active' : '')
// Only the layer depth is written to browser history. Keep form values and settings in memory.
const layers = []
const current = () => layers.at(-1)
const depth = () => layers.length
const has = (type) => layers.some((x) => x.type === type)
const marker = (n) => ({ atlasDepth: n })
let leaving = false,
  confirming = false
if (!Number.isInteger(history.state?.atlasDepth) || history.state.atlasDepth < 0) {
  history.replaceState(marker(-1), '')
  history.pushState(marker(0), '')
} else if (history.state.atlasDepth > 0) history.go(-history.state.atlasDepth)
function push(layer) {
  if (current()?.render) current().scroll = dialog.scrollTop
  history.pushState(marker(depth() + 1), '')
  layers.push(layer)
  // The same open tray follows the new lesson. Back must close it before the source list.
  if (layer.type === 'lesson' && has('shelf')) {
    const index = layers.findIndex((entry) => entry.type === 'shelf')
    layers.push(...layers.splice(index, 1))
  }
  display()
}
function closeMenus() {
  const count = depth() - 1 - layers.findLastIndex((x) => !x.render)
  if (count) history.go(-count)
}
function display() {
  const page = current()
  const fullscreen = has('fullscreen')
  const menu = page?.menu || 'lab'
  for (const button of document.querySelectorAll('nav button')) {
    const active = button.dataset.a === menu
    button.classList.toggle('active', active)
    if (active) button.setAttribute('aria-current', 'page')
    else button.removeAttribute('aria-current')
  }
  $('main').inert = !!page?.menu
  $('#tray').hidden = !!page?.render || fullscreen
  document.body.classList.toggle('full', fullscreen)
  if (!fullscreen && document.fullscreenElement) document.exitFullscreen().catch(() => {})
  const rail = $('#shelf')
  if (rail.hidden === has('shelf')) {
    rail.hidden = !rail.hidden
    if (!rail.hidden) shelf()
  }
  if (s) stage()
  if (page?.render) {
    page.render()
    dialog.scrollTop = page.scroll || 0
  } else {
    if (dialog.open) {
      const notice = $('#toast')
      if (notice) document.body.append(notice)
      dialog.close()
    }
    viewer?.suspend(false)
  }
}
function modal(title, body) {
  const parent = layers.at(-2)
  const inMenu = !!current()?.menu
  if (dialog.open && dialog.classList.contains('menuPage') !== inMenu) dialog.close()
  dialog.className = inMenu ? 'menuPage' : ''
  dialog.innerHTML = `<div class="modalhead">${parent?.render ? btn('back', 'ChevronLeft', parent.title + 'へ戻る') : ''}<h2>${title}</h2>${btn('close', 'X', '閉じる')}</div><div class="contents">${body}</div>`
  viewer?.suspend(true)
  if (!dialog.open) inMenu ? dialog.show() : dialog.showModal()
  else dialog.querySelector('button')?.focus({ preventScroll: true })
  dialog.scrollTop = 0
}
function pageFor(title, body, menu) {
  return { title, menu, render: () => modal(title, typeof body === 'function' ? body() : body) }
}
function openPage(title, body, section = false) {
  push(pageFor(title, body, section ? current()?.menu || 'skills' : null))
}
// Main tabs share one navigation level. Replace a previous tab instead of stacking visits.
function openTab(menu, title, body) {
  const page = pageFor(title, body, menu)
  let index = depth()
  const carryTray = current()?.type === 'shelf' && layers.at(-2)?.type === 'lesson'
  if (carryTray) index--
  if (layers[index - 1]?.type === 'lesson') index--
  while (index > 0 && layers[index - 1].menu) index--
  if (index === depth()) return push(page)
  if (carryTray) layers[index++] = current()
  layers[index] = page
  const delta = index + 1 - depth()
  if (delta) history.go(delta)
  else display()
}
window.addEventListener('pageshow', (e) => {
  if (e.persisted && leaving) resume()
})
function resume() {
  leaving = false
  confirming = false
  dialog.close()
  viewer?.suspend(false)
}
window.addEventListener('popstate', (e) => {
  if (leaving) return
  const n = e.state?.atlasDepth
  if (!Number.isInteger(n)) return
  if (n < 0) {
    layers.length = 0
    display()
    history.pushState(marker(0), '')
    confirming = true
    modal(
      'スキル図鑑を終了しますか？',
      (dirty ? '<p class="notice">保存していない調整内容があります。</p>' : '') +
        `<div class="row">${textBtn('resume', '続ける', 'primary wide')}${textBtn('exit', '終了する', 'wide')}</div>`,
    )
    return
  }
  if (n > depth()) {
    history.go(depth() - n)
    return
  }
  if (confirming) confirming = false
  layers.length = n
  display()
})
dialog.addEventListener('cancel', (e) => {
  e.preventDefault()
  if (confirming) resume()
  else history.back()
})
dialog.addEventListener('click', (e) => {
  if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left)
    confirming ? resume() : history.back()
})
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && current()?.type === 'fullscreen') history.back()
})
document.addEventListener('keydown', (e) => {
  if (
    e.key === 'Escape' &&
    (!dialog.open || current()?.menu) &&
    depth() &&
    !document.fullscreenElement
  ) {
    e.preventDefault()
    history.back()
  }
})
function navigation() {
  set(
    'nav',
    btn('skills', 'Library', 'スキル', '', true) +
      btn('atlas', 'BookOpen', '図鑑', '', true) +
      btn('lab', 'FlaskConical', '実験室', 'active', true) +
      btn('library', 'Notebook', 'ノート', '', true) +
      btn('settings', 'Settings2', '設定', '', true),
  )
  $('[data-a=lab]').setAttribute('aria-current', 'page')
  set('[data-a=shelf]', I('GalleryHorizontal', 18) + I('ChevronDown', 15))
}
function shelf() {
  if ($('.rail')) {
    $('.thumb.active')?.classList.remove('active')
    const thumb = $('.thumb[data-a="go:' + s.id + '"]')
    thumb.classList.add('active')
    $('.railhead span').innerHTML =
      String(pilots.indexOf(s.id) + 1).padStart(2, '0') + ' <i>/</i> ' + pilots.length
    $('.rail').scrollLeft = thumb.offsetLeft - ($('.rail').offsetWidth - thumb.offsetWidth) / 2
    return
  }
  set(
    '#shelf',
    `<div class="railhead"><strong>教材一覧</strong><span>${String(pilots.indexOf(s.id) + 1).padStart(2, '0')} <i>/</i> ${pilots.length}</span><div class="push"></div>${btn('prev', 'ChevronLeft', '前の教材')}${btn('next', 'ChevronRight', '次の教材')}</div>
 <div class="rail">${pilots.map((id) => `<button class="thumb ${activeClass(id === s.id)}" data-a="go:${id}" title="${more[id] || items[id].ja}"><img loading="lazy" src="./thumbs/${id}.webp" alt=""><span>${more[id] || items[id].ja}</span></button>`).join('')}</div>`,
  )
  const el = $('.thumb.active'),
    rail = $('.rail')
  rail.scrollLeft = el.offsetLeft - rail.offsetWidth / 2 + el.offsetWidth / 2
}
function report(m, v) {
  paintBackground(v.bg)
  const info = perf
    ? `${m.fps ?? '–'} fps  ·  ${m.calls} draws  ·  ${m.triangles.toLocaleString()} △  ·  ${m.points} 点  ·  ${m.width}×${m.height}  ${m.low ? '軽量' : '標準'}`
    : m.info
  if (info !== lastInfo) {
    $('#readout').textContent = lastInfo = info
  }
  const clock = $('#time')
  if (clock) {
    clock.max = Math.max(20, Math.ceil(s.time / 10) * 10)
    clock.value = s.time
  }
  if ($('#seconds')) $('#seconds').textContent = s.time.toFixed(1) + ' s'
  for (const k in s.auto) {
    const out = document.getElementById('out-' + k)
    if (out) out.textContent = typeof v[k] === 'number' ? +v[k].toFixed(3) : v[k]
  }
}
function failure(msg) {
  set(
    '#status',
    msg ? esc(msg) + ' ' + textBtn('still', '静止見本') + ' ' + textBtn('retry', '再試行') : '',
  )
}
async function launch() {
  const turn = ++seq
  $('#readout').textContent = lastInfo = ''
  $('#space').style.backgroundImage = ''
  $('#space').classList.toggle('preview', quality === '静止見本')
  if (quality === '静止見本') {
    viewer?.end()
    failure('')
    $('#space').style.backgroundImage = `url(./thumbs/${s.id}.webp)`
    $('#readout').textContent = '静止見本 · 設定は実演時に反映'
    return
  }
  try {
    set('#status', '準備中…')
    const mod = await import('./viewer')
    if (turn !== seq) return
    viewer ??= mod.viewer($('#space'), report, failure)
    await viewer.load(s, quality)
    viewer.suspend(dialog.open)
    if (turn === seq) failure('')
  } catch (e) {
    console.error(e)
    failure('実演を開始できません')
  }
}
function updateStar() {
  const star = $('[data-a=star]')
  if (!star) return
  const selected = saved.stars.includes(s.id)
  star.classList.toggle('active', selected)
  star.setAttribute('aria-pressed', selected)
  star.title = selected ? 'お気に入りから外す' : 'お気に入りに登録'
  star.setAttribute('aria-label', star.title)
}
function stage() {
  set(
    '#caption',
    `<div class="meta"><b>${s.id}</b> ${item.category}</div><h1>${item.ja}</h1><div class="english">${item.en}</div>`,
  )
  const fs = has('fullscreen')
  set('#stageTools', btn('reset', 'RotateCcw', '初期化'))
  $('[data-a=shelf]').setAttribute('aria-expanded', has('shelf'))
  updateStar()
  $('#space').classList.toggle('plain', !s.pattern)
  paintBackground(s.values.bg)
  set(
    '#toolbar',
    `${btn('orbit', 'Orbit', '自動回転', activeClass(s.orbit), true)}${btn('camera', 'Scan', '視点リセット', '', true)}<i></i>${btn('minus', 'Minus', '縮小')}${btn('plus', 'Plus', '拡大')}${btn('fs', fs ? 'Minimize' : 'Maximize', fs ? '全画面を終了' : '全画面表示')}`,
  )
  $('#stage').classList.toggle('still', quality === '静止見本')
  $('#stage').classList.toggle('timed', !!motion())
  set(
    '#clock',
    motion()
      ? `${btn('play', s.playing ? 'Pause' : 'Play', s.playing ? '停止' : '再生')}${d.live ? '' : `<input id="time" aria-label="時間位置" type="range" min="0" max="20" step=".01" value="${s.time}"><small id="seconds"></small>`}${picker(
          '再生速度',
          [...new Set([0.25, 0.5, 1, 1.5, 2, s.speed])].sort((a, b) => a - b).map((x) => x + '×'),
          s.speed + '×',
          'id="speed"',
        )}`
      : '',
  )
}
function field(p, random = false) {
  const k = p.key,
    v = s.values[k],
    lock =
      random && !p.flag && !p.options
        ? btn(
            'lock:' + k,
            locks.has(k) ? 'Lock' : 'LockOpen',
            p.label + 'を固定・解除',
            activeClass(locks.has(k)),
          )
        : ''
  const detail = p.hint ? `<span class="hint">${p.hint}</span>` : ''
  if (p.flag)
    return `<label class="toggle"><span>${p.label}${detail}</span><input type="checkbox" data-key="${k}" ${v ? 'checked' : ''}></label>`
  if (p.options)
    return `<label>${p.label}（初期 ${p.val}）${picker(p.label, p.options, v, `data-key="${k}"`)}</label>`
  if (p.color)
    return `<div class="row color"><label for="f-${k}">${p.label}${detail}<small>初期 ${p.val}</small></label><output id="out-${k}">${v}</output><input id="f-${k}" data-key="${k}" type="color" value="${v}">${lock}</div>`
  return `<div class="field"><div class="row"><label for="f-${k}">${p.label}</label><output id="out-${k}">${v}${p.unit}</output>${lock}</div>
 <input id="f-${k}" data-key="${k}" type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${v}" style="--pc:${((v - p.min) * 100) / (p.max - p.min)}%">
 <div class="limits"><span>${p.min}</span><span>${p.hint} · 初期 ${p.val}${p.unit}</span><span>${p.max}</span></div></div>`
}
function group(label, content) {
  return `<details><summary>${label}${I('ChevronDown', 16)}</summary>${content}</details>`
}
function controls(label, content) {
  return `<div class="controls"><h4>${label}</h4>${content}</div>`
}
function automation() {
  return (
    `<p>同じ速さと位相で連動します。振幅は操作幅の半分に対する割合です。色はRGBの順を入れ替えて混ぜます。</p>` +
    d.all
      .filter((p) => p.animate && enabled(p, s.values))
      .map((p) => {
        const a = s.auto[p.key]
        return (
          `<label class="toggle">${p.label}<input data-auto="${p.key}" type="checkbox" ${a ? 'checked' : ''}></label>` +
          (a
            ? `<div class="auto">${picker('変化の種類', modes, a.mode, `data-track="${p.key}:mode"`)}` +
              [
                ['rate', '速さ Hz', 0.05, 2, 0.05],
                ['amp', '振幅', 0, 1, 0.01],
                ['phase', '位相 °', 0, 360, 1],
              ]
                .map(
                  ([k, l, min, max, step]) =>
                    `<label>${l}<input data-track="${p.key}:${k}" type="range" min="${min}" max="${max}" step="${step}" value="${a[k]}"><small>${a[k]}</small></label>`,
                )
                .join('') +
              '</div>'
            : '')
        )
      })
      .join('')
  )
}
function lessonText(v) {
  const isSkill = !v.grade
  return `<article><b>${v.id}　${v.ja}</b><small>${v.en}</small><p>${esc(v.summary)}</p>
 ${isSkill ? '' : `<h4>構成と操作</h4><p>${v.parts} ／ ${v.vary}</p><h4>創作への応用</h4><p>${v.use}</p>`}
 <h4>${isSkill ? '道具と条件' : '再現区分 ' + v.grade + ' ・ ' + { A: '既存例', B: '新規実装', C: '組み合わせ', D: '追加要件' }[v.grade]}</h4>
 <p>${esc(v.needs)}${v.android ? '<br>' + v.android : ''}</p>
 ${isSkill ? '' : `<h4>関連スキル</h4>${v.related.map((k) => textBtn('detail:' + k, k + '　' + items[k].ja, 'relation')).join('')}`}
 <h4>参照元</h4><small>game-production-skills</small>${v.path
   .split(' / ')
   .map(
     (path) =>
       `<a target="_blank" rel="noopener" href="${v.url || 'https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/' + path}">${esc(path)}${v.line ? ' L' + v.line : ''}</a>`,
   )
   .join('')}
 ${isSkill ? '<p>関連スキル　' + esc(v.siblings) + '</p>' : '<p>第6工程版はAndroid実機で未検証です。</p>'}</article>`
}
// Keep controls clear of the floating tab only as they pass its corner.
// No reserved row, and no per-frame layout reads while dragging a slider.
let cornerObserver
function avoidTray(scroll) {
  cornerObserver?.disconnect()
  cornerObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const near = entry.rootBounds && entry.boundingClientRect.bottom > entry.rootBounds.bottom
        entry.target.classList.toggle('byTab', !!near)
      }
    },
    // Include rows above the viewport so a jump from the end back to the
    // start still crosses an observer threshold at the tray edge.
    { root: scroll, rootMargin: scroll.scrollHeight + 'px 0px -44px', threshold: [0, 1] },
  )
  scroll
    .querySelectorAll('.field,.toggle,.color,.swatches,.auto,#hex')
    .forEach((el) => cornerObserver.observe(el))
}
function panel(keep = false) {
  const scroll = $('.scroll')?.scrollTop || 0
  const adjust =
    `<div class="row presets">${picker('プリセット', ['標準', ...Object.keys(d.presets)], preset, 'id="preset"')}${btn('dice', 'Dices', 'ランダム生成')}</div>` +
    controls(d.title, d.fields.map((p) => field(p, true)).join('')) +
    (d.mix
      ? controls(
          '材質と合成',
          d.mix
            .filter((p) => enabled(p, s.values))
            .map((p) => field(p))
            .join(''),
        )
      : '') +
    controls(
      d.env.length > 1 ? '照明と背景' : '背景',
      d.env.map((p) => field(p)).join('') + background(),
    ) +
    controls('自動変化', automation())
  set(
    'aside',
    `<div class="scroll"><section aria-label="調整">${adjust}</section>
 <section><h3>${I('Layers')}構造</h3><p>${d.learn}</p>${d.inspect.map((p) => field(p)).join('')}${d.input ? btn('interact', 'Hand', d.input, activeClass(s.input) + ' wide', true) : ''}</section>
 <section><h3>${I('BookOpen')}解説</h3><p>指一本で回転、二本で拡大・縮小。${d.input ? '「入力」で教材に触れて実験できます。' : ''}</p>${d.note ? '<p class="notice">' + d.note + '</p>' : ''}${lessonText(item)}</section>
 <div class="endActions">${btn('save', 'Save', '保存', '', true)}${btn('copy', 'Copy', 'コピー', '', true)}${btn('star', 'Heart', 'お気に入り', '', true)}</div></div>`,
  )
  updateStar()
  if (keep) $('.scroll').scrollTop = scroll
  avoidTray($('.scroll'))
}
function paintBackground(color) {
  const space = $('#space')
  if (space.style.getPropertyValue('--bg') === color) return
  space.style.setProperty('--bg', color)
  const [r, g, b] = color
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16))
  space.classList.toggle('bright', r * 0.21 + g * 0.72 + b * 0.07 > 148)
}
function background() {
  const colors = {
    初期色: d.defaults.bg,
    黒: '#000000',
    白: '#ffffff',
    グレー: '#808080',
    紺: '#182d48',
    ベージュ: '#d8d0c2',
  }
  return `<label class="row">カラーコード<input id="hex" maxlength="7" pattern="#[0-9A-Fa-f]{6}" value="${s.values.bg}"></label><div class="swatches">${Object.entries(
    colors,
  )
    .map(
      ([l, c]) =>
        `<button data-a="bg:${c}" aria-pressed="${c === s.values.bg}" style="--color:${c}">${l}</button>`,
    )
    .join(
      '',
    )}</div><label class="toggle">背景模様（ドット）<input id="pattern" type="checkbox" ${s.pattern ? 'checked' : ''}></label>`
}
function backgroundColor(value) {
  dirty = true
  s.values.bg = value
  $('#f-bg').value = value
  $('#hex').value = value
  $('#out-bg').textContent = value
  document
    .querySelectorAll('.swatches button')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.a === 'bg:' + value.toLowerCase()))
  paintBackground(value)
  viewer?.update(s)
}
function change(rebuild = false, keep = true) {
  for (const k in s.auto)
    if (
      !enabled(
        d.all.find((p) => p.key === k),
        s.values,
      )
    )
      delete s.auto[k]
  if (!motion()) s.playing = false
  if (rebuild) launch()
  else viewer?.update(s)
  stage()
  panel(keep)
}
function setState(next) {
  s = next
  d = defs[s.id]
  item = items[s.id]
  preset = '標準'
  change(true)
}
async function enter(id, custom = null, edit = -1) {
  if (!defs[id]) await catalog()
  closeMenus()
  dirty = !!custom && edit < 0
  editing = edit
  locks.clear()
  s = custom || initial(id)
  d = defs[id]
  item = items[id]
  preset = '標準'
  document.title = item.ja + ' ｜ Skill Atlas'
  stage()
  if (!$('#shelf').hidden) shelf()
  panel()
  launch()
}
async function catalog() {
  if (!full) {
    items = await read('atlas')
    register(items)
    full = true
  }
}
const covers = [1, 38, 59, 80, 148, 155, 172, 204, 226, 244, 273, 282, 317, 349, 360, 377, 428, 435]
const image = (id, thumb) =>
  `<img loading="lazy" alt="" src="${esc(thumb?.startsWith('data:image/webp;base64,') ? thumb : './thumbs/' + id + '.webp')}">`
const result = (v) =>
  `<button class="result" data-a="lesson:${v.id}">${image(v.id)}<span>${v.ja}<small>${v.id}　${v.en}</small></span>${I('ChevronRight')}</button>`
function categories() {
  const entries = Object.values(items)
  return (
    '<div class="cards">' +
    covers
      .map((n) => {
        const v = items['V' + String(n).padStart(3, '0')]
        return `<button data-a="category:${v.group}">${image(v.id)}<span>${v.category}</span><small>${entries.filter((x) => x.group === v.group).length} 教材</small></button>`
      })
      .join('') +
    '</div>'
  )
}
async function skillsCatalog() {
  await catalog()
  if (!skills) ({ skills, groups } = await import('./skills'))
}
function skillGroups() {
  return (
    '<div class="cards pairs">' +
    groups
      .map(
        ([name, description, icon], i) =>
          `<button data-a="group:${i}">${I(icon, 28)}<span>${name}</span><small>${description}</small></button>`,
      )
      .join('') +
    '</div>'
  )
}
function skillRows(i) {
  return Object.entries(skills)
    .filter(([, v]) => v.group === +i)
    .map(
      ([id, v]) =>
        `<button class="result" data-a="detail:${id}">${I(v.icon, 24)}<span><b>${items[id].ja}</b>　<em>${id}</em><small>${v.ability}</small></span>${I('ChevronRight')}</button>`,
    )
    .join('')
}
function skillPage(v) {
  const { ability, examples, use } = skills[v.id]
  return `<article><em>${v.id}</em>　${esc(v.en)}<h4>何ができる？</h4><p>${ability}</p><h4>何が作れる？</h4><p>${examples}</p><h4>創作への活用</h4><p>${use}</p><small>制作例と活用案は応用の提案です。個別の動作は未検証です。</small>
 <h4>対応する表現技法</h4>${v.related.map((k) => result(items[k])).join('') || '<p>対応する実演教材はありません。</p>'}</article>${group('技術詳細・実装条件・参照元', lessonText(v))}${btn('skillCopy:' + v.id, 'Copy', 'スキル情報をコピー', 'wide', true)}`
}
function library() {
  if (stored === undefined)
    return '<p class="notice">ノートを読み取れません。データ保護のため書き込みを停止しました。</p>'

  return `<h3>お気に入り　<em>${saved.stars.length} 件</em></h3>
 <div class="cards">${saved.stars.map((id) => `<div class="favorite"><button data-a="go:${id}">${image(id)}<span>${items[id].ja}</span><small>${id}</small></button>${btn('unstar:' + id, 'Heart', 'お気に入りから外す', 'active')}</div>`).join('')}</div>${saved.stars.length ? '' : '<p>教材のハートを押すとここに並びます。</p>'}
 <h3>保存した表現　<em>${saved.works.length} 件</em></h3>
 ${saved.works.map(({ name, data, thumb }, i) => `<div class="row work"><button data-a="work:${i}">${image(data.id, thumb)}<span>${esc(name)}<small>調整済み ・ ${data.id}</small></span></button>${btn('duplicate:' + i, 'Copy', '複製')}${btn('delete:' + i, 'Trash2', '削除')}</div>`).join('') || '<p>調整した表現を名前付きで保存できます。</p>'}
 <h3>バックアップ</h3><div class="row">${btn('export', 'Download', '書き出す', 'wide', true)}${btn('import', 'Upload', '読み込む', 'wide', true)}</div><small>このブラウザに保存されます。消去や端末の変更前に書き出してください。</small>`
}
function settings() {
  return `<h3>描画品質</h3><div class="cards pairs">${Object.entries(qualities)
    .map(
      ([name, [icon]]) =>
        `<button aria-pressed="${quality === name}" class="${activeClass(quality === name)}" data-a="quality:${name}">${I(icon, 25)}${name}</button>`,
    )
    .join('')}</div><p>${qualities[quality][1]}</p>
 <label class="toggle">性能情報<input id="perf" type="checkbox" ${perf ? 'checked' : ''}></label>`
}
function importForm() {
  return `<label class="wide file">${I('FolderOpen')} JSONファイルを選択<input type="file" id="file" accept=".json,application/json"></label><p id="validation" role="status"></p>
 <div id="choices" hidden></div>
 ${group('設定データの直接入力', '<textarea maxlength="100000" aria-label="個別設定のJSON" placeholder="コピーした設定のJSONを貼り付け"></textarea>' + textBtn('parse', '実験室で開く', 'wide'))}`
}
document.addEventListener('change', async (e) => {
  if (e.target.id !== 'file') return
  const file = e.target.files[0],
    page = current(),
    status = $('#validation'),
    choices = $('#choices')
  page.pending = null
  status.textContent = ''
  choices.hidden = true
  if (!file) return
  status.textContent = '検証中…'
  try {
    if (file.size > 16 * 1024 * 1024) throw Error('ファイルが大きすぎます')
    await catalog()
    const data = JSON.parse(await file.text())
    if (current() !== page || file !== e.target.files[0]) return
    if (data.id) {
      page.single = restore(data)
      status.textContent = page.single.id + ' の個別設定'
      choices.innerHTML = textBtn('single', '実験室で開く', 'wide')
    } else {
      page.pending = validateNote(data)
      status.textContent = `お気に入り ${page.pending.stars.length} 件 ・ 保存した表現 ${page.pending.works.length} 件`
      choices.innerHTML =
        textBtn('add', '既存データに追加', 'primary wide') +
        textBtn('replace', '既存データを置き換え', 'wide') +
        '<p>追加時は同じお気に入りと、保存名・設定が両方一致する表現を省きます。</p>'
    }
    choices.hidden = false
  } catch {
    if (file === e.target.files[0])
      status.textContent =
        '読み込めません。形式・教材ID・設定値を確認してください。ノートは変更していません。'
  }
})
function applyNote(data, add) {
  const previous = validateNote(saved)
  const next = add ? mergeNotes(previous, data) : data
  persist(next)
  editing = -1
  const stars = next.stars.length - (add ? previous.stars.length : 0),
    works = next.works.length - (add ? previous.works.length : 0)
  const result = `お気に入り ${stars} 件・保存した表現 ${works} 件を${add ? '追加' : '復元'}しました`
  closeMenus()
  toast(result)
}
async function copy(kind) {
  const state = copyState(),
    data = pack(state, items)
  const output =
    kind === 'tech'
      ? data.conditions
      : kind === 'json'
        ? JSON.stringify(data, null, 2)
        : '次の登録済み技法をゲーム制作に活用してください。固定版の参照元と依存条件を確認し、既存の描画方式に合わせ、Androidでも負荷を調整できるようにしてください。近似や未検証部分を明記してください。\n\n' +
          data.conditions +
          '\n\n設定\n' +
          JSON.stringify(state, null, 2)
  return outputPage(output)
}
async function outputPage(output) {
  openPage(
    'コピー内容',
    `<textarea readonly>${esc(output)}</textarea>${btn('again', 'Copy', 'クリップボードへコピー', 'primary wide', true)}`,
  )
  await clipboard()
}
async function clipboard() {
  const el = $('textarea')
  try {
    await navigator.clipboard.writeText(el.value)
    toast('コピーしました')
  } catch {
    el.focus()
    el.select()
    toast('選択した内容をコピーしてください')
  }
}
function switchStar(id) {
  const remove = saved.stars.includes(id)
  persist(
    { ...saved, stars: remove ? saved.stars.filter((x) => x !== id) : [...saved.stars, id] },
    remove ? 'お気に入りから外しました' : 'お気に入りに登録しました',
  )
  updateStar()
}
document.addEventListener('click', async (e) => {
  const action = e.target.closest('[data-a]')?.dataset.a
  if (!action) return
  const [a, k] = action.split(':')
  try {
    if (['dice', 'reset', 'orbit', 'interact', 'play', 'camera', 'plus', 'minus'].includes(a))
      dirty = true
    switch (a) {
      case 'lesson':
        push({ type: 'lesson' })
        return enter(k)
      case 'go':
        return enter(k)
      case 'prev':
      case 'next':
        return enter(
          pilots[(pilots.indexOf(s.id) + (a === 'next' ? 1 : pilots.length - 1)) % pilots.length],
        )
      case 'pick': {
        const target = e.target.closest('button')
        const choices = JSON.parse(target.dataset.choices)
        openPage(
          target.getAttribute('aria-label'),
          choices
            .map((name, i) => textBtn('choose:' + i, name, 'wide ' + activeClass(target.value === name)))
            .join(''),
        )
        current().selectValue = (idx) => {
          const value = choices[idx]
          if (target.id === 'speed') {
            s.speed = parseFloat(value)
            dirty = true
          } else {
            target.value = value
            target.innerHTML = esc(value) + I('ChevronDown', 16)
            target.dispatchEvent(new Event('input', { bubbles: true }))
          }
        }
        return
      }
      case 'choose':
        current().selectValue(+k)
        return history.back()
      case 'close':
        return confirming ? resume() : closeMenus()
      case 'back':
        return history.back()
      case 'resume':
        return resume()
      case 'exit':
        leaving = true
        history.go(-2)
        setTimeout(() => {
          if (!document.hidden && leaving) location.replace('about:blank')
        }, 600)
        return
      case 'atlas':
        await catalog()
        return openTab(a, '図鑑', categories)
      case 'category': {
        const list = Object.values(items).filter((x) => x.group === k)
        return openPage(list[0].category, list.map(result).join(''), true)
      }
      case 'skills':
        await skillsCatalog()
        return openTab(a, 'スキル', skillGroups)
      case 'group':
        return openPage(groups[k][0], skillRows(k), true)
      case 'detail': {
        await catalog()
        const v = items[k]
        await skillsCatalog()
        return openPage(v.ja, skillPage(v), true)
      }
      case 'skillCopy': {
        const v = items[k]
        return outputPage(
          [
            k + '｜' + v.ja + '（' + v.en + '）',
            v.summary,
            v.needs,
            '関連スキル　' + v.siblings,
            '対応教材　' + v.related.join(' '),
            ...v.path.split(' / ').map((path) => 'game-production-skills/' + path),
            '調査基準 cefd27c6b57d3d2ced83a9882031103e88ce2704',
          ].join('\n'),
        )
      }
      case 'lab':
        if (current()?.menu) return closeMenus()
        return $('.scroll').scrollTo(0, 0)
      case 'bg':
        return backgroundColor(k)
      case 'shelf':
      case 'fs': {
        const type = a === 'shelf' ? 'shelf' : 'fullscreen'
        if (has(type)) return history.back()
        push({ type })
        if (a === 'fs') document.documentElement.requestFullscreen?.().catch(() => {})
        return
      }
      case 'lock':
        if (locks.has(k)) locks.delete(k)
        else locks.add(k)
        return panel(true)
      case 'dice':
        randomize(s, locks)
        change()
        return toast('未固定の基本値を変更しました')
      case 'reset':
        locks.clear()
        return setState(initial(s.id))
      case 'star':
        return switchStar(s.id)
      case 'unstar':
        switchStar(k)
        return current().render()
      case 'settings':
        return openTab(a, '表示設定', settings)
      case 'quality':
        if (viewer && quality !== '静止見本') s.camera = viewer.camera()
        quality = k
        remember()
        current().render()
        stage()
        return launch()
      case 'camera':
        s.camera = null
        viewer?.update(s, true)
        return
      case 'plus':
      case 'minus':
        return viewer?.zoom(a === 'plus' ? 0.84 : 1.19)
      case 'orbit':
        s.orbit = !s.orbit
        s.input = false
        viewer?.update(s)
        return stage()
      case 'interact':
        s.input = !s.input
        s.orbit = false
        if (s.input) {
          s.playing = true
          toast(d.input)
          if (s.id === 'V282') s.values.flat = false
        }
        return change()
      case 'play':
        s.playing = !s.playing
        viewer?.update(s)
        return stage()
      case 'still':
      case 'retry':
        quality = a === 'still' ? '静止見本' : '軽量'
        stage()
        return launch()
      case 'library':
        await catalog()
        validateNote(saved)
        return openTab(a, 'ノート', library)
      case 'save':
        return openPage(
          'ノートに保存',
          `<label>作品名<input id="name" maxlength="60" value="${esc(saved.works[editing]?.name || item.ja)}"></label><p>${s.id}　設定・視点・合成を端末に保存します。入力途中の状態は含みません。</p>${editing >= 0 ? textBtn('overwrite', '名前と設定を更新', 'wide') : ''}${textBtn('new', '新しく保存', 'primary wide')}`,
        )
      case 'overwrite':
      case 'new': {
        const data = restore(copyState())
        const work = { name: $('#name').value.trim() || item.ja, data }
        if (quality !== '静止見本') {
          try {
            work.thumb = viewer?.thumbnail()
          } catch {
            /* Saving settings is independent of the thumbnail. */
          }
        }
        const works = saved.works.slice()
        const index = a === 'new' ? works.length : editing
        works[index] = work
        persist({ ...saved, works }, '保存しました')
        editing = index
        dirty = false
        return closeMenus()
      }
      case 'work': {
        await catalog()
        const state = restore(saved.works[k].data)
        return enter(state.id, state, +k)
      }
      case 'duplicate':
        persist(
          {
            ...saved,
            works: [...saved.works, { ...saved.works[k], name: saved.works[k].name + ' のコピー' }],
          },
          '複製しました',
        )
        return current().render()
      case 'delete':
        return openPage(
          '保存した表現を削除',
          `<p>「${esc(saved.works[k].name)}」を削除しますか？</p>` +
            textBtn('remove:' + k, '削除する', 'wide'),
        )
      case 'remove':
        persist({ ...saved, works: saved.works.filter((_, i) => i !== +k) }, '削除しました')
        editing = -1
        return history.back()
      case 'copy':
        return openPage(
          '制作に活かす',
          textBtn('copyout:tech', '技術情報をコピー', 'wide') +
            textBtn('copyout:prompt', '制作指示をコピー', 'wide') +
            textBtn('copyout:json', '現在の設定をコピー', 'wide') +
            textBtn('import', '設定を読み込む', 'wide'),
        )
      case 'copyout':
        return await copy(k)
      case 'again':
        return await clipboard()
      case 'export':
        return download(validateNote(saved))
      case 'import':
        return openPage('読み込む', importForm)
      case 'single':
        return enter(current().single.id, current().single)
      case 'add':
        return applyNote(current().pending, true)
      case 'replace':
        return openPage(
          'ノートを置き換えますか？',
          '<p>現在のお気に入りと保存した表現がすべて置き換わります。</p>' +
            textBtn('confirm', '置き換える', 'primary wide') +
            textBtn('back', 'キャンセル', 'wide'),
        )
      case 'confirm':
        return applyNote(layers.at(-2).pending, false)
      case 'parse': {
        await catalog()
        const state = restore(JSON.parse($('textarea').value))
        return enter(state.id, state)
      }
    }
  } catch (err) {
    toast(err instanceof SyntaxError ? '設定のJSONを確認してください' : err.message)
  }
})
$('#space').addEventListener('pointermove', (e) => {
  if (e.buttons) dirty = true
})
$('#space').addEventListener(
  'wheel',
  () => {
    dirty = true
  },
  { passive: true },
)
document.addEventListener('input', (e) => {
  const el = e.target,
    { key, track, auto } = el.dataset
  if (el.id === 'perf') {
    perf = el.checked
    remember()
    viewer?.update(s)
    return
  }
  if (el.id === 'hex') {
    if (/^#[a-f0-9]{6}$/i.test(el.value)) backgroundColor(el.value)
    return
  }
  if (el.id === 'pattern') {
    dirty = true
    s.pattern = el.checked
    $('#space').classList.toggle('plain', !s.pattern)
    return
  }
  if (key === 'bg') return backgroundColor(el.value)
  if (key || track || auto || ['preset', 'time', 'speed'].includes(el.id)) dirty = true
  if (el.id === 'time') {
    s.time = +el.value
    s.playing = false
    viewer?.update(s)
    $('#clock button').innerHTML = I('Play')
    return
  }
  if (el.id === 'preset') {
    preset = el.value
    s = { ...initial(s.id), values: { ...d.defaults, ...d.presets[preset] } }
    return change(true)
  }
  if (!key && !track && !auto) return
  if (auto) {
    if (el.checked) {
      s.auto[auto] = { mode: '周期', phase: 0, amp: 0.44, rate: 0.2 }
      s.playing = true
    } else delete s.auto[auto]
    return change()
  }
  if (track) {
    const [prop, k] = track.split(':')
    s.auto[prop][k] = k === 'mode' ? el.value : +el.value
    if (k !== 'mode') el.nextElementSibling.textContent = el.value
  } else {
    const p = d.all.find((p) => p.key === key)
    s.values[key] = p.flag ? el.checked : p.options || p.color ? el.value : +el.value
    if (p.flag || p.options) {
      if (['cycle', 'still', 'flat'].includes(key) && motion()) s.playing = true
      if (key === 'sparks') {
        if (el.checked) s.playing = true
        if (viewer) s.camera = viewer.camera()
      }
      return change(key === 'sparks')
    }
    $('#out-' + key).textContent = el.value + (p.unit || '')
    el.style.setProperty('--pc', (100 * (el.value - p.min)) / (p.max - p.min) + '%')
  }
  viewer?.update(s)
})
document.addEventListener('change', (e) => {
  if (e.target.id === 'hex' && !e.target.validity.valid) e.target.value = s.values.bg
  if (e.target.id === 'time') stage()
})
async function init() {
  const data = await read('pilots')
  items = data.items
  more = data.more
  pilots = [...data.pilots, ...Object.keys(more)]
  navigation()
  const requested = location.hash.slice(1)
  enter(pilots.includes(requested) ? requested : 'V059')
}
init().catch((e) => {
  console.error(e)
  $('#status').textContent = '読み込みに失敗しました。再読み込みしてください。'
})
