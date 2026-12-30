import { restore } from './state.js'
import defs from './spec.js'

export const storageKey = 'skill-atlas.collection.v1'
const format = 'skill-atlas.note'
function requireValid(ok) {
  if (!ok) throw Error('ノートの形式、教材IDまたは保存内容が不正です')
}
export function validateNote(raw) {
  requireValid(raw && Array.isArray(raw.stars) && Array.isArray(raw.works))
  requireValid(
    (raw.format === undefined && raw.version === undefined) ||
      (raw.format === format && raw.version === 1),
  )
  for (const id of raw.stars) requireValid(typeof id === 'string' && Object.hasOwn(defs, id))
  const works = raw.works.map(({ name, data, thumb }) => {
    requireValid(typeof name === 'string' && name.trim())
    const result = { name, data: restore(data) }
    if (thumb !== undefined) {
      requireValid(
        typeof thumb === 'string' &&
          thumb.length < 150000 &&
          /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/u.test(thumb),
      )
      result.thumb = thumb
    }
    return result
  })
  return { stars: [...new Set(raw.stars)], works }
}
const identity = ({ name, data }) =>
  JSON.stringify([
    name,
    { ...data, auto: Object.entries(data.auto).sort(([a], [b]) => a.localeCompare(b)) },
  ])
export function mergeNotes(current, incoming) {
  const known = new Set(current.works.map(identity)),
    works = [...current.works]
  for (const work of incoming.works) {
    const key = identity(work)
    if (!known.has(key)) works.push(work)
    known.add(key)
  }
  return { stars: [...new Set([...current.stars, ...incoming.stars])], works }
}
export function writeNote(note, previous) {
  const encoded = JSON.stringify(note)
  if (localStorage.getItem(storageKey) !== previous)
    throw Error('別の画面で更新されました。再読み込みしてください')
  try {
    localStorage.setItem(storageKey, encoded)
  } catch {
    throw Error('端末に保存できません。容量と保存許可を確認してください')
  }
  return encoded
}
export function download(note) {
  const date = new Date().toISOString()
  const blob = new Blob([JSON.stringify({ format, version: 1, date, ...note })], {
    type: 'application/json',
  })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'スキル図鑑_' + date.replace(/[:.]/g, '-') + '.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 60000)
}
