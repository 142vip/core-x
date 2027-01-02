import type { ComponentPublicInstance, VNode } from 'vue'
import type { VipVuepressThemeEnhanceFlags } from '../plugins/plugin-theme-enhance'
import { defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { onContentUpdated } from 'vuepress/client'
import { VIP_COMPACT_TOC_QUERY } from '../constants'
import { VIP_THEME_RUNTIME_ICONS } from '../theme/icons'
import { renderVipIcon } from './icon'

// 按钮只触发 Hope 原有的切换操作，面板状态和遮罩仍由主题管理。
// 升级主题时核对 .vp-toggle-sidebar-button、#toc-content 和 .vp-toc-toggle。
declare const __VIP_VUEPRESS_THEME_ENHANCE__: VipVuepressThemeEnhanceFlags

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
    // 组件单独加载时可能没有注入插件配置，沿用默认开启的行为。
    const flags = typeof __VIP_VUEPRESS_THEME_ENHANCE__ === 'undefined' ? undefined : __VIP_VUEPRESS_THEME_ENHANCE__
    const enableSidebar = flags?.sidebar !== false
    const enableToc = flags?.toc !== false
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
      if (enableToc) {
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
      if (!enableSidebar && !enableToc) {
        return null
      }
      const buttons: VNode[] = []
      if (enableSidebar && hasSidebar.value) {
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
      if (enableToc && hasToc.value) {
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
