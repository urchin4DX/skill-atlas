import * as T from 'three'
import { gradient } from '../viewer'
export default (group) => {
  const nx = 26,
    ny = 21,
    w = 2.95,
    h = 2.35
  const geo = new T.PlaneGeometry(w, h, nx, ny)
  const cloth = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ side: T.DoubleSide, vertexColors: true, roughness: 0.58 }),
  )
  group.add(cloth)
  const attr = geo.attributes.position
  const points = Array.from({ length: attr.count }, (_, i) =>
    new T.Vector3().fromBufferAttribute(attr, i),
  )
  const prev = points.map((p) => p.clone()),
    links = [],
    fixed = new Set(),
    pins = new T.Group()
  group.add(pins)
  for (let i = 0; i < points.length; i++) {
    const x = i % (nx + 1),
      y = Math.floor(i / (nx + 1))
    if (!y && (x === 0 || x === nx || x === nx / 2)) {
      fixed.add(i)
      const pin = new T.Mesh(
        new T.SphereGeometry(0.055, 12, 8),
        new T.MeshBasicMaterial({ color: 0xff4040 }),
      )
      pin.position.copy(points[i])
      pins.add(pin)
    }
    const link = (j) => links.push([i, j, points[i].distanceTo(points[j])])
    if (x) link(i - 1)
    if (y) link(i - nx - 1)
    if (y && x) link(i - nx - 2)
    if (y && x < nx) link(i - nx)
  }
  const plane = new T.Plane(),
    target = new T.Vector3(),
    pull = new Map(),
    diff = new T.Vector3()
  let v,
    colors,
    acc = 0
  function step(t, low) {
    for (let i = 0; i < points.length; i++) {
      if (fixed.has(i) || pull.has(i)) continue
      const p = points[i],
        old = prev[i]
      diff.subVectors(p, old).multiplyScalar(0.977)
      old.copy(p)
      p.add(diff)
      p.y -= v.gravity / 3600
      p.z += (v.wind * (6 + 8 * Math.sin(3 * t + p.x * 2.1 + p.y))) / 3600
      p.x += (v.wind * 4 * Math.sin(1.8 * t + 2 * p.y)) / 3600
    }
    for (let iter = 0; iter < (low ? 3 : 7); iter++) {
      for (const [i, offset] of pull) {
        points[i].copy(target).add(offset)
        prev[i].copy(points[i])
      }
      for (const [i, j, l] of links) {
        const a = points[i],
          b = points[j]
        diff.subVectors(a, b)
        diff.multiplyScalar(0.5 * v.stretch * (1 - l / Math.max(diff.length(), 0.000001)))
        if (!fixed.has(i) && !pull.has(i)) a.sub(diff)
        if (!fixed.has(j) && !pull.has(j)) b.add(diff)
      }
    }
  }
  return {
    touch(ray, first) {
      if (first) {
        const hit = ray.intersectObject(cloth)[0]
        if (!hit) return
        plane.setFromNormalAndCoplanarPoint(ray.ray.direction, hit.point)
        points.forEach((p, i) => {
          if (!fixed.has(i) && p.distanceTo(hit.point) < v.radius) pull.set(i, p.clone().sub(hit.point))
        })
      }
      if (pull.size) {
        ray.ray.intersectPlane(plane, target)
        target.clampLength(0, 2.1)
      }
    },
    end() {
      pull.clear()
    },
    update(ctx) {
      v = ctx.v
      if (colors !== v.body + v.ink) {
        gradient(geo, v)
        colors = v.body + v.ink
      }
      pins.visible = v.pins
      cloth.material.wireframe = v.wire
      acc += Math.min(0.08, ctx.dt)
      while (acc >= 1 / 60) {
        step(ctx.t, ctx.low)
        acc -= 1 / 60
      }
      points.forEach((p, i) => p.toArray(attr.array, 3 * i))
      attr.needsUpdate = true
      geo.computeVertexNormals()
      geo.computeBoundingSphere()
      return pull.size ? pull.size + ' 点を把持' : ''
    },
  }
}
