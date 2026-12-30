import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js'
import { lesson, tau, vec } from '../workshop'
import { blend, surface, deform, paint, texture, random } from '../fields'
const { cos, sin, PI, abs, floor } = Math
export default lesson(
  ({ i, a, b, c, C, D, G, low, v, layer, mesh, ball, box, line, tube, edges, dots, sample, add }) => {
    const rnd = random(),
      n = 3 + floor(a * 15),
      w = 0xffffff
    const mat = (opts) =>
      new T.MeshStandardMaterial({ color: C, wireframe: v.wire, side: T.DoubleSide, ...opts })
    const show = (g, m = C) => {
      const o = mesh(g, m)
      if (G) edges(o, 0, D)
      return o
    }
    const vertex = (g) => show(g, mat({ color: w, vertexColors: true }))
    const lathe = (f, n = 48) =>
      new T.LatheGeometry(
        sample(32, (u) => new T.Vector2(f(u), 2.7 * u - 1.35)),
        n,
      )
    const torso = (u) => 0.7 + 0.15 * cos(2 * PI * u) + 0.12 * sin(3 * PI * u)
    if (i === 20 || i === 38) {
      const shape = new T.Shape(),
        hole = new T.Path()
      const contour = (s, pts) => {
        s.moveTo(...pts[0])
        for (const [x, y] of pts.slice(1)) s.lineTo(x, y)
        s.closePath()
      }
      if (i === 20) {
        const d = 0.26 + a * 0.46
        contour(shape, [
          [-1.42, -1.2],
          [-0.29, 1.33],
          [0.29, 1.33],
          [1.42, -1.2],
          [1.42 - d, -1.2],
          [0.67 - d * 0.4, -0.53],
          [-0.67 + d * 0.4, -0.53],
          [-1.42 + d, -1.2],
        ])
        contour(hole, [
          [-0.48 + 0.31 * d, -0.11],
          [0, 0.72 - 0.32 * d],
          [0.48 - 0.31 * d, -0.11],
        ])
      } else {
        contour(shape, [
          [-1.5, -1.26],
          [-1.5, 1.26],
          [1.5, 1.26],
          [1.5, -1.26],
        ])
        contour(
          hole,
          sample(n - 1, (t) => [0.8 * cos(t * tau) + b - 0.5, 0.8 * sin(t * tau)]),
        )
        if (G)
          mesh(
            new T.CylinderGeometry(0.8, 0.8, 2.6, n - 1),
            mat({ color: D, opacity: 0.31, transparent: true }),
            b - 0.5,
            0,
            0,
          ).rotation.x = PI / 2
      }
      shape.holes.push(hole)
      show(
        new T.ExtrudeGeometry(shape, {
          depth: i === 20 ? 0.1 + 1.25 * b : 0.86,
          bevelSize: 0.034,
          bevelThickness: 0.035,
          bevelSegments: 3,
        }).center(),
      )
      layer.rotation.y = 0.31
      return
    }
    if (i === 28) {
      const pts = sample(4, (_, k) =>
        k === 4 ? vec(0, a * 2 + 0.06, 0) : vec(k & 1 ? 1 : -1, -0.78, k & 2 ? 1 : -1),
      )
      const g = new T.BufferGeometry().setFromPoints(pts)
      g.setIndex([0, 1, 4, 1, 3, 4, 3, 2, 4, 2, 0, 4, 0, 2, 1, 2, 3, 1])
      g.computeVertexNormals()
      show(g)
      dots(pts, 0.14, D)
      layer.position.x = 1.6 * b - 0.8
      if (G) add(new T.AxesHelper(1.6))
      return '5 頂点 → 6 三角形'
    }
    if (i === 29) {
      const length = 0.34 + a * 0.65,
        num = 2 + floor(6 * b)
      for (let j = 0; j < num; j++) {
        const x = (j - (num - 1) / 2) * (length + (G ? 0.14 : 0))
        box(length, 0.26, 0.78, j % 2 ? D : C, x, -0.76)
        box(0.12, 1.39, 0.57, C, x - length / 2)
        box(length, 0.16, 0.4, D, x, 0.71)
        if (G) ball(0.06, w, x + length / 2, 0.7, 0)
      }
      layer.scale.setScalar(Math.min(1, 3.8 / (length * num)))
      layer.rotation.y = 0.35
      return num + ' 区画'
    }
    if (i === 37 || i === 66) {
      const parts = []
      for (const s of [-1, 1]) {
        const pivot = add(new T.Group(), s * (i === 66 ? 0.066 : G ? 0.34 : 0.28 * (1 - b)))
        parts.push(pivot)
        for (let j = 0; j < 2; j++) {
          const wing = ball(1, i === 66 ? (j ? D : C) : s < 0 ? D : C)
          pivot.add(wing)
          wing.scale.set(j ? 0.61 : 0.94, j ? 0.4 : 0.57, 0.093)
          wing.position.set(s * wing.scale.x * 0.88, j ? -0.42 : 0.4, 0)
          wing.rotation.z = s * (j ? -0.32 : 0.43)
        }
        if (G) pivot.add(new T.AxesHelper(1))
      }
      if (i === 37) {
        layer.rotation.z = PI * a
        line(
          [
            [0, -1.63],
            [0, 1.63],
          ],
          w,
        )
        return
      }
      ball(0.13, D).scale.y = 6
      return ({ t }) =>
        parts.forEach(
          (o, k) => (o.rotation.y = (k ? 1 : -1) * a * (0.86 + 0.73 * sin((t * tau) / (0.45 + 2 * b)))),
        )
    }
    if (i === 39 || i === 40) {
      const g = new RoundedBoxGeometry(
        2.55,
        1.84,
        1.54,
        i === 39 ? 1 + floor(b * 6) : 3,
        i === 39 ? 0.02 + 0.59 * a : 0.32,
      )
      if (i === 40) {
        const p = g.attributes.normal
        for (let k = 0; k < p.count; k++) {
          const normal = vec().fromBufferAttribute(p, k)
          normal
            .set(...normal.toArray().map((x) => Math.sign(x) * Math.pow(abs(x), 0.2 + 6 * a)))
            .normalize()
          p.setXYZ(k, ...normal.toArray())
        }
      }
      show(g, mat({ metalness: 0.34, roughness: 0.19 })).rotation.set(0.4, i === 39 ? 0.57 : PI * b, 0)
      return
    }
    if (i === 41 || i === 42 || i === 47) {
      const count = i === 41 ? 1 + floor(a * 18) : i === 42 ? Math.round(21 - 20 * a) : 2 ** floor(4 * a)
      const g = deform(new T.IcosahedronGeometry(1.38, count - 1), (p) =>
        p.multiplyScalar(
          1 +
            (i === 41
              ? 0.12 * b * sin(p.y * 14 + p.x * 4)
              : i === 42
                ? 0.19 * p.y
                : 0.09 * cos(5 * p.x) * sin(5 * p.z)),
        ),
      )
      const o = show(g, mat({ flatShading: true }))
      if (!G && i !== 41) edges(o, 0, D)
      return count * count * 20 + ' 三角形'
    }
    if (i === 43 || i === 379) {
      const g = new T.CylinderGeometry(0.48, 0.48, 2.9, 24, i === 43 ? n + 1 : 38, true)
      const source = g.attributes.position.array.slice()
      const o = show(g),
        p = g.attributes.position
      let arm
      if (G || i === 43) {
        arm = mesh(new T.CylinderGeometry(0.045, 0.045, 1.45, 12), D)
        line(
          [
            [0, -1.45, 0],
            [0, 0, 0],
          ],
          D,
        )
        ball(0.1, D)
        o.material.transparent = true
        o.material.opacity = 0.46
      }
      const wire =
        i === 43
          ? new T.LineSegments(new T.WireframeGeometry(g), new T.LineBasicMaterial({ color: D }))
          : null
      if (wire) add(wire)
      function bend(angle) {
        deform(g, (q, k) => {
          q.fromArray(source, 3 * k)
          if (i === 43) q.y = Math.sign(q.y) * 1.45 * Math.pow(abs(q.y) / 1.45, 0.55 + b * 2)
          const weight = T.MathUtils.smoothstep(q.y, -0.04 - b, 0.04 + b)
          q.lerp(q.clone().applyAxisAngle(vec(0, 0, 1), angle), weight)
        })
        if (arm) {
          arm.position.set(-sin(angle) * 0.725, cos(angle) * 0.725, 0)
          arm.rotation.z = angle
        }
        if (wire) {
          wire.geometry.dispose()
          wire.geometry = new T.WireframeGeometry(g)
        }
      }
      if (i === 43) {
        bend(1.13)
        return
      }
      return ({ t }) => bend(a * 1.85 * sin(1.8 * t + 0.8))
    }
    if (i === 44) {
      const strips = 3 + floor(a * 10)
      for (let j = 0; j < strips; j++) {
        const ang = (tau * j) / strips,
          x = G ? 3.45 * ((j + 0.5) / strips - 0.5) : sin(ang),
          z = G ? 0 : cos(ang)
        const o = mesh(
          new T.PlaneGeometry(((G ? 3.4 : 6.22) / strips) * (0.51 + b * 0.61), 1.2 + 1.49 * b),
          j % 2 ? C : D,
          x,
          0,
          z,
        )
        o.rotation.y = G ? 0 : ang
        edges(o, 1, w)
      }
      return G ? '展開した島' : '構造をオンで展開'
    }
    if (i === 45) {
      const o = ball(1.13, C)
      for (let j = 0; j < 5 + floor(96 * a); j++) {
        const y = rnd() * 2 - 1,
          t = rnd() * tau,
          r = Math.sqrt(1 - y * y)
        const p = vec(cos(t) * r, y, sin(t) * r)
        const m = box(0.24, 0.31, 0.052, D, ...p.clone().multiplyScalar(1.24).toArray())
        m.quaternion.setFromUnitVectors(vec(0, 1, 0), p)
        m.rotateY(tau * b)
      }
      if (G) o.material.wireframe = true
      return
    }
    if (i === 46) {
      const pts = sample(36, (t) => vec(1.16 * cos(t * 9), t * 2.5 - 1.25, sin(t * 9)))
      show(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 76, 0.08 + 0.32 * b, n))
      if (G) dots(pts)
      return n + ' 角断面'
    }
    if (i === 48 || i === 126) {
      const g =
        i === 48
          ? new T.IcosahedronGeometry(1.4, 14)
          : deform(
              new T.PlaneGeometry(3.36, 3, 42, 42),
              (p) => (p.z = 0.24 * cos(p.x * 3) * sin(p.y * 2)),
            )
      vertex(
        paint(g, (x, y, z) =>
          blend(
            C,
            D,
            i === 48
              ? Number(y * cos(tau * a) + x * sin(tau * a) > 2 * b - 1)
              : T.MathUtils.smoothstep(x + z * 2 + 2 * a - 1, -0.06 - b, 0.06 + b),
          ),
        ),
      ).rotation.x = i === 48 ? 0 : -0.58
      return
    }
    if (i === 49 || i === 50 || i === 384) {
      const amount = i === 50 ? 3 + floor(b * 18) : 12
      const path = (u, j, t) => {
        const angle = (j / amount) * tau
        const sway = i === 384 ? 0.67 * sin(3 * t - u * (2.3 - 1.9 * a)) * Math.exp(-u * b) : 0
        const r = 0.48 + 0.47 * sin(u * 2.94)
        return vec(
          cos(angle + u * 0.62) * r + sway,
          1.14 - u * (i === 49 ? 1 + 1.96 * a : 2.42),
          sin(angle + u * 0.62) * r,
        )
      }
      const ribbons = []
      for (let j = 0; j < amount; j++) {
        if (i === 49)
          tube(
            sample(16, (u) => path(u, j, 0)),
            0.024 + 0.109 * b,
            j % 3 ? C : D,
          )
        else {
          const ribbon = surface(
            (x, y) =>
              path(y, j, 0).addScaledVector(
                vec(1, 0, 0.25),
                (0.08 + 0.54 * a) * (x - 0.5) * (1 - 0.63 * y),
              ),
            2,
            24,
          )
          ribbons.push([ribbon, j])
          mesh(ribbon, mat({ color: j % 3 ? C : D, transparent: true, opacity: 0.81 }))
        }
        if (G)
          line(
            sample(16, (u) => path(u, j, 0)),
            w,
          )
      }
      if (i === 384)
        return ({ t }) => {
          for (const [g, j] of ribbons)
            deform(g, (p, k) => {
              p.copy(path(floor(k / 3) / 24, j, t))
              p.x += 0.125 * ((k % 3) - 1)
            })
        }
      return
    }
    if ([51, 52, 53, 55].includes(i)) {
      const body = (u) => torso(u) * (i === 55 ? 0.65 + 0.79 * a : 1)
      const r = (u) =>
        i === 51
          ? 0.8 + 0.38 * a + (torso(u) - 0.68) * b
          : i === 55
            ? body(u) + 0.06 + 0.23 * b
            : body(u)
      if (i === 53) {
        show(lathe(body))
        mesh(
          lathe((u) => body(u) + 0.016 + 0.16 * a * (1 + u * b)),
          new T.MeshBasicMaterial({ color: D, side: T.BackSide }),
        )
        return
      }
      if (i === 52) {
        const t = 0.035 + 0.31 * a
        const points = sample(18, (u) => new T.Vector2(r(u) + t * b, 2.5 * u - 1.25))
        points.push(
          ...sample(18, (u) => new T.Vector2(r(1 - u) - t * (1 - b), 1.25 - 2.5 * u)),
          points[0],
        )
        show(new T.LatheGeometry(points, 48, 0, G ? PI * 1.5 : tau)).rotation.x = 0.55
      } else {
        mesh(lathe(body), D)
        const cloth = lathe(r)
        mesh(cloth, mat({ transparent: true, opacity: G ? 0.43 : 0.95, wireframe: G || v.wire }))
      }
      return
    }
    if (i === 54) {
      for (const s of [-1, 1]) {
        const panel = box(1.58, 2, 0.06, C)
        panel.rotation.y = s * b * 1.41
        panel.position.set(s * 0.79 * cos(1.41 * b), 0, -0.79 * sin(1.41 * b))
        if (G) edges(panel)
      }
      if (b > 0.13 || G) tube([vec(0, -1, 0.035), vec(0, 1, 0.035)], 0.008 + 0.12 * a, D)
      return
    }

    if (i >= 121 && i <= 125) {
      const g = new RoundedBoxGeometry(2.45, 2.12, 1.7, 4, 0.31)
      if (i === 124) {
        const o = show(g)
        const decal = new DecalGeometry(
          o,
          vec(2.4 * a - 1.2, 0, 0.85),
          new T.Euler(0, 0, b * tau),
          vec(0.92, 0.43, 1),
        )
        mesh(decal, mat({ color: D, polygonOffset: true, polygonOffsetFactor: -3 }))
        layer.rotation.y = -0.31
        return
      }
      const img = texture(i === 123 ? 8 + floor(b * 135) : 128, (x, y) => {
        const u = x + b
        if (i === 121)
          return blend(
            0x101125,
            w,
            1 - a * Math.exp(-0.5 * Math.pow(11 * (Math.hypot((u % 1) - 0.5, y - 0.5) - 0.35), 2)),
          )
        if (i === 122) return blend(C, D, a * Math.max(0, cos(u * tau) * sin(PI * y)))
        if (i === 125)
          return blend(
            C,
            D,
            Number(abs(y - 0.5) < 0.05 + 0.43 * a && sin(x * tau * (1 + floor(b * 8))) > 0),
          )
        const p = vec(a * cos(x * 53), a * sin(y * 57), 1).normalize()
        return new T.Color(...p.multiplyScalar(0.5).addScalar(0.5).toArray())
      })
      if (i === 121) g.setAttribute('uv1', g.attributes.uv.clone())
      const m =
        i === 123
          ? mat({ normalMap: img })
          : i === 121
            ? mat({ aoMap: img })
            : i === 122
              ? mat({ lightMap: img, lightMapIntensity: 4 })
              : mat({ map: img, color: w })
      const o = show(g, m)
      o.rotation.set(0.3, -0.5, 0)
      if (G) {
        o.position.x = -0.77
        o.scale.setScalar(0.63)
        mesh(new T.PlaneGeometry(1.46, 1.46), new T.MeshBasicMaterial({ map: img }), 1, 0, 0)
      }
      return
    }
    if (i === 380) {
      ball(1.31, C).scale.z = 0.79
      for (const s of [-1, 1]) {
        const eye = ball(0.13, D, s * 0.48, 0.29, 0.94)
        eye.scale.y = 0.46 + (s < 0 ? a : b)
      }
      tube(
        sample(32, (t) =>
          vec(
            1.32 * t - 0.66,
            -0.45 + ((t < b ? a : 1 - a) - 0.4) * 0.83 * Math.pow(t * 2 - 1, 2),
            0.95 - 0.2 * Math.pow(t * 2 - 1, 2),
          ),
        ),
        0.058,
        D,
      )
      if (G)
        line([
          [1.32 * b - 0.66, -1, 1],
          [1.32 * b - 0.66, 1, 1],
        ])
      return
    }
    if (i === 381) {
      const rigs = [-1, 1].map((s) => {
        const pivot = add(new T.Group(), s * 0.9, -1.17)
        const part = box(0.19, 1.21, 0.25, C)
        pivot.add(part)
        part.position.y = 0.6
        const top = box(0.19, 1.05, 0.23, D),
          joint = ball(0.135, w)
        pivot.add(joint)
        joint.position.y = 1.2
        joint.add(top)
        top.position.y = 0.53
        if (s > 0) pivot.scale.y = 0.65 + 0.67 * b
        if (G) joint.add(new T.AxesHelper(0.75))
        return [pivot, joint]
      })
      return ({ t }) =>
        rigs.forEach(([o, j], k) => {
          o.rotation.z = 0.28 * sin(t * 3)
          j.rotation.z = 1.1 * cos(3 * t) * (k ? a * 2 : 1)
        })
    }
    if (i === 382) {
      box(3.46, 0.18, 1.8, C, 0, -1.38)
      const m = 0.4 + 4 * a,
        o = ball(0.27, D),
        step = 0.006 + c * 0.04
      if (G)
        line(
          [
            [0, -1, 0],
            [0, 1.58, 0],
          ],
          w,
          0.1,
        )
      return ({ t }) => {
        let y = 1.58,
          s = 0
        for (let j = 0; j < (t % 4) / step; j++) {
          s += (-9.8 - (0.49 * s) / m) * step
          y += s * step
          if (y < -1) {
            y = -1
            s = -s * b
          }
        }
        o.position.y = y
        return '抵抗あり · ' + Math.round(step * 1000) + ' ms'
      }
    }
    if (i === 383) {
      const g = new T.PlaneGeometry(3.4, 2.1, 40, 22)
      const p = g.attributes.position.array.slice(),
        o = mesh(g, mat({ flatShading: G }))
      const n = 2 + floor(a * 5)
      for (let j = 0; j < n; j++) ball(0.073, D, (3.4 * j) / (n - 1) - 1.7, 1.05, 0)
      return ({ t }) =>
        deform(g, (q, k) => {
          q.fromArray(p, 3 * k)
          const f = sin(PI * (q.x / 3.4 + 0.5) * (n - 1)),
            u = 0.5 - q.y / 2.1
          q.y -= f * f * (1 - 0.83 * b) * (0.74 - 0.54 * u)
          q.z = f * 0.19 + u * 0.3 * sin(2 * t + q.x * 3)
        }) && n + ' 点固定'
    }
    throw Error('Missing W3 ' + i)
  },
)
