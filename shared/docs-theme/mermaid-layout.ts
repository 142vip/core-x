interface Point {
  x: number
  y: number
}

interface FlowNode extends Point {
  halfWidth: number
  halfHeight: number
  diamond: boolean
}

// Mermaid 11 / 12 都保留 Dagre 的原始路由点。不要从已平滑的 d 属性反推折点和箭头位置。
function readRoute(encoded: string): Point[] {
  try {
    const points: unknown = JSON.parse(atob(encoded))
    if (Array.isArray(points) && points.every(p => Number.isFinite(p?.x) && Number.isFinite(p?.y))) {
      return points
    }
  }
  catch {
    // 第三方布局可能使用不同的编码，保留原路径。
  }
  return []
}

function readNodes(root: Element): FlowNode[] {
  const nodes: FlowNode[] = []
  root.querySelectorAll<SVGGElement>(':scope > .nodes > g.node').forEach((node) => {
    const shape = node.querySelector(':scope > .label-container')
    const diamond = shape instanceof SVGPolygonElement && shape.points.length === 4
      && shape.points.getItem(0).x === shape.points.getItem(2).x
      && shape.points.getItem(1).y === shape.points.getItem(3).y
    if (!diamond && !(shape instanceof SVGRectElement)) {
      return
    }
    const { width, height } = shape.getBBox()
    const position = node.transform.baseVal[0]?.matrix
    if (width && height && position) {
      nodes.push({ x: position.e, y: position.f, halfWidth: width / 2, halfHeight: height / 2, diamond })
    }
  })
  return nodes
}

// 用边界而非节点 ID 匹配，兼容自定义边名和带下划线的节点名。
function touches(node: FlowNode, point: Point): boolean {
  const dx = Math.abs(point.x - node.x) / node.halfWidth
  const dy = Math.abs(point.y - node.y) / node.halfHeight
  return Math.abs((node.diamond ? dx + dy : Math.max(dx, dy)) - 1) < 0.01
}

// 在节点附近提前分开进出线，避免回路的箭头和另一条分支共用一段切线。
function drawRoute(points: Point[], vertical: boolean): string {
  let path = `M${points[0].x},${points[0].y}`
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]
    const b = points[i]
    if (a.x === b.x || a.y === b.y) {
      path += `L${b.x},${b.y}`
      continue
    }
    const dx = b.x - a.x
    const dy = b.y - a.y
    const start = i === 1 ? 0.22 : 0
    const end = i === points.length - 1 ? 0.22 : 0
    path += vertical
      ? `C${a.x + dx * start},${a.y + dy / 2} ${b.x - dx * end},${b.y - dy / 2} ${b.x},${b.y}`
      : `C${a.x + dx / 2},${a.y + dy * start} ${b.x - dx / 2},${b.y - dy * end} ${b.x},${b.y}`
  }
  return path
}

/** 矩形取边中点，菱形取同方向的顶点。分支经过原标签中心，回边沿原折点绕行。 */
function alignMermaidFlow(svg: SVGSVGElement): void {
  if (!svg.matches('[aria-roledescription^="flowchart"]')) {
    return
  }
  svg.querySelectorAll('g.root').forEach((root) => {
    const nodes = readNodes(root)
    root.querySelectorAll<SVGPathElement>(':scope > .edgePaths > path.flowchart-link[data-points]').forEach((edge) => {
      const points = readRoute(edge.dataset.points ?? '')
      if (points.length < 3 || !edge.getAttribute('d')?.includes('C')) {
        return
      }
      const last = points.length - 1
      const from = nodes.find(node => touches(node, points[0]))
      const to = nodes.find(node => touches(node, points[last]))
      if (!from || !to || from === to) {
        return
      }

      // 两端都要有足够空间出线。跨列分支即使横向更长，折点也可能在目标矩形的正上方。
      const firstTurn = points[1]
      const lastTurn = points[last - 1]
      const dx = Math.sign(to.x - from.x)
      const dy = Math.sign(to.y - from.y)
      const verticalSpace = Math.min((firstTurn.y - from.y) * dy - from.halfHeight, (to.y - lastTurn.y) * dy - to.halfHeight)
      const horizontalSpace = Math.min((firstTurn.x - from.x) * dx - from.halfWidth, (to.x - lastTurn.x) * dx - to.halfWidth)
      if (Math.max(verticalSpace, horizontalSpace) <= 0) {
        return
      }
      const vertical = verticalSpace >= horizontalSpace
      const axis = vertical ? 'y' : 'x'
      const side = vertical ? 'halfHeight' : 'halfWidth'
      const sign = vertical ? dy : dx
      // 箭头尖端超出 path，沿新切线保留渲染器预留的长度。
      const start = edge.getPointAtLength(0)
      const end = edge.getPointAtLength(edge.getTotalLength())
      const startGap = Math.round(Math.hypot(points[0].x - start.x, points[0].y - start.y))
      const endGap = Math.round(Math.hypot(points[last].x - end.x, points[last].y - end.y))
      points[0] = { x: from.x, y: from.y, [axis]: from[axis] + sign * (from[side] + startGap) }
      points[last] = { x: to.x, y: to.y, [axis]: to[axis] - sign * (to[side] + endGap) }

      edge.setAttribute('d', drawRoute(points, vertical))
    })
  })
}

