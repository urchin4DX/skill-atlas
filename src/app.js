import { icon as I } from './icons'
import defs, { register } from './spec'
import { initial, restore, pack, enabled, randomize, modes } from './state'
const $ = (q) => document.querySelector(q)
const esc = (x) => String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const btn = (act, ico, label, cls = '', show = false) =>
  `<button type="button" data-a="${act}" class="${cls}" aria-label="${label}" title="${label}">${ico ? I(ico) : ''}${show ? label : ''}</button>`
const textBtn = (a, l, c = '') => btn(a, null, l, c, true)
const set = (q, x) => ($(q).innerHTML = x)
const options = (arr, val) =>
  arr.map((o) => `<option ${o === val ? 'selected' : ''}>${esc(o)}</option>`).join('')
const read = async (path) => {
  const res = await fetch('./data/' + path + '.json')
  if (!res.ok) throw Error('教材データを取得できません')
  return res.json()
}
const dialog = $('dialog')
let more = {}
let items,
  pilots,
  full = false,
  s,
  d,
  item,
  viewer,
  tab = '調整',
  quality = '自動',
  undo = [],
  redo = [],
  locks = new Set(),
  timer,
  perf = false,
  preset = '標準',
  seq = 0
let saved = { stars: [], works: [] },
  editing = -1,
  comparison,
  side = 0,
  filter = 'すべて',
  query = '',
  lastInfo = '',
  saveKey = 'skill-atlas.collection.v1'
try {
  const data = JSON.parse(localStorage.getItem(saveKey))
  if (data && Array.isArray(data.stars) && Array.isArray(data.works)) saved = data
} catch {}
function toast(str) {
  $('#toast').textContent = str
  $('#toast').classList.add('on')
  clearTimeout(timer)
  timer = setTimeout(() => $('#toast').classList.remove('on'), 2300)
}
function persist(message) {
  try {
    localStorage.setItem(saveKey, JSON.stringify(saved))
    toast(message)
  } catch {
    toast('端末に保存できません。設定をコピーしてください')
  }
}
const copyState = () =>
  structuredClone({ ...s, camera: quality === '静止見本' ? s.camera : viewer?.camera() || s.camera })
const motion = () =>
  s.values.sparks ||
  Object.keys(s.auto).length > 0 ||
  (d.time && !s.values.flat && !s.values.still && s.values.cycle !== false)
