import type { ViteBundlerOptions } from '@vuepress/bundler-vite'
import type { PluginObject, ThemeObject } from '@vuepress/core'
import type { ThemeBehaviorOptions, ThemeOptions } from 'vuepress-theme-hope'
import type { VipTableOptions } from '../../../../shared/docs-theme/markdown-table'
import type { VipBusinessOptions, VipVuepressThemeEnhanceFlags } from '../plugins'
import type { VipVuepressDockBehaviorOptions } from './dock'
import type { VipVuepressThemeMergeMode } from './merge'
import { createRequire } from 'node:module'
import { dirname } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { addViteConfig, addViteOptimizeDepsInclude } from '@vuepress/helper'
import { applyVipMarkdownEnhance } from '../markdown'
import {
  createVipClosedSourcePlugin,
  createVipColorModeTransitionPlugin,
  createVipGitMarkdownPlugin,
  createVipSearchStylePlugin,
  createVipThemeEnhancePlugin,
} from '../plugins'
import { createUpstreamTheme } from './compat'
import { resolveDockOptions } from './dock'
import { resolveVipHopeThemeOptions } from './options'

export type { VipTableColumn, VipTableOptions, VipTableRow } from '../../../../shared/docs-theme/markdown-table'
export { VIP_VUEPRESS_DEFAULT_DOCS_BRANCH, VUEPRESS_DEFAULT_DOCS_DIR } from '../constants'
export { VIP_THEME_BEHAVIOR_DEFAULTS } from './compat'
export type { VipVuepressDockBehaviorOptions, VipVuepressDockColumnsBehavior, VipVuepressDockColumnsOptions, VipVuepressDockLink, VipVuepressDockOptions, VipVuepressDockPresetItem } from './dock'
export { VipVuepressDockColumn, VipVuepressDockGraphic } from './dock'
export { VIP_ICON_WECHAT_MP, VIP_WECHAT_MP_SVG } from './icons'
export type { VipVuepressThemeMergeMode } from './merge'
export { baseThemePluginOptions } from './options'

/** 主题别名配置，透传给 VuePress 主题对象 */
export type VipVuepressThemeAlias = NonNullable<ThemeObject['alias']>

/** 内置客户端修复的开关项 */
export interface VipVuepressClientFixOptions {
  /** 深色模式切换闪屏与滚动条同步修复，默认开启 */
  colorModeTransition?: boolean
  /** 搜索框聚焦外描边修复，默认开启 */
  searchStyle?: boolean
}

/** 主题视觉增强的开关项 */
export interface VipVuepressThemeEnhanceOptions {
  /** 导航栏多级下拉、文字高亮、移动端多级菜单与重绘的菜单按钮，默认开启 */
  navbar?: boolean
  /** 搜索触发按钮与搜索弹窗样式，默认开启 */
  search?: boolean
  /** 页面与侧边栏细滚动条，默认开启 */
  scrollbar?: boolean
  /** 目录卡片与宽屏右侧目录，默认开启 */
  toc?: boolean
  /** 侧边栏自建组件与抽屉样式，默认开启 */
  sidebar?: boolean
  /** 更新日志与贡献者区块样式，默认开启 */
  content?: boolean
  /** 首页图文与功能入口布局，默认开启 */
  home?: boolean
  /** 全局悬浮提示 tooltip 样式与文案清理，默认开启 */
  tooltip?: boolean
}

/**
 * `getVipHopeTheme` 扩展参数。
 *
 * 在行为参数基础上增加本包自己的控制项；其余字段原样透传给上游主题。
 */
