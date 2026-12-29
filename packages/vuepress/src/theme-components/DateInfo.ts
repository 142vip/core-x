import { defineComponent, h } from 'vue'
import { useData } from 'vuepress-theme-hope/client'
import { VIP_THEME_RUNTIME_ICONS } from '../theme/icons'
import { renderVipIcon } from './icon'

// 文章与 Git 日志共用日历日期，避免 CI 与读者所在时区不同造成跨日。
const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' })

export function renderDate(time: number | Date) {
  const date = dateFormat.format(time)
  return h('time', { datetime: date }, date)
}

export default defineComponent({
  name: 'VipDateInfo',
  inheritAttrs: false,
  props: { date: Date },
  setup(props) {
    const { theme, themeLocale } = useData()
    return () => props.date
      ? h('span', {
          'class': 'page-date-info',
          'aria-label': themeLocale.value.metaLocales.date,
          'data-balloon-pos': theme.value.pure ? undefined : 'up',
        }, [
          renderVipIcon(VIP_THEME_RUNTIME_ICONS.calendar, { class: 'icon' }),
          renderDate(props.date),
          h('meta', { property: 'datePublished', content: props.date.toISOString() }),
        ])
      : null
  },
})
