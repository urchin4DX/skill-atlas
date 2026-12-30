import * as T from 'three'
import { MarchingCubes } from 'three/addons/objects/MarchingCubes.js'
import { lesson, vec, tau } from '../workshop'
import { deform, paint, blend, surface, texture } from '../fields'
const { PI, sin, cos, floor, abs, atan2, sqrt, hypot: H, min, max, round, exp } = Math
const signPow = (x, n) => Math.sign(x) * abs(x) ** n
const fract = (x) => x - floor(x),
  sat = (x) => max(0, min(1, x))
const hash = (x, y) => fract(5437.16 * sin(13.82 * x + 75.79 * y))
function noise(x, y, grad = false) {
  const u = fract(x),
    v = fract(y),
    s = u * u * (3 - 2 * u),
    t = v * v * (3 - 2 * v)
  const h = (a, b) => {
    const f = hash(floor(x) + a, floor(y) + b)
    return grad ? 0.5 + (u - a) * cos(f * tau) + (v - b) * sin(f * tau) : f
  }
  return (1 - t) * ((1 - s) * h(0, 0) + s * h(1, 0)) + t * ((1 - s) * h(0, 1) + s * h(1, 1))
}
function volume({ i, a, b, low, G, add, v, C, line, D }) {
  const size = low ? 30 : 46
  const field = add(
    new MarchingCubes(
      size,
      new T.MeshStandardMaterial({ color: C, side: T.DoubleSide, roughness: 0.31, wireframe: v.wire }),
      false,
      false,
      low ? 17000 : 49000,
    ),
  )
  field.isolation = 0
  field.scale.setScalar(2.1)
  const n = 2 + floor(6 * a),
    angle = PI * a,
    cs = cos(angle),
    sn = sin(angle)
  const smooth = (u, v, k) => min(u, v) - max(k - abs(u - v), 0) ** 2 / (4 * k)
  const f = (x, y, z) => {
    const R = sqrt(x * x + y * y + z * z),
      r = sqrt(x * x + y * y),
      X = abs(x),
      Y = abs(y),
      Z = abs(z),
      u = R - 0.61,
      blade = sqrt((x - 0.6) ** 2 + y * y + z * z) - 0.46
    const d = 0.16 + 0.22 * b,
      d1 = sqrt((x - d) ** 2 + y * y + z * z) - 0.45,
      d2 = sqrt((x + d) ** 2 + y * y + z * z) - 0.45
    switch (i) {
      case 74: {
        const m = abs(X - 0.28 - 0.34 * a),
          p = abs(Y - 0.53),
          q = abs(Z - 0.48)
        return (
          min(max(m, p, Z - 0.48), max(p, q, X - 0.28 - 0.34 * a), max(q, m, Y - 0.53)) -
          0.044 -
          0.081 * b
        )
      }
      case 75:
        return H(H(x, max(0, Y - a * 0.32)) - 0.34, z) - 0.059 - 0.128 * b
      case 76:
        return max(H(r - 0.52, z) - 0.06 - 0.17 * b, abs(atan2(y, x)) - (0.55 + a * 2.59))
      case 77: {
        const k = 0.24 + 0.41 * b
        return H(x, z, max(0, Y - k)) - (0.26 + ((0.5 - a) * 0.23 * y) / k)
      }
      case 78:
        return max(abs(u) - 0.032 - 0.08 * b, y + 0.37 - 0.72 * a)
      case 79:
        return max(u, 0.24 + 0.4 * a - H(x - 0.17 - 0.65 * b, y, z - 0.21))
      case 80: {
        const k = 5 + 8 * a
        return max(
          R - 0.72,
          abs(sin(x * k) * cos(y * k) + sin(y * k) * cos(z * k) + sin(z * k) * cos(x * k)) -
            0.15 -
            0.38 * b,
        )
      }
      case 81: {
        let h = 3
        for (let j = 0; j <= 24; j++) {
          const t = j / 12 - 1
          h = min(h, (x - t * 0.61) ** 2 + (y + 0.32 - (1 - t * t) * a) ** 2 + (z - 0.26 * t) ** 2)
        }
        return sqrt(h) - 0.046 - 0.11 * b
      }
      case 82:
        return H(X - 0.08 - 0.38 * a, y, z) - 0.22 - 0.19 * b
      case 83:
        return max(
          H(x + 0.3 - 0.28 * b, y, z) - 0.51,
          max(abs(x * cs + y * sn) - 0.28, abs(x * sn - y * cs) - 0.58, Z - 0.42),
        )
      case 84:
        return max(u, 0.18 + 0.28 * b - H(x - a + 0.5, y))
      case 85:
        return smooth(
          H(X - 0.22 - 0.23 * b, y, z) - 0.37,
          H(X + 0.22 + 0.23 * b, y, z) - 0.37,
          0.04 + 0.68 * a,
        )
      case 86:
        return -smooth(-u, H(x - 0.52, y, z - 0.31) - 0.2 - 0.35 * a, 0.03 + 0.35 * b)
      case 87:
        return min(d1, d2, (d1 + d2 - 0.07 - a * 0.4) * 0.707)
      case 88: {
        const step = (0.23 + 0.35 * b) / n
        return min(d1, d2, max(d1, d2) - max(0, n - floor(abs(d1 - d2) / step)) * step)
      }
      case 89:
        return max(u, min(0.03 + 0.18 * a - abs(u), 0.055 - abs(y - b * 0.74 + 0.37)))
      case 90:
        return abs(u) - 0.032 - 0.135 * a
      case 91:
        return H(max(0, X - 0.43 * a), y, z) - 0.31
      case 92: {
        const m = 1 + floor(b * 3),
          s = 0.105 + (0.48 * a) / m
        return H(x - s * T.MathUtils.clamp(round(x / s), -m, m), y, z) - min(0.15, 0.43 * s)
      }
      case 93: {
        const h = 0.29 + 0.27 * a,
          k = round(x / h),
          q = (x - h * k) * (-1) ** k
        return max(X - 0.72, abs(q + 0.14 * b * y) - 0.071, abs(y - 0.15 * q) - 0.46, Z - 0.11)
      }
      case 94: {
        const k = n + 2,
          t = atan2(y, x) - (tau / k) * round((atan2(y, x) * k) / tau)
        return H(r * cos(t) - 0.31 - 0.31 * b, r * sin(t), z) - 0.131
      }
      case 95: {
        const t = y * 7 * a
        return max(abs(x * cos(t) + z * sin(t)) - 0.41, abs(x * sin(t) - z * cos(t)) - 0.18, Y - 0.65)
      }
      case 96:
        return (
          H(
            y - (x * x - 0.18) * a * 1.7 * cos(tau * b),
            z - (x * x - 0.18) * a * 1.7 * sin(tau * b),
            max(0, X - 0.61),
          ) - 0.135
        )
      case 97: {
        const m = 3 + floor(14 * b),
          s = 5 + floor(15 * a),
          h = floor(z * m)
        const layer = (k) => H(H(round(x * s) / s, round(y * s) / s) - 0.43, k / m) - 0.21
        return layer(h) * (1 - fract(z * m)) + layer(h + 1) * fract(z * m)
      }
      case 98: {
        // Signed solid angle contribution of four oriented faces.
        const P = [
          [0.66, 0.66, 0.66],
          [0.66, -0.66, -0.66],
          [-0.66, 0.66, -0.66],
          [-0.66, -0.66, 0.66],
        ].map(([u, v, w]) => vec(u - x, v - y, w - z))
        let sum = 0
        for (let k = 0; k < 4; k++) {
          const [A, B, F] = P.filter((_, j) => j !== k)
          const p = A.length(),
            q = B.length(),
            r = F.length()
          sum +=
            (-1) ** k *
            (k === 0 ? cos(a * PI) : 1) *
            atan2(
              A.dot(vec().crossVectors(B, F)),
              p * q * r + A.dot(B) * r + A.dot(F) * q + B.dot(F) * p,
            )
        }
        return 0.12 + 0.76 * b - abs(sum) / tau
      }
      case 100:
        return smooth(
          H(X - 0.13 - 0.28 * a + 0.12 * y, y * 0.7, z) - 0.37,
          H(X + 0.13 + 0.28 * a - 0.12 * y, y * 0.7, z) - 0.37,
          0.04 + 0.61 * b,
        )
    }
  }
  let k = 0
  for (let z = 0; z < size; z++)
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const d = f((2 * x) / size - 1, (2 * y) / size - 1, (2 * z) / size - 1)
        field.field[k++] = -max(G ? z / size - 0.5 : -10, d)
      }
  field.update()
  if (G)
    line(
      [
        [-1.62, -1.62, 0],
        [1.62, -1.62, 0],
        [1.62, 1.62, 0],
        [-1.62, 1.62, 0],
        [-1.62, -1.62, 0],
      ],
      D,
    )
  return size + '³ · ' + field.count / 3 + ' 面'
}
export default lesson((ctx) => {
  const { i, a, b, c, low, v, C, D, G, layer, mesh, box, ball, dots, edges, line, sample, tube, add } =
    ctx
  const n = 3 + floor(a * 10),
    r = 0.45 + 0.82 * b,
    theta = tau * a,
    w = 0xffffff
  if (i >= 74 && i <= 100) return volume(ctx)
  const mat = (props) =>
    new T.MeshStandardMaterial({ side: T.DoubleSide, wireframe: v.wire, color: C, ...props })
  const show = (g, m = C) => {
    const o = mesh(g, m)
    if (G) edges(o, 0, D)
    return o
  }
  const sweep = (fn, x = 56, y = 36) => show(surface((u, t) => fn(u * tau, t * 2 - 1), x, y))
  const radial = (u, r, y) => vec(r * cos(u), y, r * sin(u))
  if (i === 30 || i === 34 || i === 35) {
    sweep(
      (u, t) => {
        const s = i === 34 ? 0.64 + 0.18 * cos(u * n) : i === 30 ? 0.83 + a * 0.32 * cos(5 * t) : r
        return radial(u, s, 1.27 * t).add(vec(i === 34 ? t * b : 0, i === 35 ? a * 0.61 * cos(u) : 0, 0))
      },
      84,
      28,
    )
    if (G || i === 30)
      for (let t = -1; t <= 1.01; t += 0.13 + 0.48 * b)
        line(sample(48, (x) => radial(x * tau, 0.84 + a * 0.32 * cos(5 * t), 1.27 * t)))
    return
  }
  if (i === 31) {
    const p = (x) => signPow(x, 0.13 + 0.85 * a)
    sweep((u, t) =>
      vec(
        p(cos(u)) * p(cos((t * PI) / 2)),
        p(sin((t * PI) / 2)) * (0.61 + b),
        p(sin(u)) * p(cos((t * PI) / 2)),
      ),
    )
    return
  }
  if ([32, 36, 68].includes(i)) {
    show(
      surface(
        (x, y) => {
          const t = x * 2 - 1,
            s = y * 2 - 1
          if (i === 36)
            return vec(
              1.61 * t,
              1.18 * s,
              (0.1 + 0.86 * a) * Math.pow(max(0, (1 - t * t) * (1 - s * s)), 0.12 + b),
            )
          const f =
            i === 32
              ? 0.46 * (1 - (0.89 - 0.85 * b) * x)
              : 0.51 * (1 - 0.29 * cos((4 + floor(c * 15)) * x * tau) * y * y)
          return vec(
            3.22 * x - 1.61,
            s * f + 0.65 * x * x,
            i === 32 ? s * a * x : 0.53 * a * cos(PI * t) + b * 0.29 * (1 - s * s),
          )
        },
        88,
        24,
      ),
    ).rotation.x = -0.59
    return
  }
  if (i === 33) {
    const g = new T.SphereGeometry(1.3, 56, 32, theta, 0.8 + 4.88 * b)
    show(g)
    if (G) edges(mesh(new T.SphereGeometry(1.12, 18, 12), mat({ color: D, wireframe: true })))
    return
  }
  if (i === 56) {
    const pts = sample(180, () => vec()),
      curves = []
    for (let j = 0; j < 6; j++) curves.push(line(pts, blend(C, D, j / 5)))
    return ({ t }) =>
      curves.forEach((o, j) => {
        const p = o.geometry.attributes.position,
          f = b * tau + (j * tau) / 6
        for (let k = 0; k < p.count; k++) {
          const u = (k * tau) / (p.count - 1),
            x = cos((n - 1) * u + f),
            y = sin((n - 1) * u + f),
            z = cos(-3 * u + f),
            q = sin(-3 * u + f),
            h = 0.58 * sin(5 * u + 0.47 * sin(f)) + 0.35 * sin(f)
          p.setXYZ(
            k,
            x * cos(t) + z * sin(t) + 0.32 * c * h,
            y * cos(0.7 * t) - q * sin(0.7 * t) + 0.31 * h,
            (z * cos(t) - x * sin(t)) * 0.7 + h * c,
          )
        }
        p.needsUpdate = true
        o.frustumCulled = false
        o.visible = !G || j === 0
      })
  }
  if (i === 57) {
    const curve = new T.CatmullRomCurve3(
      sample(159, (t) => radial(t * tau, 1.1, 0.49 * sin(t * 3 * tau))),
      true,
    )
    const frames = curve.computeFrenetFrames(160, true)
    show(
      surface(
        (x, y) => {
          const k = round(x * 160),
            u = y * tau + x * (1 - b) * 2.35
          return curve
            .getPointAt(x)
            .addScaledVector(frames.normals[k], 0.245 * cos(u))
            .addScaledVector(frames.binormals[k], 0.245 * sin(u))
        },
        160,
        n,
      ),
    )
    return
  }
  if (i === 60) {
    show(
      surface(
        (x, y) => {
          const u = x * tau,
            t = y * tau,
            d = (0.18 + 0.31 * a) * (1 - cos(u) / 2)
          // Three.js ParametricFunctions.klein, rotated and with adjustable section and path
          return vec(
            0.51 * cos(u) * (1 + (0.55 + 0.69 * b) * sin(u)) + d * cos(t) * (x < 0.5 ? cos(u) : -1),
            -1.32 * sin(u) - (x < 0.5 ? d * sin(u) * cos(t) : 0),
            -d * sin(t),
          )
        },
        132,
        22,
      ),
    )
    return
  }
  const mob = (u, t) => radial(u, 1.06 + t * cos(u / 2), t * sin(u / 2))
  if (i === 61 || i === 427) {
    const o = sweep((u, t) => mob(u, t * (i === 61 ? 0.08 + 0.53 * a : 0.39)), 112, 12)
    o.rotation.x = 0.42
    if (i === 61) {
      o.scale.x = o.scale.z = 0.64 + 0.57 * b
      return
    }
    const arrow = add(new T.ArrowHelper(vec(0, 1, 0), vec(), 0.59, D))
    o.add(arrow)
    return ({ t }) => {
      const u = t * (0.2 + a * 1.57)
      arrow.position.copy(mob(u, 0))
      arrow.setDirection(
        mob(u, 1)
          .sub(mob(u, 0))
          .applyAxisAngle(vec(-sin(u), 0, cos(u)), b * PI),
      )
    }
  }
  if (i === 62) {
    for (let j = 0; j < 1 + floor(3 * a); j++) {
      const s = 1.12 / 3 ** j
      for (const k of [0, 1]) {
        const g = k ? new T.OctahedronGeometry(s) : new T.BoxGeometry(2 * s, 2 * s, 2 * s)
        const e = new T.EdgesGeometry(g).attributes.position
        for (let h = 0; h < e.count; h += 2)
          tube(
            [vec().fromBufferAttribute(e, h), vec().fromBufferAttribute(e, h + 1)],
            s * (0.009 + 0.052 * b),
            k ? D : C,
          ).position.y = G ? (k - 0.5) * 1.2 : 0
      }
    }
    layer.rotation.set(0.47, 0.57, 0)
    return
  }
  if (i === 63 || i === 64) {
    for (const k of [-1, 1]) {
      const g = new T.TetrahedronGeometry(0.93 + a * 0.93).scale(k, k, k)
      const o = mesh(
        g,
        mat({ color: k === 1 ? C : D, transparent: true, opacity: i === 63 ? 0.08 : 0.86 }),
      )
      const p = new T.EdgesGeometry(g).attributes.position
      for (let j = 0; j < p.count; j += 2) {
        const u = vec().fromBufferAttribute(p, j),
          v = vec().fromBufferAttribute(p, j + 1)
        tube([u, v], 0.012 + (i === 64 ? 0.08 * b : 0), k === 1 ? C : D)
        if (i === 63) ball(0.04 + 0.12 * b, w, ...u.lerp(v, 0.5).toArray())
      }
      if (G) o.material.wireframe = true
    }
    layer.rotation.set(0.2, 0.45, 0)
    return
  }
  if (i === 65) {
    for (let j = 0; j < 4; j++) {
      const s = 1 - a * j * 0.08,
        z = (0.03 + b * 0.07 + (G ? 0.23 : 0)) * j
      const m = j % 2 ? D : C
      mesh(new T.RingGeometry(0.32, 0.7 * s, 12), m, -1, 0, z)
      box(2.19, 0.48 * s, 0.08, m, 0.65, 0, z)
      for (let k = 0; k < 3; k++)
        box(0.28 * s, 0.61 * s, 0.08, m, 0.63 + 0.45 * k, -0.21 - 0.08 * (k % 2), z)
    }
    return
  }
  if (i === 67) {
    sweep((u, t) => radial(u, sqrt(max(0, 1 - t * t)) * (1 - t * b * 0.38), t * (0.9 + 0.85 * a)))
    return
  }
  if (i === 70) {
    for (let j = 0; j < n; j++)
      line(
        sample(190, (t) => {
          const u = t * tau,
            R = 0.88 + 0.71 * cos(u)
          return vec(
            R * cos(u * 0.5 + (j * tau) / n),
            R * sin(u * 0.5 + (j * tau) / n),
            0.26 * sin((1 + floor(b * 8)) * u),
          )
        }),
        j % 2 ? D : C,
      )
    if (G) dots(sample(n, (t) => vec(1.59 * cos(t * tau), 1.59 * sin(t * tau), 0)))
    return
  }
  if (i === 71 || i === 101) {
    for (let j = 0; j < 6; j++) {
      const count = i === 71 ? 5 + floor(16 * b) + j : n
      for (let k = 0; k < count; k++) {
        const t = (k * tau) / count + (i === 101 ? b * j : 0),
          p = radial(t, i === 71 ? 0.58 + 0.145 * j : 1, (j - 2.5) * (i === 71 ? 0.13 + 0.31 * a : 0.45))
        const o = i === 71 ? box(0.21, 0.2 + 0.21 * a, 0.22, j % 2 ? D : C) : ball(0.18, j % 2 ? D : C)
        o.position.copy(p)
        o.rotation.y = -t
      }
    }
    if (G) add(new T.AxesHelper(2))
    layer.rotation.x = 0.42
    return
  }
  if (i === 102) {
    for (let j = 0; j < 6 + floor(b * 32); j++)
      tube(
        sample(22, (t) => radial(5 * t + j * 2.4, 0.1 + 0.76 * fract(j * 0.618), t * 3 - 1.5)),
        0.014 + 0.076 * a,
        j % 3 ? C : D,
      )
    if (G)
      line(
        [
          [0, -1.7, 0],
          [0, 1.7, 0],
        ],
        w,
      )
    return
  }

  if ([136, 137, 138, 185, 186, 254, 255].includes(i)) {
    const h = (x) =>
      i === 185 || i === 186
        ? 0.86 * exp(-((x + 0.38) ** 2) * 12) - 0.41
        : i === 137
          ? 0.23 + 0.38 * a * cos(4 * x)
          : i === 254 || i === 255
            ? 0.31 * cos(3 * x) + 0.16 * sin(7 * x)
            : 0.35 * cos(6 * x) + 0.05
    const isView = [136, 137, 254].includes(i)
    const steps = i === 136 ? 5 + floor(65 * a) : i === 254 ? floor(65 - 54 * a) : 7 + floor(62 * b)
    const slope =
      i === 137
        ? 0.12 + 1.46 * b
        : i === 136
          ? 0.1 + 1.68 * b
          : i === 254
            ? 0.15 + 1.22 * b
            : 0.03 + a * 1.35
    const color = (x) => {
      let nearest = 1
      for (let k = 1; k <= steps; k++) {
        const t = (k * 2.6) / steps
        if (x - t < -1.75) break
        const gap = h(x) + slope * t - h(x - t)
        if (i === 186)
          nearest = min(
            nearest,
            1 - Math.max(h(x - t) - h(x), h(x + t) - h(x)) * b * 2 * Math.exp(-t / (0.02 + a)),
          )
        else if (i === 185) nearest = min(nearest, gap / (0.01 + t * a))
        else if (gap < 0) return 0.13
      }
      return sat(nearest)
    }
    const g = surface((t, u) => vec(t * 3.5 - 1.75, h(t * 3.5 - 1.75), u * 1.86 - 0.93), 100, 12)
    show(
      paint(g, (x) => blend(0x232942, C, color(x))),
      mat({ vertexColors: true, color: w }),
    )
    for (let j = 0; j < 7; j++) {
      const y = 0.24 + j * 0.173,
        ps = []
      for (let k = 0; k <= steps; k++) {
        const x = -1.75 + (k * 3.5) / steps
        ps.push(vec(x, y - (x + 1.75) * slope, 0.74))
        if (ps.at(-1).y < h(x)) break
      }
      if (isView || i === 185 || i === 138 || G) {
        line(ps, D)
        ball(0.042, w, ...ps.at(-1).toArray())
        if (G) dots(ps, 0.037, D)
      }
    }
    layer.rotation.x = 0.44
    return steps + ' 標本 · ' + (isView ? '視線' : '遮蔽')
  }
  if (i >= 193 && i <= 210) {
    if (i === 200) {
      const s = new T.Shape()
      for (let j = 0; j <= 2 * n; j++) {
        const t = (j * PI) / n,
          R = j % 2 ? 0.59 : 1.34
        s[j ? 'lineTo' : 'moveTo'](R * cos(t), R * sin(t))
      }
      show(
        new T.ExtrudeGeometry(s, {
          depth: 0.05 + 1.54 * b,
          bevelSize: 0.05,
          bevelThickness: 0.04,
        }).center(),
      ).rotation.y = 0.45
      return
    }
    if (i === 203) {
      const g = new T.PlaneGeometry(2.5, 2.5)
      deform(g, (p) => (p.x *= 1 + p.y * (a - 0.5)))
      const o = show(g, mat({ transparent: true, opacity: 0.28 }))
      edges(o, 1, w)
      line(
        sample(90, (t) => [
          (0.35 + b * 0.7) * cos(t * tau) * (1 + 0.75 * sin(t * tau) * (a - 0.5)),
          0.75 * sin(t * tau),
          0.01,
        ]),
      )
      layer.rotation.y = a * 1.28
      return
    }
    const f = (x, y) => {
      const k = 3 + floor(15 * a),
        X = x * k,
        Y = y * k,
        dx = fract(X) - 0.5,
        dy = fract(Y) - 0.5,
        r = H(x, y),
        t = atan2(y, x)
      switch (i) {
        case 193:
          return (floor(X) + floor(y * (2 + floor(b * 16)))) & 1
        case 194:
          return Number(max(abs(dx), abs(dy)) > 0.49 - 0.22 * b)
        case 195:
          return Number(fract(X) < 0.05 + 0.9 * b)
        case 196: {
          const dist = (u, v) => {
            const p = abs(fract(u) - 0.5),
              q = abs(fract(v / 1.732) - 0.5) * 1.732
            return max(p, 0.5 * p + 0.866 * q)
          }
          return Number(min(dist(X, Y), dist(X + 0.5, Y + 0.866)) > 0.49 - 0.17 * b)
        }
        case 197: {
          const s = hash(floor(X), floor(Y)) > b ? -1 : 1
          return Number(abs(min(H(dx + 0.5, dy + 0.5 * s), H(dx - 0.5, dy - 0.5 * s)) - 0.5) < 0.08)
        }
        case 201:
          return (
            0.5 +
            0.5 *
              sin(
                k *
                  12 *
                  abs(H(round(x * k * 2) / (k * 2), round(y * k * 2) / (k * 2)) - 0.48) *
                  (0.13 + b),
              )
          )
        case 202:
          return Number(
            H(fract(x * (4 + floor(b * 9))) - 0.5, fract(y * (4 + floor(b * 9))) - 0.5) <
              0.06 + 0.38 * a,
          )
        case 204:
          return 0.5 + 0.5 * cos(18 * r + 5 * cos(k * (t + tau * b)))
        case 205:
          return 0.5 + 0.5 * ((1 - b) * cos(k * t + 9 * r) + b * cos((k + 3) * t - 9 * r))
        case 206:
          return 0.5 + 0.5 * sin(x * 16 + tau * a)
        case 207:
          return 0.5 + 0.5 * sin(32 * r + b * 8 * cos(k * t))
        case 208: {
          const p = r < 0.09 + 0.78 * a ? 62 : 8 + 32 * b
          return 0.5 + 0.5 * cos((round(r * p) * 39) / p)
        }
        case 209:
          return Number(fract(y * (6 + 34 * b) + a * noise(11 * x, 11 * y)) < 0.2)
        case 210:
          return Number(abs(sin((3 + b * 22) * r + cos(t * (3 + floor(c * 14))))) < 0.04 + 0.75 * a)
      }
    }
    const tex = texture(low ? 128 : 320, (x, y) => {
      const k = f(2 * x - 1, 2 * y - 1)
      return i === 206 ? new T.Color().setHSL(k, 0.83, 0.53) : blend(C, D, k)
    })
    const o = show(
      i === 202 ? new T.SphereGeometry(1.36, 56, 36) : new T.PlaneGeometry(3.37, 3.37, 10, 10),
      mat({ map: tex, color: w }),
    )
    if (i === 206)
      return ({ t }) => {
        tex.offset.x = t * b * 0.28
      }
    return
  }
  if (i >= 232 && i <= 256) {
    function height(x, y) {
      const u = x * (2 + 7 * a),
        v = y * (2 + 7 * a)
      if (i === 232) return noise(u + b * 3, v)
      if (i === 233)
        return noise(u * cos(b * tau) - v * sin(b * tau), u * sin(b * tau) + v * cos(b * tau), true)
      if (i === 234) {
        const X = u + v * 0.55,
          Y = v * 0.85,
          p = fract(X),
          q = fract(Y),
          h = (j, k) => hash(floor(X) + j, floor(Y) + k)
        return (
          b *
          (p + q < 1
            ? h(0, 0) * (1 - p - q) + p * h(1, 0) + q * h(0, 1)
            : h(1, 1) * (p + q - 1) + (1 - p) * h(0, 1) + (1 - q) * h(1, 0))
        )
      }
      if ([235, 236, 238].includes(i)) {
        let sum = 0,
          k = 1
        for (let j = 0; j < 1 + floor((i === 235 ? a : b) * 6); j++) {
          const s = (i === 235 ? 2 : 1 + 3 * a) * 2 ** j
          const h = noise(x * s, y * s, true)
          sum += k * (i === 236 ? 1 - abs(2 * h - 1) : h - 0.5)
          k *= i === 235 ? b * 0.8 : i === 238 ? 0.7 / (1 + abs(h - 0.5) * 8) : 0.5
        }
        return (i === 236 ? 0 : 0.5) + sum * 0.52
      }
      if (i === 237) return b * abs(2 * noise(u, v, true) - 1)
      if (i === 239)
        return noise(x * 4 + a * 3 * noise(x * 5 * b, y * 5), y * 4 + a * 3 * noise(y * 5 * b, x * 5))
      if (i === 240) return noise(3 * x + b, 3 * y + a, true)
      if (i >= 241 && i <= 243) {
        const X = i === 241 ? u : x * (2 + 8 * b),
          Y = i === 241 ? v : y * (2 + 8 * b)
        let h = 9,
          q = 10
        for (let l = -1; l <= 1; l++)
          for (let j = -1; j <= 1; j++) {
            const px = floor(X) + l,
              py = floor(Y) + j,
              m = i === 241 ? b : 0.9
            const d = H(
              px + 0.5 + (hash(px, py) - 0.5) * m - X,
              py + 0.5 + (hash(py + 1, px) - 0.5) * m - Y,
            )
            q = min(q, max(h, d))
            h = min(h, d)
          }
        return i === 241
          ? h
          : i === 242
            ? Number(q - h > 0.03 + 0.34 * a) * 0.52
            : h - max(0, a - q + h) ** 2 / (4 * a + 0.01)
      }
      return (noise(x * 2, y * 2) + 0.3 * noise(x * 7, y * 7)) * (i === 253 ? b : 1)
    }
    const l = i === 253 ? 4 + floor(45 * a) : low ? 42 : 82
    const g = surface(
      (u, v) => vec(3.24 * u - 1.62, 3.24 * v - 1.62, height(u - 0.5, v - 0.5) - 0.5),
      l,
      l,
    )
    const normal = g.attributes.normal
    show(
      paint(g, (x, y, z, k) =>
        blend(C, D, i === 256 ? Number(z > a - 0.43 || normal.getZ(k) < b) : z + 0.5),
      ),
      mat({ vertexColors: true, color: w, flatShading: i === 253 }),
    ).rotation.x = -0.58
    if (i === 240)
      for (let x = -0.44; x < 0.49; x += 0.135)
        for (let y = -0.44; y < 0.49; y += 0.135) {
          const dir = vec(
            height(x, y + 0.01) - height(x, y - 0.01),
            height(x - 0.01, y) - height(x + 0.01, y),
            0,
          ).normalize()
          const o = add(
            new T.ArrowHelper(dir, vec(), 0.32, D),
            ...vec(3.24 * x, 3.24 * y, 0.65)
              .applyAxisAngle(vec(1, 0, 0), -0.58)
              .toArray(),
          )
          o.setDirection(dir.applyAxisAngle(vec(1, 0, 0), -0.58))
        }
    return
  }
  if (i === 426) {
    const path = new T.CatmullRomCurve3(
      sample(44, (t) => vec(3.22 * t - 1.61, 0.71 * sin(t * (3 + 8 * b)), 0.52 * cos(t * 6))),
    )
    tube(path.points, 0.079, C)
    const walker = ball(0.17, D)
    if (G) dots(path.getSpacedPoints(18), 0.1, w)
    return ({ t }) => {
      walker.position.copy(path.getPointAt((t * (0.08 + 0.37 * a)) % 1))
    }
  }
  if (i === 428 || i === 429) {
    const span = i === 429 ? 1 : 1 + floor(2 * a),
      s = i === 429 ? 1.3 : 0.51 + 0.4 * b
    for (let x = -span; x <= span; x++)
      for (let y = i === 429 ? 0 : -span; y <= (i === 429 ? 0 : span); y++) {
        const p = add(new T.Group(), x * s, y * s)
        const m = mesh(new T.ConeGeometry(0.21 * s, 0.61 * s, 5), x === 0 && y === 0 ? D : C)
        p.add(m)
        m.rotation.z = 0.49
        m.position.x = 0.09 * s
        p.scale.set(
          x % 2 && !(i === 429 && a > 0.5) ? -1 : 1,
          y % 2 || (i === 429 && a > 0.5 && x) ? -1 : 1,
          1,
        )
        if (G || i === 429) p.add(new T.AxesHelper(0.45 * s))
        if (i === 429) p.rotation.y = b * PI * p.scale.x
      }
    if (i === 428) layer.scale.setScalar(3.7 / ((2 * span + 1) * s) + 0.17 * (b - 0.5))
    return
  }
  if (i === 430 || i === 431) {
    const h = 0.47 + 1.46 * a,
      rad = 0.12 + 0.46 * b,
      ring = 0.48 + 0.96 * b
    const actor = mesh(new T.CapsuleGeometry(i === 431 ? 0.28 : rad, i === 431 ? 0.87 : h, 8, 24), C)
    const door = mesh(new T.TorusGeometry(i === 431 ? ring : 0.99, 0.062, 12, i === 431 ? n : 36), D)
    if (G) edges(actor)
    const fits = i === 431 ? 0.716 + 0.42 * c < ring * cos(PI / n) - 0.062 : h / 2 + rad < 0.93
    if (i === 431) {
      actor.position.z = fits ? -0.4 : 0.44
      door.rotation.z = 0.45
      return fits ? '通過可能' : '余白不足'
    }
    layer.rotation.y = 0.62
    return ({ t }) => {
      const z = 1.44 * cos((0.35 + c) * t)
      actor.position.z = fits ? z : max(rad, z)
      return fits ? '通過可能' : '接触で停止'
    }
  }
  if (i === 432) {
    const x = 1.81 * a - 0.75,
      near = 0.15 + b * 1.41
    box(0.07, 2.7, 1.6, C, x, 0, 0)
    box(0.06, 1.62, 1.03, D, near - 1, 0, 0)
    for (const s of [-1, 1])
      line(
        [
          [-1, 0, 0],
          [near - 1, 0.81 * s, 0],
          [1.55, 1.42 * s, 0],
        ],
        D,
      )
    ball(0.14, w, -1, 0, 0)
    layer.rotation.y = 0.57
    return x < near - 1 ? '壁が手前で欠ける' : '壁は描画範囲内'
  }
  throw Error('missing W4 ' + i)
})