export interface VipVuepressThemeBehaviorOptions extends ThemeBehaviorOptions {
  /**
   * 主题别名覆盖；默认 `custom: true` 时可替换 `@theme-hope/...` 组件
   *
   * @example
   * ```ts
   * alias: {
   *   '@theme-hope/components/home/HomePage': path.resolve(__dirname, './components/HomePage.vue'),
   * }
   * ```
   */
  alias?: VipVuepressThemeAlias
  /** 关闭 142VIP 站点预设，保留通用主题和显式配置的业务入口。默认开启以兼容已有站点。 */
  brand?: boolean
  /** 正文表格的默认外观，随 enhance.content 启用。 */
  table?: VipTableOptions
  /** 联系作者、站外跳转和赞助位。 */
  business?: VipBusinessOptions
  /**
   * 内置客户端修复开关，默认全部开启。
   *
   * 设为 `false` 关闭全部修复；也可按项关闭。上游主题修复对应问题后可直接关掉。
   */
  clientFixes?: boolean | VipVuepressClientFixOptions
  /**
   * 主题视觉增强开关，默认全部开启。
   *
   * 设为 `false` 关闭全部增强；也可按项关闭。增强依赖上游主题的组件与类名，
   * 升级 `vuepress-theme-hope` 后需按 FEATURES.md 中的清单核对兼容性。
   */
  enhance?: boolean | VipVuepressThemeEnhanceOptions
  /**
   * 右下角悬浮 Dock（外观主题切换 / 回到顶部 / 快捷链接 / VIP 联系作者与专栏外链），默认随主题增强开启。
   *
   * 设为 `false` 关闭并还原上游外观入口与 `backToTop` 插件；
   * 传入对象可配置快捷链接、VIP 联系作者与专栏外链开关、回到顶部阈值以及外观切换 / 回到顶部按钮的开关。
   */
  dock?: VipVuepressDockBehaviorOptions
  /**
   * 闭源站点开关，默认关闭。
   *
   * 开启后仅在生产构建（`NODE_ENV=production`）中移除仓库链接、编辑此页、贡献者、
   * 更新日志与作者对外链接等开源信息；开发模式仍保留编辑此页，便于本地维护。
   */
  closedSource?: boolean
  /**
   * 包内默认项与用户配置的合并方式，默认 `'deep'`。
   *
   * - `'deep'`：普通对象递归合并，只写差异项
   * - `'shallow'`：仅顶层覆盖（旧行为）；上游配置结构调整时可临时切回
   */
  mergeMode?: VipVuepressThemeMergeMode
}

/** 按 enhance 开关生成主题增强 flags，未指定项默认开启 */
function resolveEnhanceFlags(
  enhance: VipVuepressThemeBehaviorOptions['enhance'],
): VipVuepressThemeEnhanceFlags {
  if (enhance === false) {
    return { navbar: false, search: false, scrollbar: false, toc: false, sidebar: false, content: false, home: false, tooltip: false }
  }
  if (enhance === true || enhance == null) {
    return { navbar: true, search: true, scrollbar: true, toc: true, sidebar: true, content: true, home: true, tooltip: true }
  }
  return {
    navbar: enhance.navbar !== false,
    search: enhance.search !== false,
    scrollbar: enhance.scrollbar !== false,
    toc: enhance.toc !== false,
    sidebar: enhance.sidebar !== false,
    content: enhance.content !== false,
    home: enhance.home !== false,
    tooltip: enhance.tooltip !== false,
  }
}

/**
 * 导航栏组件覆盖别名：精确替换为包内的多级实现。
 *
 * `custom: true` 时上游提供 `@theme-hope` 别名；VuePress 按 key 长度排序 alias，
 * 因此这里的精确路径优先于 `@theme-hope`。产物位于 `dist/theme-components/`。
 */
const VIP_NAVBAR_COMPONENT_ALIASES: VipVuepressThemeAlias = {
  '@theme-hope/components/navbar/NavbarDropdown': fileURLToPath(new URL('./theme-components/NavbarDropdown.mjs', import.meta.url)),
  '@theme-hope/components/navbar/NavbarLinks': fileURLToPath(new URL('./theme-components/NavbarLinks.mjs', import.meta.url)),
  '@theme-hope/components/navbar/NavScreenMenu': fileURLToPath(new URL('./theme-components/NavScreenMenu.mjs', import.meta.url)),
  '@theme-hope/components/navbar/NavScreenLinks': fileURLToPath(new URL('./theme-components/NavScreenLinks.mjs', import.meta.url)),
}

/** 侧边栏组件覆盖别名：替换为包内自包含实现，样式见 `src/styles/sidebar.ts` */
const VIP_SIDEBAR_COMPONENT_ALIASES: VipVuepressThemeAlias = {
  '@theme-hope/components/sidebar/SidebarLinks': fileURLToPath(new URL('./theme-components/SidebarLinks.mjs', import.meta.url)),
  '@theme-hope/components/sidebar/SidebarGroup': fileURLToPath(new URL('./theme-components/SidebarGroup.mjs', import.meta.url)),
}

// 图表和 Git 插件都按绝对路径导入客户端组件，替换入口而不重复注册全局组件。
const gitClientDir = dirname(createRequire(import.meta.url).resolve('@vuepress/plugin-git/client')).replaceAll('\\', '/')
const mermaidClient = createRequire(import.meta.url).resolve('@vuepress/plugin-markdown-chart/client/components/Mermaid.js').replaceAll('\\', '/')
const VIP_CONTENT_COMPONENT_ALIASES: VipVuepressThemeAlias = {
  [mermaidClient]: fileURLToPath(new URL('./components/Mermaid.vue', import.meta.url)),
  '@theme-hope/components/blog/InfoList': fileURLToPath(new URL('./theme-components/BlogInfoList.mjs', import.meta.url)),
  '@theme-hope/components/blog/TimelineItems': fileURLToPath(new URL('./theme-components/BlogTimeline.mjs', import.meta.url)),
  '@theme-hope/components/info/PageMeta': fileURLToPath(new URL('./theme-components/PageMeta.mjs', import.meta.url)),
  '@theme-hope/components/info/DateInfo': fileURLToPath(new URL('./theme-components/DateInfo.mjs', import.meta.url)),
  [`${gitClientDir}/components/GitChangelog.js`]: fileURLToPath(new URL('./theme-components/GitChangelog.mjs', import.meta.url)),
  [`${gitClientDir}/components/GitContributors.js`]: fileURLToPath(new URL('./theme-components/GitContributors.mjs', import.meta.url)),
}

