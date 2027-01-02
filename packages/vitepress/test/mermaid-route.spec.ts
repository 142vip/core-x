import type { FlowNode } from '../../../shared/docs-theme/mermaid-route'
import { describe, expect, it } from '@jest/globals'
import { entryPoint, flowRoute, returnLane, roundedPath } from '../../../shared/docs-theme/mermaid-route'

function node(x: number, y: number): FlowNode {
  return { x, y, halfWidth: 50, halfHeight: 20, diamond: false, cylinder: false }
}

describe('共享 Mermaid 流程图布局', () => {
  it('单箭头对齐中点，左右汇入的两个箭头按来向分开', () => {
    const goal = node(100, 200)
    expect(entryPoint(goal, 0, 1)).toEqual({ x: 100, y: 180 })
    const left = entryPoint(goal, 0, 2)
    const right = entryPoint(goal, 1, 2)
    expect(right.x - left.x).toBeGreaterThan(10)
    expect((right.x + left.x) / 2).toBe(goal.x)
    for (const end of [left, right]) {
      const path = flowRoute({ x: end.x < goal.x ? 40 : 160, y: 100 }, end, [{ x: end.x, y: 140 }], false)
      expect(path[path.length - 2].x).toBe(end.x)
      expect(roundedPath(path)).toContain('Q')
    }
  })

  it('标签位于原通道内，跨层分支的每一段都水平或垂直', () => {
    const via = [{ x: 25, y: 32 }, { x: 25, y: 108 }, { x: 75, y: 165 }]
    const route = flowRoute({ x: 100, y: 0 }, { x: 120, y: 200 }, via, true)
    for (let i = 1; i < route.length; i++) {
      const a = route[i - 1]
      const b = route[i]
      expect(a.x === b.x || a.y === b.y).toBe(true)
    }
    for (const point of via) {
      expect(route.some((start, i) => start.x === point.x && start.y <= point.y
        && route[i + 1]?.x === point.x && route[i + 1]?.y >= point.y)).toBe(true)
    }
  })

  it('回边绕过中间节点，首选方向受阻时换侧，两侧受阻时沿用原路径', () => {
    const from = node(100, 280)
    const to = node(100, 0)
    const nodes = [from, to, node(165, 140)]
    expect(returnLane(from, to, nodes, 1, 24)).toBe(239)
    nodes.push(node(240, 0))
    expect(returnLane(from, to, nodes, 1, 24)).toBe(26)
    nodes.push(node(-20, 280))
    expect(returnLane(from, to, nodes, 1, 24)).toBeUndefined()
  })
})
