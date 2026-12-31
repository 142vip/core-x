import { vipDayjs, vipDocSite, VipPackageJSON } from '@142vip/utils'
import {
  createVipViteBuildPlugin,
  defineVipNavbarConfig,
  defineVipSidebarConfig,
  defineVipVuepressConfig,
  getVipHopeTheme,
  handleImportCodePath,
} from '@142vip/vuepress'
import { includeDocExamples } from '../../shared/docs-examples/markdown'

import { blogOptions } from './blog'
import { vipOptions } from './vip'

const pkg = VipPackageJSON.getPackageJSON()
const base = vipDocSite.getBase('core-x/vuepress-demo')

const guidePages = [
  { text: '指南首页', link: '/guide/' },
  { text: '安装与启动', link: '/guide/getting-started.md' },
  { text: '主题配置', link: '/guide/configuration.md' },
  { text: '搭建博客', link: '/guide/blog.md' },
  { text: '搜索与发布', link: '/guide/search.md' },
]
const themePages = [
  { text: '导航栏', link: '/guide/theme/navbar.md' },
  { text: '侧边栏', link: '/guide/theme/sidebar.md' },
  { text: '目录浮层', link: '/guide/theme/toc.md' },
  { text: '快捷操作', link: '/guide/theme/dock.md' },
  { text: '内容增强', link: '/guide/theme/content.md' },
]
const markdownPages = [
  { text: '表格与对齐', link: '/guide/markdown/tables.md' },
  { text: '容器与提示', link: '/guide/markdown/containers.md' },
  { text: '代码与选项卡', link: '/guide/markdown/code.md' },
  { text: '公式与 Mermaid 图表', link: '/guide/markdown/math-chart.md' },
]
const vipPages = [
  { text: '联系作者与专栏', link: '/vip/' },
  { text: '外链确认', link: '/vip/outbound.md' },
  { text: '广告与赞助商', link: '/example/placements.md' },
]

/** 两套导航共用同一组链接，示例标题和路径只维护一次。 */
const pageExamples = [
  { text: 'Mermaid 图表示例', icon: 'ri:flow-chart', link: '/example/mermaid-examples.md' },
  { text: 'GitHub 仓库卡片', icon: 'ri:github-line', link: '/example/open-source.md' },
  { text: '排版与更新日志', icon: 'ri:history-line', link: '/example/test-1.md' },
  { text: '页面元信息', icon: 'ri:file-list-2-line', link: '/example/test-2.md' },
  { text: '无目录页面', icon: 'ri:file-list-3-line', link: '/example/test-3.md' },
  { text: '长文章与多级目录', icon: 'ri:article-line', link: '/example/long-article.md' },
  { text: '贡献者折叠', icon: 'ri:group-line', link: '/example/contributors-demo.md' },
  { text: '隐藏贡献者', icon: 'ri:user-forbid-line', link: '/example/contributors-hidden.md' },
]
const markdownExamples = [
  { text: '容器与提示', icon: 'ri:notification-3-line', link: '/example/containers.md' },
  { text: '代码与选项卡', icon: 'ri:code-box-line', link: '/example/code-tabs.md' },
  { text: '任务列表、脚注与公式', icon: 'ri:checkbox-line', link: '/example/rich-markdown.md' },
]

/**
 * 导航栏
 */
export const navbarConfig = defineVipNavbarConfig([
  {
    text: '指南',
    children: [
      ...guidePages,
      { text: '主题功能', children: [...themePages, { text: '三级分组演示', link: '/guide/theme/hierarchy.md' }] },
      { text: 'Markdown 增强', children: markdownPages },
    ],
  },
  {
    text: '交互示例',
    children: [...pageExamples, { text: 'Markdown 示例', children: markdownExamples }],
  },
  {
    text: '博客',
    children: [
      { text: '文章列表', link: '/article/' },
      { text: '分类', link: '/category/' },
      { text: '标签', link: '/tag/' },
      { text: '时间轴', link: '/timeline/' },
    ],
  },
  { text: '142VIP 专区', children: vipPages },
  { text: '版本记录', link: '/changelog.html' },
])

