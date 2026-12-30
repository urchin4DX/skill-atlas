import * as T from 'three'
import { surface, solid, gradient } from '../viewer'
export default (group) =>
  surface(
    group,
    (root, { v }) => {
      const geo = new T.BoxGeometry(v.width, v.height, v.depth, v.div, v.div, v.div)
      const mesh = solid(root, gradient(geo, v))
      if (v.edges)
        root.add(
          new T.LineSegments(new T.EdgesGeometry(geo), new T.LineBasicMaterial({ color: '#e0fffa' })),
        )
      return { mesh, info: 12 * v.div * v.div + ' 三角形' }
    },
    ['width', 'height', 'depth', 'div', 'edges', 'body', 'ink'],
  )
