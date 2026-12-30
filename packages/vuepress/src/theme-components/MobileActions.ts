import type { ComponentPublicInstance, VNode } from 'vue'
import { defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { onContentUpdated } from 'vuepress/client'
import { VIP_COMPACT_TOC_QUERY } from '../constants'
import { VIP_THEME_RUNTIME_ICONS } from '../theme/icons'
import { renderVipIcon } from './icon'

/**
 * 左下角移动端悬浮操作组：侧边栏展开 / 收起与文章目录快速切换。
 *
 * 窄屏下文章目录改为左下角浮层面板（见 `src/styles/toc.ts`），只在滚动到顶部时
 * 展示目录入口会很别扭，这里将目录入口与侧边栏控制收敛到左下角，与右下角 Dock 形成
 * 对角平衡；按钮视觉与动效复用 Dock 的悬浮按钮样式。
 * - 不直接改上游状态：通过点击上游 `ToggleSidebarButton` 与 TOC 的 `.vp-toc-toggle`
 *   驱动 MainLayout / TOC 内部状态，路由切换、点击遮罩等上游行为保持一致
 * - 侧边栏打开时隐藏操作组（见 `src/styles/surface.ts`），点击侧栏与遮罩以外的区域或按 Escape 自动收起
 * - 目录面板展开时点击外部或按 Escape 自动收起
 *
 * 依赖的上游类名（升级 theme-hope 时需核对）：
 * `.theme-container.sidebar-open`、`.no-sidebar`、`#sidebar`、`.vp-toggle-sidebar-button`、
 * `#toc`、`#toc-content`、`.vp-toc-wrapper.open`、`.vp-toc-toggle`。
 */

declare const __VIP_VUEPRESS_THEME_ENHANCE__: {
  navbar: boolean
  search: boolean
  scrollbar: boolean
  toc: boolean
  sidebar: boolean
  content: boolean
  home: boolean
  tooltip: boolean
}

const DEFAULT_FLAGS = {
  toc: true,
  sidebar: true,
}

function resolveFlags(): typeof DEFAULT_FLAGS {
  if (typeof __VIP_VUEPRESS_THEME_ENHANCE__ === 'undefined') {
    return DEFAULT_FLAGS
  }
  return {
    toc: __VIP_VUEPRESS_THEME_ENHANCE__.toc !== false,
    sidebar: __VIP_VUEPRESS_THEME_ENHANCE__.sidebar !== false,
  }
}

function renderSidebarIcon(): VNode | null {
  return renderVipIcon(VIP_THEME_RUNTIME_ICONS.mobileSidebar, {
    class: 'vip-mobile-action-icon vip-mobile-action-icon-sidebar',
  })
}

function renderTocIcon(): VNode | null {
  return renderVipIcon(VIP_THEME_RUNTIME_ICONS.mobileToc, {
    class: 'vip-mobile-action-icon vip-mobile-action-icon-toc',
  })
}

function getThemeContainer(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.theme-container')
}

function getSidebarToggleButton(): HTMLButtonElement | null {
  return document.querySelector<HTMLButtonElement>('.vp-toggle-sidebar-button')
}

function getTocRoot(): HTMLElement | null {
  return document.getElementById('toc')
}

function getTocWrapper(): HTMLElement | null {
  return document.getElementById('toc-content')
}

function isTocExpanded(): boolean {
  return getTocWrapper()?.classList.contains('open') === true
}

/** 通过上游隐藏按钮切换目录展开态，保持 TOC 内部状态与动画一致 */
function setTocExpanded(expanded: boolean): void {
  if (isTocExpanded() === expanded) {
    return
  }
  getTocRoot()?.querySelector<HTMLButtonElement>('.vp-toc-toggle')?.click()
}

export default defineComponent({
  name: 'VipMobileActions',
  setup() {
    const flags = resolveFlags()
    const sidebarOpen = ref(false)
    const tocOpen = ref(false)
    const hasSidebar = ref(true)
    const hasToc = ref(true)
    const actionsElement = ref<HTMLElement | null>(null)
    const sidebarTrigger = ref<HTMLButtonElement | null>(null)
    const tocTrigger = ref<HTMLButtonElement | null>(null)
    let frameId = 0
    let observer: MutationObserver | null = null
    let compactToc: MediaQueryList | undefined

    const applyState = (): void => {
      const container = getThemeContainer()
      const nextSidebarOpen = container?.classList.contains('sidebar-open') === true
      const nextHasSidebar = container != null
        && !container.classList.contains('no-sidebar')
        && document.getElementById('sidebar') != null
      const nextTocOpen = isTocExpanded()
      const nextHasToc = getTocRoot() != null

      const wasSidebarOpen = sidebarOpen.value
      sidebarOpen.value = nextSidebarOpen
      hasSidebar.value = nextHasSidebar
      tocOpen.value = nextTocOpen
      hasToc.value = nextHasToc

      // 侧边栏通过滑动手势打开时，收起目录面板避免两个浮层叠在一起
      if (nextSidebarOpen && !wasSidebarOpen && nextTocOpen) {
        setTocExpanded(false)
      }
    }

    const scheduleSync = (): void => {
      if (frameId !== 0) {
        return
      }
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        applyState()
      })
    }

    const toggleSidebar = (): void => {
      setTocExpanded(false)
      getSidebarToggleButton()?.click()
    }

    const toggleToc = (): void => {
      const sidebarToggle = getSidebarToggleButton()
      if (sidebarOpen.value) {
        sidebarToggle?.click()
      }
      setTocExpanded(!isTocExpanded())
    }

    const handleDocumentPointerDown = (event: PointerEvent): void => {
      const target = event.target
      if (!(target instanceof Node)) {
        return
      }
      // 侧栏展开时，点击侧栏、遮罩与两个切换入口以外的任意区域都收起侧栏；
      // 遮罩本身由上游统一关闭，这里跳过避免重复触发。
      if (sidebarOpen.value) {
        const sidebar = document.getElementById('sidebar')
        const insideSidebar = sidebar?.contains(target) === true
        const insideActions = actionsElement.value?.contains(target) === true
        const closestElement = target instanceof Element ? target : target.parentElement
        const isSidebarToggle = closestElement?.closest('.vp-toggle-sidebar-button') != null
        const isSidebarMask = closestElement?.closest('.vp-sidebar-mask') != null
        if (!insideSidebar && !insideActions && !isSidebarToggle && !isSidebarMask) {
          getSidebarToggleButton()?.click()
        }
      }
      if (!tocOpen.value) {
        return
      }
      if (actionsElement.value?.contains(target) === true) {
        return
      }
      const tocRoot = getTocRoot()
      if (tocRoot != null && tocRoot.contains(target)) {
        return
      }
      setTocExpanded(false)
    }

    const handleDocumentKeydown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') {
        return
      }
      if (tocOpen.value) {
        setTocExpanded(false)
        tocTrigger.value?.focus()
        return
      }
      if (sidebarOpen.value) {
        getSidebarToggleButton()?.click()
        sidebarTrigger.value?.focus()
      }
    }

    const setActionsElement = (element: Element | ComponentPublicInstance | null): void => {
      actionsElement.value = element instanceof HTMLElement ? element : null
    }

    const setSidebarTrigger = (element: Element | ComponentPublicInstance | null): void => {
      sidebarTrigger.value = element instanceof HTMLButtonElement ? element : null
    }

    const setTocTrigger = (element: Element | ComponentPublicInstance | null): void => {
      tocTrigger.value = element instanceof HTMLButtonElement ? element : null
    }

    const closeTocOnResize = (): void => {
      if (isTocExpanded()) {
        setTocExpanded(false)
        scheduleSync()
      }
    }

    onMounted(() => {
      if (flags.toc) {
        compactToc = window.matchMedia(VIP_COMPACT_TOC_QUERY)
        compactToc.addEventListener('change', closeTocOnResize)
      }
      applyState()
      if (document.body != null && typeof MutationObserver !== 'undefined') {
        observer = new MutationObserver(scheduleSync)
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class'],
        })
      }
      document.addEventListener('pointerdown', handleDocumentPointerDown)
      document.addEventListener('keydown', handleDocumentKeydown)
    })

    onBeforeUnmount(() => {
      compactToc?.removeEventListener('change', closeTocOnResize)
      observer?.disconnect()
      observer = null
      document.removeEventListener('pointerdown', handleDocumentPointerDown)
      document.removeEventListener('keydown', handleDocumentKeydown)
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    })

    onContentUpdated(() => {
      void nextTick().then(() => {
        setTocExpanded(false)
        applyState()
      })
    })

    return () => {
      if (!flags.sidebar && !flags.toc) {
        return null
      }
      const buttons: VNode[] = []
      if (flags.sidebar && hasSidebar.value) {
        buttons.push(h('button', {
          'ref': setSidebarTrigger,
          'type': 'button',
          'class': ['vip-mobile-fab', 'vip-mobile-fab-sidebar', { 'is-active': sidebarOpen.value }],
          'aria-label': sidebarOpen.value ? '收起侧边栏' : '展开侧边栏',
          'aria-expanded': sidebarOpen.value,
          'aria-controls': 'sidebar',
          'onClick': toggleSidebar,
        }, [renderSidebarIcon()]))
      }
      if (flags.toc && hasToc.value) {
        buttons.push(h('button', {
          'ref': setTocTrigger,
          'type': 'button',
          'class': ['vip-mobile-fab', 'vip-mobile-fab-toc', { 'is-active': tocOpen.value }],
          'aria-label': tocOpen.value ? '收起文章目录' : '展开文章目录',
          'aria-expanded': tocOpen.value,
          'aria-controls': 'toc-content',
          'onClick': toggleToc,
        }, [renderTocIcon()]))
      }
      if (buttons.length === 0) {
        return null
      }
      return h('div', {
        'ref': setActionsElement,
        'class': 'vip-mobile-actions',
        'role': 'group',
        'aria-label': '页面导航',
      }, buttons)
    }
  },
})
