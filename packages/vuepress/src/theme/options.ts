import type { ThemeOptions, ThemePluginsOptions } from 'vuepress-theme-hope'
import type { VipVuepressThemeMergeMode } from './merge'
import { OPEN_SOURCE_ADDRESS, OPEN_SOURCE_AUTHOR } from '@142vip/open-source'
import { VIP_VUEPRESS_DEFAULT_DOCS_BRANCH, VUEPRESS_DEFAULT_DOCS_DIR } from '../constants'
import { slimSearchCNLocals } from '../plugins'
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
  git: true,
  // 滚动时同步路由 hash 会在触底时触发滚动，导致页面跳回上方，默认关闭
  activeHeaderLinks: false,
  // 水印默认不开启；使用方可在 plugins.watermark 中按需开启或自定义内容
  watermark: false,
}

/**
 * 包内约定的默认主题配置。
 *
 * 用户配置会在此基础上递归合并，用户值优先。
 */
const baseThemeOptions: ThemeOptions = {
  // 站点 locales 由 defineVipVuepressConfig 默认注入（'/' → zh-CN）
  // 在浅色和深色模式之间手动切换
  darkmode: 'toggle',
  // 关闭桌面端打印按钮
  print: false,
  // 默认部署域名；非 142vip 站点请在主题配置中显式覆盖
  hostname: OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP,
  // 站点图标由主题注入页头，不要在站点 head 中重复写 link
  favicon: '/favicon.ico',
  logo: '/favicon.ico',
  author: OPEN_SOURCE_AUTHOR,
  docsDir: VUEPRESS_DEFAULT_DOCS_DIR,
  docsBranch: VIP_VUEPRESS_DEFAULT_DOCS_BRANCH,
  contributors: true,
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
  // 主题色选择器
  themeColor: true,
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
    // Mermaid 图表
    mermaid: true,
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
 * 合并用户主题配置与包内默认项。
 *
 * 用户已写字段优先，未写则补全默认值；嵌套对象递归合并，
 * 因此只改子项（如 `plugins.slimsearch`、`markdown.math`）时不会丢失默认能力。
 */
export function resolveVipHopeThemeOptions(
  userConfig: ThemeOptions,
  mergeMode: VipVuepressThemeMergeMode = 'deep',
): ThemeOptions {
  return mergeThemeOptions(baseThemeOptions, userConfig, mergeMode)
}