const activeClass = (val) => (val ? 'active' : '')
function modal(title, body, large = false) {
  dialog.className = large ? 'large' : ''
  dialog.innerHTML = `<div class="modalhead"><h2>${title}</h2>${btn('close', 'X', '閉じる')}</div><div class="contents">${body}</div>`
  viewer?.suspend(true)
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
}
dialog.addEventListener('close', () => viewer?.suspend(false))
function header() {
  set(
    'header',
    `<div class="brand"><svg viewBox="0 0 40 40" width="36" fill="none" stroke="currentColor" stroke-width="1.7"><g transform="translate(20 20)"><ellipse rx="18" ry="8" transform="rotate(-32)"/><ellipse rx="18" ry="8" transform="rotate(28)"/><ellipse rx="18" ry="8" transform="rotate(88)"/><circle r="2" fill="currentColor"/></g></svg>Skill Atlas</div>
 <nav>${btn('atlas', 'BookOpen', '図鑑', '', true)}${btn('lab', 'FlaskConical', '実験室', 'active', true)}${btn('library', 'Bookmark', 'マイコレクション', '', true)}</nav>
 <div class="headtools">${btn('search', 'Search', '検索')}${btn('settings', 'Settings2', '表示設定')}</div>`,
  )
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
  const canvas = $('#space')
  canvas.style.setProperty('--bg', v.bg)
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
    if (dialog.open) viewer.suspend(true)
    if (turn === seq) failure('')
  } catch (e) {
    console.error(e)
    failure('実演を開始できません')
  }
}
function stage() {
  const starred = saved.stars.includes(s.id)
  set(
    '#caption',
    `<div class="meta"><b>${s.id}</b> ${item.category}</div><h1>${item.ja}</h1><div class="english">${item.en}</div>`,
  )
  const fs = document.fullscreenElement || document.body.classList.contains('full')
  set(
    '#stageTools',
    btn('star', 'Bookmark', starred ? 'お気に入りから外す' : 'お気に入りに登録', activeClass(starred)) +
      btn('fs', fs ? 'Minimize' : 'Maximize', fs ? '全画面を終了' : '全画面表示'),
  )
  set(
    '#toolbar',
    `${btn('orbit', 'Orbit', '自動回転', activeClass(s.orbit), true)}${btn('camera', 'Scan', '視点リセット', '', true)}${d.input ? btn('interact', 'Hand', '入力', activeClass(s.input), true) : ''}<i></i>${btn('minus', 'Minus', '縮小')}${btn('plus', 'Plus', '拡大')}${btn('perf', 'Activity', '性能情報', activeClass(perf))}`,
  )
  $('#stage').classList.toggle('still', quality === '静止見本')
  $('#stage').classList.toggle('timed', !!motion())
  set(
    '#clock',
    motion()
      ? `${btn('play', s.playing ? 'Pause' : 'Play', s.playing ? '停止' : '再生')}${d.live ? '' : `<input id="time" aria-label="時間位置" type="range" min="0" max="20" step=".01" value="${s.time}"><small id="seconds"></small>`}<select aria-label="再生速度" id="speed">${options(
          [...new Set([0.25, 0.5, 1, 1.5, 2, s.speed])].sort((a, b) => a - b).map((x) => x + '×'),
          s.speed + '×',
        )}</select>`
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
    return `<label>${p.label}（初期 ${p.val}）<select data-key="${k}">${options(p.options, v)}</select></label>`
  if (p.color)
    return `<div class="row color"><label for="f-${k}">${p.label}${detail}<small>初期 ${p.val}</small></label><output id="out-${k}">${v}</output><input id="f-${k}" data-key="${k}" type="color" value="${v}">${lock}</div>`
  return `<div class="field"><div class="row"><label for="f-${k}">${p.label}</label><output id="out-${k}">${v}${p.unit}</output>${lock}</div>
 <input id="f-${k}" data-key="${k}" type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${v}" style="--pc:${((v - p.min) * 100) / (p.max - p.min)}%">
 <div class="limits"><span>${p.min}</span><span>${p.hint} · 初期 ${p.val}${p.unit}</span><span>${p.max}</span></div></div>`
}
function group(label, content, open = false) {
  return `<details ${open ? 'open' : ''}><summary>${label}${I('ChevronDown', 16)}</summary>${content}</details>`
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
            ? `<div class="auto"><select aria-label="変化の種類" data-track="${p.key}:mode">${options(modes, a.mode)}</select>` +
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
 <h4>${isSkill ? '対応する表現' : '関連スキル'}</h4>
 ${v.related.map((k) => textBtn('detail:' + k, k + '　' + (more[k] || items[k].ja), 'relation')).join('') || '直接対応なし'}
 <h4>参照元</h4><small>game-production-skills</small>${v.path
   .split(' / ')
   .map(
     (path) =>
       `<a target="_blank" rel="noopener" href="${v.url || 'https://github.com/urchin4DX/game-production-skills/blob/cefd27c6b57d3d2ced83a9882031103e88ce2704/' + path}">${esc(path)}${v.line ? ' L' + v.line : ''}</a>`,
   )
   .join('')}
 ${isSkill ? '<p>関連スキル　' + esc(v.siblings) + '</p>' : '<p>第5工程版はAndroid実機で未検証です。</p>'}</article>`
}
function panel(keep = false) {
  const scroll = $('.scroll')?.scrollTop || 0
  const opened = keep
    ? [...document.querySelectorAll('details[open] summary')].map((e) => e.textContent)
    : []
  const compare = comparison
    ? `<div class="row compare">比較 ${textBtn('switch:0', 'A', activeClass(!side))}${textBtn('switch:1', 'B', activeClass(side))}${textBtn('stopAB', '終了')}</div>`
    : ''
  const adjust =
    `<div class="row presets"><select id="preset" aria-label="プリセット">${options(['標準', ...Object.keys(d.presets)], preset)}</select>${btn('dice', 'Dices', 'ランダム生成')}</div>` +
    group(d.title, d.fields.map((p) => field(p, true)).join(''), true) +
    (d.mix
      ? group(
          '材質と合成',
          d.mix
            .filter((p) => enabled(p, s.values))
            .map((p) => field(p))
            .join(''),
        )
      : '') +
    group(d.env.length > 1 ? '照明と背景' : '背景', d.env.map((p) => field(p)).join('')) +
    group('自動変化', automation())
  const body =
    tab === '調整'
      ? adjust
      : tab === '構造'
        ? `<p>${d.learn}</p>${d.inspect.map((p) => field(p)).join('')}${d.input ? btn('interact', 'Hand', d.input, activeClass(s.input), true) : ''}`
        : `<h3>観察のヒント</h3><p>${d.learn}</p>${d.note ? '<p class="notice">' + d.note + '</p>' : ''}${lessonText(item)}`
  set(
    'aside',
    `<div class="tabs">${['調整', '構造', '解説'].map((t, i) => btn('tab:' + t, ['SlidersHorizontal', 'Layers', 'BookOpen'][i], t, activeClass(t === tab), true)).join('')}${btn('fold', 'ChevronDown', '操作パネルを開閉')}</div>
 <div class="editbar">${btn('undo', 'Undo2', '元に戻す')}${btn('redo', 'Redo2', 'やり直す')}<i></i>${btn('compare', 'SplitSquareHorizontal', 'A/B 比較', activeClass(comparison), true)}<div class="push"></div>${btn('reset', 'RotateCcw', '初期化', '', true)}</div>
 ${compare}<div class="scroll">${body}</div>
 <div class="actions">${btn('save', 'Save', '保存', 'primary', true)}${btn('copy', 'Copy', 'コピー', '', true)}</div>`,
  )
  if (keep) {
    document
      .querySelectorAll('details')
      .forEach((e) => (e.open = opened.includes(e.querySelector('summary').textContent)))
    $('.scroll').scrollTop = scroll
  }
  historyButtons()
}
function historyButtons() {
  $('[data-a=undo]').disabled = !undo.length
  $('[data-a=redo]').disabled = !redo.length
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
function checkpoint() {
  undo.push(copyState())
  if (undo.length > 40) undo.shift()
  redo = []
  historyButtons()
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
  dialog.close()
  editing = edit
  locks.clear()
  tab = '調整'
  comparison = null
  undo = []
  redo = []
  s = custom || initial(id)
  d = defs[id]
  item = items[id]
  preset = '標準'
  document.title = item.ja + ' ｜ Skill Atlas'
  stage()
  shelf()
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
function list() {
  const norm = (t) =>
    t
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96))
  const results = Object.values(items)
    .filter((v) => {
      if (
        (filter === '実演あり' && !defs[v.id]) ||
        (filter === 'スキル' && v.grade) ||
        (filter === '表現技法' && !v.grade) ||
        (!['すべて', 'スキル', '表現技法', '実演あり'].includes(filter) && filter !== v.category)
      )
        return false
      const term = norm(
        [
          v.id,
          v.ja,
          v.en,
          v.category,
          v.summary,
          v.use,
          v.parts,
          v.vary,
          defs[v.id]?.topic,
          ...v.related,
        ].join(' '),
      )
      return norm(query)
        .trim()
        .split(/\s+/)
        .every((t) => term.includes(t))
    })
    .sort((a, b) => Number(!!defs[b.id]) - Number(!!defs[a.id]))
  set(
    '#results',
    `<p>${results.length} 件　／　468 表現技法・82 スキル</p>` +
      results
        .map(
          (v) =>
            `<button class="result" data-a="${defs[v.id] ? 'go' : 'detail'}:${v.id}">${defs[v.id] ? `<img loading="lazy" src="./thumbs/${v.id}.webp" alt="">` : I(v.grade ? 'Box' : 'BookOpen')}<span>${v.id}　${v.ja}<small>${v.en} · ${defs[v.id] ? '実演あり' : v.grade ? '調査票' : 'スキル解説'}</small></span>${I('ChevronRight')}</button>`,
        )
        .join(''),
  )
}
async function atlas() {
  await catalog()
  modal(
    'スキル図鑑',
    `<div class="row find"><input type="search" id="query" value="${esc(query)}" placeholder="名前・技術・用途から探す"><select id="filter" aria-label="分類">${options(
      [
        'すべて',
        '実演あり',
        'スキル',
        '表現技法',
        ...new Set(
          Object.values(items)
            .filter((v) => v.grade)
            .map((v) => v.category),
        ),
      ],
      filter,
    )}</select>${btn('shuffle', 'Shuffle', '未知の一件')}</div><div id="results"></div>`,
    true,
  )
  list()
}
function library() {
  modal(
    'マイコレクション',
    `<h3>お気に入り</h3>${saved.stars.map((k) => textBtn('go:' + k, k + ' ' + (more[k] || items[k].ja), 'relation')).join('') || '<p>展示のしおりを押して登録できます。</p>'}
 <h3>保存した表現</h3>${saved.works.map(({ name, data }, i) => `<div class="row work"><button data-a="work:${i}">${esc(name)}<small>${data.id}　${more[data.id] || items[data.id]?.ja || '未対応'}</small></button>${btn('duplicate:' + i, 'Copy', '複製')}${btn('delete:' + i, 'Trash2', '削除')}</div>`).join('') || '<p>「保存」から名前を付けて残せます。</p>'}
 ${btn('import', 'ClipboardPaste', '設定を読み込む', 'wide', true)}<p>この端末のブラウザに保存します。消去や移行の前に設定をコピーしてください。</p>`,
  )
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
  modal(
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
function toggleFS() {
  const stage = $('#stage')
  if (document.fullscreenElement) return document.exitFullscreen()
  if (document.body.classList.contains('full')) {
    document.body.classList.remove('full')
    return
  }
  const fallback = () => {
    document.body.classList.add('full')
    renderFS()
  }
  if (stage.requestFullscreen) stage.requestFullscreen().catch(fallback)
  else fallback()
}
function renderFS() {
  stage()
}
document.addEventListener('fullscreenchange', renderFS)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.body.classList.remove('full')
    stage()
  }
})
dialog.addEventListener('click', (e) => {
  if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left) dialog.close()
})
document.addEventListener('click', async (e) => {
  const action = e.target.closest('[data-a]')?.dataset.a
  if (!action) return
  const [a, k] = action.split(':')
  try {
    switch (a) {
      case 'go':
        return enter(k)
      case 'prev':
      case 'next':
        return enter(
          pilots[(pilots.indexOf(s.id) + (a === 'next' ? 1 : pilots.length - 1)) % pilots.length],
        )
      case 'close':
        return dialog.close()
      case 'atlas':
      case 'search':
        filter = 'すべて'
        query = ''
        await atlas()
        if (a === 'search') $('#query').focus()
        return
      case 'shuffle':
        return modalDetail(Object.keys(items)[Math.floor(Math.random() * 550)])
      case 'detail':
        await catalog()
        return modalDetail(k)
      case 'back':
        return await atlas()
      case 'lab':
        document.body.classList.remove('folded')
        return
      case 'fold':
        document.body.classList.toggle('folded')
        return
      case 'tab':
        document.body.classList.remove('folded')
        tab = k
        return panel()
      case 'lock':
        if (locks.has(k)) locks.delete(k)
        else locks.add(k)
        return panel(true)
      case 'dice':
        checkpoint()
        randomize(s, locks)
        change()
        return toast('未固定の基本値を変更しました')
      case 'undo':
      case 'redo': {
        const [from, to] = a === 'undo' ? [undo, redo] : [redo, undo]
        if (from.length) {
          to.push(copyState())
          setState(from.pop())
        }
        return
      }
      case 'compare':
        if (!comparison) {
          side = 1
          comparison = [copyState(), copyState()]
          toast('Aを固定しました。Bの設定を変更してください')
        } else comparison = null
        return panel(true)
      case 'switch':
        comparison[side] = copyState()
        side = +k
        undo = []
        redo = []
        return setState(structuredClone(comparison[side]))
      case 'stopAB':
        comparison = null
        return panel(true)
      case 'reset':
        checkpoint()
        locks.clear()
        return setState(initial(s.id))
      case 'star':
        saved.stars = saved.stars.includes(s.id)
          ? saved.stars.filter((k) => k !== s.id)
          : [...saved.stars, s.id]
        persist(saved.stars.includes(s.id) ? 'お気に入りに登録しました' : 'お気に入りから外しました')
        return stage()
      case 'settings':
        return modal(
          '表示設定',
          `<label>描画品質<select id="quality">${options(['自動', '標準', '軽量', '静止見本'], quality)}</select></label><p>自動では描画の遅れが続くと画素数を下げます。静止見本は初期状態の画像です。実機性能は未検証です。</p><p>指一本で回転、二本で拡大・縮小。入力をオンにすると対象に触れられます。</p>${btn('perf', 'Activity', '性能情報を切り替える', 'wide', true)}<a href="./licenses.txt" target="_blank">使用ライブラリとライセンス</a>`,
        )
      case 'fs':
        toggleFS()
        return stage()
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
      case 'perf':
        perf = !perf
        dialog.close()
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
        return library()
      case 'save':
        return modal(
          'マイコレクションに保存',
          `<label>作品名<input id="name" maxlength="60" value="${esc(saved.works[editing]?.name || item.ja)}"></label><p>${s.id}　設定・視点・合成を端末に保存します。入力途中の状態は含みません。</p>${editing >= 0 ? textBtn('overwrite', '名前と設定を更新', 'wide') : ''}${textBtn('new', '新しく保存', 'primary wide')}`,
        )
      case 'overwrite':
      case 'new': {
        const work = { name: $('#name').value.trim() || item.ja, data: copyState() }
        if (a === 'new') {
          saved.works.push(work)
          editing = saved.works.length - 1
        } else saved.works[editing] = work
        persist('保存しました')
        return dialog.close()
      }
      case 'work': {
        await catalog()
        const state = restore(saved.works[k].data)
        return enter(state.id, state, +k)
      }
      case 'duplicate':
        saved.works.push({ ...saved.works[k], name: saved.works[k].name + ' のコピー' })
        persist('複製しました')
        return library()
      case 'delete':
        return modal(
          '保存した表現を削除',
          `<p>「${esc(saved.works[k].name)}」を削除しますか？</p>` +
            textBtn('remove:' + k, '削除する', 'wide'),
        )
      case 'remove':
        saved.works.splice(+k, 1)
        editing = -1
        persist('削除しました')
        return library()
      case 'copy':
        return modal(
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
      case 'import':
        return modal(
          '設定を読み込む',
          '<textarea maxlength="100000" placeholder="コピーした設定のJSONを貼り付け"></textarea>' +
            textBtn('parse', '読み込む', 'primary wide'),
        )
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
function modalDetail(k) {
  modal(
    '登録情報',
    textBtn('back', '図鑑に戻る', 'relation') +
      (defs[k] ? textBtn('go:' + k, '実演を開く', 'primary wide') : '') +
      lessonText(items[k]),
  )
}
let gesture = null
document.addEventListener('input', (e) => {
  const el = e.target,
    { key, track, auto } = el.dataset
  if (el.id === 'query') {
    query = el.value
    return list()
  }
  if (el.id === 'filter') {
    filter = el.value
    return list()
  }
  if (el.id === 'quality') {
    if (viewer && quality !== '静止見本') s.camera = viewer.camera()
    quality = el.value
    dialog.close()
    stage()
    return launch()
  }
  if (el.id === 'time') {
    s.time = +el.value
    s.playing = false
    viewer?.update(s)
    $('#clock button').innerHTML = I('Play')
    return
  }
  if (el.id === 'speed') {
    s.speed = parseFloat(el.value)
    return
  }
  if (el.id === 'preset') {
    checkpoint()
    preset = el.value
    s = { ...initial(s.id), values: { ...d.defaults, ...d.presets[preset] } }
    return change(true)
  }
  if (!key && !track && !auto) return
  if (gesture !== el) {
    checkpoint()
    gesture = el
  }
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
  gesture = null
  if (e.target.id === 'time') stage()
})
async function init() {
  const data = await read('pilots')
  items = data.items
  more = data.more
  pilots = [...data.pilots, ...Object.keys(more)]
  header()
  const requested = location.hash.slice(1)
  enter(pilots.includes(requested) ? requested : 'V059')
}
init().catch((e) => {
  console.error(e)
  $('#status').textContent = '読み込みに失敗しました。再読み込みしてください。'
})
