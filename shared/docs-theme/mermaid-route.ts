/** 在统一坐标系里布线，y 沿图的阅读方向递增，x 为横向偏移。 */
export interface Point {
  x: number
  y: number
}

export interface FlowNode extends Point {
  halfWidth: number
  halfHeight: number
  diamond: boolean
  cylinder: boolean
}

/** 同一节点的多条入边按来向分列。单条入边仍落在边中点，菱形端点沿斜边修正。 */
export function entryPoint(node: FlowNode, index: number, count: number): Point {
  const offset = (index - (count - 1) / 2) * Math.min(24, node.halfWidth * 1.4 / count)
  const slope = node.diamond ? node.halfHeight / node.halfWidth : 0
  return { x: node.x + offset, y: node.y - node.halfHeight + Math.abs(offset) * slope }
}

/** 经过 Dagre 分配的各层通道，标签所在的折点保留一段直线，不把拐角压在字上。 */
export function flowRoute(start: Point, end: Point, via: Point[], labelled: boolean): Point[] {
  const route = [start]
  function turn(x: number, y: number): void {
    const prev = route[route.length - 1]
    if (prev.x !== x)
      route.push({ x: prev.x, y }, { x, y })
  }
  if (via.length === 1 && !labelled) {
    turn(end.x, via[0].y)
  }
  else {
    turn(via[0].x, start.y + Math.min(16, (via[0].y - start.y) / 2))
    for (let i = 1; i < via.length; i++)
      turn(via[i].x, (via[i].y + via[i - 1].y) / 2)
    turn(end.x, end.y - Math.min(16, (end.y - via[via.length - 1].y) / 2))
  }
  route.push(end)
  return route
}

/** 回边沿节点外侧绕行。两侧都有同层节点挡路时交还原布局，避免穿过其他节点。 */
export function returnLane(from: FlowNode, to: FlowNode, nodes: FlowNode[], side: number, space: number): number | undefined {
  const rows = nodes.filter(node => node.y + node.halfHeight >= to.y && node.y - node.halfHeight <= from.y)
  for (const sign of [side, -side]) {
    const blocked = rows.some(node => [from, to].some(port => (
      Math.abs(node.y - port.y) <= node.halfHeight && (node.x - port.x) * sign > 0
    )))
    if (!blocked)
      return sign * (Math.max(...rows.map(node => node.x * sign + node.halfWidth)) + space)
  }
}

/** 只在正交拐点加圆角。短线取相邻线段的一半，保证箭头末段与节点边界垂直。 */
export function roundedPath(points: Point[]): string {
  const start = points[0]
  const end = points[points.length - 1]
  let path = `M${start.x},${start.y}`
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1]
    const curr = points[i]
    const next = points[i + 1]
    const dx = curr.x - prev.x
    const dy = curr.y - prev.y
    const nx = next.x - curr.x
    const ny = next.y - curr.y
    const radius = Math.min(6, Math.hypot(dx, dy) / 2, Math.hypot(nx, ny) / 2)
    path += `L${curr.x - Math.sign(dx) * radius},${curr.y - Math.sign(dy) * radius}`
    path += `Q${curr.x},${curr.y} ${curr.x + Math.sign(nx) * radius},${curr.y + Math.sign(ny) * radius}`
  }
  return `${path}L${end.x},${end.y}`
}
