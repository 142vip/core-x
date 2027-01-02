import type { FlowNode, Point } from './mermaid-route'
import { entryPoint, flowRoute, returnLane, roundedPath } from './mermaid-route'

interface Route {
  path: SVGPathElement
  from: FlowNode
  to: FlowNode
  via: Point[]
  startGap: number
  endGap: number
  label?: SVGGElement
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

function readNodes(root: Element, horizontal: boolean, local: (point: Point) => Point): FlowNode[] {
  const nodes: FlowNode[] = []
  root.querySelectorAll<SVGGElement>(':scope > .nodes > g.node').forEach((node) => {
    const shape = node.querySelector(':scope > .label-container')
    const diamond = shape instanceof SVGPolygonElement && shape.points.length === 4
      && shape.points.getItem(0).x === shape.points.getItem(2).x
      && shape.points.getItem(1).y === shape.points.getItem(3).y
    // 严格模式会清理 label-offset-y。圆柱由顶面两段弧、两条竖边和底边弧组成。
    const cylinder = shape instanceof SVGPathElement
      && shape.getAttribute('d')?.replace(/[^a-z]/giu, '') === 'Maalal'
    if (!diamond && !cylinder && !(shape instanceof SVGRectElement))
      return
    const { width, height } = shape.getBBox()
    const position = node.transform.baseVal[0]?.matrix
    if (width && height && position) {
      nodes.push({
        ...local({ x: position.e, y: position.f }),
        halfWidth: (horizontal ? height : width) / 2,
        halfHeight: (horizontal ? width : height) / 2,
        diamond,
        cylinder,
      })
    }
  })
  return nodes
}

// 用边界而非节点 ID 匹配，兼容自定义边名和带下划线的节点名。
function touches(node: FlowNode, point: Point): boolean {
  const dx = Math.abs(point.x - node.x) / node.halfWidth
  const dy = Math.abs(point.y - node.y) / node.halfHeight
  if (node.cylinder)
    return dx <= 1.01 && dy <= 1.01
  // 两个版本的菱形交点计算相差半个 SVG 单位。按实际距离容差，短标签也能正确匹配。
  const distance = Math.abs((node.diamond ? dx + dy : Math.max(dx, dy)) - 1)
  return distance * Math.min(node.halfWidth, node.halfHeight) <= 1.5
}

function alignMermaidFlow(svg: SVGSVGElement, source: string): void {
  const direction = source.match(/^\s*(?:flowchart|graph)\s+(TD|TB|BT|LR|RL)\b/imu)?.[1].toUpperCase()
  if (!direction || !svg.matches('[aria-roledescription^="flowchart"]'))
    return
  const horizontal = direction === 'LR' || direction === 'RL'
  const sign = direction === 'BT' || direction === 'RL' ? -1 : 1
  const local = ({ x, y }: Point) => horizontal ? { x: y, y: sign * x } : { x, y: sign * y }
  const screen = ({ x, y }: Point) => horizontal ? { x: sign * y, y: x } : { x, y: sign * y }

  svg.querySelectorAll('g.root').forEach((root) => {
    const nodes = readNodes(root, horizontal, local)
    const labels = new Map<string, SVGGElement>()
    root.querySelectorAll<SVGGElement>(':scope > .edgeLabels > g.edgeLabel').forEach((group) => {
      const id = group.querySelector<SVGGElement>('.label')?.dataset.id
      if (id && group.textContent?.trim())
        labels.set(id, group)
    })

    const incoming = new Map<FlowNode, Route[]>()
    let laneSpace = 24
    root.querySelectorAll<SVGPathElement>(':scope > .edgePaths > path.flowchart-link[data-points]').forEach((path) => {
      const points = readRoute(path.dataset.points ?? '').map(local)
      if (points.length < 3 || !path.getAttribute('d')?.includes('C'))
        return
      const first = points[0]
      const last = points[points.length - 1]
      const from = nodes.find(node => touches(node, first))
      const to = nodes.find(node => touches(node, last))
      if (!from || !to || from === to || Math.abs(from.y - to.y) <= from.halfHeight + to.halfHeight)
        return

      // 箭头尖端超出路径，沿新切线保留 Mermaid 计算的长度。
      const start = local(path.getPointAtLength(0))
      const end = local(path.getPointAtLength(path.getTotalLength()))
      const startGap = Math.round(Math.hypot(first.x - start.x, first.y - start.y))
      const endGap = Math.round(Math.hypot(last.x - end.x, last.y - end.y))
      const label = labels.get(path.dataset.id ?? '')
      if (from.y > to.y) {
        const box = label?.getBBox()
        const size = box ? (horizontal ? box.height : box.width) : 0
        const lane = returnLane(from, to, nodes, horizontal ? -1 : 1, laneSpace + size / 2)
        if (lane === undefined)
          return
        laneSpace += size + 20
        const side = Math.sign(lane - from.x)
        const route = [
          { x: from.x + side * (from.halfWidth + startGap), y: from.y },
          { x: lane, y: from.y },
          { x: lane, y: to.y },
          { x: to.x + side * (to.halfWidth + endGap), y: to.y },
        ]
        path.setAttribute('d', roundedPath(route.map(screen)))
        const pos = screen({ x: lane, y: (from.y + to.y) / 2 })
        label?.setAttribute('transform', `translate(${pos.x} ${pos.y})`)
        return
      }

      const via = points.slice(1, -1)
      // 子图可以单独指定方向。若原始折点不沿本图方向排列，不改动其布局。
      if (via[0].y <= from.y + from.halfHeight + startGap || via[via.length - 1].y >= to.y - to.halfHeight - endGap)
        return
      const routes = incoming.get(to) ?? []
      routes.push({ path, from, to, via, startGap, endGap, label })
      incoming.set(to, routes)
    })

    for (const routes of incoming.values()) {
      routes.sort((a, b) => a.via[a.via.length - 1].x - b.via[b.via.length - 1].x)
      routes.forEach(({ path, from, to, via, startGap, endGap, label }, index) => {
        const start = { x: from.x, y: from.y + from.halfHeight + startGap }
        const end = entryPoint(to, index, routes.length)
        end.y -= endGap
        const route = flowRoute(start, end, via, !!label)
        path.setAttribute('d', roundedPath(route.map(screen)))
      })
    }
  })

  // 侧面的回边和标签可能超出原始画布。扩展 viewBox，正文、全屏和 SVG 下载使用同一范围。
  const box = svg.getBBox()
  const view = svg.viewBox.baseVal
  const x = Math.min(view.x, box.x - 8)
  const y = Math.min(view.y, box.y - 8)
  const width = Math.max(view.x + view.width, box.x + box.width + 8) - x
  const height = Math.max(view.y + view.height, box.y + box.height + 8) - y
  svg.setAttribute('viewBox', `${x} ${y} ${width} ${height}`)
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

  // 对齐多行 SVG 文字后重新测量标签，使修改后的文字框在节点内居中。
  svg.classList.add('vip-mindmap')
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
    alignMermaidFlow(svg, source)
  }
}
