import type { Component } from 'vue'
import { defineEChartsConfig, defineMermaidConfig } from '@vuepress/plugin-markdown-chart/client'
import { defineClientConfig } from 'vuepress/client'
import { VIP_BUSINESS_STYLES } from './styles/business'
import { VIP_CONTENT_STYLES } from './styles/content'
import { VIP_DOCK_STYLES } from './styles/dock'
import { VIP_HOME_STYLES } from './styles/home'
import { VIP_MOBILE_ACTIONS_STYLES } from './styles/mobile-actions'
import { VIP_MOTION_STYLES } from './styles/motion'
import { VIP_NAVBAR_STYLES } from './styles/navbar'
import { VIP_PAGENAV_STYLES } from './styles/pagenav'
import { VIP_SCROLLBAR_STYLES } from './styles/scrollbar'
import { VIP_SEARCH_STYLES } from './styles/search'
import { VIP_SIDEBAR_STYLES } from './styles/sidebar'
import { VIP_SURFACE_STYLES } from './styles/surface'
import { VIP_TOC_STYLES } from './styles/toc'
import { VIP_TOOLTIP_STYLES } from './styles/tooltip'
import { VipAd, VipContact, VipOutbound, VipSponsors } from './theme-components/Business'
import VipFloatingDock, { resolveInjectedDockOptions } from './theme-components/FloatingDock'
import VipGitChangelog from './theme-components/GitChangelog'
import VipGitContributors from './theme-components/GitContributors'
import VipMobileActions from './theme-components/MobileActions'

/** `define` 注入的主题增强开关；未注入时按全部开启兜底 */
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

declare const __VIP_CONFIRM_EXTERNAL__: boolean

/** 注入样式标签的 id，避免热更新重复插入 `<style>` */
const THEME_STYLE_ID = 'vip-vuepress-theme-enhance'

/** 未注入 `define` 常量时的兜底开关：全部开启 */
const DEFAULT_ENHANCE_FLAGS = {
  navbar: true,
  search: true,
  scrollbar: true,
  toc: true,
  sidebar: true,
  content: true,
  home: true,
  tooltip: true,
}

/** 解析增强开关；`typeof` 防止未注入常量时触发引用错误 */
function resolveEnhanceFlags(): typeof DEFAULT_ENHANCE_FLAGS {
  if (typeof __VIP_VUEPRESS_THEME_ENHANCE__ === 'undefined') {
    return DEFAULT_ENHANCE_FLAGS
  }
  return __VIP_VUEPRESS_THEME_ENHANCE__
}

/** 按开关拼接需要注入的样式段，动效变量为所有增强项共用，始终注入 */
function buildThemeStyles(): string {
  const flags = resolveEnhanceFlags()
  const styles = [VIP_MOTION_STYLES, VIP_BUSINESS_STYLES]
  // 表面层提供主题颜色和悬浮操作间距，任一增强项或 Dock 启用时注入
  if (Object.values(flags).some(Boolean) || resolveInjectedDockOptions() != null) {
    styles.push(VIP_SURFACE_STYLES)
  }
  if (flags.scrollbar) {
    styles.push(VIP_SCROLLBAR_STYLES)
  }
  if (flags.navbar) {
    styles.push(VIP_NAVBAR_STYLES)
  }
  if (flags.search) {
    styles.push(VIP_SEARCH_STYLES)
  }
  if (flags.toc) {
    styles.push(VIP_TOC_STYLES)
  }
  if (flags.sidebar) {
    styles.push(VIP_SIDEBAR_STYLES)
  }
  if (flags.home) {
    styles.push(VIP_HOME_STYLES)
  }
  if (flags.content) {
    styles.push(VIP_CONTENT_STYLES)
    styles.push(VIP_PAGENAV_STYLES)
  }
  // 左下操作组接管窄屏侧边栏与目录入口，任一开启即注入
  if (flags.sidebar || flags.toc) {
    styles.push(VIP_MOBILE_ACTIONS_STYLES)
  }
  // Dock 样式包含隐藏上游重复外观入口的规则，仅在 Dock 启用时注入
  if (resolveInjectedDockOptions() != null) {
    styles.push(VIP_DOCK_STYLES)
  }
  if (flags.tooltip) {
    styles.push(VIP_TOOLTIP_STYLES)
  }
  return styles.join('\n')
}

/**
 * 注入主题视觉增强样式（幂等）。
 */
function injectThemeStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(THEME_STYLE_ID) != null) {
    return
  }

  const style = document.createElement('style')
  style.id = THEME_STYLE_ID
  style.textContent = buildThemeStyles()
  document.head.appendChild(style)
}

/** 上游页面元信息会在 `aria-label` 末尾拼装饰 emoji，清理后只保留可读文案 */
const TRAILING_EMOJI_RE = /[\uFE0F\u200D\p{Extended_Pictographic}]+$/u

/** 去掉文案末尾的装饰 emoji 与连接符 */
function stripTrailingEmoji(value: string): string {
  return value.replace(TRAILING_EMOJI_RE, '').trim()
}

/** 清理单个元素的 tooltip 文案；仅当确实含装饰 emoji 时才写回，避免触发通知循环 */
function cleanTooltipTarget(element: Element): void {
  if (!element.hasAttribute('data-balloon-pos')) {
    return
  }
  const label = element.getAttribute('aria-label')
  if (label == null) {
    return
  }
  const cleaned = stripTrailingEmoji(label)
  if (cleaned !== '' && cleaned !== label) {
    element.setAttribute('aria-label', cleaned)
  }
}

