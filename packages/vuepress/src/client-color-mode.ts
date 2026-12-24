import { defineClientConfig } from 'vuepress/client'

/** 补丁标记：热更新重复执行客户端配置时，避免对 `animate` 反复包装 */
const VIEW_TRANSITION_PATCH_FLAG = '__vipVuepressViewTransitionPatched__'

/**
 * 修复 theme-hope 深色模式切换时的闪屏问题。
 *
 * theme-hope 使用 View Transitions API 实现点击位置的圆形扩散切换，但调用
 * `document.documentElement.animate(...)` 时未设置 `fill`（默认 `none`）。
 * 400ms 动画结束后 `clip-path` 会回退到初始值，旧主题快照在视图切换伪元素树
 * 销毁前会完整重现一帧，浅色切换深色时表现为整页闪一下。
 *
 * 仅为带 `pseudoElement` 的 view-transition 动画补上 `fill: 'both'`，让动画
 * 终态保持到视图切换结束，不影响其他动画行为。
 */
function patchViewTransitionAnimation(): void {
  if (typeof Element === 'undefined' || typeof document === 'undefined') {
    return
  }
  if (typeof document.startViewTransition !== 'function') {
    return
  }

  const originalAnimate = Element.prototype.animate
  if (typeof originalAnimate !== 'function') {
    return
  }
  if (Object.prototype.hasOwnProperty.call(originalAnimate, VIEW_TRANSITION_PATCH_FLAG)) {
    return
  }

  const patchedAnimate: typeof originalAnimate = function (this: Element, keyframes, options) {
    if (options != null && typeof options === 'object' && 'pseudoElement' in options) {
      return originalAnimate.call(this, keyframes, {
        ...options,
        fill: 'both',
      })
    }

    return originalAnimate.call(this, keyframes, options)
  }

  Object.defineProperty(patchedAnimate, VIEW_TRANSITION_PATCH_FLAG, { value: true })
  Element.prototype.animate = patchedAnimate
}

export default defineClientConfig({
  enhance() {
    patchViewTransitionAnimation()
  },
})
