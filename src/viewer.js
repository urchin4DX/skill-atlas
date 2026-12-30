import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { VertexNormalsHelper } from 'three/addons/helpers/VertexNormalsHelper.js'
import defs from './spec'
import { active } from './state'

const loaders = import.meta.glob('./lessons/*.js')
const mode = (id) =>
  ({
    V001: 'box',
    V058: 'slice',
    V059: 'hopf',
    V073: 'march',
    V155: 'gem',
    V153: 'film',
    V273: 'flowers',
    V282: 'water',
    V317: 'cloud',
    V360: 'sparks',
    V385: 'cloth',
    V377: 'morph',
  })[id] || defs[id]?.wave
export const home = (id) =>
  ({
    V001: [3.8, 2.7, 5.2],
    V058: [1.6, 3.2, 5.9],
    V059: [0.1, 4.05, 6.95],
    V073: [3, 2.3, 5.35],
    V155: [2.6, 2.6, 5.6],
    V273: [2.1, 2.8, 5.4],
    V282: [2.4, 3, 5.4],
    V385: [1, 0, 6.7],
  })[id] || [0.4, 0.55, 6.6]

function studio() {
  const w = 256,
    h = 128,
    a = new Float32Array(w * h * 4)
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const u = i / w,
        v = j / h
      const b =
        0.06 +
        Math.pow(v, 3) * 0.62 +
        (v > 0.53 && v < 0.86 && Math.abs(((u * 5) % 1) - 0.5) < 0.19 ? 3 : 0) +
        (v > 0.28 && v < 0.31 ? 2 : 0) +
        (u > 0.1 && u < 0.16 && v > 0.42 && v < 0.88 ? 4 : 0)
      a.set([b * (0.68 + 0.42 * u), b * 0.88, b * 1.14, 1], (j * w + i) * 4)
    }
  const tex = new T.DataTexture(a, w, h, T.RGBAFormat, T.FloatType)
  tex.mapping = T.EquirectangularReflectionMapping
  tex.needsUpdate = true
  return tex
}
export function dispose(root) {
  const assets = new Set()
  root.traverse((o) => {
    if (o.isInstancedMesh) o.dispose()
    o.userData.cleanup?.()
    o.shadow?.dispose()
    if (o.geometry) assets.add(o.geometry)
    for (const m of [o.material].flat().filter(Boolean)) {
      assets.add(m)
      for (const x of Object.values(m)) if (x?.isTexture) assets.add(x)
    }
  })
  assets.forEach((o) => o.dispose())
  root.removeFromParent()
}
export function viewer(host, report, failure) {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  })
  const canvas = renderer.domElement
  host.replaceChildren(canvas)
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(38, 1, 0.05, 60)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  controls.minDistance = 2.3
  controls.maxDistance = 15
  controls.autoRotateSpeed = 0.86
  const sun = new T.DirectionalLight(),
    fill = new T.HemisphereLight(0xcbdfff, 0x786fa2),
    rim = new T.DirectionalLight(0x9ad8ff, 2)
  const axes = new T.AxesHelper(2.45)
  rim.position.set(-3, 2, -4)
  scene.add(sun, rim, fill, axes)
  let env,
    group,
    lesson,
    extra,
    quality = '自動',
    low = false,
    frame = 0,
    seq = 0,
    visible = true,
    lost = false
  let suspended = false
  let state,
    dirty = true,
    prev = 0,
    start = 0,
    frames = 0,
    slow = 0,
    drag = null,
    metrics = {}
  function wake() {
    dirty = true
    if (!frame && !suspended && !document.hidden && visible && !lost && lesson)
      frame = requestAnimationFrame(draw)
  }
  function size() {
    const w = host.clientWidth,
      h = host.clientHeight
    if (w * h === 0) return
    const heavy = ['V317', 'V155', 'V073'].includes(state?.id)
    const budget =
      state?.id === 'V317'
        ? low
          ? 54000
          : 190000
        : heavy
          ? low
            ? 82000
            : 410000
          : low
            ? 290000
            : 1380000
    const d = Math.min(devicePixelRatio, low ? 0.81 : 1.6, Math.sqrt(budget / (w * h)))
    renderer.setSize(Math.floor(w * d), Math.floor(h * d), false)
    camera.aspect = w / h
    camera.fov =
      (2 *
        Math.atan((Math.tan((19 * Math.PI) / 180) / Math.min(1, w / h)) * (h < 450 ? 1.13 : 1)) *
        180) /
      Math.PI
    camera.updateProjectionMatrix()
    wake()
  }
  const resized = new ResizeObserver(size)
  resized.observe(host)
  function rest() {
    if (document.hidden || !visible || lost || suspended) {
      cancelAnimationFrame(frame)
      frame = 0
      prev = frames = start = 0
      release()
    } else wake()
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    rest()
  }).observe(host)
  document.addEventListener('visibilitychange', rest)
  controls.addEventListener('change', wake)
  function release() {
    lesson?.end?.()
    drag = null
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!state.input || !lesson || drag !== null) return
    drag = e.pointerId
    canvas.setPointerCapture(drag)
    interact(e, true)
  })
  function interact(e, first) {
    const r = canvas.getBoundingClientRect()
    const pos = new T.Vector2(
      (2 * (e.clientX - r.left)) / r.width - 1,
      1 - (2 * (e.clientY - r.top)) / r.height,
    )
    const ray = new T.Raycaster()
    ray.setFromCamera(pos, camera)
    lesson?.touch?.(ray, first, state.time)
    wake()
  }
  canvas.addEventListener('pointermove', (e) => {
    if (drag === e.pointerId) interact(e, false)
  })
  for (const event of ['pointerup', 'lostpointercapture', 'pointercancel'])
    canvas.addEventListener(event, (e) => {
      if (e.pointerId === drag) release()
    })
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    lost = true
    rest()
    failure('描画を休止中です。復旧を待つか静止見本に切り替えてください。')
  })
  canvas.addEventListener('webglcontextrestored', () => {
    lost = false
    failure('')
    load(state, quality).catch((e) => failure(e.message))
  })
  renderer.debug.onShaderError = (gl, prog, vs, fs) => {
    console.error(gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs))
    failure('端末でシェーダーを作成できません。静止見本を選択してください。')
  }
  function end() {
    seq++
    release()
    cancelAnimationFrame(frame)
    frame = 0
    if (group) dispose(group)
    group = null
    lesson = null
    extra = null
    scene.environment = null
    renderer.shadowMap.enabled = false
    scene.environmentRotation.set(0, 0, 0)
    sun.visible = fill.visible = rim.visible = true
    env?.dispose()
    env = null
    renderer.renderLists.dispose()
    renderer.clear()
  }
  function update(s, resetCamera = false) {
    state = s
    controls.enabled = !s.input
    if (!s.input) release()
    controls.autoRotate = s.orbit && !s.input
    if (resetCamera) {
      camera.position.fromArray(s.camera || home(s.id))
      camera.lookAt(0, 0, 0)
      controls.update(0)
    }
    wake()
  }
  async function load(s, q) {
    end()
    const version = seq
    quality = q
    low = q === '軽量'
    slow = frames = start = prev = 0
    metrics = {}
    controls.maxPolarAngle = s.id === 'V282' ? Math.PI * 0.49 : Math.PI
    update(s, true)
    size()
    const [module, overlay] = await Promise.all([
      loaders['./lessons/' + mode(s.id) + '.js'](),
      s.values.sparks ? loaders['./lessons/sparks.js']() : null,
    ])
    if (seq !== version) return
    group = new T.Group()
    scene.add(group)
    if (
      s.values.metal !== undefined ||
      (mode(s.id) === 'W2' &&
        [106, 107, 108, 109, 110, 150, 151, 152, 176, 177, 178].includes(+s.id.slice(1)))
    )
      scene.environment = env = studio()
    lesson = module.default(group, Number(s.id.slice(1)))
    if (overlay) extra = overlay.default(group, true)
    wake()
  }
  function draw(now) {
    frame = 0
    if (!lesson || document.hidden || lost || !visible || suspended) return
    const dt = prev ? Math.min((now - prev) * 0.001, 0.1) : 0
    prev = now
    dirty = false
    const playing = state.playing && (defs[state.id].time || Object.keys(state.auto).length || extra)
    if (playing) state.time += dt * state.speed
    controls.update(dt)
    const v = active(state)
    axes.visible = v.axes
    sun.position.set(Math.sin(v.angle * 0.0174533) * 4, 3, Math.cos(v.angle * 0.0174533) * 4)
    sun.color.set(v.lamp || '#fff')
    sun.intensity = (v.light ?? 1) * 2.15
    fill.intensity = 0.84
    scene.environmentIntensity = 0.72
    const ctx = {
      v,
      t: state.time,
      dt: playing ? dt * state.speed : 0,
      low,
      camera,
      light: sun.position,
      scene,
      renderer,
      sun,
      fill,
      rim,
      playing,
    }
    try {
      const info = lesson.update(ctx) || ''
      extra?.update(ctx)
      renderer.render(scene, camera)
      if (!start) start = now
      else frames++
      if (now - start > 1100) {
        const fps = Math.round((frames * 1000) / (now - start))
        if (playing || controls.autoRotate) {
          metrics.fps = fps
          slow = fps < 24 ? slow + 1 : 0
          if (quality === '自動' && !low && slow >= 2) {
            low = true
            size()
          }
        } else metrics.fps = null
        frames = 0
        start = now
      }
      report(
        {
          fps: playing || controls.autoRotate ? metrics.fps : null,
          ...renderer.info.render,
          width: canvas.width,
          height: canvas.height,
          low,
          info,
        },
        v,
      )
    } catch (e) {
      console.error(e)
      failure('描画エラー。軽量版または静止見本を選択してください。')
      return
    }
    if (playing || controls.autoRotate || dirty) wake()
    else {
      prev = frames = start = 0
    }
  }
  return {
    load,
    update,
    end,
    suspend(on) {
      suspended = on
      rest()
    },
    thumbnail() {
      if (!lesson || lost || !canvas.width || !canvas.height) return
      const c = document.createElement('canvas')
      c.width = 144
      c.height = 112
      const ctx = c.getContext('2d')
      ctx.fillStyle = active(state).bg
      ctx.fillRect(0, 0, c.width, c.height)
      renderer.render(scene, camera)
      const factor = Math.min(c.width / canvas.width, c.height / canvas.height)
      const w = canvas.width * factor,
        h = canvas.height * factor
      ctx.drawImage(canvas, (c.width - w) / 2, (c.height - h) / 2, w, h)
      const url = c.toDataURL('image/webp', 0.73)
      if (url.startsWith('data:image/webp;')) return url
    },
    camera: () => camera.position.toArray(),
    zoom(f) {
      camera.position.multiplyScalar(f)
      controls.update()
      wake()
    },
  }
}

