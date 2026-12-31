import { defineComponent, h, ref } from 'vue'
import { CategoryList, TagList, useArticles, useBlogLocaleData, useCategoryMap, useStars, useTagMap, useTimeline } from 'vuepress-theme-hope/blog'
import { RouteLink } from 'vuepress/client'
import BlogTimeline from './BlogTimeline'

enum IndexType {
  Article = 'article',
  Category = 'category',
  Tag = 'tag',
  Timeline = 'timeline',
}

/** 切换索引只更新当前面板；归档链接仍使用博客插件生成的路径，兼容自定义路由。 */
export default defineComponent({
  name: 'VipBlogInfoList',
  setup() {
    const locale = useBlogLocaleData()
    const articles = useArticles()
    const stars = useStars()
    const categories = useCategoryMap()
    const tags = useTagMap()
    const timeline = useTimeline()
    const active = ref(IndexType.Article)
    const indexes = {
      [IndexType.Article]: articles,
      [IndexType.Category]: categories,
      [IndexType.Tag]: tags,
      [IndexType.Timeline]: timeline,
    }

    function renderIndex() {
      switch (active.value) {
        case IndexType.Category:
          return h(CategoryList)
        case IndexType.Tag:
          return h(TagList)
        case IndexType.Timeline:
          return h(BlogTimeline, { compact: true })
        case IndexType.Article: {
          // 未设置 star 时列出最近文章，不让侧栏只剩一行空状态。
          const items = stars.value.items.length ? stars.value.items : articles.value.items.slice(0, 5)
          return h('ul', { class: 'vip-blog-links' }, items.map(({ info, path }) =>
            h('li', { key: path }, h(RouteLink, { to: path, title: info.title }, () => info.title))))
        }
      }
    }

    return () => {
      const current = indexes[active.value].value
      return h('div', { class: 'vip-blog-index' }, [
        h('div', { class: 'vip-blog-switch' }, Object.values(IndexType).map(type =>
          h('button', {
            'key': type,
            'type': 'button',
            'aria-pressed': type === active.value,
            'onClick': () => { active.value = type },
          }, locale.value[type]))),
        renderIndex(),
        h(RouteLink, { class: 'vip-blog-archive', to: current.path }, () => [
          active.value === IndexType.Article ? locale.value.articleList : locale.value[active.value],
          h('span', { 'aria-hidden': true }, '→'),
        ]),
      ])
    }
  },
})
