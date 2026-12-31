import { computed, defineComponent, h } from 'vue'
import { useBlogLocaleData, useBlogOptions, useTimeline } from 'vuepress-theme-hope/blog'
import { RouteLink } from 'vuepress/client'
import { dateFormat } from './date'

/** 侧栏与归档页共享时间轴。按文章日期分组，避免服务器和浏览器在年末分到不同年份。 */
export default defineComponent({
  name: 'VipBlogTimeline',
  props: { compact: Boolean },
  setup(props) {
    const timeline = useTimeline()
    const options = useBlogOptions()
    const locale = useBlogLocaleData()
    const years = computed(() => {
      const groups = new Map<string, { path: string, title: string, date: string }[]>()
      for (const { path, info } of timeline.value.items) {
        if (info.date == null || !Number.isFinite(info.date)) {
          continue
        }
        const date = dateFormat.format(info.date)
        const year = date.slice(0, 4)
        const entries = groups.get(year) ?? []
        entries.push({ path, title: info.title, date })
        groups.set(year, entries)
      }
      return groups
    })

    return () => h('div', { class: ['vip-timeline', { compact: props.compact }] }, [
      !props.compact && h('p', options.value.timeline ?? locale.value.timelineTitle),
      ...Array.from(years.value, ([year, entries]) => h('section', { key: year }, [
        h('h3', { id: props.compact ? undefined : year }, year),
        h('ul', entries.map(({ path, title, date }) => h('li', { key: path }, [
          h('time', { datetime: date }, date.slice(5)),
          h(RouteLink, { to: path, title }, () => title),
        ]))),
      ])),
    ])
  },
})
