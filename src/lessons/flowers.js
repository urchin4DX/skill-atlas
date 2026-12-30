import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { dispose } from '../viewer'
function flower(v) {
  const parts = []
  function add(geo, mix) {
    const a = []
    for (let i = 0; i < geo.attributes.position.count; i++) a.push(...mix)
    geo.setAttribute('color', new T.Float32BufferAttribute(a, 3))
    parts.push(geo)
  }
  add(new T.CylinderGeometry(0.008, 0.011, 0.56, 4).translate(0, 0.28, 0), [0, 1, 0])
  for (let i = 0; i < 2; i++)
    add(
      new T.SphereGeometry(1, 4, 2)
        .scale(0.035, 0.138, 0.013)
        .rotateZ(i ? 0.64 : -0.65)
        .translate(i ? -0.077 : 0.075, 0.27, 0),
      [0, 1, 0],
    )
  if (!v.stems) {
    for (let i = 0; i < 7; i++)
      add(
        new T.SphereGeometry(1, 5, 3)
          .scale(0.033, 0.012, 0.065)
          .rotateX(-0.23)
          .translate(0, 0.01, 0.067)
          .rotateY((i * 6.283) / 7)
          .scale(v.size, v.size, v.size)
          .translate(0, 0.56, 0),
        [1, 0, 0],
      )
    add(new T.SphereGeometry(0.041 * v.size, 5, 3).scale(1, 0.72, 1).translate(0, 0.58, 0), [0, 0, 1])
  }
  const g = mergeGeometries(parts)
  parts.forEach((p) => p.dispose())
  return g
}
export default (root) => {
  let last, tiles
  const time = { value: 0 },
    wind = { value: 0 },
    start = { value: new T.Color() },
    end = { value: new T.Color() }
  const base = new T.Mesh(
    new T.CylinderGeometry(2.22, 2.05, 0.2, 64),
    new T.MeshStandardMaterial({ color: '#275237' }),
  )
  base.position.y = -0.49
  root.add(base)
  const grid = new T.GridHelper(4.4, 5, 0xe6f7ff, 0xadedea)
  grid.position.y = -0.37
  root.add(grid)
  return {
    update({ v, t, low }) {
      time.value = t
      wind.value = v.still ? 0 : v.wind
      grid.visible = v.tiles
      start.value.set(v.body)
      end.value.set(v.ink)
      const key = [v.size, v.seed, v.count, v.stems, low].join()
      if (last === key) return
      if (tiles) dispose(tiles)
      last = key
      tiles = new T.Group()
      root.add(tiles)
      const geo = flower(v),
        m = new T.MeshStandardMaterial({ side: T.DoubleSide, vertexColors: true })
      m.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, { time, wind, start, end })
        shader.vertexShader =
          'uniform float time,wind; uniform vec3 start,end;\n' +
          shader.vertexShader.replace(
            '#include <begin_vertex>',
            `
    #include <begin_vertex>
    vec3 origin=instanceMatrix[3].xyz;
    float a=sin(dot(origin.xz,vec2(2.3,1.7))-time*2.);
    transformed.x+=a*wind*position.y*position.y*.48;
    float f=fract(sin(dot(origin.xz,vec2(34.24,72.73)))*682.);
    vColor=color.r*mix(start,end,f)+color.g*vec3(.046,.29,.083)+color.b*vec3(1.,.48,.04);
   `,
          )
      }
      let seed = v.seed
      const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
      const buckets = Array.from({ length: 25 }, () => [])
      for (let i = 0; i < (low ? Math.min(v.count, 250) : v.count); i++) {
        const r = Math.sqrt(rand()) * 2.13,
          az = rand() * Math.PI * 2
        const o = new T.Object3D()
        o.position.set(r * Math.cos(az), -0.4, r * Math.sin(az))
        o.rotation.set(rand() * 0.54, rand() * 6.28, rand() * 0.4 - 0.2)
        o.scale.setScalar(0.54 + rand() * 0.64)
        o.updateMatrix()
        buckets[Math.floor(o.position.x / 0.88 + 2.5) + 5 * Math.floor(o.position.z / 0.88 + 2.5)].push(
          o.matrix,
        )
      }
      for (const ms of buckets)
        if (ms.length) {
          const tile = new T.InstancedMesh(geo, m, ms.length)
          ms.forEach((mat, i) => tile.setMatrixAt(i, mat))
          tile.computeBoundingSphere()
          tile.boundingSphere.radius += 0.3
          tiles.add(tile)
        }
    },
  }
}
