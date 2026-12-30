// 4-cube in coordinates ±1. The remaining three axes span the cutting plane.
export function section(d) {
  const cells = Array.from({ length: 8 }, () => new Set()),
    points = [],
    indices = new Map()
  const vertex = (i) => [1, 2, 4, 8].map((b) => (i & b ? 1 : -1))
  for (let i = 0; i < 16; i++)
    for (let k = 0; k < 4; k++) {
      if (i & (1 << k)) continue
      const p = vertex(i),
        t = d - p.reduce((a, b) => a + b, 0) / 2
      if (t < 0 || t > 1) continue
      p[k] += 2 * t
      const [x, y, z, w] = p,
        key = p.join()
      if (!indices.has(key)) {
        indices.set(key, points.length)
        points.push([(x + y - z - w) / 2, (x - y + z - w) / 2, (x - y - z + w) / 2])
      }
      p.forEach((v, j) => {
        if (Math.abs(v) === 1) cells[j * 2 + (v > 0 ? 1 : 0)].add(indices.get(key))
      })
    }
  return { points, faces: cells.map((s) => [...s]).filter((f) => f.length >= 3) }
}
