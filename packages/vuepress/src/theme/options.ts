import type { App } from '@vuepress/core'
import type { ThemeOptions, ThemePluginsOptions } from 'vuepress-theme-hope'
import type { ResolvedVipDockOptions } from './dock'
import type { VipVuepressThemeMergeMode } from './merge'
import process from 'node:process'
import { OPEN_SOURCE_ADDRESS, OPEN_SOURCE_AUTHOR } from '@142vip/open-source'
import { VIP_VUEPRESS_DEFAULT_DOCS_BRANCH, VUEPRESS_DEFAULT_DOCS_DIR } from '../constants'
import { slimSearchCNLocals } from '../plugins'
import { collectDockIconNames } from './dock'
import { VIP_THEME_RUNTIME_ICON_NAMES } from './icons'
import { mergeThemeOptions } from './merge'

/**
 * 包内约定使用的主题插件配置。
 *
 * 只写与上游主题默认值不同、或 142vip 文档站约定的项。
 */
export const baseThemePluginOptions: ThemePluginsOptions = {
  // 阅读时间按 100 字/分钟估算
  readingTime: {
    wordPerMinute: 100,
  },
  // 移动端也显示代码复制按钮
  copyCode: {
    showInMobile: true,
  },
  // 不自动为 README 生成目录页
  catalog: false,
  // 搜索组件中文文案
  // 参考：https://ecosystem.vuejs.press/zh/plugins/search/slimsearch.html
  slimsearch: {
    locales: {
      '/': slimSearchCNLocals,
    },
  },
  nprogress: true,
  // 基于 Git 提供贡献者、创建时间、最后更新时间
  git: {
    locales: {
      '/': {
        viewChangelog: '查看日志',
      },
    },
  },
  // 图标离线打包：把站点实际使用的 Iconify 图标内联进构建产物，
  // 避免运行时依赖 jsDelivr / Iconify API，弱网或受限网络下导航栏、侧栏与首页图标也能稳定显示。
  // 包内功能图标使用 Iconify 的 Lucide 和 Remix Icon，已声明 `iconify-icon` 与
  // `@iconify-json/ri`、`@iconify-json/lucide`；站点若使用其他图标集前缀（如 `mdi:`），
  // 需要自行安装对应的 `@iconify-json/<prefix>`；
  // 想恢复上游运行时加载方式可配置 `plugins: { icon: { offline: false } }`
  icon: {
    offline: true,
  },
  // 滚动时同步路由 hash 会在触底时触发滚动，导致页面跳回上方，默认关闭
  activeHeaderLinks: false,
  // 水印默认不开启；使用方可在 plugins.watermark 中按需开启或自定义内容
  watermark: false,
}

/** 单独合并站点身份，避免普通站点的自定义作者继承 142VIP 主页。 */
const vipSiteDefaults: ThemeOptions = {
  hostname: OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP,
  favicon: '/favicon.ico',
  logo: '/favicon.ico',
  author: OPEN_SOURCE_AUTHOR,
}

const baseThemeOptions: ThemeOptions = {
  // 站点 locales 由 defineVipVuepressConfig 默认注入（'/' → zh-CN）
  // 在浅色和深色模式之间手动切换
  darkmode: 'toggle',
  metaLocales: { toc: '目录' },
  // 关闭桌面端打印按钮
  print: false,
  docsDir: VUEPRESS_DEFAULT_DOCS_DIR,
  docsBranch: VIP_VUEPRESS_DEFAULT_DOCS_BRANCH,
  // 贡献者作为页面正文末尾的二级标题区块展示（与更新日志一致），而非页脚元信息
  contributors: 'content',
  // 导航栏布局
  navbarLayout: {
    start: ['Brand'],
    center: [],
    end: ['Links', 'Language', 'Search', 'Outlook', 'Repo'],
  },
  pageInfo: [
    'Author',
    'Original',
    'Date',
    'Category',
    'Tag',
    'ReadingTime',
  ],
  repoLabel: 'GitHub',
  // 在导航栏内显示仓库链接
  repoDisplay: true,
  // 更新日志：https://ecosystem.vuejs.press/zh/plugins/development/git.html#changelog
  changelog: true,
  // 不显示外部链接图标
  externalLinkIcon: false,
  displayFooter: true,
  plugins: baseThemePluginOptions,
  // Markdown 增强配置：https://theme-hope.vuejs.press/zh/config/markdown/
  markdown: {
    // 任务列表
    tasklist: true,
    playground: {
      presets: ['ts', 'vue'],
    },
    sub: true,
    sup: true,
    vPre: true,
    vuePlayground: true,
    // 文件导入
    include: true,
    // 数学公式（KaTeX）：支持 $...$ 与 $$...$$
    math: {
      type: 'katex',
    },
    // 图表由 Markdown 插件按需加载，ECharts 默认使用 JSON 配置。
    mermaid: true,
    echarts: true,
    mark: true,
    // 自定义对齐
    align: true,
    tabs: true,
    codeTabs: true,
    // 代码高亮：显式声明类型，避免依赖上游的隐式分支
    highlighter: {
      type: 'shiki',
      // 支持的语言列表：https://shiki.tmrs.site/languages
      langs: [
        'ts',
        'js',
        'vue',
        'json',
        'json5',
        'jsonc',
        'jsx',
        'lua',
        'diff',
        'c',
        'c++',
        'dockerfile',
        'nginx',
        'proto',
        'java',
        'javascript',
        'typescript',
        'yaml',
        'text',
        'graphql',
        'http',
        'python',
        'xml',
      ],
    },
  },
}

