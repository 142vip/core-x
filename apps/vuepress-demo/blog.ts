import type { ThemeOptions } from '@142vip/vuepress'

// 列表与文章用同一份 frontmatter，指南和业务说明不进入时间线。
export const blogOptions = {
  blog: {
    name: '站点笔记',
    timeline: '文章归档',
    description: '记录文档发布和维护中的小问题。',
    intro: '/guide/blog.html',
    articlePerPage: 2,
    articleInfo: ['Date', 'Category', 'Tag'],
  },
  plugins: {
    blog: {
      filter: page => page.path.startsWith('/posts/'),
      excerptLength: 100,
    },
  },
} satisfies ThemeOptions