interface Branch extends Point {
  group: SVGGElement
  label: SVGGElement
  width: number
  height: number
  children: Branch[]
  edge?: SVGPathElement
}

/**
 * 直接读取 Mermaid 已解析、清洗过的节点，不用缩进重新解析 Markdown。
 * 先验证整棵树，再改写位置；未知布局、图标节点等保留原生图形。
 */
function layoutMindmap(svg: SVGSVGElement): void {
  const nodes = new Map<string, Branch>()
  for (const group of svg.querySelectorAll<SVGGElement>('g.mindmap-node')) {
    const id = group.id.match(/node_(\d+)$/u)?.[1]
    const label = group.querySelector<SVGGElement>(':scope > g.label')
    if (!id || !label || group.querySelector('image, .icon, .node-icon'))
      return
    const box = label.getBBox()
    if (!box.width || !box.height)
      return
    const root = group.classList.contains('section-root')
    nodes.set(id, { group, label, width: Math.ceil(box.width) + (root ? 40 : 26), height: Math.ceil(box.height) + (root ? 20 : 10), x: 0, y: 0, children: [] })
  }

  const root = nodes.get('0')
  if (!root)
    return
  for (const edge of svg.querySelectorAll<SVGPathElement>('.edgePaths path[data-id]')) {
    const ids = edge.dataset.id?.match(/^edge_(\d+)_(\d+)$/u)
    if (!ids)
      return
    const parent = nodes.get(ids[1])
    const child = nodes.get(ids[2])
    if (!parent || !child || child.edge || child === root)
      return
    parent.children.push(child)
    child.edge = edge
  }

  // 叶子依次向下排，父项居中对齐首尾子项；每个分支只占自己所需的宽度。
  let bottom = 0
  let right = 0
  let count = 0
  function place(node: Branch, x: number): void {
    count++
    node.x = x
    right = Math.max(right, x + node.width)
    const top = bottom
    for (const child of node.children) {
      if (child !== node.children[0])
        bottom += node === root ? 20 : 9
      place(child, x + node.width + (node === root ? 58 : 36))
    }
    bottom = Math.max(bottom, top + node.height)
    node.y = (top + bottom) / 2
  }
  place(root, 0)
  if (count !== nodes.size)
    return

  for (const node of nodes.values()) {
    const { group, label, x, y, width, height } = node
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
    rect.setAttribute('class', 'label-container')
    rect.setAttribute('width', String(width))
    rect.setAttribute('height', String(height))
    rect.setAttribute('rx', '6')
    const box = label.getBBox()
    label.setAttribute('transform', `translate(${(width - box.width) / 2 - box.x},${(height - box.height) / 2 - box.y})`)
    group.setAttribute('transform', `translate(${x},${y - height / 2})`)
    group.replaceChildren(rect, label)
    for (const child of node.children) {
      const start = x + width
      const mid = (start + child.x) / 2
      child.edge?.setAttribute('d', `M${start},${y} C${mid},${y} ${mid},${child.y} ${child.x},${child.y}`)
    }
  }
  svg.classList.add('vip-mindmap')
  svg.setAttribute('viewBox', `-8 -8 ${right + 16} ${bottom + 16}`)
}

export function layoutDiagram(svg: SVGSVGElement, source: string): void {
  const type = svg.getAttribute('aria-roledescription')
  if (type === 'mindmap') {
    layoutMindmap(svg)
  }
  else if (type === 'xychart') {
    // 只改变分类轴上的柱宽，数值轴和折线点位不能移动。
    const horizontal = /^\s*xychart(?:-beta)?\s+horizontal\b/mu.test(source)
    svg.querySelectorAll<SVGRectElement>('g[class^="bar-plot-"] rect').forEach((bar) => {
      const size = horizontal ? bar.height.baseVal : bar.width.baseVal
      const position = horizontal ? bar.y.baseVal : bar.x.baseVal
      const thickness = Math.min(32, size.value)
      position.value += (size.value - thickness) / 2
      size.value = thickness
    })
  }
  else {
    alignMermaidFlow(svg)
  }
}
