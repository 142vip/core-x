import type { Ref } from 'vue'
import { computed, onBeforeUnmount, ref } from 'vue'

interface Point {
  x: number
  y: number
}

const PADDING = 12
const MAX_SCALE = 4

/** 统一用画布左上角作为坐标原点。切换全屏只移动同一张 SVG，不复制节点和渐变 ID。 */
export function useDiagramViewport(viewport: Ref<HTMLElement | null>) {
  const width = ref(0)
  const height = ref(0)
  const scale = ref(1)
  const offset = ref({ x: 0, y: 0 })
  const active = ref(false)
  const pointers = new Map<number, Point>()
  const fitScale = ref(1)
  let fittedWidth = 0
  let inlineView: { scale: number, offset: Point, active: boolean, width: number, height: number } | undefined
  const stageStyle = computed(() => ({
    transform: `translate3d(${offset.value.x}px, ${offset.value.y}px, 0) scale(${scale.value})`,
  }))

  // 超宽图按可用宽度等比缩放。大导图限制正文高度，避免打断文章阅读。
  function measure(svg: SVGSVGElement): void {
    const box = svg.viewBox.baseVal
    width.value = box.width || svg.clientWidth
    height.value = box.height || svg.clientHeight
    svg.style.maxWidth = 'none'
    svg.style.width = `${width.value}px`
    svg.style.height = `${height.value}px`
  }

  function fit(fullscreen: boolean): void {
    const el = viewport.value
    if (!el?.clientWidth || !width.value || !height.value)
      return
    fittedWidth = el.clientWidth
    const available = Math.max(1, el.clientWidth - PADDING * 2)
    const maxHeight = Math.min(window.innerHeight * 0.65, 560)
    const natural = height.value * Math.min(available / width.value, 1)
    el.style.height = fullscreen ? '' : `${Math.max(112, Math.ceil(Math.min(maxHeight, natural)) + PADDING * 2)}px`
    fitScale.value = Math.min(available / width.value, Math.max(1, el.clientHeight - PADDING * 2) / height.value, fullscreen ? 1.5 : 1)
    scale.value = fitScale.value
    offset.value = {
      x: (el.clientWidth - width.value * scale.value) / 2,
      y: (el.clientHeight - height.value * scale.value) / 2,
    }
    pointers.clear()
    active.value = fullscreen
  }

  function saveInlineView(): void {
    inlineView = {
      scale: scale.value,
      offset: offset.value,
      active: active.value,
      width: fittedWidth,
      height: viewport.value?.clientHeight ?? 0,
    }
  }

  function restoreInlineView(): void {
    fit(false)
    // 旋转屏幕后旧坐标不再适用，按新尺寸居中。
    if (inlineView && inlineView.width === fittedWidth && inlineView.height === viewport.value?.clientHeight) {
      scale.value = inlineView.scale
      offset.value = inlineView.offset
      active.value = inlineView.active
    }
    inlineView = undefined
  }

  // 移动 DOM 也会触发 ResizeObserver，不要覆盖刚还原的正文视野。
  function fitIfResized(fullscreen: boolean): void {
    if (viewport.value?.clientWidth !== fittedWidth)
      fit(fullscreen)
  }

  /** 保留至少一部分图形在可见区，避免一次拖动就找不到图。 */
  function move(x: number, y: number): void {
    const el = viewport.value
    if (!el)
      return
    const limit = (pos: number, size: number, container: number) => {
      const visible = Math.min(64, size / 2, container / 2)
      return Math.max(visible - size, Math.min(container - visible, pos))
    }
    offset.value = {
      x: limit(x, width.value * scale.value, el.clientWidth),
      y: limit(y, height.value * scale.value, el.clientHeight),
    }
  }

  // 鼠标或双指中心对应的图上坐标保持不动，工具栏按钮则以视口中心缩放。
  function zoom(factor: number, origin?: Point): void {
    const el = viewport.value
    if (!el)
      return
    const x = origin?.x ?? el.clientWidth / 2
    const y = origin?.y ?? el.clientHeight / 2
    const next = Math.min(MAX_SCALE, Math.max(Math.min(0.25, fitScale.value), scale.value * factor))
    const ratio = next / scale.value
    active.value = true
    scale.value = next
    move(x + (offset.value.x - x) * ratio, y + (offset.value.y - y) * ratio)
  }

  function point(event: MouseEvent): Point {
    const rect = viewport.value!.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  function onWheel(event: WheelEvent): void {
    if (!active.value || !event.deltaY)
      return
    event.preventDefault()
    zoom(event.deltaY < 0 ? 1.12 : 1 / 1.12, point(event))
  }

  function onPointerDown(event: PointerEvent): void {
    if (!active.value || event.button !== 0 || pointers.size >= 2)
      return
    pointers.set(event.pointerId, point(event))
    viewport.value?.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent): void {
    const previous = pointers.get(event.pointerId)
    if (!active.value || !previous)
      return
    const current = point(event)
    pointers.delete(event.pointerId)
    const other = pointers.values().next().value
    pointers.set(event.pointerId, current)
    const dx = current.x - previous.x
    const dy = current.y - previous.y
    if (other) {
      const distance = (p: Point) => Math.hypot(p.x - other.x, p.y - other.y)
      zoom(distance(current) / Math.max(1, distance(previous)), { x: (other.x + previous.x) / 2, y: (other.y + previous.y) / 2 })
    }
    move(offset.value.x + dx / pointers.size, offset.value.y + dy / pointers.size)
  }

  function onKeydown(event: KeyboardEvent): void {
    const { x, y } = offset.value
    switch (event.key) {
      case 'ArrowLeft':
        move(x + 40, y)
        break
      case 'ArrowRight':
        move(x - 40, y)
        break
      case 'ArrowUp':
        move(x, y + 40)
        break
      case 'ArrowDown':
        move(x, y - 40)
        break
      case '+':
      case '=':
        zoom(1.25)
        break
      case '-':
        zoom(0.8)
        break
      default: return
    }
    event.preventDefault()
    active.value = true
  }

  onBeforeUnmount(() => pointers.clear())
  return {
    active,
    scale,
    stageStyle,
    fit,
    saveInlineView,
    restoreInlineView,
    fitIfResized,
    measure,
    zoom,
    onWheel,
    onPointerDown,
    onPointerMove,
    onKeydown,
    endPan: (event: PointerEvent) => pointers.delete(event.pointerId),
  }
}
