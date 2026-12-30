import * as T from 'three'
import { lesson, vec, tau } from '../workshop'
import { screen } from '../screen'
import { surface, deform, random, blend } from '../fields'
const { PI, cos, sin, exp, abs, min, max, hypot: H, floor, pow, sqrt } = Math
// Advect heat and velocity, then project the velocity away from local divergence.
function flame({ i, a, b, c, low, mesh, layer, G }) {
  const n = low ? 42 : i === 362 ? 44 + floor(c * 46) : 72
  const grid = () => new Float32Array(n * n)
  let u = grid(),
    v = grid(),
    h = grid(),
    U = grid(),
    V = grid(),
    H = grid(),
    p = grid(),
    q = grid(),
    d = grid()
  const pixels = new Uint8Array(n * n * 4),
    tex = new T.DataTexture(pixels, n, n)
  tex.magFilter = G ? T.NearestFilter : T.LinearFilter
  const image = mesh(
    new T.PlaneGeometry(3.15, 3.53),
    new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }),
  )
  const blocked = (x, y) =>
    i === 363 && ((x / n - 0.5) / (0.07 + 0.21 * a)) ** 2 + ((y / n - 0.43) / (0.16 - 0.09 * a)) ** 2 < 1
  function step(t) {
    for (let y = 1; y < n - 1; y++)
      for (let x = 1; x < n - 1; x++) {
        const k = y * n + x
        const X = max(0.01, min(n - 1.01, x - u[k])),
          Y = max(0.01, min(n - 1.01, y - v[k])),
          rx = floor(X),
          ry = floor(Y),
          j = ry * n + rx,
          fx = X - rx,
          fy = Y - ry
        const get = (f) =>
          (1 - fy) * ((1 - fx) * f[j] + fx * f[j + 1]) + fy * ((1 - fx) * f[j + n] + fx * f[j + n + 1])
        const inside = blocked(x, y)
        H[k] = inside
          ? 0
          : y < 4
            ? exp(-(((x / n - 0.5 + 0.033 * sin(t * 9)) * 6) ** 2)) * (0.84 + 0.16 * sin(x * 3 + t * 9))
            : get(h) * (i === 363 ? 0.978 : 0.994 - 0.05 * b)
        U[k] = inside ? 0 : get(u) * 0.976 + 0.079 * sin(t * 4 + y * 0.32) * H[k]
        V[k] = inside ? 0 : get(v) * 0.953 + (0.045 + 0.32 * (i === 363 ? b : a)) * H[k]
      }
    for (let j = n + 1; j < n * n - n - 1; j++) d[j] = (U[j + 1] - U[j - 1] + V[j + n] - V[j - n]) * 0.5
    for (let it = 0; it < (low ? 3 : 7); it++) {
      for (let y = 1; y < n - 1; y++)
        for (let x = 1; x < n - 1; x++) {
          const k = y * n + x
          q[k] = 0.25 * (p[k + 1] + p[k - 1] + p[k + n] + p[k - n] - d[k])
        }
      ;[p, q] = [q, p]
    }
    for (let y = 1; y < n - 1; y++)
      for (let x = 1; x < n - 1; x++) {
        const k = n * y + x
        if (blocked(x, y)) {
          u[k] = v[k] = 0
          continue
        }
        u[k] = U[k] - 0.5 * (p[k + 1] - p[k - 1])
        v[k] = V[k] - 0.5 * (p[k + n] - p[k - n])
      }
    ;[h, H] = [H, h]
  }
  let tick = -1
  return ({ t }) => {
    const id = floor(t * 40)
    if (tick === -1) for (let j = 0; j < 58; j++) step(t - 1.45 + j * 0.025)
    for (let k = 0; k < min(4, id - tick); k++) step(t - k * 0.025)
    tick = id
    for (let j = 0; j < n * n; j++) {
      const f = h[j],
        x = j % n,
        y = floor(j / n),
        rock = blocked(x, y)
      pixels[j * 4] = rock ? 49 : min(255, 720 * f)
      pixels[j * 4 + 1] = rock ? 78 : min(255, 462 * f * f)
      pixels[j * 4 + 2] = rock ? 128 : G ? min(255, abs(320 * d[j])) : min(255, 220 * f ** 4)
      pixels[j * 4 + 3] = 255
    }
    tex.needsUpdate = true
    return n + '² · 圧力反復 ' + (low ? 3 : 7)
  }
}
export default lesson((ctx) => {
  const {
    i,
    a,
    b,
    c,
    low,
    C,
    D,
    v,
    G,
    layer,
    mesh,
    add,
    box,
    ball,
    dots,
    line,
    edges,
    sample,
    input,
    tube,
    scene,
    renderer,
  } = ctx
  const rnd = random(),
    white = 0xffffff,
    mat = (opts) =>
      new T.MeshStandardMaterial({ color: C, wireframe: G || v.wire, side: T.DoubleSide, ...opts })
  const polar = (t, r, y) => vec(cos(t) * r, y, sin(t) * r)
  const plane = new T.Plane(vec(0, 0, 1), 0)
  if (i === 362 || i === 363) return flame(ctx)
  if (i === 99) {
    const tex = new T.DataTexture(new Uint8Array(64 * 64 * 4), 64, 64)
    for (let y = 0; y < 64; y++)
      for (let x = 0; x < 64; x++)
        tex.image.data.set(
          [255, 255, 255, 255 * exp(-((x - 32) ** 2 + (y - 32) ** 2) / 178)],
          (y * 64 + x) * 4,
        )
    tex.needsUpdate = true
    for (let k = 0; k < 90; k++) {
      const p = polar(k * 0.42, 1.12, 0.62 * sin(k * 0.95))
      if (G) ball(0.039, D, ...p.toArray())
      else {
        const m = new T.SpriteMaterial({
          map: tex,
          color: blend(C, D, rnd()),
          opacity: 0.17 + 0.82 * b,
          depthWrite: false,
          rotation: k * 0.42,
        })
        add(new T.Sprite(m), ...p.toArray()).scale.set(0.35 + 1.61 * a, 0.66, 1)
      }
    }
    layer.rotation.x = 0.53
    return
  }
  if ((i >= 157 && i <= 159) || i === 179) {
    const live = i === 179,
      n = low ? 48 : live ? 2 ** (5 + floor(b * 3)) : 96
    const cubes = [],
      items = []
    for (let k = 0; k < (live ? 1 : 2); k++) {
      const rt = new T.WebGLCubeRenderTarget(n),
        camera = add(new T.CubeCamera(0.08, 12, rt))
      const g = new T.SphereGeometry(live ? 0.99 : i === 157 ? 0.58 + 0.44 * b : 0.81, 48, 30)
      const o = mesh(
        g,
        new T.MeshPhongMaterial({
          color: k ? D : C,
          envMap: rt.texture,
          reflectivity: 0.84,
          combine: T.AddOperation,
          specular: white,
          shininess: 68,
          transparent: !live,
          opacity: live ? 1 : 0.71,
          wireframe: G || v.wire,
        }),
      )
      o.position.x = live ? 0 : (k ? 1 : -1) * (i === 157 ? 0.59 + 0.81 * a : 0.89)
      cubes.push({ rt, camera, o, rest: g.attributes.position.array.slice() })
    }
    for (let j = 0; j < 7; j++) {
      const o = box(0.37, 0.42, 0.19, new T.MeshBasicMaterial({ color: j % 2 ? D : C }))
      items.push(o)
    }
    layer.userData.cleanup = () => cubes.forEach((x) => x.rt.dispose())
    let last = -999
    return ({ t }) => {
      items.forEach((o, j) => {
        o.position.copy(
          polar((live ? t : 0) + (j * tau) / 7, 1.88, (j % 2 ? 1 : -1) * (1.22 + 0.21 * sin(3 * j + t))),
        )
        o.rotation.z = t + j
      })
      for (let k = 0; k < cubes.length; k++) {
        const { o, rest } = cubes[k]
        if (i === 158 || i === 159) {
          if (i === 159) o.position.y = 0.64 * sin((1 + a * 3) * t + k)
          deform(o.geometry, (p, j) => {
            p.fromArray(rest, 3 * j)
            p.multiplyScalar(
              1 +
                (i === 158 ? a * 0.24 : 0.16 * exp(-b * (t % 3))) *
                  sin(6 * p.y + p.x * 4 + (t * 4) / (0.31 + b)),
            )
          })
        }
      }
      if (!live || t < last || t - last > 0.04 + 0.94 * a) {
        for (const { camera, o } of cubes) {
          camera.position.copy(o.position)
          o.visible = false
          try {
            camera.update(renderer, scene)
          } finally {
            o.visible = true
          }
        }
        last = t
      }
      return n + '² × 6方向'
    }
  }
  if (i === 160) {
    const wings = []
    for (const s of [-1, 1]) {
      const pivot = add(new T.Group())
      wings.push(pivot)
      for (const k of [-1, 1]) {
        const o = mesh(
          new T.IcosahedronGeometry(1, 2),
          mat({ roughness: 0.02 + b * 0.65, color: k > 0 ? C : D, flatShading: true, metalness: 0.4 }),
        )
        pivot.add(o)
        o.position.set(0.79 * s, k * 0.55, 0)
        o.scale.set(k > 0 ? 0.93 : 0.66, 0.53, 0.092)
        o.rotation.z = s * k * 0.49
      }
      for (let h = 0; h < 9; h++) {
        const p = ball(
          0.049,
          D,
          s * (0.72 + 0.51 * cos((tau * h) / 9)),
          0.61 + 0.36 * sin((tau * h) / 9),
          0.1,
        )
        pivot.add(p)
        p.material.emissive.set(D)
      }
    }
    ball(0.098, D).scale.y = 8
    return ({ t }) =>
      wings.forEach((o, j) => {
        o.rotation.y = (j ? 1 : -1) * a * (0.87 + 0.81 * sin(3 * t))
        o.children
          .slice(2)
          .forEach((p, k) => (p.material.emissiveIntensity = max(0, sin(t * 5 + k)) ** 4))
      })
  }
  if (i === 161) {
    const cap = mesh(
      new T.SphereGeometry(1.12, 54, 25, 0, tau, 0, 1.63),
      mat({ transparent: true, opacity: 1 - 0.83 * b, emissive: C, emissiveIntensity: 0.62 }),
    )
    cap.position.y = 0.21
    const arms = sample(20, (_, k) =>
      tube(
        sample(20, (t) => vec(0.21 * sin(t * 8 + k), -1.71 * t, 0.15 * cos(t * 7 + k))),
        0.025,
        k % 2 ? C : D,
        ...polar((tau * k) / 21, 0.79, 0.25).toArray(),
      ),
    )
    return ({ t }) => {
      cap.scale.y = 0.68 + 0.28 * sin(t * (1 + 4 * a))
      arms.forEach((p, j) => (p.rotation.z = 0.29 * sin(t * 2 + j)))
    }
  }
  if (i === 180) {
    const n = 3 + floor(5 * a)
    box(3, 0.12, 2.6, C, 0, -1.21)
    box(0.08, 2.54, 2.61, D, -1.46)
    box(2.94, 2.42, 0.08, C, 0, 0, -1.28)
    const pts = []
    for (let j = 0; j < n ** 3; j++) {
      const x = ((j % n) / (n - 1)) * 2 - 1,
        y = ((floor(j / n) % n) / (n - 1)) * 2 - 1,
        z = (floor(j / n / n) / (n - 1)) * 2 - 1
      pts.push(vec(x * (1.34 - 0.63 * b), y, z))
    }
    const points = dots(pts, G ? 0.131 : 0.079)
    points.material.vertexColors = true
    points.geometry.setAttribute(
      'color',
      new T.Float32BufferAttribute(
        pts.flatMap((p) => blend(0x233048, D, (p.x + 1.4) / 2.8).toArray()),
        3,
      ),
    )
    layer.rotation.set(0.41, -0.48, 0)
    return n ** 3 + ' 測定点'
  }
  if (i === 297) {
    const n = low ? 32 : 22 + floor(56 * b),
      g = new T.PlaneGeometry(3.52, 3.31, n, n).rotateX(-PI / 2)
    mesh(g, mat({ roughness: 0.13, metalness: 0.32 }))
    layer.rotation.x = 0.59
    const waves = sample(4 + floor(16 * c), (_, k) => {
      const q = 1 + k * 0.51,
        dir = tau * a + 1.31 * (rnd() - 0.5)
      return [q * cos(dir), q * sin(dir), sqrt(9.81 * q), rnd() * tau, 0.19 / q]
    })
    return ({ t }) => {
      deform(g, (p) => {
        p.y = 0
        for (const [x, z, s, f, w] of waves) p.y += w * cos(x * p.x + z * p.z - s * t + f)
      })
      return n + '² · ' + waves.length + ' 波を合成'
    }
  }
  if (i === 344) {
    const n = 3 + floor((1 - a) * 31 + (1 - b) * 19)
    const g = deform(new T.IcosahedronGeometry(1, n), (p) =>
      p.setLength(1.62 + 0.13 * sin(p.x * 13) * cos(p.y * 11) * sin(19 * p.z)),
    )
    mesh(g, mat({ color: 0x699b72, flatShading: true }), 0, -1.42, 0).scale.setScalar(1.79 - a)
    return 20 * (n + 1) ** 2 + ' 三角形'
  }
  if (i === 352 || i === 353) {
    const n = i === 352 ? 64 : 10 + floor(82 * b)
    const g = surface(
      (x, y) => {
        const h = y * 3.4 - 1.7,
          r =
            i === 352 ? sqrt(0.07 + a * 0.6 + 0.53 * h * h) : 0.33 + 0.46 * pow(abs(h), 0.61 + a * 1.82)
        return polar(tau * x, r, h)
      },
      56,
      n,
    )
    const o = mesh(g, mat({ transparent: true, opacity: 0.64 }))
    edges(o, 0, D)
    layer.rotation.set(i === 352 ? 0.29 + 0.79 * b : 0.38, 0, 0.29)
    return
  }
  if (i === 355) {
    ball(0.42, C)
    const pts = [],
      step = 0.011 + 0.039 * b
    let x = -1.85,
      y = 0.31 + a * 1.07,
      u = 1.15,
      v = 0
    for (let j = 0; j < 460; j++) {
      pts.push(vec(x, y, 0))
      const r = H(x, y)
      if (r < 0.42 || r > 2.3) break
      const k = (0.87 * step) / r ** 3
      u -= k * x
      v -= k * y
      x += step * u
      y += step * v
    }
    line(pts, D)
    if (G) dots(pts, 0.047)
    return pts.length + ' 積分点'
  }
  if (i === 356) {
    const g = surface((u, v) => vec(3.52 * u - 1.76, (v - 0.5) * (0.7 + 2.1 * a), 0), 86, 14)
    const o = mesh(g, mat({ transparent: true, opacity: 0.69, emissive: C, emissiveIntensity: 0.49 }))
    return ({ t }) => {
      deform(g, (p) => {
        p.z = 0.73 * b * sin(7 * p.x + t + p.y * 0.41) + 0.24 * cos(4 * p.x + 2 * t)
      })
    }
  }
  if (i === 357 || i === 358) {
    mesh(new T.ConeGeometry(0.52, 1.1, 14), D, -0.89).rotation.z = PI / 2
    const p = sample(520, (_, j) => vec(rnd(), rnd() * tau, rnd()))
    const o = dots(p, 0.063, C)
    if (i === 357)
      mesh(
        new T.SphereGeometry(0.71 + b * 0.31, 36, 24, 0, tau, 0, PI / 2),
        mat({ transparent: true, opacity: 0.15 + 0.53 * a, emissive: D }),
        -0.89,
      ).rotation.z = PI / 2
    return ({ t }) => {
      p.forEach((q, j) => {
        const x = (q.x + t * (0.24 + a)) % 1,
          d = (0.04 + 0.58 * q.z) * (1 - x * 0.66 + b * x)
        o.geometry.attributes.position.setXYZ(
          j,
          -0.58 + x * (i === 357 ? 2 : 0.41 + 2.11 * a),
          d * sin(q.y),
          d * cos(q.y),
        )
      })
      o.geometry.attributes.position.needsUpdate = true
      o.frustumCulled = false
    }
  }
  if (i === 368) {
    const n = floor((low ? 6000 : 15000) * a) + 120
    const g = new T.BufferGeometry().setFromPoints(sample(n, () => vec(rnd(), rnd(), rnd())))
    const m = new T.ShaderMaterial({
      uniforms: {
        clock: { value: 0 },
        rate: { value: b },
        color1: { value: new T.Color(C) },
        color2: { value: new T.Color(D) },
      },
      vertexShader: `uniform float clock,rate;varying float f;void main(){float u=position.x*6.283+clock*(rate*3.+.18);float r=.54+position.y;f=position.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(r*cos(u),.52*sin(u*4.)+f*.7-.35,r*sin(u),1.);gl_PointSize=1.+2.*f;}`,
      fragmentShader: `uniform vec3 color1,color2;varying float f;void main(){gl_FragColor=vec4(mix(color1,color2,f),.52);}`,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
    const o = add(new T.Points(g, m))
    o.frustumCulled = false
    layer.rotation.x = 0.56
    if (G) mesh(new T.TorusGeometry(1, 0.034, 6, 72), D).rotation.x = PI / 2
    return ({ t }) => {
      m.uniforms.clock.value = t
      return n + 1 + ' 点'
    }
  }

  if (i === 386) {
    const roots = sample(355, (_, j) =>
      vec(3.14 * ((j % 22) / 21 - 0.5), 2.76 * (floor(j / 22) / 16 - 0.5), 0),
    )
    const ends = roots.map((p) => p.clone().add(vec(0, 0.23, 0.21))),
      speed = roots.map(() => vec())
    const o = add(
      new T.LineSegments(
        new T.BufferGeometry().setFromPoints(roots.flatMap((p) => [p, p])),
        new T.LineBasicMaterial({ color: C }),
      ),
    )
    let mark = null,
      last = 0
    input((ray, first, t) => {
      mark = ray.ray.intersectPlane(plane, vec())
      last = t
    })
    if (G) dots(roots, 0.037, D)
    return ({ t, dt }) => {
      const tool = mark || vec(sin(t) * 1.24, cos(2 * t) * 0.61, 0),
        length = 0.12 + 0.55 * a
      roots.forEach((p, j) => {
        const dir = p.clone().sub(tool),
          f = max(0, 1 - dir.length() / 0.68) * (!mark || t - last < 0.29 ? 1 : 0)
        const goal = p.clone().add(
          vec(f, 0.91 - f, 0.44)
            .normalize()
            .multiplyScalar(length),
        )
        speed[j].addScaledVector(goal.sub(ends[j]), dt * (13 + 65 * b)).multiplyScalar(0.84)
        ends[j].addScaledVector(speed[j], dt).sub(p).setLength(length).add(p)
        o.geometry.attributes.position.setXYZ(j * 2 + 1, ...ends[j].toArray())
      })
      o.geometry.attributes.position.needsUpdate = true
    }
  }
  if (i === 387) {
    const n = 28,
      g = new T.PlaneGeometry(3.19, 2.69, n, n)
    const base = g.attributes.position.array.slice(),
      idx = g.index.array.slice()
    mesh(g, mat({ flatShading: true }))
    const pin = ball(0.096, D)
    const x = (floor(5 + 18 * b) / n - 0.5) * 3.19
    let tear = 0,
      hold = null
    input((ray) => {
      hold = ray.ray.intersectPlane(plane, vec())
    })
    return ({ t }) => {
      const drag = hold ? min(0.95, H(hold.x - x, hold.y + 0.54)) : abs(0.71 * sin(t * 1.67 + 0.45))
      tear = max(tear, Math.floor(max(0, drag - 0.57 * a - 0.04) * n))
      const tris = []
      for (let j = 0; j < idx.length; j += 3) {
        const col = (j / 6) % n,
          row = floor(j / 6 / n)
        if (floor(col) === floor(5 + 18 * b) && row >= n - tear) continue
        tris.push(idx[j], idx[j + 1], idx[j + 2])
      }
      g.index.array.set(tris)
      g.index.needsUpdate = true
      g.setDrawRange(0, tris.length)
      deform(g, (p, k) => {
        p.fromArray(base, k * 3)
        const dy = (1.35 - p.y) / 2.7
        p.z = 0.13 * sin(8 * p.x + t) * dy
        p.x += Math.sign(p.x - x - 0.01) * exp(-abs(p.x - x)) * drag * dy * dy * 0.83
      })
      pin.position.set(x + drag * 0.35, -0.65, 0.17)
      return tear + ' 列の接続を解除'
    }
  }
  if (i === 389) {
    const g = new T.IcosahedronGeometry(1.22, 12),
      base = g.attributes.position.array.slice()
    mesh(g, mat({ transparent: true, opacity: 0.81, roughness: 0.14 }))
    box(3.32, 0.075, 2.57, D, 0, -1.31)
    let last = 0
    input((_, first, t) => {
      if (first) last = t
    })
    return ({ t }) => {
      const h = (t - last) % 3,
        k = 1 - 0.41 * cos(h * (7 + 16 * a)) * exp(-h * (0.6 + 4 * b))
      deform(g, (p, j) => {
        p.fromArray(base, 3 * j)
        p.y = (p.y + 1.22) * k - 1.22
        p.x /= sqrt(k)
        p.z /= sqrt(k)
      })
    }
  }
  const relief = `float h=.5+.29*cos(p.x*4.)*sin(p.y*5.)+.12*sin(p.x*8.);vec2 bent=vec2(0.);float occ=0.;float count=4.+floor(16.*B);
 for(int j=0;j<20;j++){if(float(j)>=count)break;float u=6.283*float(j)/count;vec2 d=vec2(cos(u),sin(u));float horizon=0.;
 for(int k=1;k<7;k++){float r=(.015+.11*A)*float(k);vec2 q=p+d*r;float y=.5+.29*cos(q.x*4.)*sin(q.y*5.)+.12*sin(q.x*8.);horizon=max(horizon,atan((y-h)/r));}
 occ+=horizon/count;bent+=d*(1.-sin(horizon))/count;}
 col=mix(C,D,h)*(1.-occ*.8);`
  const code = {
    181:
      relief +
      'vec3 spill=vec3(0.);for(int j=0;j<20;j++){if(float(j)>=count)break;float u=6.283*float(j)/count;vec2 q=p+(.06+.66*A)*vec2(cos(u),sin(u));float z=.5+.29*cos(q.x*4.)*sin(q.y*5.)+.12*sin(q.x*8.);spill+=mix(C,D,step(0.,q.x))*max(0.,z-h)/count;}col=col*.3+spill*2.2;',
    321: 'float k=floor(t*(1.+B*14.));vec2 uv=p*2.+vec2(k*.026,0.);float n=fbm(uv);float old=fbm(uv-vec2(.029,0));float q=mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y)+k,3.);col=mix(vec3(.05,.23,.59),vec3(1.),smoothstep(.4,.63,q<1.?n:mix(n,old,A)));',
    337: 'float z=0.,o=0.;for(int j=0;j<40;j++){if(float(j)>5.+34.*B||z>2.)break;z+=-log(max(.0001,1.-hash(p+float(j))))/(3.+25.*A);float d=fbm(p*3.+z)-.45*r;o+=(1.-o)*max(d,0.)*.33;}col=mix(vec3(.028,.042,.08),C,o);',
    338: 'float z=-1.,o=0.,n=0.;for(int j=0;j<48;j++){if(z>1.)break;float dist=length(vec3(p,z))-.19-.68*B;if(dist>0.){z+=min(.1+A*.58,dist+.014);continue;}n+=1.;o+=(1.-o)*.17*noise2(p*12.+z);z+=.05;}col=inspect?D*n/40.:mix(vec3(.01,.02,.08),C,o);',
    350: 'vec2 q=p*(1.-(.05+.51*A)/(.005+r*r))*(1.+B);float star=step(.975,hash(floor(q*54.)));col=(star*C+D*pow(max(0.,1.-abs(q.y-.31)*3.),4.)+.04)*smoothstep(.12,.19,r);',
    351: 'vec2 q=p*vec2(1.,1./(.09+B*.46));float d=length(q);float h=atan(q.y,q.x);float ring=smoothstep(.11+.46*A,.24+.46*A,d)*(1.-smoothstep(.69,1.,d));col=D*(.5+K*2.8)*ring*fbm(vec2(d*19.,h*2.-t*3.))+D*exp(-85.*abs(r-.25));',
    354: 'float u=atan(p.y,p.x)+r*(4.+22.*A)+t*.37;vec2 q=vec2(cos(u),sin(u))*r;col=mix(C,D,K)*fbm(q*6.)*exp(-r*r*2.)*(.35+B*2.3)*(.32+pow(abs(sin(u)),3.));',
    359: 'col=C*(.21+.53*step(.4,fract(UV.y*(9.+76.*A)-t*1.4))+pow(1.-abs(f),3.))*(.36+1.3*B);',
    388: 'float d=length(p-vec2(A*1.61-.8,0.))+.31*noise2(p*13.)-.19-mod(t*(.21+.8*B),2.);col=vec3(.94,.81,.58)*smoothstep(.0,.13,d)+D*exp(-28.*abs(d));if(d<-.02)discard;',
    447: relief,
    448: relief + 'col=mix(col,vec3(bent*1.8+.5,1.),B);',
    467: 'float s=.63*sin(t);float y=abs(p.y);vec2 q=vec2(p.x-s,y-.41);vec2 old=q+vec2((.69-A)*cos(t)*.39,0.);float h=exp(-36.*dot(q,q));if(p.y<0.)h=mix(h,exp(-36.*dot(old,old)),B);col=mix(vec3(.028,.051,.1),p.y<0.?C:D,h);',
    468: 'vec2 q=floor(UV*54.)/54.;float k=step(.31,length(q-.5));float h=0.;for(int j=0;j<12;j++){vec2 d=vec2(hash(vec2(j,0)),hash(vec2(1,j)))-.5;h+=step(.31,length(q-.5+d*A*.071))/12.;}col=mix(C,D,mix(k,h,B));',
  }[i]
  if (!code) throw Error('Missing W8 ' + i)
  return screen(ctx, code, i === 359 ? new T.TorusKnotGeometry(0.89, 0.32, 128, 18) : undefined)
})
