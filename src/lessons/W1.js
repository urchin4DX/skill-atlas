import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lesson, vec, tau } from '../workshop'
export default lesson(
  ({ i, layer, v, C, D, G, a, b, c, add, mesh, box, ball, dots, line, edges, sample, tube, input }) => {
    const R = 0.65 + 1.1 * a,
      N = Math.round(3 + 24 * b),
      theta = tau * a,
      arc = 0.1 + b * (tau - 0.1)
    const shapes = {
      2: () => new T.SphereGeometry(R, 32, N),
      3: () => new T.SphereGeometry(1.42, 40, 22, theta, arc, 0, 0.1 + c * (Math.PI - 0.1)),
      4: () => new T.PlaneGeometry(2.9, 2.4, 1 + Math.round(a * 16), N),
      5: () => new T.CircleGeometry(R, 48, 0, arc),
      6: () => new T.RingGeometry(0.12 + a * 0.8, 1.05 + b * 0.8, 64),
      7: () => new T.CylinderGeometry(0.28 + b, 1.1, 2.3, 3 + Math.floor(a * 21)),
      8: () => new T.ConeGeometry(0.46 + b, 1 + 2.4 * a, 32),
      9: () => new T.CapsuleGeometry(0.28 + 0.55 * b, 0.2 + 1.8 * a, 8, 32),
      10: () => new T.TorusGeometry(0.8 + 0.6 * a, 0.09 + 0.4 * b, 20, 72, 0.2 + c * (tau - 0.2)),
      11: () =>
        new T.TorusKnotGeometry(
          0.89,
          0.065 + c * 0.23,
          240,
          12,
          1 + Math.floor(4 * a),
          2 + Math.floor(5 * b),
        ),
      12: () => new T.TetrahedronGeometry(R, Math.floor(b * 5)),
      13: () => new T.OctahedronGeometry(R, Math.floor(b * 5)),
      14: () => new T.DodecahedronGeometry(R, Math.floor(b * 5)),
      15: () => new T.IcosahedronGeometry(R, Math.floor(b * 5)),
      16: () => {
        const g = new T.BufferGeometry()
        g.setAttribute(
          'position',
          new T.Float32BufferAttribute([0, 0.2 + 2 * a, 0, -1, -0.9, 1, 1, -0.9, 1, 0, -0.9, -1], 3),
        )
        g.setIndex([0, ...(b < 0.5 ? [2, 1] : [1, 2]), 0, 2, 3, 0, 3, 1, 1, 3, 2])
        g.computeVertexNormals()
        return g
      },
      17: () => {
        const path = sample(
          32,
          (t) => new T.Vector2(0.55 + a * 0.66 * Math.sin(t * 5) + 0.27 * t, 2.7 * t - 1.35),
        )
        if (G) line(path.map((p) => [0, p.y, p.x])).rotation.set(0.26, 0.44, 0)
        return new T.LatheGeometry(path, 48, 0, arc)
      },
      18: () => {
        const s = new T.Shape()
        for (let j = 0; j <= 10; j++) {
          let r = j % 2 ? 0.67 : 1.2
          s[j ? 'lineTo' : 'moveTo'](r * Math.cos((tau * j) / 10), r * Math.sin((tau * j) / 10))
        }
        return new T.ExtrudeGeometry(s, {
          depth: 0.1 + 1.75 * a,
          bevelSize: 0.16 * b,
          bevelThickness: 0.16 * b,
          bevelSegments: 4,
        }).center()
      },
      19: () =>
        new T.TubeGeometry(
          new T.CatmullRomCurve3(
            sample(30, (t) =>
              vec(1.03 * Math.cos(t * tau * 1.5), t * 2.4 - 1.2, a * 1.35 * Math.sin(t * tau * 1.5)),
            ),
          ),
          100,
          0.06 + 0.28 * b,
          16,
        ),
    }
    if (shapes[i]) {
      const g = shapes[i](),
        o = mesh(g)
      o.rotation.set(0.26, i === 4 ? 0.22 : 0.44, 0)
      if (i === 16) {
        o.material.side = T.FrontSide
        o.add(new T.Mesh(g, new T.MeshBasicMaterial({ side: T.BackSide, color: D })))
      }
      if (i === 9 && G) {
        const h = 0.1 + 0.9 * a
        o.geometry.clearGroups()
        o.material.vertexColors = true
        const p = g.attributes.position,
          colors = []
        for (let k = 0; k < p.count; k++)
          colors.push(...new T.Color(Math.abs(p.getY(k)) > h ? D : C).toArray())
        g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
        o.material.color.set('white')
      }
      if (G || [4, 12, 13, 14, 15, 16].includes(i)) edges(o, G ? 0 : 1)
      if (G) {
        const p = new T.Points(g, new T.PointsMaterial({ size: 0.04, color: 0xffffff }))
        o.add(p)
      }
      return Math.floor((g.index || g.attributes.position).count / 3) + ' 三角形'
    }
    if (i <= 24) {
      const geo = new T.IcosahedronGeometry(1.45, i === 21 ? 2 : Math.round(1 + 5 * a))
      if (i === 24) {
        const p = []
        for (let j = 0; j < N; j++) {
          const t = (j / N) * tau
          p.push(vec(Math.cos(t), Math.sin(t), -0.8), vec(Math.cos(t + theta), Math.sin(t + theta), 0.8))
        }
        add(
          new T.LineSegments(
            new T.BufferGeometry().setFromPoints(p),
            new T.LineBasicMaterial({ color: C }),
          ),
        )
        if (G) dots(p)
        geo.dispose()
        return
      }
      if (i === 21) mesh(geo, C).scale.setScalar(0.973)
      if (i === 23) add(new T.Points(geo, new T.PointsMaterial({ color: D, size: 0.03 + a * 0.16 })))
      else
        add(
          new T.LineSegments(
            i === 21 ? new T.EdgesGeometry(geo, a * 24) : new T.WireframeGeometry(geo),
            new T.LineBasicMaterial({ color: D }),
          ),
        )
      if (i === 21) {
        if (G)
          add(
            new T.LineSegments(
              new T.WireframeGeometry(geo),
              new T.LineBasicMaterial({ color: 0xffffff }),
            ),
          ).scale.setScalar(0.98)
      } else if (G) mesh(geo).scale.setScalar(0.99)
      else if (i !== 23) geo.dispose()
      return
    }
    if (i === 25 || i === 26) {
      const n = i === 25 ? 3 + Math.floor(74 * a) : 24,
        parts = []
      const mat = new T.MeshStandardMaterial({ wireframe: v.wire })
      const base = new T.OctahedronGeometry(0.17),
        inst = new T.InstancedMesh(base, mat, n)
      for (let j = 0; j < n; j++) {
        const t = j * 2.4,
          r = Math.sqrt((j + 0.5) / n) * (1.1 + b * 0.8),
          x = r * Math.cos(t),
          y = r * Math.sin(t)
        if (i === 25) {
          inst.setMatrixAt(j, new T.Matrix4().makeTranslation(x, y, 0.28 * Math.sin(t)))
          inst.setColorAt(j, new T.Color(C).lerp(new T.Color(D), j / n))
        } else {
          const k = j % (1 + Math.floor(3 * a)),
            g = [
              () => new T.BoxGeometry(0.3, 0.3, 0.3).toNonIndexed(),
              () => base.clone(),
              () => new T.TetrahedronGeometry(0.23),
              () => new T.IcosahedronGeometry(0.17),
            ][k]()
          if (G) mesh(g, k % 2 ? D : C, x, y, k * 0.43 - 0.5)
          else parts.push(g.translate(x, y, 0))
        }
      }
      if (i === 25) {
        if (G) {
          for (let j = 0; j < n; j++) {
            const m = mesh(base, new T.MeshStandardMaterial({ wireframe: v.wire }))
            inst.getMatrixAt(j, m.matrix)
            m.matrix.decompose(m.position, m.quaternion, m.scale)
            inst.getColorAt(j, m.material.color)
          }
          inst.dispose()
          mat.dispose()
        } else add(inst)
      } else {
        if (!G) mesh(mergeGeometries(parts))
        base.dispose()
        mat.dispose()
        inst.dispose()
        parts.forEach((g) => g.dispose())
      }
      return n + ' 個'
    }
    if (i === 27) {
      const lod = add(new T.LOD()),
        cut = 3 + 8 * a
      for (const j of [0, 1]) {
        const m = mesh(new T.IcosahedronGeometry(1.47, j ? 0 : 1 + Math.floor(b * 6)), G && j ? D : C)
        lod.addLevel(m, j ? cut : 0)
      }
      return ({ camera }) => {
        lod.update(camera)
        return (
          '距離 ' +
          camera.position.length().toFixed(1) +
          ' / 切替 ' +
          cut.toFixed(1) +
          ' · ' +
          lod.levels[lod.getCurrentLevel()].object.geometry.attributes.position.count / 3 +
          ' 面'
        )
      }
    }
    if (i === 120) {
      const p = sample(180, (t) => vec(Math.cos(12 * t), 3 * t - 1.5, Math.sin(12 * t)))
      line(p, C, 0.04 + 0.55 * a, 0.025 + 0.38 * b)
      if (G) dots(p.filter((_, j) => j % 10 === 0))
      return
    }
    if (i === 409) {
      const h = 0.1 + a * 2.2
      for (const j of [0, 1]) {
        const l = j ? 2.4 - h : h
        const m = mesh(
          new T.CylinderGeometry(1, 1, l, 8),
          j ? D : C,
          0,
          j ? h / 2 + b * 0.7 : h / 2 - 1.2 - b * 0.7,
        )
        edges(m, 15, 0xffffff)
      }
      if (G)
        line(
          [
            [0, -2, 0],
            [0, 2, 0],
          ],
          D,
          0.1,
        )
      return
    }
    if ([407, 433, 423, 424].includes(i)) {
      const parent = box(1, 0.6, 0.6, C, -0.6, 0, 0),
        child = box(0.52, 0.52, 0.52, D)
      parent.add(child)
      child.position.x = 1.22
      parent.rotation.z = i === 433 ? b * tau : a * Math.PI - 1.4
      child.rotation.y = b * tau
      if (i === 423) parent.rotation.x = b * tau
      if (i === 424) {
        child.scale.setComponent(Math.min(2, Math.floor(a * 3)), 0.4 + b * 2)
        child.position.x += b * 0.42
      }
      for (const m of [parent, child]) m.add(new T.AxesHelper(i === 433 ? 0.35 + a * 1.2 : 0.92))
      if (G) add(new T.AxesHelper(1.9))
      if (i === 407) ((child.position.x = 0.65 + 1.1 * a), (parent.rotation.z = tau * b))
      if (i === 423)
        return ({ t }) => {
          const u = t % 4
          parent.rotation.x =
            (0.6 + a * 4) * (Math.min(1, u) + b * (1 - Math.exp(-3 * Math.max(0, u - 1))))
          return u < 1 ? '回転中' : '慣性で減速'
        }
      return
    }
    if (i === 69 || i === 408) {
      const ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 20)
      ortho.position.set(3, 3, 3)
      ortho.lookAt(0, 0, 0)
      ortho.updateMatrixWorld()
      const points = sample(7, (_, k) =>
        vec(k & 1 ? 1 : -1, k & 2 ? 1 : -1, k & 4 ? 1 : -1)
          .applyAxisAngle(vec(0, 1, 0), i === 69 ? theta : 0)
          .project(ortho),
      )
      points.forEach((p, k) => {
        p.z = 0
        p.applyAxisAngle(vec(0, 0, 1), i === 69 ? b * tau : theta)
        p.multiplyScalar(i === 69 ? 0.78 : 0.53 + b * 0.46)
        for (const d of [1, 2, 4]) if (k & d) line([p, points[k - d]], G && k === 7 ? D : C)
      })
      if (G) dots(points)
      return
    }
    if (i >= 417 && i <= 425) {
      const ground = new T.GridHelper(3.6, 12)
      ground.rotation.x = Math.PI / 2
      layer.add(ground)
      const focus = vec(1.5 * (a - 0.5), 1.5 * (b - 0.5), 0)
      const targets = sample(15, (_, k) =>
        ball(0.115, C, ((k % 4) - 1.5) * 0.83, (Math.floor(k / 4) - 1.5) * 0.83, 0),
      )
      const handle = ball(0.18, D, ...focus.toArray())
      if ([417, 418, 425].includes(i)) {
        const area =
          i === 425
            ? box(1, 1, 0.05, new T.MeshBasicMaterial({ color: D, transparent: true, opacity: 0.22 }))
            : null
        const rayLine = line([[0, 0, 1.65], focus.toArray()])
        rayLine.visible = G || i === 417
        let origin = vec(-1, -1, 0)
        function move(p) {
          handle.position.copy(p)
          rayLine.geometry.attributes.position.setXYZ(1, ...p.toArray())
          rayLine.geometry.attributes.position.needsUpdate = true
          if (area) {
            area.position.lerpVectors(origin, p, 0.5)
            area.scale.set(Math.abs(origin.x - p.x), Math.abs(origin.y - p.y), 1)
          }
          targets.forEach((o) =>
            o.material.color.set(
              (
                area
                  ? (o.position.x - p.x) * (o.position.x - origin.x) <= 0 &&
                    (o.position.y - p.y) * (o.position.y - origin.y) <= 0
                  : o.position.distanceTo(p) < 0.12 + b * 0.55
              )
                ? D
                : C,
            ),
          )
        }
        move(focus)
        input((ray, first) => {
          const p = ray.ray
            .clone()
            .applyMatrix4(layer.matrixWorld.clone().invert())
            .intersectPlane(new T.Plane(vec(0, 0, 1), 0), vec())
          if (p) {
            p.clampLength(0, 2)
            if (first && area) origin = p.clone()
            move(p)
          }
        })
        if (i === 418) layer.rotation.x = (a - 0.5) * 2.1
      } else {
        const path = (t) =>
          i === 419
            ? vec(Math.cos((t - 0.5) * 3) * (1 + b), Math.sin((t - 0.5) * 3) * (1 + b), 0.3)
            : i === 420
              ? vec(3 * t - 1.5, 0, 0.3)
              : i === 421
                ? vec(2 * t - 1, Math.sin(t * tau), 2 * t - 1)
                : vec(0.85 * Math.sin(t * (2 + 4 * a)), 3 * t - 1.5, 0.24)
        const p = path(a)
        handle.position.copy(p)
        if (i === 420) {
          ground.scale.setScalar(0.5 + b)
          targets.forEach((o) => {
            o.position.multiplyScalar(0.5 + b)
            o.scale.setScalar(0.5 + b)
          })
        }
        const arrow = new T.ArrowHelper(
          i === 419
            ? p.clone().negate().normalize()
            : vec(Math.cos(b * tau), Math.sin(b * tau), 0.15).normalize(),
          p,
          0.81,
          0xffb456,
        )
        layer.add(arrow)
        line(sample(80, path))
        if (G) handle.add(new T.AxesHelper(0.55))
        if (i === 421 || i === 422)
          return ({ t }) => {
            const u = (t * (0.045 + 0.19 * (i === 421 ? a : b))) % 1
            const q = path(u)
            handle.position.copy(q)
            arrow.position.copy(q)
            arrow.setDirection(
              i === 421
                ? path(u + 0.01)
                    .sub(q)
                    .normalize()
                : path(u + 0.01)
                    .sub(q)
                    .normalize(),
            )
            if (i === 421) {
              handle.rotation.z = t * (0.3 + 4 * b)
              handle.scale.y = 1.55
            }
          }
      }
      return
    }
    // A wire camera and actual projections of the same subject on a plane.
    const cam =
      i === 405
        ? new T.OrthographicCamera(-1 - a, 1 + a, 1 + a, -1 - a, 0.1, 12)
        : new T.PerspectiveCamera(i === 411 ? 65 - 40 * b : 26 + 42 * (i === 410 ? b : a), 1, 0.1, 20)
    cam.position.set(
      i === 406 ? 2 * a : 0,
      i === 410 || i === 412 ? (i === 410 ? a : b) * 2 - 1 : 0.35,
      i === 411 ? 2.2 + 3 * a : 3 + 3 * b,
    )
    if (i === 405) {
      cam.zoom = 0.6 + 0.95 * b
      cam.position.set(2, 1.5, 4)
      cam.updateProjectionMatrix()
    }
    if (i === 411) {
      cam.position.set(0, 0, 1 + (1 + 0.8 * a) / Math.tan((cam.fov * Math.PI) / 360))
    }
    if (i === 404) cam.position.x = 1.2
    if (i === 412) {
      cam.position.z = 4.8
      cam.fov = 70 - 46 * a
      cam.updateProjectionMatrix()
    }
    cam.lookAt(0, 0, 0)
    cam.updateMatrixWorld()
    const scenePoints = sample(7, (_, k) => vec(k & 1 ? 1 : -1, k & 2 ? 0.86 : -0.86, k & 4 ? 1 : -1))
    function project(cam, offset, scale) {
      const p = scenePoints.map((q) => q.clone().project(cam))
      p.forEach((q) => q.set(q.x * scale + offset, q.y * scale, 0))
      p.forEach((q, k) => {
        for (const h of [1, 2, 4]) if (k & h) line([p[k - h], q], k & 4 ? C : D)
      })
      if (i === 412 || G) dots(p)
      if (G || i === 411)
        line(
          [
            [-1, -1],
            [1, -1],
            [1, 1],
            [-1, 1],
            [-1, -1],
          ].map(([x, y]) => [x * scale + offset, y * scale, 0]),
        )
      if (i === 410) for (let j = 0; j < 4; j++) line([p[j], p[j].clone().lerp(p[j + 4], -1.5)], D, 0.05)
      if (i === 412) {
        const target = new T.PerspectiveCamera(47, 1, 0.1, 20)
        target.position.set(0, 0.2, 4.8)
        target.lookAt(0, 0, 0)
        target.updateMatrixWorld()
        const marks = scenePoints.map((q) => q.clone().project(target).multiplyScalar(scale).setZ(0))
        dots(marks, 0.088, 0xffffff)
        let err = 0
        for (let j = 0; j < 8; j++) {
          line([p[j], marks[j]], D)
          err += p[j].distanceTo(marks[j])
        }
        return '平均のずれ ' + (err / 8).toFixed(3)
      }
    }
    const info = project(cam, i === 406 ? -0.93 : 0, i === 406 ? 0.47 + 0.36 * b : 1.34)
    if (i === 406) {
      cam.position.set(-3, 2, 2)
      cam.lookAt(0, 0, 0)
      cam.updateMatrixWorld()
      project(cam, 0.93, 0.83 - 0.36 * b)
    }
    if (G && i !== 406)
      for (const q of scenePoints.slice(4)) {
        const p = q.project(cam).multiplyScalar(1.34)
        p.z = 0
        line([p, i === 405 ? vec(p.x, p.y, 1.5) : vec(0, 0, 1.5)], D, 0.1)
      }
    return info
  },
)
