import { defineClientConfig } from 'vuepress/client'

/** 补丁标记：热更新重复执行客户端配置时，避免对 `animate` 反复包装 */
const VIEW_TRANSITION_PATCH_FLAG = '__vipVuepressViewTransitionPatched__'

/** 注入样式标签的 id，避免热更新重复插入 `<style>` */
const COLOR_MODE_STYLE_ID = 'vip-vuepress-color-mode-transition'

/** 非 View Transition 场景下，主题切换瞬间临时禁用过渡的根元素 class */
const COLOR_MODE_SWITCHING_CLASS = 'vip-vuepress-color-mode-switching'

/** 与 theme-hope `ColorModeSwitch` 的圆形扩散动画时长保持一致（400ms） */
const COLOR_MODE_TRANSITION_DURATION = '400ms'

/**
 * 主题切换期间同步滚动条颜色与实时 DOM 过渡的样式。
 *
 * 1. 滚动条：浏览器根元素快照不包含原生滚动条，主题切换时 `data-theme` 立即变化，
 *    滚动条会瞬间跳色，而页面主体仍在 400ms 圆形扩散动画中，有垂直滚动条的页面
 *    右侧会出现一条明显闪动的滚动条。这里使用接近 Chrome 原生 `thin` 滚动条的半透明
 *    配色，并在 `:active-view-transition` 期间对 `scrollbar-color` 启用与扩散动画同长的过渡；
 *    无 View Transition 时仅保持相近的原生观感。
 * 2. 冻结实时 DOM 过渡：`@vuepress/helper` 的 normalize.css 给 `html, body` 声明了
 *    `transition: background-color var(--vp-t-color)`，theme-hope 各组件也有 0.15s~0.3s 的
 *    颜色/边框过渡。View Transition 只会动态截取快照，本身不会停止这些过渡：
 *    - 页面画布（body 背景）在快照透明区域下持续渐变，圆形揭示过程整页发灰、像闪了一下；
 *    - 组件的颜色过渡在新快照截取时停在旧色，与切换后的实时 DOM 终态不一致，导航栏
 *      背景不带过渡会先变、文字与页面背景慢半拍，动效割裂。
 *    因此在切换期间只允许 View Transition 伪元素做扩散动画，实时 DOM 的 `transition`
 *    全部禁用（保留 `html` 自身的 `scrollbar-color` 过渡）。
 * 3. 降级一致性：不支持 View Transition、命中 `prefers-reduced-motion: reduce` 或主题 `pure`
 *    模式时，theme-hope 会直接切换 `data-theme`，同样会被上述过渡拖成"导航栏先变、页面闪一下"。
 *    此时由脚本在 `data-theme` 变化瞬间给根元素加上 `.vip-vuepress-color-mode-switching`，
 *    两帧后移除，让所有颜色一次性切换。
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

/* View Transition 期间：冻结实时 DOM 过渡，仅保留根元素滚动条过渡，页面整体一次翻转 */
html:active-view-transition body,
html:active-view-transition body *,
html:active-view-transition body *::before,
html:active-view-transition body *::after,
html.${COLOR_MODE_SWITCHING_CLASS},
html.${COLOR_MODE_SWITCHING_CLASS} *,
html.${COLOR_MODE_SWITCHING_CLASS} *::before,
html.${COLOR_MODE_SWITCHING_CLASS} *::after {
  transition: none !important;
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
 * 根元素是否正处于 View Transition 活跃期。
 *
 * `:active-view-transition` 仅在支持 View Transition 的浏览器可用，
 * 选择器不被识别时 `matches` 会抛错，这里按未激活处理，交给 class 兜底。
 */
function isViewTransitionActive(): boolean {
  try {
    return document.documentElement.matches(':active-view-transition')
  }
  catch {
    return false
  }
}

/**
 * 监听 `data-theme` 变化，在非 View Transition 的直切场景下临时禁用过渡。
 *
 * 支持 View Transition 且正常播放扩散动画时，`html:active-view-transition` 已冻结实时 DOM，
 * 这里直接跳过；只有降级直切才需要短暂挂上禁用过渡的 class，让导航栏、页面背景和内容
 * 在同一帧完成颜色切换，不再出现先后错位。
 */
function watchColorModeSwitchFallback(): void {
  const rootElement = document.documentElement

  const observer = new MutationObserver(() => {
    if (isViewTransitionActive()) {
      return
    }

    rootElement.classList.add(COLOR_MODE_SWITCHING_CLASS)
    // 两帧后移除：确保新主题样式在禁用过渡的状态下完成一次样式重算
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        rootElement.classList.remove(COLOR_MODE_SWITCHING_CLASS)
      })
    })
  })

  observer.observe(rootElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
}

/**
 * 修复 theme-hope 深色模式切换时的闪屏与动效不一致问题。
 *
 * 1. 整页闪屏：theme-hope 使用 View Transitions API 实现点击位置的圆形扩散切换，
 *    但调用 `document.documentElement.animate(...)` 时未设置 `fill`（默认 `none`）。
 *    400ms 动画结束后 `clip-path` 会回退到初始值，旧主题快照在视图切换伪元素树
 *    销毁前会完整重现一帧，浅色切换深色时表现为整页闪一下。
 *    仅为带 `pseudoElement` 的 view-transition 动画补上 `fill: 'both'`，让动画
 *    终态保持到视图切换结束，不影响其他动画行为。
 * 2. 实时 DOM 过渡干扰：见 {@link COLOR_MODE_TRANSITION_STYLES} 注释，切换期间冻结
 *    `transition`，让页面画布与所有组件颜色在一帧内完成翻转，只留快照扩散动画。
 * 3. 滚动条同步：根元素快照不含原生滚动条，通过 `:active-view-transition` 期间
 *    `scrollbar-color` 过渡与圆形扩散保持同步。
 * 4. 降级直切：通过 MutationObserver 在无扩散动画时短暂禁用过渡，保持整页同步切换。
 */
function patchColorModeTransition(): void {
  if (typeof document === 'undefined') {
    return
  }

  injectColorModeStyles()
  watchColorModeSwitchFallback()

  if (typeof Element === 'undefined' || typeof document.startViewTransition !== 'function') {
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
    patchColorModeTransition()
  },
})
