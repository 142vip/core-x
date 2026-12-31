import { nextTick } from 'vue'

let currentTransition: ViewTransition | undefined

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
  const root = document.documentElement
  const transition = document.startViewTransition(async () => {
    root.dataset.vipAppearance = dark ? 'dark' : 'light'
    root.style.setProperty('--vip-appearance-origin', `${x}px ${y}px`)
    root.style.setProperty('--vip-appearance-radius', `${radius}px`)
    apply()
    await nextTick()
  })
  currentTransition = transition
  // 快速连点会跳过上一轮快照。旧过渡结束时不能清除下一轮的圆心和方向。
  await Promise.allSettled([transition.ready, transition.finished])
  if (currentTransition === transition) {
    currentTransition = undefined
    delete root.dataset.vipAppearance
    root.style.removeProperty('--vip-appearance-origin')
    root.style.removeProperty('--vip-appearance-radius')
  }
}
