import * as T from 'three'
import { lesson, vec, tau } from '../workshop'
import { screen } from '../screen'
import { deform, paint, blend, random } from '../fields'
const { cos, sin, abs, PI, min, max, pow, exp, hypot: H, sqrt, floor } = Math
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
  } = ctx
  const rnd = random(),
    white = 0xffffff,
    sea = 0x168bbc
  const mat = (opts) =>
    new T.MeshStandardMaterial({ wireframe: v.wire, side: T.DoubleSide, color: C, ...opts })
  const flat = (color, opts) => new T.MeshBasicMaterial({ color, side: T.DoubleSide, ...opts })
  const pole = (t, r, y) => vec(r * cos(t), y, r * sin(t))
  const grid = (n = low ? 35 : 68) => new T.PlaneGeometry(3.56, 2.96, n, n).rotateX(-PI / 2)
  if ([280, 281, 286, 288, 289, 290, 292, 295, 296, 298, 299, 300, 301, 305].includes(i)) {
    const g = grid(),
      p = g.attributes.position,
      rest = p.array.slice(),
      col = new T.BufferAttribute(new Float32Array(3 * p.count), 3)
    g.setAttribute('color', col)
    const m = mesh(
      g,
      mat({
        color: white,
        vertexColors: true,
        roughness: i === 289 ? 0.06 : 0.25,
        metalness: 0.21,
        wireframe: G || v.wire,
      }),
    )
    layer.rotation.x = i === 305 ? 0.11 + 0.88 * a : 0.57
    if (i === 300 || i === 286) box(3.61, 0.11, 3, 0xe3b778, 0, -0.15).rotation.z = 0.08 + 0.21 * a
    if (i === 305) for (let k = -2; k <= 2; k++) box(0.21, 1.6, 0.18, D, k * 0.62, 0, -1)
    if (i === 295)
      for (let k = -2; k <= 2; k++)
        line(
          [
            [k * (0.38 + a * 0.53), -0.3, -1.5],
            [k * (0.38 + a * 0.53), -0.3, 1.5],
          ],
          D,
        )
    let center = vec(2.6 * a - 1.3, 0, 0),
      start = 0
    input((ray, first, t) => {
      const q = ray.ray
        .clone()
        .applyMatrix4(layer.matrixWorld.clone().invert())
        .intersectPlane(new T.Plane(vec(0, 1, 0), 0), vec())
      if (q) {
        center = q
        start = t
      }
    })
    const sky = new T.Color(C),
      deep = new T.Color(sea),
      foam = new T.Color(white),
      metal = new T.Color(D),
      tmp = new T.Color()
    return ({ t }) => {
      const k = 2 + 10 * a,
        dir = c * tau,
        speed = sqrt((0.4 + 12 * b) * 5 * Math.tanh(5 * (0.04 + 0.9 * a)))
      for (let j = 0; j < p.count; j++) {
        let x = rest[j * 3],
          z = rest[j * 3 + 2],
          y = 0,
          shine = 0
        const d = H(x - center.x, z - center.z),
          r = H(x, z),
          h = sin(5 * x - 2 * t)
        switch (i) {
          case 280:
            y = (0.04 + b * 0.37) * sin(((x * cos(dir) + z * sin(dir)) * 10) / (0.37 + a) - t * 2)
            break
          case 281:
            y = 0.23 * sin(5 * x - speed * t)
            break
          case 286:
            y = 0.21 * sin((x + 0.11 * z * z) * k + 4 * b - t * 2) * exp(-abs(x - 0.7))
            shine = y * 3
            break
          case 288:
            y = 0.16 * h + 0.16 * sin(5 * (x * cos(a * PI) + z * sin(a * PI)) - t * (1 + 4 * b))
            break
          case 289:
            y = (0.019 + 0.057 * b) * sin(3 * k * x + t) * sin(k * z * 2 - t)
            break
          case 290: {
            const time = (t - start) % 3
            y = 0.24 * cos(17 * d - time * 11) * exp(-abs(d - 0.8 * time) * (1 + b * 5))
            break
          }
          case 292:
            y = 0.084 * sin(x * (5 + 14 * b) + t) * cos(13 * z - t)
            shine = pow(max(0, cos(x * (5 + 14 * b) + t) * cos(13 * z - t + a * PI)), 9)
            break
          case 295:
            y = 0.16 * sin(tau * (x / (0.38 + 0.53 * a) - t / (1 + 4 * b))) + 0.07 * cos(z * 4 - t)
            break
          case 296:
            y = 0.09 * sin(r * 9 - t)
            shine = exp(-abs(r - 0.16 - 1.16 * a) * (0.9 + 14 * b))
            break
          case 298:
            y = 0.24 * h
            shine =
              max(0, sin(5 * x - 2 * t - 0.29 * z) - a) * 2 + max(0, sin(5 * x - 2 * t + 1) - a) * b
            break
          case 299: {
            const q = 4 * x - t * 1.6
            x += 0.4 * sin(q) * b
            y = -0.46 * a * cos(q)
            break
          }
          case 300:
            y = 0.09 * (1 + cos(t * 2)) * exp(-b * 0.9) + 0.035 * sin(x * 8 - t * 4)
            break
          case 301:
            y = 0.05 * h
            shine = exp(-abs(x - 0.17 * sin(z * 11 + t)) * (2 + 9 * a)) * max(0, 0.6 - z * b)
            break
          case 305:
            y = b * 0.36 * sin(x * 5 + t) * cos(3 * z)
            break
        }
        p.setXYZ(j, x, y, z)
        tmp
          .copy(deep)
          .lerp(sky, max(0.03, min(1, 0.36 + 1.26 * y)))
          .lerp(i === 296 ? metal : foam, min(1, shine))
          .toArray(col.array, j * 3)
      }
      col.needsUpdate = true
      p.needsUpdate = true
      g.computeVertexNormals()
      if (i === 281) return '角周波数 ' + speed.toFixed(2) + ' rad/s'
    }
  }
  if (i === 283 || i === 285) {
    if (i === 283) {
      for (let k = 0; k < 12; k++) {
        const h = 0.24 + (2.58 * b * (k + 1)) / 12
        const o = box(
          0.24,
          h,
          1.24,
          mat({ color: new T.Color(exp(-a * h * 3), exp(-a * h), exp(-a * h * 0.34)) }),
          k * 0.27 - 1.48,
          1 - h * 0.5,
        )
        if (G) edges(o)
      }
      layer.rotation.y = 0.37
    } else {
      const r = 0.26 + 0.86 * a
      box(2 * r, 0.24, 1.43, 0x946844, 0, -0.83)
      for (const s of [-1, 1]) {
        const o = box(0.75, 1.56 + c * 0.5, 1.45, 0xbb8e65, s * (r + 0.49), 0)
        o.rotation.z = -s * 0.33
      }
      box(
        r * 2 + 0.31,
        b * 1.31 + 0.14,
        1.41,
        mat({ transparent: true, opacity: 0.63, color: sea }),
        0,
        -0.65 + 0.65 * b,
      )
      layer.rotation.x = 0.38
    }
    return
  }
  if (i === 287 || i === 294) {
    const curves = sample(16, (_, k) =>
      line(
        sample(43, () => vec()),
        k % 2 ? C : D,
      ),
    )
    return ({ t }) =>
      curves.forEach((o, j) => {
        const p = o.geometry.attributes.position
        for (let k = 0; k < p.count; k++) {
          const x = k / (p.count - 1),
            y = (j - 8) / 8
          if (i === 287)
            p.setXYZ(k, y * 1.23 + a * x * sin(x * 3 + t * 2 + y * b * 5), x * 2.8 - 1.4, 0.41 * cos(j))
          else p.setXYZ(k, x * 3.4 - 1.7, sin(x * 7 + t * (0.31 + b * 3)) + y * a * 0.47, 0.3 * y)
        }
        p.needsUpdate = true
        o.frustumCulled = false
        o.material.transparent = true
        o.material.opacity = i === 294 ? 1 - 0.08 * abs(j - 8) : 1
      })
  }
  if (i === 293) {
    const g = new T.LatheGeometry(
      sample(55, (x) => new T.Vector2(0.08 + 1.46 * x, 1 - 2.3 * (x - 0.11) ** 2)),
      64,
      0,
      G ? PI : tau,
    )
    const o = mesh(g, mat({ transparent: true, opacity: 0.16 + a * 0.72, roughness: 0.04 + b * 0.48 }))
    return ({ t }) => {
      o.scale.y = 0.9 + 0.11 * sin(3 * t)
    }
  }
  if (i === 303 || i === 302) {
    const index = i === 302 ? 1.02 + 0.7 * a : 1.04 + 0.68 * b,
      critical = Math.asin(1 / index)
    const m = box(3.6, 1.68, 0.81, mat({ color: sea, transparent: true, opacity: 0.48 }), 0, -0.84)
    if (G) edges(m)
    if (i === 302) {
      const r = 1.28 * Math.tan(critical)
      mesh(new T.TorusGeometry(min(1.61, r), 0.034, 10, 62), C).rotation.x = PI / 2
      for (let j = 0; j < 10; j++)
        line([[0, -1.34, 0], pole((j * tau) / 10, min(1.61, r), b * 0.14 * sin(j))], D)
      layer.rotation.x = 0.58
    } else {
      const t = a * PI * 0.49,
        h = index * sin(t)
      const dir = (u) => [1.56 * sin(u), 1.56 * cos(u), 0]
      line([dir(t + PI), [0, 0, 0], dir(PI - t)], D)
      if (h < 1) line([[0, 0, 0], dir(Math.asin(h))], C)
      if (G)
        line(
          [
            [0, -1.8],
            [0, 1.8],
          ],
          white,
          0.08,
        )
      return h >= 1 ? '全反射' : '屈折と反射'
    }
    return '臨界角 ' + ((critical * 180) / PI).toFixed(1) + '°'
  }
  if ([310, 311, 314, 336].includes(i)) {
    const fog = new T.Color(0xa5caeb)
    for (let k = 0; k < 15; k++) {
      const d = (k + 1) / 15,
        y = 0.49 * cos(2.4 * k),
        z = 1.5 - d * 4.15
      const amount =
        i === 310
          ? 1 - exp(-a * d * (1 + 8 * b))
          : i === 311
            ? min(1, exp((a - 0.5 - y) * b * 4) * 0.4)
            : i === 314
              ? 1 - exp((-d * (1.1 + 0.8 * b)) / (0.12 + a))
              : T.MathUtils.smoothstep(d, 0.62 * a, 0.66 + 0.34 * b)
      const o = mesh(
        new T.ConeGeometry(0.49, 1.45, 7),
        flat(blend(k % 2 ? D : C, fog, amount)),
        1.31 * sin(2.4 * k),
        y,
        z,
      )
      if (G) edges(o, 0, white)
    }
    layer.rotation.x = 0.34
    return
  }
  if (i === 308 || i === 316) {
    const o = mesh(
      new T.SphereGeometry(i === 316 ? 0.78 + 0.44 * b : 1.26, 64, 42),
      new T.MeshLambertMaterial({ color: i === 308 ? 0xdddac9 : sea, wireframe: v.wire }),
    )
    ctx.fill.visible = ctx.rim.visible = ctx.sun.visible = false
    const t = i === 316 ? 0.91 : tau * (a - 0.32)
    add(new T.DirectionalLight(white, 2.95), sin(t), 0.07, cos(t))
    if (i === 316)
      ball(
        0.78 + 0.44 * b + 0.044 + 0.24 * a,
        flat(C, { transparent: true, opacity: 0.24, side: T.BackSide }),
      )
    if (G)
      line(
        [
          [0, 0, 0],
          [sin(t) * 2, 0.07, cos(t) * 2],
        ],
        D,
      )
    return
  }
  if ((i >= 322 && i <= 325) || i === 335) {
    const n = i === 322 || i === 335 ? 100 + floor(800 * b) : 420
    const data = sample(n, () => [rnd() - 0.5, rnd(), rnd() - 0.5])
    const ps = data.flatMap(() => (i === 323 ? [vec(), vec()] : [vec()]))
    const o =
      i === 323
        ? add(
            new T.LineSegments(
              new T.BufferGeometry().setFromPoints(ps),
              new T.LineBasicMaterial({ color: C }),
            ),
          )
        : dots(ps, i === 325 ? 0.016 + 0.088 * b : i === 335 ? 0.023 : 0.046, i === 335 ? D : C)
    o.frustumCulled = false
    if (i === 324) box(3.28, 0.14, 2.72, sea, 0, -1.18)
    if (G) edges(box(3, 3, 2, flat(C, { transparent: true, opacity: 0.03 })))
    return ({ t }) => {
      const p = o.geometry.attributes.position
      data.forEach(([x, y, z], j) => {
        const u = (y + t * (i === 324 ? 1 / (0.34 + 1.17 * b) : i === 323 ? 0.78 : 0.08 + 0.35 * a)) % 1
        if (i === 323) {
          const q = (a - 0.5) * u
          p.setXYZ(j * 2, 3 * x + q, 1.5 - 3 * u, z)
          p.setXYZ(j * 2 + 1, 3 * x + q + 0.2 * (a - 0.5) * b, 1.5 - 3 * u - b * 0.43, z)
        } else if (i === 324)
          p.setXYZ(j, x * (1 + 2 * a * u), -1.03 + 6 * u * (1 - u) * (z + 0.75), 2 * z)
        else if (i === 335)
          p.setXYZ(j, 3 * x + 0.29 * cos(u * tau), y * 2.9 - 1.45 + 0.26 * sin(u * tau), z * 2)
        else
          p.setXYZ(
            j,
            x * (i === 322 ? 1.6 + 2 * a : 3) + 0.21 * sin(6 * u + 8 * z + t),
            1.51 - 3 * u,
            z * 2,
          )
      })
      p.needsUpdate = true
    }
  }
  if (i === 326 || i === 327 || i === 328 || i === 329) {
    if (i === 327) {
      const g = new T.IcosahedronGeometry(1.26, 7)
      mesh(g, 0x796353)
      const q = g.clone(),
        p = q.attributes.position,
        idx = []
      for (let k = 0; k < p.count; k += 3) if (p.getY(k) > 1.16 - 1.62 * a) idx.push(k, k + 1, k + 2)
      q.setIndex(idx)
      mesh(q, white).scale.setScalar(1.016 + b * 0.13)
      return
    }
    const g = deform(grid(), (p) => (p.y = 0.14 * cos(p.x * 3) * sin(p.z * 4) + 0.053 * sin(10 * p.x)))
    const soil = mesh(
      g,
      mat({
        color: i === 328 ? blend(0x888888, 0x161925, a) : 0x725243,
        roughness: i === 328 ? 0.024 + 0.82 * b : 0.67,
        metalness: i === 328 ? a * 0.73 : 0,
      }),
    )
    layer.rotation.x = 0.57
    if (i === 328) {
      for (let k = -1; k <= 1; k++) box(0.071, 0.01, 0.69, D, 0, 0.22, k)
      add(new T.PointLight(D, 8), 1, 0.86, 0)
      return
    }
    if (i === 329) {
      box(
        3.48,
        0.032,
        2.83,
        mat({ color: sea, roughness: 0.01, opacity: 0.49 + 0.51 * b, transparent: true }),
        0,
        0.34 * a - 0.17,
      )
      return
    }
    const snow = mesh(grid(), white)
    return ({ t }) => {
      snow.position.y = -0.18 + 0.27 * b + 0.2 * a * (1 - exp(-t))
    }
  }
  if (i === 331) {
    const n = 160,
      canvas = document.createElement('canvas')
    canvas.width = canvas.height = n
    const g = canvas.getContext('2d'),
      tex = new T.CanvasTexture(canvas)
    tex.colorSpace = T.SRGBColorSpace
    const frost = mesh(new T.PlaneGeometry(3.32, 3.24), flat(white, { map: tex, transparent: true }))
    mesh(new T.TorusKnotGeometry(0.71, 0.29, 112, 12), D, 0, 0, -0.96)
    const marks = []
    input((ray, first, t) => {
      const hit = ray.intersectObject(frost)[0]
      if (hit) {
        marks.push([hit.uv.x * n, n * (1 - hit.uv.y), t])
        if (marks.length > 80) marks.shift()
      }
    })
    const ice = document.createElement('canvas')
    ice.width = ice.height = n
    const f = ice.getContext('2d')
    for (let j = 0; j < 4200; j++) {
      f.fillStyle = rnd() > 0.47 ? C : '#a9cee8'
      f.globalAlpha = rnd() * 0.46
      f.fillRect(n * rnd(), n * rnd(), 4.6, 5)
    }
    return ({ t }) => {
      g.clearRect(0, 0, n, n)
      g.drawImage(ice, 0, 0)
      g.globalCompositeOperation = 'destination-out'
      for (const [x, y, z] of marks.length ? marks : [[n * 0.48, n * 0.51, t]]) {
        g.globalAlpha = exp(-max(0, t - z) * b * 2)
        g.beginPath()
        g.arc(x, y, 6 + a * 32, 0, tau)
        g.fill()
      }
      g.globalCompositeOperation = 'source-over'
      g.globalAlpha = 1
      tex.needsUpdate = true
    }
  }
  if (i === 334) {
    const pts = sample(24, (t) => vec((rnd() - 0.5) * 0.49 + 0.28 * t, 1.58 - 3 * b * t, 0))
    const bolt = tube(pts, 0.01 + 0.034 * a, flat(C))
    if (G) dots(pts, 0.1, D)
    return ({ t }) => {
      bolt.material.color.set(C).multiplyScalar(0.41 + a * 1.36 * exp(-(t % 3) * 4))
    }
  }
  if (i === 340) {
    const g = new T.IcosahedronGeometry(1.34, low ? 20 : 36)
    const pits = sample(6 + floor(48 * c), () => pole(tau * rnd(), 1, 2 * rnd() - 1).normalize())
    deform(g, (p) => {
      const dir = p.clone().normalize()
      let depth = 0
      for (const q of pits) {
        const r = dir.distanceTo(q) / (0.09 + a * 0.21)
        depth += b * (0.071 * exp(-(((r - 0.91) * 6) ** 2)) - 0.2 * exp(-r * r * 3))
      }
      p.setLength(1.34 + depth)
    })
    mesh(g, D)
    return
  }
  if ([345, 346, 347, 348].includes(i)) {
    const ps = [],
      cols = []
    const n = i === 345 ? 140 + floor(1900 * a) : i === 346 ? 270 : low ? 1250 : 3300
    for (let k = 0; k < n; k++) {
      const t = rnd() * tau,
        r = 1.72 * sqrt(rnd())
      let p = vec(r * cos(t), r * sin(t), rnd() - 0.5)
      if (i === 347) {
        const h = ((k % 3) * tau) / 3 + 4 * r + 0.64 * rnd()
        p = vec(r * cos(h), r * sin(h), a * 0.5 * (rnd() - 0.5))
      }
      const col =
        i === 346
          ? blend(0xff873e, 0x9cccff, a * 0.74 + 0.26 * rnd()).multiplyScalar(0.08 + b)
          : blend(C, D, rnd()).multiplyScalar(
              i === 348
                ? exp(-a * 5 * exp(-((p.y - 0.41 * cos(p.x * 4)) ** 2 / (0.02 + b * 0.5))))
                : pow(rnd(), 1 + 3 * b),
            )
      ps.push(p)
      cols.push(...col.toArray())
    }
    const o = dots(ps, i === 346 ? 0.071 : 0.032, white)
    o.material.vertexColors = true
    o.geometry.setAttribute('color', new T.Float32BufferAttribute(cols, 3))
    if (i === 347) layer.rotation.x = 1.54 * b
    if (G) add(new T.AxesHelper(1.4))
    return
  }
  if (i === 349) {
    ball(0.82, C)
    for (let j = 0; j < 28; j++)
      mesh(
        new T.RingGeometry(0.91 + j * 0.028 * a * 1.12, 0.932 + j * 0.028 * a * 1.12, 72),
        j % 3 ? D : C,
      ).rotation.x = 0.34 + 1.22 * b
    return
  }

  const code = {
    284: 'vec2 h=p*(3.+B*10.);float q=sin(h.x+cos(h.y+t))+sin(h.y+sin(h.x+.7*t)+A*6.);col=mix(vec3(.015,.16,.32),C,exp(-7.*abs(q)));',
    291: 'vec2 q=p*(3.+5.*B);for(int k=0;k<3;k++){float x=q.x+.22*float(k)*B+sin(5.*A);col[k]=.12+.86*exp(-6.*abs(sin(x+t+sin(q.y))+cos(q.y+sin(x-t))));}',
    304: 'float x=(p.x+(p.y-1.)*(B-.5))*.5;col=mix(vec3(.0,.04,.13),C,(.14+fbm(vec2(28.*x,1.)))*exp(-(1.-p.y)*A*2.8));',
    306: 'col=mix(mix(D,C,A),vec3(.07,.24,.63),sat(UV.y*.68+B-.4));',
    307: 'col=mix(vec3(.08,.31,.62),D,1.-smoothstep(.06+.48*A,.063+.48*A+.09*B,r));',
    309: 'float u=exp(-UV.y*3.-A*1.6);col=mix(vec3(.012,.08,.28),C,u*B)+D*B*exp(-8.*length(p-vec2(.24,-.51)));',
    312: 'col=vec3(.03,.07,.1)+D/(1.+r*r*(6.+165.*A));',
    313: 'float acc=0.;for(int j=0;j<32;j++){float d=float(j)*(.05+.08*B)-1.;float density=max(0.,fbm(p*4.+vec2(d,t*.19))-.16-.34*length(vec3(p,d)));acc+=(1.-acc)*density*A*.65;if(reduced&&j>16)break;}col=mix(vec3(.023,.046,.082),C,acc);',
    315: 'col=vec3(.12,.27,.46)+D*(exp(-abs(r-.54)/(.01+.22*A))*B+exp(-r*8.));',
    318: 'vec2 q=p+vec2(.08*t,0);float k=fbm(q*2.6)-.42*noise2(q*(5.+23.*A))-.52*abs(p.y-B+.5);col=mix(vec3(.07,.23,.43),vec3(.98),smoothstep(.04,.29,k));',
    319: 'float h=fbm(2.5*p)-.27*r;float shadow=fbm(2.5*p+.32*vec2(cos(6.28*A),sin(6.28*A)));col=mix(vec3(.07,.19,.47),vec3(1.-B*shadow),smoothstep(.16,.5,h));',
    320: 'float k=fbm(p*(4.-2.*B)+vec2(t*A,0));col=mix(vec3(.17,.33,.12),vec3(.51,.66,.23),noise2(p*14.))*(1.-.74*smoothstep(.24,.67,k));',
    330: 'vec2 q=p*5.;q.y+=t*B*2.;q.y+=hash(vec2(floor(q.x),1.));vec2 d=fract(q)-.5;float drop=1.-smoothstep(.09+.23*A,.12+.23*A,length(d*vec2(1.,.7)));col=mix(C,D,fbm(p*(10.-8.*K)+d*drop*3.))+.39*drop*abs(d.y);',
    332: 'col=mix(vec3(.015,.031,.17),mix(vec3(.26,.39,.72),vec3(.95,.34,.22),B),exp(-abs(p.y-.8*A+.63)*2.));',
    333: 'col=(.12+B)*vec3(1.,.42,.09)*exp(-abs(p.y-A+.6)*2.)+vec3(.11,.08,.16)+D*exp(-15.*length(p-vec2(.3,A-.6)));',
    339: 'float h=fbm(Q.xy*(1.6+4.*B)+Q.z)+.11*noise2(Q.zy*8.);col=mix(vec3(.03,.21,.45),mix(vec3(.21,.47,.12),D,h),smoothstep(.25+.52*A,.27+.52*A,h));',
    341: 'float temp=1.-abs(Q.y)*.71+A-.5;float wet=fbm(Q.xz*3.+Q.y)+B-.48;col=mix(vec3(.82,.98,1.),mix(D,vec3(.05,.42,.19),smoothstep(.25,.76,wet)),smoothstep(.07,.42,temp));',
    342: 'float q=Q.y+fbm(Q.xy*3.+Q.z)*B*.41;col=mix(D,vec3(.39,.11,.064),.5+.48*sin(q*(5.+36.*A)));',
    343: 'float q=fbm(vec2(Q.y*13.,Q.x+Q.z+t*sin(Q.y*7.)*.22));col=mix(vec3(.69),vec3(.04,.56,.94),A)*(1.-q*B*.68);',
  }[i]
  if (!code) throw Error('Missing W7 ' + i)
  return screen(
    ctx,
    code + (i >= 339 ? 'col*=.23+.77*max(.0,dot(normalize(N),normalize(vec3(.52,.47,.69))));' : ''),
    i >= 339 ? new T.SphereGeometry(1.47, 58, 42) : undefined,
  )
})
