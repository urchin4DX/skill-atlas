import * as T from 'three'
import { lesson, tau, vec } from '../workshop'
import { dispose } from '../viewer'
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js'

function pattern(draw, w = 256) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = w
  const g = canvas.getContext('2d')
  draw(g, w)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  return tex
}
export default lesson(
  ({
    i,
    layer,
    v,
    C,
    D,
    G,
    a,
    b,
    low,
    add,
    mesh,
    box,
    ball,
    dots,
    line,
    edges,
    sample,
    tube,
    scene,
    sun,
    fill,
    rim,
    renderer,
  }) => {
    const mix = (k, x = C, y = D) => new T.Color(x).lerp(new T.Color(y), k)
    const basic = (color, props) => new T.MeshBasicMaterial({ color, ...props })
    const standard = (props) => new T.MeshStandardMaterial({ color: C, roughness: 0.31, ...props })
    const sphere = () => new T.SphereGeometry(1.32, low ? 36 : 72, low ? 24 : 48)
    function exhibit(mat, g = sphere()) {
      mat.wireframe = v.wire
      const o = mesh(g, mat)
      if (G) {
        edges(o, 6, D)
        o.add(new T.AxesHelper(1.67))
      }
      return o
    }
    function checker(g, w) {
      g.fillStyle = C
      g.fillRect(0, 0, w, w)
      g.fillStyle = D
      for (let y = 0; y < 4; y++)
        for (let x = 0; x < 4; x++) if ((x + y) % 2) g.fillRect((x * w) / 4, (y * w) / 4, w / 4, w / 4)
      g.fillStyle = '#1b2034'
      g.beginPath()
      g.arc(w * 0.375, w * 0.375, w * 0.108, 0, tau)
      g.fill()
    }
    const plane = (mat, z = 0) => mesh(new T.PlaneGeometry(3.2, 2.7), mat, 0, 0, z)
    const lamp = (light, x, y, z) => {
      add(light, x, y, z)
      if (G) {
        ball(0.086, basic(light.color), x, y, z)
        line(
          [
            [0, 0, 0],
            [x, y, z],
          ],
          D,
          0.08,
        )
      }
      return light
    }
    const white = 0xffffff
    if (i === 103) {
      const m = pattern((g, w) => {
        checker(g, w)
        g.fillStyle = 'white'
        g.globalAlpha = 1 - b
        g.fillRect(0, 0, w, w)
      })
      exhibit(basic(mix(a), { map: m }))
      return
    }
    if (i === 104) {
      sun.visible = false
      rim.visible = false
      lamp(new T.DirectionalLight(D, 2.7), 2 * Math.cos(a * Math.PI), 1, 2 * Math.sin(a * Math.PI))
      exhibit(new T.MeshLambertMaterial({ color: C }))
      return
    }
    if (i === 105) {
      exhibit(new T.MeshPhongMaterial({ color: C, specular: D, shininess: 1 + 180 * a * a }))
      return
    }
    if (i >= 106 && i <= 110) {
      const args = {
        106: { metalness: a },
        107: { roughness: a, metalness: 0.85, envMapIntensity: 0.1 + 3 * b },
        108: { clearcoat: a, clearcoatRoughness: b, roughness: 0.73 },
        109: { sheen: a, sheenColor: D, sheenRoughness: b, roughness: 0.87 },
        110: { anisotropy: b, anisotropyRotation: tau * a, metalness: 0.8, roughness: 0.23 },
      }
      exhibit(
        new T.MeshPhysicalMaterial({ color: C, roughness: 0.26, ...args[i] }),
        i === 109 ? new T.TorusKnotGeometry(0.81, 0.3, 144, 24) : sphere(),
      )
      return
    }
    if (i === 112) {
      exhibit(standard({ flatShading: b < 0.5 }), new T.IcosahedronGeometry(1.4, Math.floor(6 * a)))
      return b < 0.5 ? '面ごとの法線' : '頂点の法線を補間'
    }
    if (i === 113) {
      const o = exhibit(new T.MeshNormalMaterial(), new T.TorusKnotGeometry(0.8, 0.28, 132, 24))
      o.rotation.set(tau * a, tau * b, 0)
      return
    }
    if (i === 117 || i === 119) {
      plane(basic(i === 119 ? white : 0x2b3859), -0.81)
      for (let j = 0; j < 3; j++) {
        const m = basic(i === 119 ? mix((a + j * 0.33) % 1) : [C, D, 0xef669a][j], {
          transparent: true,
          opacity: i === 117 ? a : b,
          premultipliedAlpha: i === 119,
          depthWrite: i === 117 && b > 0.5,
          blending: i === 119 ? T.SubtractiveBlending : T.NormalBlending,
          side: T.DoubleSide,
        })
        const o = mesh(
          new T.CircleGeometry(0.9, 64),
          m,
          0.54 * Math.cos((j * tau) / 3),
          0.54 * Math.sin((j * tau) / 3),
          (0.16 + Number(G) * 0.48) * (j - 1),
        )
        o.renderOrder = 3 - j
      }
      return i === 117 ? (b > 0.5 ? '深度を書き込む' : '後ろの色も合成') : '白から色を引く'
    }
    if (i === 118) {
      const g = new T.BufferGeometry().setFromPoints(
        sample(Math.floor(b * 115 + 5), (_, j) =>
          vec(Math.sin(4 * j), Math.cos(j * 1.3), Math.sin(j * 2)),
        ),
      )
      const map = pattern((g, w) => {
        const grad = g.createRadialGradient(w / 2, w / 2, 1, w / 2, w / 2, w / 2)
        grad.addColorStop(0, 'white')
        grad.addColorStop(0.38, D)
        grad.addColorStop(1, 'transparent')
        g.fillStyle = grad
        g.fillRect(0, 0, w, w)
      })
      add(
        new T.Points(
          g,
          new T.PointsMaterial({
            color: white,
            size: G ? 0.23 : 0.91,
            map,
            opacity: a,
            depthWrite: false,
            transparent: true,
            blending: T.AdditiveBlending,
          }),
        ),
      )
      return
    }
    if (i === 134 || i === 141) {
      // Isolate the secondary camera and stencil buffer from the main canvas.
      const other = new T.Scene(),
        camera = new T.PerspectiveCamera(42, 1, 0.1, 20),
        w = i === 141 ? 256 : 2 ** (4 + Math.floor(a * 5))
      const target = new T.WebGLRenderTarget(w, w, { stencilBuffer: i === 141 })
      other.background = new T.Color(0x202641)
      const knot = new T.Mesh(new T.TorusKnotGeometry(0.84, 0.31, 112, 16), new T.MeshNormalMaterial())
      other.add(knot)
      if (i === 141) {
        for (let k = 1; k <= 2; k++) {
          const mask = new T.Mesh(
            new T.CircleGeometry(0.62, 3 + Math.floor(20 * a)),
            basic(D, {
              colorWrite: G,
              depthWrite: false,
              stencilWrite: true,
              stencilRef: k,
              stencilZPass: T.ReplaceStencilOp,
            }),
          )
          mask.position.x = k === 1 ? -0.65 : 0.65
          mask.renderOrder = -3 + k
          other.add(mask)
        }
        Object.assign(knot.material, {
          stencilWrite: true,
          stencilRef: b < 0.5 ? 1 : 2,
          stencilFunc: T.EqualStencilFunc,
        })
      }
      camera.position.set(
        i === 134 ? Math.sin(b * tau) * 4 : 0,
        0,
        i === 134 ? Math.cos(b * tau) * 4 : 4,
      )
      camera.lookAt(0, 0, 0)
      const old = renderer.getRenderTarget()
      try {
        renderer.setRenderTarget(target)
        renderer.render(other, camera)
      } finally {
        renderer.setRenderTarget(old)
      }
      const panel = mesh(new T.PlaneGeometry(2.95, 2.95), basic(white, { map: target.texture }))
      if (G) edges(panel)
      layer.userData.cleanup = () => {
        target.dispose()
        dispose(other)
      }
      return i === 134 ? w + ' × ' + w : '通過する印 ' + knot.material.stencilRef
    }
    if ((i >= 127 && i <= 135) || i === 144 || i === 145) {
      const w = i === 129 ? 16 : 256
      const tex = pattern(checker, w)
      const sheet = tex.image.getContext('2d')
      tex.center.set(0.5, 0.5)
      if (i === 127) {
        tex.repeat.set(1 + Math.floor(a * 6), 1 + Math.floor(a * 6))
        tex.rotation = b * tau
      }
      if (i === 129) {
        tex.repeat.setScalar(0.08 + 0.9 * (1 - a))
        tex.magFilter = b > 0.5 ? T.NearestFilter : T.LinearFilter
      }
      if (i === 130) {
        tex.repeat.setScalar(7 + 22 * b)
        tex.minFilter =
          a < 0.33 ? T.NearestFilter : a < 0.67 ? T.LinearFilter : T.LinearMipmapLinearFilter
      }
      if (i === 131) {
        tex.repeat.setScalar(7)
        tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 2 ** Math.floor(5 * a))
      }
      if (i === 135) {
        tex.center.set(0, 0)
        tex.repeat.setScalar(0.5 - 0.18 * b)
        const k = Math.min(3, Math.floor(a * 4))
        tex.offset.set((k % 2) * 0.5 + 0.09 * b, Math.floor(k / 2) * 0.5 + 0.09 * b)
      }
      if (i >= 144) {
        const shade = sheet.createLinearGradient(0, 0, w, w)
        for (let k = 0; k <= 12; k++) shade.addColorStop(k / 12, k % 2 ? '#151515' : 'white')
        sheet.fillStyle = shade
        sheet.fillRect(0, 0, w, w)
        tex.colorSpace = T.NoColorSpace
        const n = 10 + Math.floor(70 * b)
        tex.repeat.setScalar(i === 144 ? 1 + 4 * b : 1)
        const mat = standard(
          i === 144
            ? { bumpMap: tex, bumpScale: a * 0.7 }
            : { displacementMap: tex, displacementScale: a * 0.85 },
        )
        exhibit(mat, new T.PlaneGeometry(3, 2.8, n, n)).rotation.x = -0.45
        return
      }
      const o = plane(basic(white, { map: tex, wireframe: v.wire, side: T.DoubleSide }))
      if (i === 130) o.position.z = -3 * b
      if (i === 131) o.rotation.x = -0.88 - b * 0.6
      if (G) {
        edges(o)
        if (i === 135) {
          const ref = pattern(checker)
          mesh(new T.PlaneGeometry(0.94, 0.94), basic(white, { map: ref }), -1.29, 1, 0.24)
        }
      }
      if (i === 128 || i === 132 || i === 133)
        return ({ t }) => {
          if (i === 128) {
            tex.offset.set((a + t * 0.12) * Math.cos(tau * b), (a + t * 0.12) * Math.sin(tau * b))
            return
          }
          if (i === 133) o.scale.x = 0.58 + 0.7 * b
          const frame =
            i === 132
              ? Math.floor(t / (0.08 + 1.2 * b)) + Math.floor(10 * a)
              : Math.floor((t + 4 * a) * 12) % 48
          sheet.fillStyle = '#1e2940'
          sheet.fillRect(0, 0, w, w)
          sheet.fillStyle = C
          if (i === 132) {
            sheet.font = 'bold 140px sans-serif'
            sheet.textAlign = 'center'
            sheet.fillText(String(frame % 100), 128, 175)
          } else {
            sheet.fillStyle = D
            sheet.beginPath()
            sheet.arc(
              128 + 78 * Math.cos((frame * tau) / 48),
              128 + 78 * Math.sin((frame * tau) / 48),
              37,
              0,
              tau,
            )
            sheet.fill()
          }
          tex.needsUpdate = true
          return i === 133 ? '合成映像 12 fps · ' + frame : '文字 ' + frame
        }
      return i === 131 ? '異方性 ×' + tex.anisotropy : ''
    }
    if (i === 142) {
      const g = new T.BoxGeometry(2, 2, 2, 5, 5, 5)
      g.clearGroups()
      const n = Math.floor(50 * a) * 3
      for (let k = 0; k < 900; k += 150) {
        g.addGroup(k, n, 0)
        g.addGroup(k + n, 150 - n, 1 + Number(b > 0.5))
      }
      const o = mesh(g, [standard(), standard({ color: D }), new T.MeshNormalMaterial()])
      o.rotation.set(0.3, 0.66, 0.12)
      if (G || v.wire) edges(o, 0, white)
      return n * 2 + ' / 300 面'
    }
    if (i === 143) {
      const n = 1 + Math.floor(16 * b),
        g = new T.PlaneGeometry(3.3, 2.8, n, n)
      const colors = []
      for (let j = 0; j < g.attributes.position.count; j++)
        colors.push(
          ...mix(
            0.5 +
              0.5 * Math.sin(6 * a + g.attributes.position.getX(j) * 2 + g.attributes.position.getY(j)),
          ).toArray(),
        )
      g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
      const o = exhibit(basic(white, { vertexColors: true }), g)
      if (G) edges(o, 0)
      return
    }
    if (i === 146 || i === 163) {
      const mat = standard({
        color: i === 163 ? 0xad6712 : C,
        emissive: i === 163 ? 0xff9200 : mix(a),
        emissiveIntensity: i === 163 ? 0 : b * 2,
      })
      if (i === 146) {
        exhibit(mat, new T.TorusKnotGeometry(0.88, 0.23, 128, 18))
        return
      }
      for (const s of [-1, 1])
        for (let j = 0; j < 6; j++) {
          const o = mesh(
            new T.SphereGeometry(1, 18, 12),
            mat,
            s * (1 - j * 0.105),
            0.56 - 0.216 * j,
            j * 0.06,
          )
          o.scale.set(0.91 - 0.072 * j, 0.155, 0.14)
          o.rotation.z = s * (0.6 - j * 0.21)
          if (G) edges(o, 18)
        }
      return ({ t }) => {
        mat.emissiveIntensity = b * (1 + Math.sin((t * tau) / (0.6 + 4 * a)))
      }
    }
    if (i === 148) {
      const n = 4 + Math.floor(b * 11),
        step = 2.88 / n
      for (let j = 0; j < n; j++)
        for (const k of [0, 1]) {
          const path = sample(n * 4, (t) => {
            const x = 2.88 * t - 1.44,
              y = j * step - 1.44,
              z = Math.cos(Math.PI * (j + t * n)) * 0.32 * step + (G ? 0.28 : 0)
            return k ? vec(y, x, -z) : vec(x, y, z)
          })
          tube(path, step * (0.09 + 0.22 * a), k ? C : D)
        }
      return
    }
    if ([150, 151, 152].includes(i)) {
      const map = pattern(checker)
      plane(basic(white, { map }), -1.51)
      const m = new T.MeshPhysicalMaterial({
        transmission: 1,
        roughness: 0.045,
        ior: i === 150 ? 1 + 1.35 * a : i === 151 ? 1.49 : 1.1 + 0.97 * b,
        thickness: i === 150 ? 0.1 + 3 * b : 2,
        attenuationDistance: i === 151 ? 0.05 + 5 * a : Infinity,
        attenuationColor: i === 151 ? mix(b).multiplyScalar(0.52) : new T.Color(white),
        dispersion: i === 152 ? 8 * a : 0,
      })
      const o = exhibit(m, i === 152 ? new T.CylinderGeometry(1.48, 1.48, 2.28, 3) : sphere())
      if (i === 152) o.rotation.set(0.3, 0.69, 0.86)
      if (G)
        line(
          [
            [-2, 0, 1.1],
            [0, 0, 0.8],
            [1.8, 0, -1],
          ],
          D,
        )
      return
    }

    if ([154, 164, 190, 434].includes(i)) {
      const f = 0.5 + 1.48 * b,
        r = 0.54 + 1.08 * a
      if (i === 434) {
        mesh(new T.SphereGeometry(1, 32, 20), basic(C, { transparent: true, opacity: 0.37 })).scale.set(
          0.19,
          1.4,
          0.36,
        )
        for (let j = -6; j <= 6; j++) {
          const y = j * (0.03 + 0.19 * a)
          line(
            [
              [-2, y, 0],
              [0, y, 0],
              [f, 0, 0],
              [2, y * (1 - 2 / f), 0],
            ],
            D,
          )
        }
        ball(0.061, white, f, 0, 0)
        if (G)
          line(
            [
              [-2, 0, 0],
              [2, 0, 0],
            ],
            C,
          )
        return
      }
      const radius = i === 164 ? r : 1.27
      const obj = ball(radius, basic(C, { transparent: true, opacity: 0.19, wireframe: v.wire }))
      if (i === 154) obj.scale.x = 0.3 + a
      const n = i === 154 ? 2 + Math.floor(b * 23) : 9
      for (let j = -3; j <= 3; j++) {
        const y = radius * j * 0.267,
          x = Math.sqrt(radius * radius - y * y) * (i === 154 ? 0.3 + a : 1)
        const pts = [vec(-x, y, 0), vec(x, y, 0)]
        if (i === 190) {
          pts[1].x = Math.min(x, -x + 3 * a)
          pts.forEach((p) => p.applyAxisAngle(vec(0, 0, 1), tau * b))
        }
        if (i === 154) {
          const step = (2 * radius * (0.3 + a)) / n,
            steps = []
          for (let u = 0; u <= n; u++) {
            const q = vec(-x + u * step, y, 0)
            steps.push(q)
            if (q.x > 0 && Math.hypot(q.x / (0.3 + a), q.y) >= radius - 1e-6) {
              pts[1] = q
              break
            }
          }
          dots(steps, 0.058, white)
          ball(0.052, D, ...pts[1].toArray())
        } else if (G)
          dots(
            sample(n, (t) => pts[0].clone().lerp(pts[1], t)),
            0.048,
            white,
          )
        if (i === 164) {
          const beta = Math.asin(y / radius),
            delta = Math.asin(Math.sin(beta) / 1.48) - beta
          const dir = vec(Math.cos(delta), Math.sin(delta), 0),
            length = -2 * dir.dot(pts[0])
          pts[1].copy(pts[0]).addScaledVector(dir, length)
          line([vec(-1.94, y, 0), pts[0]], white)
          line(
            [
              pts[1],
              pts[1].clone().addScaledVector(vec(Math.cos(2 * delta), Math.sin(2 * delta), 0), 1.15),
            ],
            mix(1 - Math.exp(-b * length), white, D),
          )
        }
        line(pts, D)
      }
      return i === 154 ? n + ' 区間で出口を探索' : ''
    }
    if (i >= 166 && i <= 184) {
      if (i === 176 || i === 177 || i === 178) {
        scene.environmentRotation.y = i === 178 ? 0 : a * tau
        scene.environmentIntensity = 0.1 + 1.8 * b
        if (i === 178) {
          for (const j of [-1, 1]) {
            const o = ball(
              0.87,
              standard({ metalness: 1, color: white, roughness: j < 0 ? a : b, wireframe: v.wire }),
              0.93 * j,
              0,
              0,
            )
            if (G) edges(o, 9)
          }
          return '左と右のぼけ幅を比較'
        }
        exhibit(
          standard({ roughness: i === 178 ? a : 0.065, metalness: 1, color: white }),
          i === 176 ? new T.BoxGeometry(2, 2, 2).rotateY(0.6).rotateX(0.28) : sphere(),
        )
        if (i === 176 && G) add(new T.AxesHelper(1.9))
        return ({ scene }) => {
          scene.environmentIntensity = i === 178 ? 1 : 0.1 + 1.8 * b
          scene.backgroundBlurriness = 0
        }
      }
      sun.visible = fill.visible = rim.visible = false
      const obj = exhibit(standard({ roughness: 0.42 }), new T.SphereGeometry(0.91, 48, 32))
      const base = box(3.7, 0.08, 3.3, standard({ color: 0x9496af }), 0, -1, 0)
      obj.position.y = 0.12
      const angle = tau * (a - 0.4),
        xy = [Math.sin(angle) * 2, 0.2 + 2 * b, Math.cos(angle) * 2]
      if (i === 166) add(new T.AmbientLight(mix(b), 0.2 + 3 * a))
      if (i === 167)
        lamp(new T.HemisphereLight(mix(a), mix(1 - a), 2.4), Math.sin(tau * b), Math.cos(tau * b), 0)
      if (i === 168) lamp(new T.DirectionalLight(white, 3), ...xy)
      if (i === 169) lamp(new T.PointLight(D, 3 + 25 * a, 6, 0.2 + 3 * b), 1.22, 0.91, 0.82)
      if (i === 170) lamp(new T.SpotLight(D, 24, 6, 0.17 + 0.94 * a, b), 1, 2, 1.5)
      if (i === 171) {
        RectAreaLightUniformsLib.init()
        lamp(new T.RectAreaLight(D, 6, 0.24 + 2 * a, 2.5 - 2 * a), 1, 1, 1.4).lookAt(
          Math.sin(b * tau),
          0,
          Math.cos(b * tau),
        )
      }
      if (i === 172 || i === 173) {
        renderer.shadowMap.enabled = true
        const l = lamp(new T.DirectionalLight(white, 3), i === 173 ? 2 * Math.cos(tau * b) : 1.3, 2, 1)
        l.castShadow = obj.castShadow = base.receiveShadow = true
        const r = i === 172 ? 2 ** (4 + Math.floor(6 * a)) : 256,
          d = i === 173 ? 0.55 + 5 * a : 2.3
        l.shadow.mapSize.set(r, r)
        l.shadow.bias = i === 172 ? -0.012 + 0.02 * b : -0.001
        Object.assign(l.shadow.camera, { near: 0.1, far: 9, left: -d, right: d, top: d, bottom: -d })
        l.shadow.camera.updateProjectionMatrix()
        add(new T.AmbientLight(white, 0.33))
        if (G)
          line(
            [
              [-d, -0.93, -d],
              [d, -0.93, -d],
              [d, -0.93, d],
              [-d, -0.93, d],
              [-d, -0.93, -d],
            ],
            D,
          )
        return r + '² · 影の範囲 ' + (d * 2).toFixed(1)
      }
      if (i === 174) {
        const map = pattern((g, w) => {
          const f = g.createRadialGradient(128, 128, 0, 128, 128, 128)
          f.addColorStop(0, 'black')
          f.addColorStop(1, 'transparent')
          g.fillStyle = f
          g.fillRect(0, 0, w, w)
        })
        const m = mesh(
          new T.PlaneGeometry(1 + 2.5 * a, 1 + 2.5 * a),
          basic(white, { map, transparent: true, opacity: b }),
          0,
          -0.946,
          0,
        )
        m.rotation.x = -Math.PI / 2
        add(new T.HemisphereLight(white, 0x888888, 2))
      }
      if (i === 175) {
        const sh = new T.SphericalHarmonics3()
        sh.coefficients[0].setScalar(2)
        sh.coefficients[1].set(1, 0.4, 0.1).multiplyScalar(Math.sin(angle))
        sh.coefficients[3].set(0.45, 1, 1).multiplyScalar(Math.cos(angle))
        add(new T.LightProbe(sh, 0.1 + 2 * b))
      }
      if (i === 182) {
        const x = 1.2,
          y = 1.25,
          r = 0.04 + 0.39 * a
        ball(r, basic(D), x, y, 0.4)
        lamp(new T.DirectionalLight(D, 1 + b * 3), x, y, 0.4)
        if (!G) lamp(new T.DirectionalLight(D, 1 + b * 3), x - 0.42, y, 0.4)
        return G ? '光を一回だけ計算' : '二重の光源を比較'
      }
      if (i === 183) {
        const bulb = ball(0.22, standard({ color: D, emissive: D, emissiveIntensity: a * 4 }), 1, 1, 1)
        lamp(new T.PointLight(D, 12, 0.6 + 4 * b), ...bulb.position.toArray())
      }
      if (i === 184) {
        lamp(new T.DirectionalLight(white, 0.5 + 3 * a), -2, 1, 2)
        lamp(new T.DirectionalLight(D, 3 * (1 - a)), 2, 0, 1)
        lamp(new T.DirectionalLight(C, 3), 2 * Math.cos(b * tau), 1, -1.4)
      }
      return
    }
    // Local shading studies. Vectors in view space, patterns in object space.
    const code = {
      111: 'float k=pow(max(0.,dot(V,normalize(vec3(B-.5,.0,.6)))),24.); col=C*(.16+max(0.,N.z)*.42)+D*k*A*2.;',
      114: 'col=mix(C,D,smoothstep(4.+2.*A,6.2+3.*B,-P.z));',
      115: 'float n=2.+floor(A*6.);col=C*(.08+floor(clamp(dot(N,L)+B-.5,0.,1.)*n)/n)+D*step(.96,dot(N,L));',
      116: 'float r=length(fract(U*mix(3.,9.,B))-.5);if(r<A*.64)discard;col=C*lit;',
      139: 'vec3 d=abs(Q);float k=max(min(d.x,d.y),max(min(d.y,d.z),min(d.x,d.z)));col=mix(C,D,smoothstep(1.-A*.44-.01,1.,k)*step(noise2(U*62.),B))*lit;',
      140: 'float k=noise2(vec2(Q.x*mix(4.,60.,B),Q.y*2.));col=mix(C,D*.18,smoothstep(.25,1.,k-Q.y*A))*lit;',
      149: 'vec3 w=pow(abs(normalize(Q)),vec3(1.+B*10.));w/=dot(w,vec3(1));vec3 p=sin(Q*(4.+24.*A));col=mix(C,D,.5+.5*dot(w,p.yzx*p.zxy))*lit;',
      156: 'float k=dot(N.xy,vec2(cos(B*6.28),sin(B*6.28)));col=(.5+.45*cos(vec3(0.,2.1,4.2)+k*(3.+30.*A)))*lit;',
      162: 'vec2 p=U*vec2(21.,12.);float m=9.,s=9.;for(int j=-1;j<=1;j++)for(int h=-1;h<=1;h++){vec2 o=vec2(h,j);vec2 z=floor(p)+o;float d=length(o+vec2(hash(z),hash(z+9.))-fract(p));s=min(s,max(m,d));m=min(m,d);}col=mix(C,D*.13,B*(1.-smoothstep(0.,.01+A*.25,s-m)))*lit;',
      165: 'col=mix(C*.32,mix(C,D,B),pow(1.-max(dot(V,N),0.),.3+6.*A));',
      187: 'float k=max(0.,dot(-N,normalize(vec3(sin(B*6.28),.2,cos(B*6.28)))));col=C*.15+D*A*k;',
      188: 'float k=(.2+A*(1.-abs(U.x-.5)*2.))*(1.+abs(sin(U.y*35.+abs(U.x-.5)*8.)));col=C*exp(-k*B*3.)+.05;',
      189: 'float k=1000.+A*10000.;col=vec3(1.,1.56,2.22)/(exp(vec3(22135.,26160.,31973.)/k)-1.);col=col/max(.000001,max(col.x,max(col.y,col.z)))*lit;',
      191: 'col=C*(.06+max(0.,(dot(N,normalize(vec3(sin(B*6.28),.2,cos(B*6.28))))+A)/(1.+A)));',
      192: 'vec3 H=normalize(V+normalize(vec3(sin(B*6.28),.3,cos(B*6.28))));float k=.02+.9*A*A;float d=1.+pow(max(0.,dot(N,H)),2.)*(k*k-1.);col=C*.15+D*.18*k*k/(d*d);',
      198: 'col=(.52+.46*cos(vec3(0.,2.1,4.2)+U.y*(1.+8.*A)*6.28+B*6.28))*lit;',
      199: 'vec3 e=mix(D,vec3(.36,.07,.98),A);float t=clamp(U.x+.8*(B-.5),0.,1.);col=U.y>.5?toRGB(mix(lab(C),lab(e),t)):mix(C,e,t);',
    }[i]
    if (!code) throw Error('Missing W2 lesson ' + i)
    const shader = new T.ShaderMaterial({
      uniforms: {
        A: { value: a },
        B: { value: b },
        C: { value: new T.Color(C) },
        D: { value: new T.Color(D) },
      },
      vertexShader: `varying vec3 Q,P,N0;varying vec2 U;void main(){Q=position;U=uv;N0=normalMatrix*normal;P=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(P,1.);}`,
      fragmentShader: `uniform float A,B; uniform vec3 C,D; varying vec3 Q,P,N0;varying vec2 U;
 float hash(vec2 p){return fract(sin(dot(p,vec2(43.3,29.7)))*1736.21);}
 float noise2(vec2 p){vec2 k=floor(p),f=smoothstep(0.,1.,fract(p));return mix(mix(hash(k),hash(k+vec2(1,0)),f.x),mix(hash(k+vec2(0,1)),hash(k+1.),f.x),f.y);}
 const mat3 M=mat3(.41222,.21190,.08830,.53633,.68070,.28172,.05145,.10740,.62998);
 const mat3 H0=mat3(.21045,1.97799,.02590,.79362,-2.42859,.78277,-.00407,.45060,-.80868);
 vec3 lab(vec3 c){return H0*pow(M*c,vec3(1./3.));}
 vec3 toRGB(vec3 h){vec3 c=inverse(H0)*h;return inverse(M)*(c*c*c);}
 void main(){vec3 V=normalize(-P),N=normalize(N0),L=normalize(vec3(.4,.72,.7)),col=C;float lit=.22+.81*max(0.,dot(N,L));
 ${code}
 gl_FragColor=vec4(max(col,vec3(0.)),1.);
 #include <colorspace_fragment>
 }`,
    })
    const g =
      i === 139
        ? new T.BoxGeometry(2, 2, 2)
        : i === 199 || i === 116
          ? new T.PlaneGeometry(3.45, 2.34, 12, 12)
          : sphere()
    const o = exhibit(shader, g)
    if (i === 139) o.rotation.set(0.46, 0.66, 0.06)
    if (i === 162) ((o.scale.x = 0.8), (o.scale.y = 1.2))
    if (i === 187 || i === 188) o.scale.set(0.62, 1.22, 0.12)
    if (i === 199) return '上 Oklab ／ 下 線形 RGB'
    if (i === 189) return Math.round(1000 + a * 10000) + ' K'
  },
)
