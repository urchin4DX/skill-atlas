import * as T from 'three'
import { surface, solid } from '../viewer'
export default (group) =>
  surface(
    group,
    (root, { v, low }) => {
      const n = low ? 32 : 80
      const geo =
        v.shape === '球体'
          ? new T.SphereGeometry(1.42, n, n / 2)
          : v.shape === '円環'
            ? new T.TorusGeometry(1.13, 0.48, n / 2, n)
            : new T.TorusKnotGeometry(0.96, 0.31, n * 3, n / 2)
      const mesh = solid(root, geo, false)
      return {
        mesh,
        tick: ({ v }) => {
          mesh.material.color.set(v.body)
        },
      }
    },
    ['shape'],
  )