export function surface(g, build, keys) {
  let last, base, m, helpers
  return {
    update(ctx) {
      const { v, low } = ctx
      const key = JSON.stringify([low, ...keys.map((k) => v[k]), v.wire, v.dots, v.faces, v.normals])
      if (key !== last) {
        if (base) dispose(base)
        last = key
        base = new T.Group()
        g.add(base)
        const spec = build(base, ctx)
        m = spec.mesh
        helpers = spec
        if (v.dots && !m.isInstancedMesh) {
          const dot = new T.Points(m.geometry, new T.PointsMaterial({ color: '#d5fff6', size: 0.033 }))
          m.add(dot)
        }
        if (v.normals) base.add(new VertexNormalsHelper(m, 0.115, 0xffcb64))
      }
      const mat = m.material
      mat.wireframe = !!v.wire
      mat.opacity = v.faces ? 0 : (v.opacity ?? 1)
      mat.transparent = mat.opacity < 1
      mat.depthWrite = !v.faces
      mat.polygonOffset = true
      mat.polygonOffsetFactor = 1
      mat.polygonOffsetUnits = 1
      mat.roughness = v.coat === 'マット' ? 0.95 : v.coat === '金属' ? 0.16 : v.rough
      mat.metalness = v.coat === 'マット' ? 0 : v.coat === '金属' ? 1 : v.metal
      const effect = v.coat === '薄膜干渉' ? 1 : v.off ? 0 : v.strength || 0
      mat.iridescence = effect
      mat.iridescenceIOR = v.ior
      mat.iridescenceThicknessRange = [v.film, v.film]
      return helpers.tick?.(ctx) ?? helpers.info
    },
  }
}
export function solid(group, geo, colored = true) {
  const mesh = new T.Mesh(geo, new T.MeshPhysicalMaterial({ vertexColors: colored, side: T.DoubleSide }))
  group.add(mesh)
  return mesh
}
export function gradient(geo, v) {
  const p = geo.attributes.position,
    c = new T.Color(v.body),
    b = new T.Color(v.ink)
  const colors = []
  for (let i = 0; i < p.count; i++)
    colors.push(
      ...c
        .clone()
        .lerp(b, T.MathUtils.clamp(0.5 - p.getY(i) * 0.45, 0, 1))
        .toArray(),
    )
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  return geo
}
