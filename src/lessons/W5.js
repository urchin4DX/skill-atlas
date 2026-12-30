import * as T from 'three'
import { lesson, vec, tau } from '../workshop'
import { random, surface, paint, blend, deform } from '../fields'
const { sin, cos, PI, floor, abs, max, min, round, atan2: atan, hypot: H, exp } = Math
export default lesson(
  ({
    i,
    layer,
    C,
    D,
    G,
    v,
    a,
    b,
    low,
    add,
    mesh,
    dots,
    box,
    ball,
    tube,
    line,
    edges,
    sample,
    input,
  }) => {
    const rnd = random(317),
      num = 4 + floor(12 * a),
      w = 0xffffff,
      bark = '#9b6251',
      leaf = '#7ecb67',
      gold = '#f6bd56'
    const up = vec(0, 1, 0),
      tmp = new T.Object3D()
    function batch(g, list) {
      const o = add(
        new T.InstancedMesh(
          g,
          new T.MeshStandardMaterial({ roughness: 0.62, wireframe: v.wire, side: T.DoubleSide }),
          list.length,
        ),
      )
      for (let j = 0; j < list.length; j++) {
        const [p, s, color, dir] = list[j]
        tmp.position.copy(p)
        tmp.rotation.set(0, 0, 0)
        if (dir) tmp.quaternion.setFromUnitVectors(up, dir.clone().normalize())
        if (typeof s === 'number') tmp.scale.setScalar(s)
        else tmp.scale.set(...s)
        tmp.updateMatrix()
        o.setMatrixAt(j, tmp.matrix)
        o.setColorAt(j, new T.Color(color))
      }
      return o
    }
    const chunks = (list) => batch(new T.BoxGeometry(), list)
    const orbs = (list) => batch(new T.IcosahedronGeometry(1, low ? 0 : 1), list)
    const polar = (t, r, y) => vec(r * cos(t), y, r * sin(t))
    const tilt = () => layer.rotation.set(0.46, 0.47, 0)
    if (i === 72 || i === 231 || i === 218) {
      const seed = random(8 + floor(74 * b)),
        plots = []
      for (let k = 0; k < 36; k++) {
        const x = ((k % 6) - 2.5) * 0.56,
          z = (floor(k / 6) - 2.5) * 0.56
        const h =
          i === 72 ? 0.09 + rnd() * b * 1.74 : i === 231 ? 0.17 + a * 1.31 * seed() : 0.18 + rnd()
        const size = i === 231 ? 0.19 + seed() * 0.315 : 0.43
        if (G || i === 72)
          line([
            [x - 0.25, -0.8, z - 0.25],
            [x + 0.25, -0.8, z - 0.25],
            [x + 0.25, -0.8, z + 0.25],
            [x - 0.25, -0.8, z + 0.25],
            [x - 0.25, -0.8, z - 0.25],
          ])
        plots.push([
          vec(x, -0.8 + h / 2, z),
          [size, h, size],
          i === 218 ? (k % 6 === floor(b * 5.99) ? blend(D, C, a) : 0x738299) : k % 3 ? C : D,
        ])
      }
      const o = chunks(plots)
      if (i === 72) {
        o.scale.setScalar(0.53 + 0.63 * a)
        o.position.y = -0.8 * (1 - o.scale.y)
        if (G) o.visible = false
      }
      tilt()
      return
    }
    if (i === 147 || i === 211 || i === 212 || i === 217) {
      const total = i === 147 ? 36 : i === 217 ? 1350 : 484
      const points = sample(total - 1, (_, j) => [
        vec((rnd() - 0.5) * 3.15, (rnd() - 0.5) * 2.83, rnd() * 0.15),
        0.034,
        j % 2 ? D : C,
      ])
      if (i === 217) {
        const o = dots(
          points.map((p) => p[0]),
          0.018 + 0.12 * a,
          C,
        )
        o.material.transparent = true
        o.material.opacity = b
        if (G) box(3.3, 3, 0.04, D, 0, 0, -0.12)
        return
      }
      const o = batch(
        i === 147 ? new T.ConeGeometry(0.17, 0.66, 6) : new T.IcosahedronGeometry(1),
        points,
      )
      o.frustumCulled = false
      return ({ t }) => {
        for (let j = 0; j < total; j++) {
          const u = ((j % 22) - 10.5) / 7,
            q = (floor(j / 22) - 10.5) / 7
          if (i === 147) {
            tmp.position.set(
              ((j % 6) - 2.5) * 0.53,
              b * sin(2 * t + a * j) * 0.66,
              (floor(j / 6) - 2.5) * 0.46,
            )
            tmp.scale.setScalar(1)
            tmp.rotation.set(b * sin(a * j + t), 0, 0)
            layer.rotation.x = 0.55
          }
          if (i === 211) {
            const k = cos(t * 2 - H(u - b, q) * 8) + sin(t * 2 - H(u + b, q) * (2 + a * 13))
            tmp.position.set(u, q, 0.25 * k)
            tmp.scale.setScalar(0.043 + 0.025 * k)
          }
          if (i === 212) {
            const s = (t / (0.45 + 2 * b) + j * 0.618) % 1
            tmp.position.set(-1.61 + s * 3.23, -1.1 + 3.3 * s - a * 4.6 * s * s + q * 0.13, u * 0.23)
            tmp.scale.setScalar(0.058 * (1 - s))
          }
          tmp.updateMatrix()
          o.setMatrixAt(j, tmp.matrix)
        }
        o.instanceMatrix.needsUpdate = true
        if (G) o.material.wireframe = true
      }
    }
    if (i === 213 || i === 214) {
      const gen = random(73 + floor(a * 900)),
        col = random(floor(b * 900))
      const list = sample(42, (_, k) => [
        vec((gen() - 0.5) * 2.61, (gen() - 0.5) * 2.36, (gen() - 0.5) * 0.89),
        0.11 + 0.19 * gen(),
        i === 213 ? (k % 2 ? C : D) : blend(C, D, col()),
      ])
      if (i === 213)
        for (let t = 0; t < floor(b * 36); t++)
          for (const [p, r] of list)
            for (const [q, s] of list) {
              const h = p.distanceTo(q)
              if (h > 0 && h < r + s) p.addScaledVector(p.clone().sub(q), (0.32 * (r + s - h)) / h)
            }
      const o = batch(new T.DodecahedronGeometry(), list)
      if (G) o.material.wireframe = true
      return
    }
    if (i === 215) {
      const ps = sample(108, (t) =>
        vec(1.37 * sin(3 * t * tau), 1.29 * sin(4 * t * tau + 0.6), b * cos(t * tau)),
      )
      tube(ps, 0.016 + 0.085 * a, C)
      if (G) dots(ps, 0.055)
      return
    }
    if (i === 216 || i === 229) {
      const n = i === 216 ? num : 10
      mesh(new T.CylinderGeometry(1.53, 1.54, 0.24, 64), C, 0, 0, -0.14).rotation.x = PI / 2
      for (let k = 0; k < n; k++) {
        const t = (tau * k) / n,
          o = ball(1, i === 229 ? gold : D, 0.82 * cos(t), 0.82 * sin(t), G ? 0.46 : 0)
        o.scale.set(
          0.61,
          i === 229 ? 0.035 + 0.18 * b : 0.16,
          i === 229 ? 0.09 + a * 0.45 : 0.054 + b * 0.48,
        )
        o.rotation.z = t + 0.21
      }
      if (i === 229) mesh(new T.TorusGeometry(1.44, 0.02 + 0.086 * b, 12, 60), gold)
      return
    }
    if (i >= 219 && i <= 230) {
      if (i === 219) {
        for (let j = -1; j <= 1; j++) {
          const o = box(0.63 + 0.61 * a, 1.44 + 0.21 * j, 1.46, j ? C : D, j * 0.91, 0, j * b)
          if (G) edges(o)
        }
        tilt()
      }
      if (i === 220 || i === 230) {
        box(3.2, 2.49, 0.4, 0x334461)
        const cols = i === 220 ? floor(10 - 7 * a) : 3 + floor(11 * b),
          rows = i === 220 ? floor(8 - 6 * b) : 8,
          parts = []
        for (let j = 0; j < cols; j++)
          for (let k = 0; k < rows; k++)
            parts.push([
              vec(
                ((j - (cols - 1) / 2) * 3) / cols,
                ((k - (rows - 1) / 2) * 2.4) / rows,
                G ? 0.47 : 0.22,
              ),
              [(i === 220 ? 2.17 : 0.41 + 2.26 * a) / cols, 1.58 / rows, 0.041],
              i === 230 ? (rnd() > 0.52 ? D : 0x172332) : C,
            ])
        chunks(parts)
        if (i === 230) layer.rotation.y = 0.48
      }
      if (i === 221 || i === 224 || i === 225) {
        const r = i === 224 ? 0.51 + 0.83 * a : 0.68 + 0.65 * b,
          n = i === 224 ? 4 + floor(17 * b) : 18,
          h = i === 221 ? 0.39 + 0.86 * a : i === 225 ? 0.37 + b : r
        const length = i === 225 ? 0.23 + a * 2.77 : 0.46
        for (let j = 0; j < n; j++) {
          const t = ((j + 0.5) * PI) / n,
            o = box(
              0.21,
              ((H(r * sin(t), h * cos(t)) * PI) / n) * (G ? 0.74 : 0.98),
              length,
              j % 2 ? D : C,
              r * cos(t),
              h * sin(t) - 0.36,
              0,
            )
          o.rotation.z = atan(r * sin(t), h * cos(t))
        }
        for (const s of [-1, 1]) box(0.22, 0.98, length, C, s * r, -0.85)
        layer.rotation.y = i === 225 ? 0.74 : 0.26
        layer.rotation.x = 0.21
      }
      if (i === 222) {
        for (let j = 0; j < 6; j++) {
          const f = j === 3 ? 0.7 + 0.84 * b : 0.18
          const r = j === 3 ? 0.16 + 0.28 * a : 0.48 - 0.055 * (j % 3)
          mesh(
            new T.CylinderGeometry(r * 0.94, r, f, 14),
            j === 3 ? C : D,
            0,
            (j - 2.5) * (0.19 + (G ? 0.17 : 0)) + (j === 3 ? 0 : j < 3 ? -0.43 : 0.43),
            0,
          )
        }
      }
      if (i === 223) {
        for (let j = 0; j < num; j++)
          mesh(new T.CylinderGeometry(0.049, 0.083, 0.64 + 1.45 * b, 10), C, (3 * j) / (num - 1) - 1.5)
        for (const s of [-1, 1]) box(3.31, 0.12, 0.24, D, 0, s * (0.32 + 0.73 * b))
        layer.rotation.y = 0.33
      }
      if (i === 226) {
        const f = (t, u) => polar(t, 1.51 * cos(u), 1.5 * sin(u) - 0.59 + a * 0.14 * sin(5 * u))
        mesh(
          surface((u, v) => f(tau * u, (v * PI) / 2)),
          C,
        )
        const n = 4 + floor(17 * b)
        for (let k = 0; k < n; k++)
          tube(
            sample(29, (t) => f((k * tau) / n, (t * PI) / 2)),
            G ? 0.043 : 0.025,
            D,
          )
      }
      if (i === 227) {
        box(2, 1.27, 1.63, C, 0, -0.48)
        for (const s of [-1, 1]) {
          const r = 1 + 0.58 * b,
            h = 0.25 + 1.28 * a
          box(H(r, h), 0.11, 2.13, D, s * r * 0.5, 0.15 + h * 0.5 + (G ? 0.38 : 0)).rotation.z =
            -s * Math.atan2(h, r)
        }
        layer.rotation.set(0.3, 0.47, 0)
      }
      if (i === 228) {
        for (let k = 0; k < num; k++)
          box(
            1.85,
            2 / num,
            0.1 + (b * 3) / num,
            k % 2 ? C : D,
            0,
            (2 * k) / num - 1,
            (0.5 - k / num) * 3 * b,
          )
        tilt()
      }
      if (G) add(new T.AxesHelper(1.6))
      return
    }
    if (i >= 244 && i <= 252) {
      if (i === 249) {
        for (let j = 0; j < 4; j++) {
          const n = max(4, round(42 / (1 + a * j * 3 + b * 5)))
          const g = surface(
            (x, y) =>
              vec(
                x * 3.8 - 1.9,
                -1.37 + y * (1 + j * 0.51 + 0.36 * sin(17 * x + j) + rnd() * 0.14),
                -0.56 * j - a,
              ),
            n,
            1,
          )
          const o = mesh(g, blend(C, D, j / 4))
          if (G) edges(o, 0, w)
        }
        return
      }
      const height = (x, z) => {
        const f = 0.39 * cos(3 * x - z) + 0.24 * sin(z * 4)
        if (i === 244) return f * a * 1.98 + 0.12 * sin((5 + 23 * b) * x) * cos((6 + 15 * b) * z)
        if (i === 246) return f * 0.5 - b * exp(-((x + 0.24 * sin(3 * z)) ** 2) / (0.013 + 0.32 * a))
        if (i === 248) return b * x * 0.68
        if (i === 250) return b * exp(-(x * x + z * z) / (0.05 + a))
        return f
      }
      const g = surface((u, v) => {
        const x = 3.36 * u - 1.68,
          z = 3 * v - 1.5
        return vec(x, height(x, z), z)
      }, 52)
      const o = mesh(
        paint(g, (x, y, z) =>
          i === 245
            ? blend(0x784537, D, 0.5 + 0.5 * sin((y + x * b) * (0.9 + 36 * a)))
            : i === 252
              ? blend(0x705335, 0x1c9ebd, (a - 0.54 - y) / (0.1 + b))
              : blend(0x605b50, 0xcfac82, y + 0.44),
        ),
        new T.MeshStandardMaterial({
          vertexColors: true,
          side: T.DoubleSide,
          wireframe: v.wire || G,
          flatShading: true,
        }),
      )
      if (i === 247 || i === 251) {
        const ps = []
        for (let k = 0; k < 190; k++) {
          const x = rnd() * 3.1 - 1.55,
            z = rnd() * 2.74 - 1.37,
            y = height(x, z)
          if (i === 251 && rnd() > a) continue
          ps.push([
            vec(x, y + (i === 247 ? 0.13 - 0.29 * b : 0), z),
            i === 247 ? [0.16, 0.29, 0.17] : [0.15, 0.03 + 0.14 * b, 0.13],
            i === 247 ? 0x968785 : leaf,
            vec(i === 247 ? a - 0.5 : 0, 1, 0),
          ])
        }
        orbs(ps)
      }
      if (i === 248) {
        for (let j = -2; j <= 2; j++) {
          const x = j * 0.53,
            h = 1 + a - height(x, 0)
          box(0.31, h, 0.56, D, x, 1 + a - h / 2)
        }
        box(3, 0.12, 1, C, 0, 1 + a)
        layer.position.y = -0.47
      }
      if (i === 252) {
        const p = box(3.37, 0.04, 3, 0x3da8d9, 0, a - 0.54)
        p.material.transparent = true
        p.material.opacity = 0.62
      }
      tilt()
      return
    }

    if (i === 271) {
      for (let k = 0; k < num; k++) {
        const ang = (k * tau) / num
        const g = surface(
          (t, s) =>
            polar(
              ang + ((s - 0.5) * 3.9) / num,
              1.55 * t,
              0.22 * sin(s * PI) + b * t * t + 0.17 * cos(t * tau),
            ),
          24,
          10,
        )
        const o = mesh(g, k % 2 ? D : C)
        if (G) edges(o, 0, w)
      }
      ball(0.29, gold)
      layer.rotation.x = 1.02
      return
    }
    const timber = [],
      leaves = []
    const stem = (p, q, r, col = bark) =>
      timber.push([p.clone().lerp(q, 0.5), [r, q.distanceTo(p) * 1.035, r], col, q.clone().sub(p)])
    const foliage = (p, dir, s, col = leaf) => leaves.push([p, [s * 0.47, s, s * 0.21], col, dir])
    const finish = () => {
      if (timber.length) batch(new T.CylinderGeometry(0.67, 1, 1, 7), timber)
      if (leaves.length && !G) orbs(leaves)
      return timber.length + ' 枝・茎 / ' + leaves.length + ' 葉・花片'
    }
    if (i === 403) {
      ball(1, C)
      for (let k = 0; k < 50 + floor(650 * a); k++) {
        const y = 2 * rnd() - 1,
          p = polar(k * 2.4, Math.sqrt(1 - y * y), y),
          q = p.clone().multiplyScalar(1.17 + 0.54 * b)
        stem(p, q, 0.019, D)
      }
      return finish()
    }
    if (i === 268) {
      box(2.48, 3.1, 0.16, 0x525a79, 0, 0, -0.6)
      const points = sample(num, (t) => vec(0.63 * sin(7 * t), 2.86 * t - 1.46, b - 0.46))
      tube(points, 0.052, bark)
      points.forEach((p, k) => {
        const q = p.clone().add(vec(k % 2 ? 0.29 : -0.29, 0.16, 0.04))
        stem(p, q, 0.018)
        foliage(q, q.clone().sub(p), 0.33, C)
      })
      layer.rotation.y = -0.43
      return finish()
    }
    if ([269, 270, 275, 276, 277, 278].includes(i)) {
      const blades = [],
        land = i === 269 ? 1.34 : 3.34
      box(land, 0.14, land, 0x815641, 0, -0.92)
      if (i === 275) mesh(new T.CylinderGeometry(0.51, 0.51, 0.024, 52), 0x46accb, 0, -0.84)
      for (let k = 0; k < (i === 269 ? 57 : low ? 150 : 320); k++) {
        const x =
            i === 269
              ? rnd() * 0.48 - 0.24
              : i === 270
                ? ((k % 9) - 4) * (0.18 + 0.22 * a)
                : 3.18 * rnd() - 1.59,
          z = (rnd() - 0.5) * (i === 269 ? 0.5 : 3.12)
        if (
          i === 275 &&
          (abs(H(x, z) - 0.61) > 0.1 + 0.79 * a || H(x - 0.51, z - 0.28) < 0.8 * b || H(x, z) < 0.53)
        )
          continue
        const h =
          (0.63 + 0.37 * rnd()) *
          (i === 269 ? 0.82 + 1.73 * a : i === 276 || i === 278 ? 1.26 : 0.64 + 1.05 * b)
        const root = vec(x, -0.84, z),
          tip = root.clone().add(vec(i === 269 ? x * 4 * b : 0.18 * rnd(), h, 0.09))
        blades.push([root, tip, blend(C, leaf, rnd())])
        if (i === 270) {
          stem(root, tip, 0.016, gold)
          foliage(tip, up, 0.19, D)
        }
      }
      const o = batch(
        new T.ConeGeometry(1, 1, 4, 3),
        blades.map(([p, q, col]) => [p, 0.04, col]),
      )
      o.frustumCulled = false
      let stamp = -9,
        center = vec()
      input((ray, first, t) => {
        const hit = ray.ray.intersectPlane(new T.Plane(up, 0.52), vec())
        if (hit) {
          center = hit
          stamp = t
        }
      })
      layer.rotation.x = i === 269 ? 0 : 0.34
      if (i === 278) layer.rotation.x = 0
      return ({ t }) => {
        blades.forEach(([p, q, col], k) => {
          const d = q.clone().sub(p)
          if (i === 276)
            d.x +=
              b * sin((t * tau) / (0.71 + 3 * a) + p.x * 2) * exp(-((p.x - (((t * 1.32) % 6) - 3)) ** 2))
          if (i === 277) d.x += a * d.y * sin(t * 3 + p.z) * 0.76
          if (i === 278) {
            const x = stamp < 0 ? sin(t) : center.x,
              z = stamp < 0 ? 0 : center.z
            d.applyAxisAngle(
              vec(0, 0, 1),
              1.44 *
                exp(-H(p.x - x, p.z - z) / (0.15 + 1.2 * a)) *
                exp(-max(0, t - stamp) * (1 + 5 * b) * (stamp >= 0)),
            )
          }
          tmp.position.copy(p).addScaledVector(d, 0.5)
          tmp.quaternion.setFromUnitVectors(up, d.clone().normalize())
          tmp.scale.set(i === 269 ? 0.068 : 0.041, d.length(), 0.015)
          tmp.updateMatrix()
          o.setMatrixAt(k, tmp.matrix)
        })
        o.instanceMatrix.needsUpdate = true
        o.material.wireframe = G || v.wire
      }
    }
    const root = vec(0, -1.48, 0)
    mesh(new T.CylinderGeometry(0.69, 0.59, 0.13, 36), 0x6d5040, 0, -1.53)
    if (i === 279 || i === 257) {
      const depth = i === 257 ? 2 : 2 + floor(4 * a),
        n = i === 257 ? 2 + floor(a * 5) : 3
      function branch(p, d, l, r, k) {
        const q = p.clone().addScaledVector(d, l)
        stem(p, q, r)
        if (k)
          for (let j = 0; j < n; j++) {
            const u = (tau * j) / n + k * 2.4
            branch(
              q,
              polar(u, 0.89, 0.56).add(d).normalize(),
              l * (i === 257 ? 0.69 : 0.43 + 0.31 * b),
              r * (i === 257 ? 0.27 + b * 0.47 : 0.57),
              k - 1,
            )
          }
        else foliage(q, d, 0.135, C)
      }
      branch(root, up, 0.97, 0.113, depth)
      return finish()
    }
    const height =
      i === 263
        ? 1.38 + a * 1.27
        : i === 264
          ? 1.59 + a * 1.46
          : i === 258
            ? 1.38 + 1.39 * a
            : i === 266
              ? 0.04
              : 2.42
    const tip = root.clone().addScaledVector(up, height)
    stem(root, tip, 0.112)
    if (i === 265) {
      for (let j = 0; j < num; j++) {
        const u = (tau * j) / num
        let p = tip
        for (let k = 1; k <= 10; k++) {
          const t = k / 10,
            q = tip.clone().add(polar(u, 1.55 * t, 0.58 * sin(PI * t) - b * t * t))
          stem(p, q, 0.034, leaf)
          for (const s of [-1, 1]) foliage(q, polar(u + s * 1.27, 1, -0.61), 0.21, blend(C, leaf, t))
          p = q
        }
      }
      return finish()
    }
    const count = i === 266 ? num : i === 262 ? 35 : i === 272 ? max(8, floor(40 - 30 * a * b)) : 24
    for (let j = 0; j < count; j++) {
      const t = j / count,
        ang = 2.4 * j
      let start = root.clone().lerp(tip, 0.32 + 0.64 * t),
        width = 0.86 * sin(PI * (0.82 * t + 0.14)),
        rise = 0.41
      if (i === 258) {
        width = (1 - t * 0.58) * sin(0.17 + b * 1.31)
        rise = cos(0.17 + b * 1.31) * 0.72
      }
      if (i === 259) {
        width *= 0.5 + a
        rise = 0.8 - 0.67 * a
      }
      if (i === 260) {
        width = 0.15 + 0.43 * a
        rise = 0.25 + 0.68 * b
      }
      if (i === 262) {
        start.y = -1.04 + floor(j / 7) * (0.29 + 0.27 * a)
        width = 1.14 - 0.87 * t
        rise = -b * 0.65
      }
      if (i === 263) {
        start.y = tip.y - 0.37
        rise = 0.43 + 0.18 * rnd()
        width = (0.4 + 0.85 * b) * (0.5 + rnd() * 0.63)
      }
      if (i === 264) {
        width = 0.13 + 0.36 * b * (1 - t)
        rise = 0.58
      }
      if (i === 266) {
        start = root
        rise = 0.72 + 0.7 * rnd()
        width = 0.21 + 1.08 * b
      }
      if (i === 267) {
        width = 0.58 + 0.51 * a
        rise = 0.15
      }
      if (i === 274) {
        width *= 0.66 + 0.7 * a
      }
      const end = start.clone().add(polar(ang, width, rise))
      if (i === 274) {
        const n = 2 + floor(16 * b)
        end.z = round(end.z * n) / n
      }
      stem(start, end, 0.048)
      const amount = [259, 267].includes(i)
        ? 4 + floor(14 * b)
        : i === 272
          ? max(2, floor(14 - 10 * a))
          : 10
      for (let k = 0; k < amount; k++) {
        const p = start.clone().lerp(end, 0.32 + 0.68 * rnd()),
          d = polar(k * 2.4, 0.44, rnd() - 0.17)
        const q = p.clone().addScaledVector(d, 0.53)
        if (i === 267) {
          q.y = min(0.99, q.y)
          q.x = max(-0.79, min(0.79, q.x))
          q.z = max(-0.79, min(0.79, q.z))
        }
        stem(p, q, 0.013)
        foliage(
          q,
          d,
          i === 272 ? 0.12 + 0.28 * b * a : i === 262 ? 0.16 : 0.21,
          blend(C, leaf, 0.29 + 0.65 * rnd()),
        )
        if (i === 261 && rnd() < b)
          for (let s = 0; s < 5; s++) {
            const dir = polar((s * tau) / 5, 1, 0.37)
            foliage(q.clone().addScaledVector(dir, 0.036 + 0.054 * a), dir, 0.037 + 0.052 * a, D)
          }
      }
    }
    return finish()
  },
)
