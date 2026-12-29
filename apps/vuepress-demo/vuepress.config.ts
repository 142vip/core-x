import { getProductionCdnUrl } from '@142vip/cdn'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { vipDocSite, VipPackageJSON } from '@142vip/utils'
import {
  createVipViteBuildPlugin,
  defineVipNavbarConfig,
  defineVipSidebarConfig,
  defineVipVuepressConfig,
  getVipHopeTheme,
  handleImportCodePath,
} from '@142vip/vuepress'

const pkg = VipPackageJSON.getPackageJSON()

/** 品牌与开源项目 Logo（生产 CDN，参考 142vip-oauth vip-main） */
const VIP_LOGO_URL = getProductionCdnUrl('media/svg/vip-logo.svg')
const VIP_FAVICON_URL = getProductionCdnUrl('media/icons/vip-favicon.ico')

/** 两套导航共用同一组链接，示例标题和路径只维护一次。 */
const pageExamples = [
  { text: '广告与赞助商', icon: 'lucide:megaphone', link: '/example/placements.md' },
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
  { text: '首页', icon: 'ri:home-5-line', link: '/' },
  {
    text: '指南',
    icon: 'ri:book-2-line',
    children: [
      { text: '指南首页', exact: true, icon: 'ri:compass-3-line', link: '/guide/' },
      { text: '安装与启动', icon: 'ri:rocket-line', link: '/guide/getting-started.md' },
      { text: '主题配置', icon: 'ri:settings-3-line', link: '/guide/configuration.md' },
      {
        text: '主题功能',
        icon: 'ri:palette-line',
        children: [
          { text: '导航栏', icon: 'ri:menu-line', link: '/guide/theme/navbar.md' },
          { text: '侧边栏', icon: 'lucide:panel-left', link: '/guide/theme/sidebar.md' },
          { text: '目录浮层', icon: 'ri:list-unordered', link: '/guide/theme/toc.md' },
          { text: '右下角 Dock', icon: 'lucide:panels-right-bottom', link: '/guide/theme/dock.md' },
          { text: '内容增强', icon: 'ri:article-line', link: '/guide/theme/content.md' },
          { text: '三级分组演示', icon: 'ri:node-tree', link: '/guide/theme/hierarchy.md' },
        ],
      },
      {
        text: 'Markdown 增强',
        icon: 'ri:markdown-line',
        children: [
          { text: '容器与提示', icon: 'ri:notification-3-line', link: '/guide/markdown/containers.md' },
          { text: '代码与选项卡', icon: 'ri:code-box-line', link: '/guide/markdown/code.md' },
          { text: '公式与图表', icon: 'ri:function-line', link: '/guide/markdown/math-chart.md' },
        ],
      },
    ],
  },
  {
    text: '交互示例',
    icon: 'ri:file-list-line',
    children: [
      ...pageExamples,
      { text: 'Markdown 示例', icon: 'ri:markdown-line', children: markdownExamples },
    ],
  },
  { text: '版本记录', icon: 'ri:history-line', link: '/changelog.html' },
])

/**
 * 侧边栏
 */
export const sidebarConfig = defineVipSidebarConfig({
  '/guide': [
    {
      text: '入门',
      icon: 'ri:compass-3-line',
      collapsible: false,
      children: [
        { text: '指南首页', link: '/guide/' },
        { text: '安装与启动', link: '/guide/getting-started.md' },
        { text: '主题配置', link: '/guide/configuration.md' },
      ],
    },
    {
      text: '主题功能',
      icon: 'ri:palette-line',
      collapsible: true,
      expanded: true,
      children: [
        { text: '导航栏', link: '/guide/theme/navbar.md' },
        { text: '侧边栏', link: '/guide/theme/sidebar.md' },
        { text: '目录浮层', link: '/guide/theme/toc.md' },
        { text: '右下角 Dock', link: '/guide/theme/dock.md' },
        { text: '内容增强', link: '/guide/theme/content.md' },
        {
          text: '三级分组演示',
          collapsible: true,
          expanded: false,
          children: [
            { text: '层级样式', link: '/guide/theme/hierarchy.md' },
          ],
        },
      ],
    },
    {
      text: 'Markdown 增强',
      icon: 'ri:markdown-line',
      collapsible: true,
      expanded: true,
      children: [
        { text: '容器与提示', link: '/guide/markdown/containers.md' },
        { text: '代码与选项卡', link: '/guide/markdown/code.md' },
        { text: '公式与图表', link: '/guide/markdown/math-chart.md' },
      ],
    },
  ],
  '/example': [
    { text: '交互示例', collapsible: false, children: pageExamples },
    { text: 'Markdown 示例', collapsible: true, expanded: true, children: markdownExamples },
  ],
})

/**
 * 站点配置
 * - `locales` / `lang` 由 `defineVipVuepressConfig` 默认注入 zh-CN，此处可不写
 * - `appBuildLog`：控制台输出版本与构建时间
 */
export default defineVipVuepressConfig({
  base: vipDocSite.getBase(''),
  title: 'VuePress 指南',
  description: '使用 @142vip/vuepress 配置文档站，体验导航、搜索与 Markdown 扩展。',
  port: 5200,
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
    logo: VIP_LOGO_URL,
    favicon: VIP_FAVICON_URL,
    // 导航栏
    navbar: navbarConfig,
    // 侧边栏
    sidebar: sidebarConfig,
    // 指南聚焦正文，完整元信息在专门的示例页展示。
    pageInfo: ['ReadingTime'],
    footer: `@142vip/vuepress · Demo v${pkg.version}`,
    copyright: 'MIT',
    // Markdown 增强：包内默认已开启 tasklist / tabs / codeTabs / math / mermaid 等，这里补充脚注与 GFM
    markdown: {
      gfm: true,
      footnote: true,
    },
    // 仓库
    repo: '142vip/core-x',
    // 显式指定仓库地址，CI 没有 Git remote 时也能生成可点击的提交链接。
    plugins: {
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
  }, {
    business: {
      confirmExternal: true,
      // 仅作排版演示，示例域名不代表真实合作关系。
      ads: {
        reading: {
          name: '图解计算机网络',
          description: '从一次网页请求读懂分层与封装',
          logo: '/network.svg',
          link: 'https://example.org/network',
        },
      },
      sponsors: [
        { name: '示例工作室', logo: '/network.svg', link: 'https://example.org/', description: '技术图解与排版示例' },
        { name: '示例书店', link: 'https://example.com/', description: '计算机读物与课程示例' },
      ],
    },
    // 预设入口使用主题默认值，只补一个可直接跳转的包文档链接。
    dock: {
      links: [{
        text: '主题源码',
        link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_GITHUB_VIP}/core-x/tree/next/packages/vuepress`,
        icon: 'ri:code-s-slash-line',
      }],
    },
  }),
}, {
  appBuildLog: { version: pkg.version },
})
