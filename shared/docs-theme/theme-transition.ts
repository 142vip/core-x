import { nextTick } from 'vue'

/** 两个主题只负责写入各自的外观偏好，动画从指针或键盘聚焦的按钮中心展开。 */
export async function switchAppearance(event: MouseEvent, dark: boolean, apply: () => void): Promise<void> {
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply()
    return
  }

  const rect = event.detail === 0 && event.currentTarget instanceof HTMLElement
    ? event.currentTarget.getBoundingClientRect()
    : null
  const x = rect ? rect.left + rect.width / 2 : event.clientX
  const y = rect ? rect.top + rect.height / 2 : event.clientY
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const frames = [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]

  const transition = document.startViewTransition(async () => {
    apply()
    await nextTick()
  })
  try {
    await transition.ready
    const animation = document.documentElement.animate(
      { clipPath: dark ? frames.reverse() : frames },
      { duration: 400, fill: 'both', pseudoElement: dark ? '::view-transition-old(root)' : '::view-transition-new(root)' },
    )
    await animation.finished
  }
  catch {
    // 连续点击会取消前一段动画；外观已经切换，不要再次写入。
  }
}