/**
 * 把主题运行时动态渲染的 Iconify 图标与 Dock 链接图标合并进离线图标扫描器。
 *
 * 主题自带的图标扫描只覆盖页面与主题配置中的静态图标，Dock / 移动端操作组由客户端组件
 * 动态渲染，需把图标名显式交给 `plugins.icon.scan.scanner`，离线打包时才会内联图标数据。
 */
function mergeRuntimeIcons(plugins: ThemePluginsOptions, extraIcons: string[]): void {
  const icon = plugins.icon
  if (typeof icon !== 'object' || icon === null || icon.offline === false) {
    return
  }
  const scan = icon.scan
  const previousScanner = scan?.scanner
  const icons = [...new Set([...VIP_THEME_RUNTIME_ICON_NAMES, ...extraIcons])]
  plugins.icon = {
    ...icon,
    scan: {
      ...(scan ?? {}),
      scanner: async (app: App) => {
        const previous = typeof previousScanner === 'function' ? await previousScanner(app) : []
        const previousIcons = Array.isArray(previous) ? previous : []
        return [...previousIcons, ...icons]
      },
    },
  }
}

/**
 * 闭源站点在生产构建中移除仓库相关的开源信息。
 *
 * - 删除 `repo` / `docsRepo` 并关闭 `editLink`：开发环境尊重站点的 `editLink` 配置
 * - 关闭 `repoDisplay` / `contributors` / `changelog`，并从导航布局移除 `Repo`
 * - 作者信息只保留姓名，剔除主页与邮箱等对外链接
 */
function stripOpenSourceInfo(resolved: ThemeOptions): void {
  delete resolved.repo
  delete resolved.docsRepo
  resolved.editLink = false
  resolved.repoDisplay = false
  resolved.contributors = false
  resolved.changelog = false

  const layout = resolved.navbarLayout
  if (layout != null) {
    resolved.navbarLayout = {
      start: layout.start?.filter(item => item !== 'Repo'),
      center: layout.center?.filter(item => item !== 'Repo'),
      end: layout.end?.filter(item => item !== 'Repo'),
    }
  }

  const author = resolved.author
  if (typeof author === 'string') {
    return
  }
  if (Array.isArray(author)) {
    resolved.author = author.map(item => (typeof item === 'string' ? { name: item } : { name: item.name }))
    return
  }
  if (author != null) {
    resolved.author = { name: author.name }
  }
}

/**
 * 合并用户主题配置与包内默认项。
 *
 * 用户已写字段优先，未写则补全默认值；嵌套对象递归合并，
 * 因此只改子项（如 `plugins.slimsearch`、`markdown.math`）时不会丢失默认能力。
 *
 * 传入 `dockOptions` 时接管回到顶部入口（关闭上游 `backToTop` 插件，除非用户显式配置），
 * 并把 Dock 链接图标合并进离线图标扫描。
 *
 * 传入 `closedSource` 时仅在生产构建（`NODE_ENV=production`）剪除仓库、编辑此页、
 * 贡献者与更新日志等开源信息；开发环境按站点配置显示编辑入口。
 */
export function resolveVipHopeThemeOptions(
  userConfig: ThemeOptions,
  mergeMode: VipVuepressThemeMergeMode = 'deep',
  dockOptions: ResolvedVipDockOptions | null = null,
  closedSource = false,
  brand = true,
): ThemeOptions {
  const defaults = brand ? { ...baseThemeOptions, ...vipSiteDefaults } : baseThemeOptions
  const resolved = mergeThemeOptions(defaults, userConfig, mergeMode)
  // 上游 `contributors: true` 默认落在页脚元信息，这里统一归一化为正文末尾区块；
  // `false` 与显式 `'meta'` 保持原语义不变
  if (resolved.contributors === true) {
    resolved.contributors = 'content'
  }
  const privateBuild = closedSource && process.env.NODE_ENV === 'production'
  if (privateBuild) {
    stripOpenSourceInfo(resolved)
  }

  const dockIcons = dockOptions == null ? [] : collectDockIconNames(dockOptions)
  const shouldDisableBackToTop = dockOptions != null && userConfig.plugins?.backToTop === undefined
  // 克隆 plugins 再修改，避免污染模块级共享的 baseThemePluginOptions
  const plugins: ThemePluginsOptions = { ...(resolved.plugins ?? {}) }
  // 插件显式配置优先于主题开关，闭源构建不能让它重新启用提交和作者。
  if (privateBuild && plugins.git !== false) {
    plugins.git = { ...(typeof plugins.git === 'object' ? plugins.git : {}), contributors: false, changelog: false }
  }
  if (shouldDisableBackToTop) {
    // 上游运行时支持 `plugins.backToTop: false`，但插件检查清单漏登记了该键，
    // 普通赋值会在构建日志中触发 "not supported by theme" 警告。
    // 定义为不可枚举属性：`Object.keys` 检查会被跳过，而上游解构 / 读取仍生效。
    Object.defineProperty(plugins, 'backToTop', {
      value: false,
      enumerable: false,
      configurable: true,
      writable: true,
    })
  }
  mergeRuntimeIcons(plugins, dockIcons)
  resolved.plugins = plugins
  return resolved
}
