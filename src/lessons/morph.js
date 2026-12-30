import * as T from 'three'
import { surface, solid, gradient } from '../viewer'
export default (group) =>
  surface(
    group,
    (root, { v, low }) => {
      const geo = gradient(new T.SphereGeometry(1.18, low ? 56 : 112, low ? 36 : 68), v)
      const p = geo.attributes.position,
        q = p.clone(),
        lines = []
      for (let i = 0; i < p.count; i++) {
        const a = new T.Vector3().fromBufferAttribute(p, i),
          b = a.clone().normalize()
        const r = Math.sin(Math.atan2(b.z, b.x) * v.petals + b.y * 3) * (1 - b.y * b.y)
        b.multiplyScalar(1.18 + v.depth * (r * 0.78 + 0.27 * Math.cos(b.y * 10)))
        q.setXYZ(i, b.x, b.y, b.z)
        if (i % 33 === 0) lines.push(a, b)
      }
      const other = geo.clone()
      other.setAttribute('position', q)
      other.computeVertexNormals()
      geo.morphAttributes.position = [q]
      geo.morphAttributes.normal = [other.attributes.normal]
      const mesh = solid(root, geo)
      if (v.paths)
        root.add(
          new T.LineSegments(
            new T.BufferGeometry().setFromPoints(lines),
            new T.LineBasicMaterial({ color: 0xffed87 }),
          ),
        )
      return {
        mesh,
        tick({ v, t }) {
          const amt = v.amount * (v.cycle ? 0.5 + 0.5 * Math.cos(t * 1.57) : 1)
          mesh.morphTargetInfluences[0] = amt
          for (const o of mesh.children) if (o.morphTargetInfluences) o.morphTargetInfluences[0] = amt
          return '補間 ' + Math.round(amt * 100) + '%'
        },
      }
    },
    ['body', 'ink', 'depth', 'petals', 'paths'],
  )
