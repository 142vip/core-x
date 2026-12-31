import type { Theme } from 'vitepress'
import type { VNode } from 'vue'
import type { VipHomeTableConfig, VipThemeConfig } from '../core'
import { setupVipAppBuildLog } from '@142vip/vue/utils'
import ElIcon from 'element-plus/es/components/icon/index.mjs'
import ElImage from 'element-plus/es/components/image/index.mjs'
import ElLink from 'element-plus/es/components/link/index.mjs'
import { dataSymbol, useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { computed, defineAsyncComponent, defineComponent, h, provide } from 'vue'
import VipNavGroup from '../components/VipNavGroup.vue'
import { useVipFooter } from './composables/use-vip-footer'
import VipThemeColor from './VipThemeColor.vue'
// VitePress 在 html 上切换 .dark；需一并加载 EP 暗黑变量，表格/链接等才会跟随主题
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import 'element-plus/theme-chalk/el-icon.css'
import 'element-plus/theme-chalk/el-image.css'
import 'element-plus/theme-chalk/el-link.css'
import '../vip-theme.css'

const VipHomePage = defineAsyncComponent(() => import('../components/VipHomePage.vue'))
const VipMermaid = defineAsyncComponent(() => import('../components/VipMermaid.vue'))

const VipFooter = defineAsyncComponent(async () => {
  const components = await import('@142vip/vue/components')
  return components.VipFooter
})
const VipBackTop = defineAsyncComponent(async () => {
  const components = await import('@142vip/vue/components')
  return components.VipBackTop
})

/** `defineVipExtendsTheme` 注入 `VipHomePage` 的配置（不含组件 props 以外的插槽） */
export interface VipHomePageThemeOptions {
  tables?: VipHomeTableConfig[]
  tableSectionId?: string
  showTeam?: boolean
  showOpenSource?: boolean
  /** `VipHomePage` 默认插槽（如联系作者区块） */
  defaultSlot?: () => VNode | VNode[] | null
}

/**
 * 扩展默认主题的选项。
 * - `layoutSlots`：透传 VitePress Layout 具名插槽
 * - `homePage`：仅在 `layout: home` 时，挂在首页 Markdown 正文之后、全局页脚之前
 *   （VitePress 无官方「正文后」插槽，故经 `layout-bottom` 组合注入）
 */
export interface VipExtendsThemeOptions {
  layoutSlots?: Record<string, () => VNode | VNode[] | null>
  /**
   * 首页正文下方区块
   * - 配置对象：挂载内置 `VipHomePage`
   * - 函数：完全自定义 VNode
   * - `false`：不注入
   */
  homePage?: false | VipHomePageThemeOptions | (() => VNode | VNode[] | null)
}

function resolveHomePageNodes(
  homePage: VipExtendsThemeOptions['homePage'],
): VNode[] {
  if (homePage === false || homePage == null) {
    return []
  }
  if (typeof homePage === 'function') {
    return flattenSlotNodes(homePage())
  }

  const { defaultSlot, ...props } = homePage
  const slots = defaultSlot != null
    ? { default: () => flattenSlotNodes(defaultSlot()) }
    : undefined

  return [h(VipHomePage, props, slots)]
}

function flattenSlotNodes(nodes: VNode | VNode[] | null | undefined): VNode[] {
  if (nodes == null) {
    return []
  }
  return Array.isArray(nodes) ? nodes.filter(Boolean) : [nodes]
}

/**
 * 集成 vitepress 的默认主题，自定义拓展
 * - 为共享页脚和回顶按钮注册 Element Plus 组件，服务端和客户端保持一致
 * - `VipHomePage` / `VipMermaid` 异步加载，减轻普通文档页首包
 * - 全局页脚（`enableVipFooter` + `@142vip/vue` `VipFooter`；`showBackTop` 挂载 `VipBackTop`）
 * - Mermaid（需在 defineVipVitepressConfig 第二参数启用）
 * - 参考：https://vitepress.dev/guide/extending-default-theme#layout-slots
 */
export default function defineVipExtendsTheme(
  theme?: Theme,
  options?: VipExtendsThemeOptions,
): Theme {
  const LayoutHomePage = defineComponent({
    name: 'LayoutHomePage',
    setup() {
      const { frontmatter } = useData()
      return () => {
        if (frontmatter.value.layout !== 'home') {
          return null
        }
        return resolveHomePageNodes(options?.homePage)
      }
    },
  })

  const LayoutFooter = defineComponent({
    name: 'LayoutFooter',
    setup() {
      const { backTopLabel, footerProps, isVisible, showBackTop } = useVipFooter()

      return () => {
        if (!isVisible.value && !showBackTop.value) {
          return null
        }

        const nodes = []

        // 回到顶部
        if (showBackTop.value) {
          nodes.push(
            h('div', { class: 'vip-footer-floating-dock vip-element-plus-vp-theme' }, [
              h(VipBackTop, {
                class: 'vip-footer-floating-dock__back-top',
                ariaLabel: backTopLabel.value,
              }),
            ]),
          )
        }

        if (isVisible.value) {
          nodes.push(
            h('footer', { class: 'global-footer vip-footer-host--dark' }, [
              h('div', { class: 'global-footer__surface' }, [
                h(VipFooter, footerProps.value),
              ]),
            ]),
          )
        }

        return h('div', { class: 'vip-footer-host vip-element-plus-vp-theme' }, nodes)
      }
    },
  })

  return {
    extends: DefaultTheme,
    Layout: defineComponent({
      setup() {
        // 只在扩展布局内替换导航分组；保留站点原始配置、语言切换和自定义导航组件。
        const data = useData<VipThemeConfig>()
        const siteTheme = data.theme
        const theme = computed(() => ({
          ...siteTheme.value,
          nav: siteTheme.value.nav?.map(item => 'items' in item && item.items
            ? { component: 'VipNavGroup', props: { item } }
            : item),
        }))
        provide(dataSymbol, { ...data, theme })
        return () => {
          const userSlots = { ...(options?.layoutSlots ?? {}) }
          const userNavAfter = userSlots['nav-bar-content-after']
          const userLayoutBottom = userSlots['layout-bottom']
          delete userSlots['layout-bottom']

          return h(DefaultTheme.Layout, null, {
            ...userSlots,
            'nav-bar-content-after': () => [
              ...flattenSlotNodes(userNavAfter?.()),
              siteTheme.value.themeColor ? h(VipThemeColor) : null,
            ],
            // 顺序：首页扩展块（正文后）→ 用户 layout-bottom → 全局页脚
            'layout-bottom': () => [
              h(LayoutHomePage),
              ...flattenSlotNodes(userLayoutBottom?.() ?? null),
              h(LayoutFooter),
            ],
          })
        }
      },
    }),
    ...theme,
    async enhanceApp(ctx) {
      setupVipAppBuildLog()
      const { app } = ctx
      for (const [name, component] of Object.entries({ VipMermaid, VipNavGroup, ElLink, ElImage, ElIcon })) {
        if (!app.component(name))
          app.component(name, component)
      }
      await theme?.enhanceApp?.(ctx)
    },
  }
}
