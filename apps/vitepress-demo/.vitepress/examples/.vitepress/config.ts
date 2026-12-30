import {
  defineVipVitepressConfig,
  zhLocalSearch,
} from '@142vip/vitepress'

export default defineVipVitepressConfig({
  title: '开发笔记',
  srcDir: 'docs',
  themeConfig: {
    search: zhLocalSearch,
    backTop: true,
    footer: { message: '开发笔记' },
  },
}, {
  brand: false,
  mermaid: { theme: 'neutral' },
})