/** 按 clientFixes 开关生成内置客户端修复插件列表 */
function resolveClientFixPlugins(
  clientFixes: VipVuepressThemeBehaviorOptions['clientFixes'],
): PluginObject[] {
  if (clientFixes === false) {
    return []
  }
  const fixes = typeof clientFixes === 'object' ? clientFixes : {}

  const plugins: PluginObject[] = []
  if (fixes.colorModeTransition !== false) {
    plugins.push(createVipColorModeTransitionPlugin())
  }
  if (fixes.searchStyle !== false) {
    plugins.push(createVipSearchStylePlugin())
  }
  return plugins
}

/**
 * 创建本站使用的主题：继承上游主题，并注册本包新增的默认配置与客户端修复。
 *
 * 参考：https://theme-hope.vuejs.press/zh/guide/advanced/extend.html
 *
 * 默认行为沿用 `VIP_THEME_BEHAVIOR_DEFAULTS`（见 `./compat`），
 * 与上游默认不同的主要是 `custom: true`、`compact: false`、`checkVuePress: false`。
 * 需要过渡期兼容旧配置时，可显式传入 `{ compact: true }`。
 */
export function getVipHopeTheme(
  userConfig: ThemeOptions = {},
  behavior: VipVuepressThemeBehaviorOptions = {},
): ThemeObject {
  const { alias, business, clientFixes, enhance, dock, closedSource, mergeMode, table, brand = true, ...hopeBehavior } = behavior
  const enhanceFlags = resolveEnhanceFlags(enhance)
  const dockOptions = resolveDockOptions(dock, enhance !== false, brand)
  const options = resolveVipHopeThemeOptions(userConfig, mergeMode, dockOptions, closedSource, brand)
  const plugins: PluginObject[] = [
    ...resolveClientFixPlugins(clientFixes),
    createVipThemeEnhancePlugin(enhanceFlags, dockOptions, business, brand),
    ...(enhanceFlags.content ? [createVipGitMarkdownPlugin()] : []),
    ...(closedSource === true && process.env.NODE_ENV === 'production' ? [createVipClosedSourcePlugin()] : []),
  ]
  const resolvedAliases: VipVuepressThemeAlias = {
    ...(enhanceFlags.navbar ? VIP_NAVBAR_COMPONENT_ALIASES : {}),
    ...(enhanceFlags.sidebar ? VIP_SIDEBAR_COMPONENT_ALIASES : {}),
    ...(enhanceFlags.content ? VIP_CONTENT_COMPONENT_ALIASES : {}),
    ...alias,
  }
  const resolvedAlias = Object.keys(resolvedAliases).length > 0 ? resolvedAliases : undefined

  return {
    name: '@142vip/vuepress',
    extends: createUpstreamTheme(options, hopeBehavior),
    extendsBundlerOptions(bundlerOptions, app) {
      if (!app.env.isDev)
        return
      // pnpm 工作区可能有多版 Mermaid。按本包的依赖路径预构建，避免浏览器直接加载 CommonJS 的 dayjs。
      if (options.markdown?.mermaid) {
        addViteOptimizeDepsInclude(bundlerOptions, app, '@142vip/vuepress > mermaid')
      }
      if (options.plugins?.blog) {
        // 博客列表和分类只保存编号。一起刷新路径表，避免新编号先到，旧表查不到文章路径。
        const lists = new Set([app.dir.temp('blog/type.js'), app.dir.temp('blog/category.js')])
        const store = app.dir.temp('blog/store.js')
        addViteConfig(bundlerOptions, app, {
          plugins: [{
            name: 'vip-vuepress-blog-index',
            hotUpdate({ file, modules }) {
              if (lists.has(file)) {
                const paths = this.environment.moduleGraph.getModulesByFile(store)
                if (paths?.size)
                  return [...modules, ...paths]
              }
            },
          }],
        } satisfies NonNullable<ViteBundlerOptions['viteOptions']>)
      }
    },
    plugins,
    // 宽表格滚动和图表简写随正文增强一起启用。
    ...(enhanceFlags.content ? { extendsMarkdown: md => applyVipMarkdownEnhance(md, table) } : {}),
    ...(resolvedAlias != null ? { alias: resolvedAlias } : {}),
  }
}
