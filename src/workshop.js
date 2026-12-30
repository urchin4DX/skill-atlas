import * as T from 'three'
import { dispose } from './viewer'
export const vec = (...args) => new T.Vector3(...args)
export const tau = 2 * Math.PI
export function lesson(build) {
  return (root, i) => {
    let layer, last, run, hit
    return {
      touch(...args) {
        hit?.(...args)
      },
      update(ctx) {
        const { v, low } = ctx
        const key = JSON.stringify([v, low])
        if (last !== key) {
          if (layer) dispose(layer)
          root.add((layer = new T.Group()))
          const add = (o, x = 0, y = 0, z = 0) => {
            layer.add(o)
            o.position.set(x, y, z)
            return o
          }
          const mesh = (geo, col = v.body, ...at) =>
            add(
              new T.Mesh(
                geo,
                col?.isMaterial || Array.isArray(col)
                  ? col
                  : new T.MeshStandardMaterial({
                      color: col,
                      roughness: 0.37,
                      metalness: 0.14,
                      side: T.DoubleSide,
                      wireframe: v.wire,
                    }),
              ),
              ...at,
            )
          const ball = (r, ...args) => mesh(new T.SphereGeometry(r, 20, 14), ...args)
          const box = (x, y, z, ...args) => mesh(new T.BoxGeometry(x, y, z), ...args)
          const line = (points, col = v.accent, dash = 0, gap = 0.1) => {
            const mat = dash
              ? new T.LineDashedMaterial({ color: col, dashSize: dash, gapSize: gap })
              : new T.LineBasicMaterial({ color: col })
            const obj = add(
              new T.Line(
                new T.BufferGeometry().setFromPoints(points.map((p) => (p.isVector3 ? p : vec(...p)))),
                mat,
              ),
            )
            if (dash) obj.computeLineDistances()
            return obj
          }
          const edges = (obj, angle = 1, col = v.accent) => {
            const e = new T.LineSegments(
              new T.EdgesGeometry(obj.geometry, angle),
              new T.LineBasicMaterial({ color: col }),
            )
            obj.add(e)
            return e
          }
          const dots = (points, r = 0.07, col = v.accent) =>
            add(
              new T.Points(
                new T.BufferGeometry().setFromPoints(points),
                new T.PointsMaterial({ color: col, size: r }),
              ),
            )
          const sample = (n, fn) => Array.from({ length: n + 1 }, (_, k) => fn(k / n, k))
          const tube = (points, r, ...args) =>
            mesh(
              new T.TubeGeometry(new T.CatmullRomCurve3(points), low ? 48 : 96, r, 10, false),
              ...args,
            )
          const { body: C, accent: D, guide: G } = v
          hit = null
          run = build({
            i,
            ...ctx,
            layer,
            v,
            C,
            D,
            G,
            low,
            a: v.a / 100,
            b: (v.b ?? 58) / 100,
            c: (v.c ?? 65) / 100,
            add,
            mesh,
            box,
            ball,
            dots,
            line,
            edges,
            tube,
            sample,
            input: (fn) => (hit = fn),
          })
          last = key
        }
        return typeof run === 'function' ? run(ctx) : run
      },
    }
  }
}
