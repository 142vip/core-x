import { defineComponent, h } from 'vue'
import { useData } from 'vuepress-theme-hope/client'
import { VIP_THEME_RUNTIME_ICONS } from '../theme/icons'
import { renderDate } from './date'
import { renderVipIcon } from './icon'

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
