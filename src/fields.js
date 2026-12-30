import * as T from 'three'
import { ParametricGeometry } from 'three/addons/geometries/ParametricGeometry.js'
export function surface(fn, n = 48, m = n) {
  return new ParametricGeometry((x, y, p) => p.copy(fn(x, y)), n, m)
}
export function deform(g, fn) {
  const p = g.attributes.position,
    q = new T.Vector3()
  for (let k = 0; k < p.count; k++) {
    q.fromBufferAttribute(p, k)
    fn(q, k)
    p.setXYZ(k, q.x, q.y, q.z)
  }
  p.needsUpdate = true
  g.computeVertexNormals()
  g.computeBoundingSphere()
  return g
}
export function paint(g, fn) {
  const p = g.attributes.position,
    colors = new Float32Array(p.count * 3)
  for (let k = 0; k < p.count; k++) fn(p.getX(k), p.getY(k), p.getZ(k), k).toArray(colors, k * 3)
  g.setAttribute('color', new T.BufferAttribute(colors, 3))
  return g
}
export function blend(a, b, t) {
  return new T.Color(a).lerp(new T.Color(b), Math.max(0, Math.min(1, t)))
}
export function random(seed = 42) {
  let n = seed
  return () => {
    n = (Math.imul(n, 1664525) + 1013904223) >>> 0
    return n / 4294967296
  }
}
export function texture(n, fn) {
  const pixels = new Uint8Array(n * n * 4)
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const col = fn(x / n, y / n, x, y)
      const j = (y * n + x) * 4
      pixels[j] = Math.round(255 * col.r)
      pixels[j + 1] = Math.round(255 * col.g)
      pixels[j + 2] = Math.round(255 * col.b)
      pixels[j + 3] = 255
    }
  const tex = new T.DataTexture(pixels, n, n)
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.magFilter = T.LinearFilter
  tex.generateMipmaps = true
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.needsUpdate = true
  return tex
}
