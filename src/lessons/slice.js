import * as T from 'three'
import { surface, solid } from '../viewer'
import { section } from '../section'
export default (group) =>
  surface(
    group,
    (root, { v }) => {
      const { points, faces } = section(v.slice)
      const pos = [],
        col = [],
        lines = []
      faces.forEach((face, i) => {
        const vs = face.map((j) => new T.Vector3(...points[j]))
        const center = vs.reduce((s, p) => s.add(p), new T.Vector3()).divideScalar(vs.length)
        const n = center.clone().normalize(),
          u = vs[0].clone().sub(center).normalize(),
          w = n.clone().cross(u)
        const angle = (p) => Math.atan2(p.dot(w), p.dot(u))
        vs.sort((a, b) => angle(a) - angle(b))
        const color = v.cells
          ? new T.Color().setHSL((0.45 + i * 0.117) % 1, 0.83, 0.6, T.SRGBColorSpace)
          : new T.Color(v.body).lerp(new T.Color(v.ink), i / faces.length)
        vs.forEach((p) => p.addScaledVector(n, v.explode).multiplyScalar(0.85))
        for (let k = 1; k < vs.length - 1; k++)
          for (const p of [vs[0], vs[k], vs[k + 1]]) {
            pos.push(...p.toArray())
            col.push(...color.toArray())
          }
        vs.forEach((p, j) => lines.push(p, vs[(j + 1) % vs.length]))
      })
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
      geo.setAttribute('color', new T.Float32BufferAttribute(col, 3))
      geo.computeVertexNormals()
      const mesh = solid(root, geo)
      if (v.edges)
        root.add(
          new T.LineSegments(
            new T.BufferGeometry().setFromPoints(lines),
            new T.LineBasicMaterial({ color: 0xe4ffff }),
          ),
        )
      return {
        mesh,
        info: faces.length ? points.length + ' 頂点 · ' + faces.length + ' 面' : '端点のみ · 体積 0',
      }
    },
    ['slice', 'explode', 'edges', 'cells', 'body', 'ink'],
  )
