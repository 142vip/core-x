import { defineClientConfig } from 'vuepress/client'

/** 补丁标记：热更新重复执行客户端配置时，避免对 `animate` 反复包装 */
const VIEW_TRANSITION_PATCH_FLAG = '__vipVuepressViewTransitionPatched__'

/** 注入样式标签的 id，避免热更新重复插入 `<style>` */
const COLOR_MODE_STYLE_ID = 'vip-vuepress-color-mode-transition'

/** 与 theme-hope `ColorModeSwitch` 的圆形扩散动画时长保持一致（400ms） */
const COLOR_MODE_TRANSITION_DURATION = '400ms'

/**
 * 主题切换期间同步滚动条颜色与顶部导航栏过渡的样式。
 *
 * 1. 滚动条：浏览器根元素快照不包含原生滚动条，主题切换时 `data-theme` 立即变化，
 *    滚动条会瞬间跳色，而页面主体仍在 400ms 圆形扩散动画中，有垂直滚动条的页面
 *    右侧会出现一条明显闪动的滚动条。这里用接近 Chrome 原生 `thin` 滚动条的半透明
 *    配色，并在 `:active-view-transition` 期间对 `scrollbar-color` 启用与扩散动画
 *    同长的过渡；无 View Transition 时仅保持相近的原生观感。
 * 2. 顶部导航栏：圆形扩散边界扫过左侧 logo 与 title 的横向宽度只需 1~2 帧，
 *    品牌区会被瞬间切开发亮/发暗的闪变。将 `.vp-navbar` 命名为独立的 View
 *    Transition 快照组，让整条导航栏（含 logo 与 title）以与扩散动画相同的 400ms
 *    线性时长淡入淡出，不再被圆形边界切割。
 */
const COLOR_MODE_TRANSITION_STYLES = `
:root {
  --vip-vuepress-scrollbar-thumb: rgb(0 0 0 / 23%);
  --vip-vuepress-scrollbar-track: rgb(0 0 0 / 2%);
  scrollbar-color: var(--vip-vuepress-scrollbar-thumb) var(--vip-vuepress-scrollbar-track);
}

/* scrollbar-color 可继承，后代重置为 auto：仅修复视口滚动条，不影响侧栏、目录等嵌套滚动容器 */
html * {
  scrollbar-color: auto;
}

:root[data-theme="dark"] {
  --vip-vuepress-scrollbar-thumb: rgb(255 255 255 / 30%);
  --vip-vuepress-scrollbar-track: rgb(255 255 255 / 7%);
}

html:active-view-transition {
  transition: scrollbar-color ${COLOR_MODE_TRANSITION_DURATION} linear;
}

/* 顶部导航栏独立成组：避免圆形边界快速扫过左侧 logo 与 title 造成闪动 */
.vp-navbar {
  view-transition-name: vip-vuepress-navbar;
}

/* 导航栏快照组默认 z-index 为 auto，显式抬高到根快照组之上 */
::view-transition-group(vip-vuepress-navbar) {
  z-index: 180;
}

::view-transition-old(vip-vuepress-navbar),
::view-transition-new(vip-vuepress-navbar) {
  animation-duration: ${COLOR_MODE_TRANSITION_DURATION};
  animation-timing-function: linear;
}
`

/**
 * 注入主题切换兼容样式（幂等）。
 */
function injectColorModeStyles(): void {
  if (document.getElementById(COLOR_MODE_STYLE_ID) != null) {
    return
  }

  const style = document.createElement('style')
  style.id = COLOR_MODE_STYLE_ID
  style.textContent = COLOR_MODE_TRANSITION_STYLES
  document.head.appendChild(style)
}

/**
 * 修复 theme-hope 深色模式切换时的闪屏问题。
 *
 * 1. 整页闪屏：theme-hope 使用 View Transitions API 实现点击位置的圆形扩散切换，
 *    但调用 `document.documentElement.animate(...)` 时未设置 `fill`（默认 `none`）。
 *    400ms 动画结束后 `clip-path` 会回退到初始值，旧主题快照在视图切换伪元素树
 *    销毁前会完整重现一帧，浅色切换深色时表现为整页闪一下。
 *    仅为带 `pseudoElement` 的 view-transition 动画补上 `fill: 'both'`，让动画
 *    终态保持到视图切换结束，不影响其他动画行为。
 * 2. 滚动条闪动：根元素快照不包含原生滚动条，主题切换瞬间滚动条会立即跳色。
 *    注入样式让 `scrollbar-color` 在 View Transition 激活期间与圆形扩散同步过渡。
 * 3. 导航栏品牌区闪动：圆形扩散边界扫过左侧 logo 与 title 只在 1~2 帧内完成，
 *    品牌区会闪一下。注入样式将 `.vp-navbar` 独立成 View Transition 快照组，
 *    与扩散动画同步淡入淡出。
 */
function patchColorModeTransition(): void {
  if (typeof Element === 'undefined' || typeof document === 'undefined') {
    return
  }
  if (typeof document.startViewTransition !== 'function') {
    return
  }

  injectColorModeStyles()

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
    patchColorModeTransition()
  },
})
