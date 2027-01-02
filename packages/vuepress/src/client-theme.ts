import type { App, Component } from 'vue'
import type { VipVuepressThemeEnhanceFlags } from './plugins/plugin-theme-enhance'
import { encodeData } from '@vuepress/helper/client'
import { defineEChartsConfig } from '@vuepress/plugin-markdown-chart/client'
import { computed, defineAsyncComponent, defineComponent, h } from 'vue'
import { defineClientConfig } from 'vuepress/client'
import { setupCodeTabs } from '../../../shared/docs-theme/code-tabs'
import { VipAd, VipContact, VipOutbound, VipSponsors } from './theme-components/Business'
import VipFloatingDock, { resolveInjectedDockOptions } from './theme-components/FloatingDock'
import { GitChangelog } from './theme-components/GitChangelog'
import { GitContributors } from './theme-components/GitContributors'
import VipMobileActions from './theme-components/MobileActions'

declare const __VIP_VUEPRESS_THEME_ENHANCE__: VipVuepressThemeEnhanceFlags
declare const __VIP_CONFIRM_EXTERNAL__: boolean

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

/** 页面切换时只处理新增的悬浮提示。 */
function setupTooltipObserver(app: App): void {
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
    attributeFilter: ['aria-label'],
  })
  app.onUnmount(() => observer.disconnect())
}

/** 顶栏滚动投影：页面滚动后给固定顶栏追加轻投影，回顶时移除 */
function setupNavbarScrollShadow(app: App): void {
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
  app.onUnmount(() => window.removeEventListener('scroll', update))
  update()
}

/** 标记左下操作组接管了哪些入口，样式据此隐藏上游导航栏里重复的旧按钮 */
function toggleMobileActionClasses(flags: VipVuepressThemeEnhanceFlags): void {
  if (typeof document === 'undefined') {
    return
  }
  const classList = document.documentElement.classList
  classList.toggle('vip-mobile-actions-sidebar', flags.sidebar)
  classList.toggle('vip-mobile-actions-toc', flags.toc)
}

function resolveRootComponents(flags: VipVuepressThemeEnhanceFlags): Component[] {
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

export default defineClientConfig({
  enhance({ app }) {
    app.component('VipContact', VipContact)
    app.component('VipAd', VipAd)
    app.component('VipSponsors', VipSponsors)
    app.component('VipSelect', defineAsyncComponent(async () => {
      const select = await import('./components/VipSelect.vue')
      return select.default
    }))
    app.component('VipGithubPins', defineAsyncComponent(async () => {
      const pins = await import('./components/VipGithubPins.vue')
      return pins.default
    }))
    const flags = __VIP_VUEPRESS_THEME_ENHANCE__
    toggleMobileActionClasses(flags)
    if (flags.content) {
      setupCodeTabs(app)
      // 普通 Markdown 表格只用静态样式，带排序和插槽的表格按需加载。
      app.component('VipTable', defineAsyncComponent(async () => {
        const table = await import('./components/VipTable.vue')
        return table.default
      }))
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
      // 动态图与 Markdown 围栏使用相同的画布。仅在源码变化时编码，不让调用方依赖插件的压缩格式。
      const mermaid = app.component('Mermaid')
      if (mermaid) {
        app.component('VipMermaid', defineComponent({
          name: 'VipMermaid',
          props: { source: { type: String, required: true } },
          setup(props) {
            const code = computed(() => {
              const source = props.source.trim()
              return source ? encodeData(source) : ''
            })
            return () => code.value ? h(mermaid, { code: code.value }) : null
          },
        }))
      }
      // 仅在插件未注册时补齐入口，允许无提交历史的页面手动填写贡献者。
      if (!app.component('GitChangelog')) {
        app.component('GitChangelog', GitChangelog)
      }
      if (!app.component('GitContributors')) {
        app.component('GitContributors', GitContributors)
      }
    }
    if (flags.navbar) {
      setupNavbarScrollShadow(app)
    }
    if (flags.tooltip) {
      setupTooltipObserver(app)
    }
  },
  rootComponents: resolveRootComponents(__VIP_VUEPRESS_THEME_ENHANCE__),
})
