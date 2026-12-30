import * as T from 'three'
import { surface } from '../viewer'
const tau = 2 * Math.PI
export function fiber(theta, phi) {
  const project = (t) => {
    const a = Math.cos(theta / 2),
      b = Math.sin(theta / 2)
    return new T.Vector3(a * Math.cos(t), a * Math.sin(t), b * Math.cos(t + phi)).divideScalar(
      1 - b * Math.sin(t + phi),
    )
  }
  // Circumcircle through three stereographic samples. Sample this circle uniformly.
  const A = project(0),
    u = project(tau / 3).sub(A),
    v = project((2 * tau) / 3).sub(A)
  const z = u.clone().cross(v)
  const c = A.clone().addScaledVector(
    v.clone().cross(z).multiplyScalar(u.lengthSq()).add(z.clone().cross(u).multiplyScalar(v.lengthSq())),
    0.5 / z.lengthSq(),
  )
  return { center: c, normal: z.normalize(), radius: A.distanceTo(c) }
}
// All points on the chosen latitude give circles of the same radius.
// Share the tube geometry and only upload new transforms or colors on edits.
export default (group) =>
  surface(
    group,
    (root, { v, low }) => {
      const total = v.solo ? 2 : v.rings
      const geo = new T.TorusGeometry(1, 0.01, low ? 7 : 12, low ? 80 : 160)
      const { position, normal } = geo.attributes
      const axis = position.array.map((x, i) => x - normal.array[i] * 0.01)
      const mesh = new T.InstancedMesh(geo, new T.MeshPhysicalMaterial({ side: T.DoubleSide }), total)
      mesh.frustumCulled = false
      root.add(mesh)
      let markers,
        dots,
        shape = '',
        palette = ''
      if (v.base) {
        markers = new T.InstancedMesh(
          new T.SphereGeometry(0.036, 10, 7),
          new T.MeshBasicMaterial(),
          total,
        )
        markers.frustumCulled = false
        root.add(
          markers,
          new T.Mesh(
            new T.SphereGeometry(0.56, 20, 14),
            new T.MeshBasicMaterial({
              wireframe: true,
              color: 0xa0dfff,
              opacity: 0.19,
              transparent: true,
            }),
          ),
        )
      }
      if (v.dots) {
        const all = new T.BufferGeometry()
        all.setAttribute(
          'position',
          new T.BufferAttribute(new Float32Array(position.count * 3 * total), 3),
        )
        dots = new T.Points(all, new T.PointsMaterial({ color: 0xd5fff6, size: 0.018 }))
        dots.frustumCulled = false
        root.add(dots)
      }
      root.rotation.set(-0.27, 0.45, -0.23)
      return {
        mesh,
        tick({ v }) {
          const paint = v.hue + ',' + v.palette
          if (paint !== palette) {
            palette = paint
            for (let j = 0; j < total; j++) {
              const c = new T.Color().setHSL(
                ((v.hue + (v.palette * j) / total) % 360) / 360,
                0.95,
                0.61,
                T.SRGBColorSpace,
              )
              mesh.setColorAt(j, c)
              markers?.setColorAt(j, c)
            }
            mesh.instanceColor.needsUpdate = true
            if (markers) markers.instanceColor.needsUpdate = true
          }
          const key = [v.latitude, v.tube, v.spread].join()
          if (key === shape) return
          shape = key
          const a = T.MathUtils.degToRad(v.latitude),
            scale = 1.99 / (1 / Math.cos(a / 2) + Math.tan(a / 2))
          const point = new T.Vector3(),
            m = new T.Matrix4()
          for (let j = 0; j < total; j++) {
            const phi = (j / total) * T.MathUtils.degToRad(v.spread)
            const { center, normal: n, radius } = fiber(a, phi)
            if (j === 0) {
              for (let i = 0; i < axis.length; i++)
                position.array[i] = axis[i] * radius * scale + normal.array[i] * v.tube
              position.needsUpdate = true
            }
            m.makeRotationFromQuaternion(
              new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), n),
            ).setPosition(center.multiplyScalar(scale))
            mesh.setMatrixAt(j, m)
            if (dots)
              for (let i = 0; i < position.count; i++)
                point
                  .fromBufferAttribute(position, i)
                  .applyMatrix4(m)
                  .toArray(dots.geometry.attributes.position.array, (j * position.count + i) * 3)
            markers?.setMatrixAt(
              j,
              m.makeTranslation(
                0.57 * Math.sin(a) * Math.cos(phi),
                -0.57 * Math.sin(a) * Math.sin(phi),
                0.57 * Math.cos(a),
              ),
            )
          }
          mesh.instanceMatrix.needsUpdate = true
          if (markers) markers.instanceMatrix.needsUpdate = true
          if (dots) dots.geometry.attributes.position.needsUpdate = true
        },
      }
    },
    ['rings', 'solo', 'base'],
  )