const vipSidebar = [{ text: '142VIP 专区', collapsible: false, children: vipPages }]

export const sidebarConfig = defineVipSidebarConfig({
  '/guide/': [
    { text: '入门', icon: 'lucide:book-open', collapsible: false, children: guidePages },
    {
      text: '主题功能',
      icon: 'lucide:panels-top-left',
      collapsible: true,
      expanded: true,
      children: [
        ...themePages,
        {
          text: '三级分组演示',
          collapsible: true,
          expanded: false,
          children: [{ text: '层级样式', link: '/guide/theme/hierarchy.md' }],
        },
      ],
    },
    { text: 'Markdown 增强', icon: 'lucide:code-xml', collapsible: true, expanded: true, children: markdownPages },
  ],
  '/vip/': vipSidebar,
  // 保留既有投放示例的公开地址，导航归入业务专区。
  '/example/placements.html': vipSidebar,
  '/example/': [
    { text: '交互示例', collapsible: false, children: pageExamples },
    { text: 'Markdown 示例', collapsible: true, expanded: true, children: markdownExamples },
  ],
  // 博客聚合页由插件生成，不复用指南或演示的目录。
  '/': [],
})

/**
 * 站点配置
 * - `locales` / `lang` 由 `defineVipVuepressConfig` 默认注入 zh-CN，此处可不写
 * - `appBuildLog`：控制台输出版本与构建时间
 */
export default defineVipVuepressConfig({
  base,
  title: '@142vip/vuepress',
  description: '使用 @142vip/vuepress 配置文档站，体验导航、搜索与 Markdown 扩展。',
  port: 3090,
  extendsMarkdown(md) {
    md.core.ruler.before('block', 'demo-doc-examples', includeDocExamples)
  },
  plugins: [
    // theme-hope 默认 chunk 告警阈值较低，大文档站需通过插件 extendsBundlerOptions 合并
    createVipViteBuildPlugin(),
  ],
  markdown: {
    importCode: {
      handleImportPath: handleImportCodePath([
        ['@demo', '.'],
      ]),
    },
    headers: {
      level: [2, 3, 4],
    },
  },
  // 主题配置
  theme: getVipHopeTheme({
    // 站点 Logo 与 favicon（favicon 由主题注入页头，无需在站点 head 中重复声明 link）
    hostname: base === '/' ? 'https://apps-vuepress-demo.netlify.app' : 'https://142vip.github.io',
    logo: '/mark.svg',
    favicon: '/mark.svg',
    blog: blogOptions.blog,
    // 导航栏
    navbar: navbarConfig,
    // 侧边栏
    sidebar: sidebarConfig,
    // 指南聚焦正文，完整元信息在专门的示例页展示。
    pageInfo: ['ReadingTime'],
    footer: `@142vip/vuepress · Demo v${pkg.version}`,
    copyright: `版权所有 © ${vipDayjs.getYear()} 142VIP · MIT 协议`,
    // Markdown 增强：包内默认已开启 tasklist / tabs / codeTabs / math / mermaid 等，这里补充脚注与 GFM
    markdown: {
      gfm: true,
      footnote: true,
    },
    // 保留提交记录的仓库地址，导航栏不再单独显示 GitHub 入口。
    repoDisplay: false,
    repo: '142vip/core-x',
    // 显式指定仓库地址，CI 没有 Git remote 时也能生成可点击的提交链接。
    plugins: {
      ...blogOptions.plugins,
      slimsearch: { indexContent: true, locales: { '/': { placeholder: '搜索标题和正文' } } },
      git: {
        changelog: {
          repoUrl: 'https://github.com/142vip/core-x',
          commitUrlPattern: ':repo/commit/:hash',
        },
      },
    },
    docsDir: 'apps/vuepress-demo/docs',
    // `author` / `docsBranch` / `contributors` / `repoLabel` / `changelog`
    // 均由 getVipHopeTheme 默认注入，仅按需覆写
  }, vipOptions),
}, {
  appBuildLog: { version: pkg.version },
})
