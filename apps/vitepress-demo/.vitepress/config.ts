import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { vipDocSite } from '@142vip/utils'
import {
  defineVipNavbarConfig,
  defineVipSidebarConfig,
  defineVipVitepressConfig,
  enableVipFooter,
  getVipThemeConfig,
  zhLocalSearch,
} from '@142vip/vitepress'
import { name, version } from '../../../packages/vitepress/package.json'
import { includeDocExamples } from '../../../shared/docs-examples/markdown'

const base = vipDocSite.getBase('core-x')
const guide = [
  { text: '快速开始', link: '/guide/start' },
  { text: '导航与搜索', link: '/guide/navigation' },
  { text: '主题与插槽', link: '/guide/theme' },
  { text: '构建与部署', link: '/guide/build' },
]
const writing = [
  { text: '表格与代码块', link: '/example/markdown' },
  { text: 'Mermaid 接入', link: '/example/mermaid' },
  { text: 'Mermaid 图表示例', link: '/example/mermaid-examples' },
]
const projects = [
  { text: '项目目录', link: '/example/projects' },
  { text: 'GitHub 仓库卡片', link: '/example/open-source' },
]
const brand = [
  { text: '品牌配置', link: '/example/brand' },
  { text: '页脚预览', link: '/vip/footer' },
  { text: '团队与开源项目', link: '/vip/community' },
]

// 保留原有示例地址。品牌配置虽在 /example/ 下，只归入 142VIP 专区。
const sidebar = defineVipSidebarConfig([
  { text: '接入指南', items: guide },
  { text: '通用功能', items: [...writing, ...projects] },
  { text: '配置参考', link: '/reference' },
  { text: '142VIP 专区', items: brand },
])
const nav = defineVipNavbarConfig([
  { text: '接入指南', link: guide[0].link, activeMatch: '^/guide/' },
  {
    text: '通用功能',
    // 每个链接只放在一个分组里，当前页由子链接决定，不再重复匹配目录。
    items: [
      { text: '正文排版', items: writing },
      { text: '项目展示', items: projects },
    ],
  },
  { text: '配置参考', link: '/reference' },
  { text: '142VIP 专区', items: brand },
])

export default defineVipVitepressConfig({
  base,
  title: name,
  description: '@142vip/vitepress 使用手册：接入中文搜索、Mermaid 图表、项目目录和 GitHub 仓库卡片。',
  srcDir: 'docs',
  markdown: {
    config(md) {
      md.core.ruler.before('block', 'demo-doc-examples', includeDocExamples)
    },
  },
  lastUpdated: true,
  head: [['link', { rel: 'icon', href: `${base}mark.svg` }]],
  themeConfig: getVipThemeConfig({
    logo: '/mark.svg',
    themeColor: true,
    nav,
    sidebar,
    search: zhLocalSearch,
    socialLinks: [{ icon: 'github', link: OPEN_SOURCE_ADDRESS.GITHUB_REPO_CORE_X }],
    outline: { label: '目录', level: [2, 3] },
    backTop: true,
    // 首页通过 frontmatter 关闭页脚，专区用无侧栏的预览页展示实际组件。
    ...enableVipFooter({ pkgName: name, pkgVersion: version }),
  }),
}, {
  appBuildLog: { version },
  mermaid: true,
})
