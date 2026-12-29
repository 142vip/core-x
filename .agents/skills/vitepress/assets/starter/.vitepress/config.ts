import {
  defineVipNavbarConfig,
  defineVipSidebarConfig,
  defineVipVitepressConfig,
  zhLocalSearch,
} from '@142vip/vitepress'

const articles = [
  { text: '一次条件请求', link: '/posts/http-cache' },
]

export default defineVipVitepressConfig({
  title: '开发笔记',
  description: '用请求和响应读懂 HTTP 缓存',
  srcDir: 'docs',
  themeConfig: {
    nav: defineVipNavbarConfig([
      { text: '首页', link: '/' },
      { text: '文章', link: '/posts/' },
    ]),
    sidebar: { '/posts/': defineVipSidebarConfig([{ text: '网络', items: articles }]) },
    search: zhLocalSearch,
    backTop: true,
    footer: { message: '开发笔记' },
  },
}, { brand: false, mermaid: true })