/** 清理容器内所有 tooltip 目标 */
function cleanTooltipTargets(root: ParentNode): void {
  root.querySelectorAll('[data-balloon-pos][aria-label]').forEach(cleanTooltipTarget)
}

/**
 * 监听内容变化并持续清理 tooltip 文案。
 *
 * 页面元信息随路由切换重新渲染，借助 MutationObserver 覆盖首屏后新增的节点，
 * 无需侵入上游组件。
 */
function setupTooltipLabelCleanup(): void {
  // SSR 阶段没有 DOM，直接跳过
  if (typeof window === 'undefined') {
    return
  }
  cleanTooltipTargets(document)
  if (typeof MutationObserver === 'undefined' || document.body == null) {
    return
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'attributes') {
        if (mutation.target instanceof Element) {
          cleanTooltipTarget(mutation.target)
        }
        continue
      }
      mutation.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) {
          cleanTooltipTarget(node)
          cleanTooltipTargets(node)
        }
      })
    }
  })
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-label'],
  })
}

/** 顶栏滚动投影：页面滚动后给固定顶栏追加轻投影，回顶时移除 */
function setupNavbarScrollShadow(): void {
  if (typeof window === 'undefined') {
    return
  }
  const update = (): void => {
    const navbar = document.getElementById('navbar')
    if (navbar == null) {
      return
    }
    navbar.classList.toggle('vip-navbar-scrolled', window.scrollY > 4)
  }
  window.addEventListener('scroll', update, { passive: true })
  update()
}

/** 标记左下操作组接管了哪些入口，样式据此隐藏上游导航栏里重复的旧按钮 */
function toggleMobileActionClasses(flags: ReturnType<typeof resolveEnhanceFlags>): void {
  if (typeof document === 'undefined') {
    return
  }
  const classList = document.documentElement.classList
  classList.toggle('vip-mobile-actions-sidebar', flags.sidebar)
  classList.toggle('vip-mobile-actions-toc', flags.toc)
}

function resolveRootComponents(flags: ReturnType<typeof resolveEnhanceFlags>): Component[] {
  const components: Component[] = []
  if (typeof __VIP_CONFIRM_EXTERNAL__ !== 'undefined' && __VIP_CONFIRM_EXTERNAL__) {
    components.push(VipOutbound)
  }
  if (resolveInjectedDockOptions() != null) {
    components.push(VipFloatingDock)
  }
  if (flags.sidebar || flags.toc) {
    components.push(VipMobileActions)
  }
  return components
}

// 图表预览由 Mermaid 插件挂到 body，复用其点击关闭逻辑，避免残留遮罩。
function closeDiagramPreview(event: KeyboardEvent): void {
  if (event.key === 'Escape') {
    document.querySelector<HTMLElement>('body > .mermaid-preview')?.click()
  }
}

export default defineClientConfig({
  enhance({ app }) {
    injectThemeStyles()
    app.component('VipContact', VipContact)
    app.component('VipAd', VipAd)
    app.component('VipSponsors', VipSponsors)
    const flags = resolveEnhanceFlags()
    toggleMobileActionClasses(flags)
    if (flags.content) {
      if (typeof document !== 'undefined') {
        document.addEventListener('keydown', closeDiagramPreview)
        app.onUnmount(() => document.removeEventListener('keydown', closeDiagramPreview))
      }
      // 只有页面实际渲染 ECharts 时才加载图表库。复用插件实例，不重复初始化画布。
      defineEChartsConfig({
        option: {
          backgroundColor: 'transparent',
          animation: typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          animationDuration: 200,
          animationDurationUpdate: 160,
        },
        async setup() {
          const { getInstanceByDom, registerPostInit } = await import('echarts')
          const html = document.documentElement
          const theme = () => html.dataset.theme === 'dark' ? 'dark' : 'light'
          registerPostInit((chart) => {
            if (chart.getDom()?.classList.contains('echarts-container')) {
              chart.setTheme(theme())
            }
          })
          const observer = new MutationObserver(() => {
            document.querySelectorAll<HTMLElement>('.echarts-container').forEach((el) => {
              getInstanceByDom(el)?.setTheme(theme())
            })
          })
          observer.observe(html, { attributes: true, attributeFilter: ['data-theme'] })
          app.onUnmount(() => observer.disconnect())
        },
      })
      // 布局计算和实际绘制使用同一套字体，避免切换主题后标签被截断。
      defineMermaidConfig({
        theme: 'base',
        fontFamily: 'PingFang SC, Microsoft YaHei, sans-serif',
        themeVariables: dark => ({
          darkMode: dark,
          fontSize: '15px',
          primaryColor: dark ? '#20344b' : '#edf4fe',
          primaryTextColor: dark ? '#e1ebfa' : '#20364f',
          primaryBorderColor: dark ? '#6890ba' : '#8fafd6',
          lineColor: dark ? '#99aec7' : '#647890',
          secondaryColor: dark ? '#153c3d' : '#e3f5ef',
          tertiaryColor: dark ? '#34334a' : '#f1f3f8',
          background: dark ? '#191b20' : '#ffffff',
        }),
      })
      app.component('GitChangelog', VipGitChangelog)
      // 覆盖 plugin-git 全局注册的 GitContributors：改为无序列表且不提供跳转
      app.component('GitContributors', VipGitContributors)
    }
    if (flags.navbar) {
      setupNavbarScrollShadow()
    }
    if (flags.tooltip) {
      setupTooltipLabelCleanup()
    }
  },
  rootComponents: resolveRootComponents(resolveEnhanceFlags()),
})
