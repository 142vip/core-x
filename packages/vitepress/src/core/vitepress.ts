import type { MarkdownOptions, UserConfig } from 'vitepress'
import type { VipTableOptions } from '#markdown-table'
import type { VipThemeConfig } from './config'
import type { VipMermaidOptions } from './mermaid-theme'
import type { NavbarConfig, SidebarConfig } from './types'
import type { VipAppBuildLogOptions } from './vite'
import { createVipAppBuildTime } from '@142vip/vue/vite'
import { tableAttributes } from '#markdown-table'
import { defaultVipMarkdown, defaultVipThemeConfig, getDocsThemeConfig, mergeVipDefaultHead } from './config'
import { mergeVipMermaidViteConfig, vipMermaidMarkdown } from './mermaid'
import { getVipMermaidOptions } from './mermaid-theme'
import { themeColorKey, themeColors } from './theme-color'
import { mergeVipViteConfig } from './vite'

export { renderVipInlineMarkdown } from '#markdown-table'
export type { VipTableColumn, VipTableOptions, VipTableRow } from '#markdown-table'

/**
 * defineVipVitepressConfig 可选拓展
 */
export interface DefineVipVitepressConfigOptions {
  /** 普通文档站设为 false，不注入品牌图标及页脚，保留用户显式传入的配置。 */
  brand?: boolean
  /** Markdown 表格默认外观，不影响原生 HTML 和组件。 */
  table?: VipTableOptions
  /**
   * Mermaid 支持
   * - `true` / 对象：启用（对象可设默认主题）
   * - `false`：显式关闭
   * - 不传时不注册图表解析规则
   */
  mermaid?: boolean | VipMermaidOptions
  /**
   * 浏览器控制台打印站点版本与更新时间（`@142vip/vue` `setupVipAppBuildLog`）
   */
  appBuildLog?: VipAppBuildLogOptions
}

function mergeVipMarkdownConfig(markdown: MarkdownOptions = {}, mermaid?: VipMermaidOptions, tableOptions?: VipTableOptions): MarkdownOptions {
  const defaultTheme = defaultVipMarkdown.theme
  const userTheme = markdown.theme

  const mergedTheme = typeof defaultTheme === 'object' && typeof userTheme === 'object'
    ? { ...defaultTheme, ...userTheme }
    : userTheme ?? defaultTheme

  return {
    ...defaultVipMarkdown,
    ...markdown,
    theme: mergedTheme,
    attrs: {
      ...defaultVipMarkdown.attrs,
      ...markdown.attrs,
    },
    config(md) {
      // 让外层承担键盘滚动，表格本身保留原生列宽、对齐和表头语义。
      // 只处理 Markdown 生成的表格，不改 HTML、Vue 或 Element Plus 组件。
      md.renderer.rules.table_open = (tokens, index, options, _env, renderer) => {
        const previous = tokens[index - 1]
        const flags = tableAttributes(tableOptions, previous?.type === 'html_block' ? previous.content : '')
        const attrs = flags ? ` data-vip-table="${flags}"` : ''
        return `<div class="vip-table-scroll" tabindex="0"${attrs}>${renderer.renderToken(tokens, index, options)}`
      }
      md.renderer.rules.table_close = () => '</table></div>\n'
      if (mermaid)
        vipMermaidMarkdown(md, mermaid)
      // 站点插件最后执行，允许覆盖内置渲染规则。
      markdown.config?.(md)
    },
  }
}

/**
 * 定义 VitePress 配置
 * - 自动合并 `defaultVipThemeConfig`、默认 favicon `head`、SSR Vite 配置
 * - favicon：在站点 `head` 配置；logo / socialLinks：在 `getVipThemeConfig` 配置
 *
 * @example
 * ```ts
 * defineVipVitepressConfig({
 *   title: 'Docs',
 *   themeConfig: getVipThemeConfig({ nav: [] }),
 * }, { mermaid: true })
 * ```
 */
export function defineVipVitepressConfig(
  userConfig: UserConfig<VipThemeConfig> = {},
  options: DefineVipVitepressConfigOptions = {},
): UserConfig<VipThemeConfig> {
  const { brand = true, mermaid, appBuildLog } = options
  const theme = userConfig.themeConfig
  const vite = mergeVipViteConfig(mermaid ? mergeVipMermaidViteConfig(userConfig.vite) : userConfig.vite, {
    sass: true,
    sharedComponents: Boolean(theme?.backTop || ((theme?.vipFooter ?? brand) && !theme?.footer)),
  })
  let head = brand ? mergeVipDefaultHead(userConfig.head) : userConfig.head

  // 在加载样式前还原色盘，避免刷新后先出现默认蓝色。仅启用色盘的站点需要此脚本。
  if (userConfig.themeConfig?.themeColor) {
    const ids = JSON.stringify(themeColors.map(color => color.id))
    const restoreColor = `try{const c=localStorage.getItem('${themeColorKey}');if(${ids}.includes(c))document.documentElement.dataset.vipColor=c}catch{}`
    head = [...head ?? [], ['script', {}, restoreColor]]
  }

  if (appBuildLog) {
    // VitePress 自行渲染 HTML，不走 Vite 的 transformIndexHtml。
    // 让版本日志和静态页面共享同一次构建的时间戳。
    const build = createVipAppBuildTime(appBuildLog)
    vite.define = { ...build.define, ...vite.define }
    if (!head?.some(([tag, attrs]) => tag === 'meta' && attrs.name === 'buildTime'))
      head = [...head ?? [], ['meta', { name: 'buildTime', content: build.buildTime }]]
  }

  // 开启更新时间不应改变品牌站已有的页脚、导航或侧栏配置。
  let themeConfig = userConfig.themeConfig
  if (!brand) {
    themeConfig = getDocsThemeConfig(themeConfig)
  }
  else if (userConfig.lastUpdated && !themeConfig?.lastUpdated && !themeConfig?.lastUpdatedText) {
    themeConfig = { ...themeConfig, lastUpdated: getDocsThemeConfig().lastUpdated }
  }

  return {
    ...defaultVipThemeConfig,
    ...userConfig,
    head,
    themeConfig,
    markdown: mergeVipMarkdownConfig(userConfig.markdown, mermaid === true ? {} : mermaid || undefined, options.table),
    vite,
  }
}

/**
 * 独立使用 Markdown 增强时默认启用图表；站点入口则由第二参数决定。
 */
export function defineVipMarkdownConfig(
  markdown: MarkdownOptions = {},
  mermaid: VipMermaidOptions = getVipMermaidOptions(),
  table?: VipTableOptions,
): MarkdownOptions {
  return mergeVipMarkdownConfig(markdown, mermaid, table)
}

/**
 * 导航栏
 * @param options 配置
 */
export function defineVipNavbarConfig(options: NavbarConfig): NavbarConfig {
  return options
}

/**
 * 侧边栏
 * @param options 配置
 */
export function defineVipSidebarConfig(options: SidebarConfig): SidebarConfig {
  return options
}

export {
  configureVipMermaid,
  resolveVipMermaidTheme,
  VIP_MERMAID_THEMES,
  vipMermaidMarkdown,
} from './mermaid'
export type { VipMermaidOptions, VipMermaidTheme } from './mermaid-theme'
