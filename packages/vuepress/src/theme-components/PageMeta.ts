import AutoLink from '@theme-hope/components/base/AutoLink'
import EditIcon from '@theme-hope/components/base/EditIcon'
import { useEditLink } from '@theme-hope/composables/info/useEditLink'
import { useMetaLocale } from '@theme-hope/composables/info/useMetaLocale'
import { useMetaInfo } from '@theme-hope/composables/useMetaInfo'
import { hasGlobalComponent } from '@vuepress/helper/client'
import { useContributors, useLastUpdated } from '@vuepress/plugin-git/client'
import { defineComponent, h, resolveComponent } from 'vue'
import { useData } from 'vuepress/client'
import '@theme-hope/styles/info/page-meta.scss'

const updateFormat = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

/** 时间属于页脚，不随正文日志的开关或展开状态变化。编辑、分享和贡献者仍读取站点及单页配置。 */
export default defineComponent({
  name: 'VipPageMeta',
  setup() {
    const { lang } = useData()
    const meta = useMetaInfo()
    const locale = useMetaLocale()
    const edit = useEditLink()
    const contributors = useContributors(() => meta.contributors.value === 'meta' || meta.contributors.value === true)
    const updated = useLastUpdated(meta.lastUpdated)

    return () => {
      const time = updated.value
      const share = meta.share.value
      return h('footer', { class: 'vp-page-meta' }, [
        edit.value && h('div', { class: 'vp-meta-item edit-link' }, [
          h(AutoLink, { class: 'vp-meta-label', config: edit.value }, { before: () => h(EditIcon) }),
        ]),
        h('div', { class: 'vp-meta-item git-info' }, [
          contributors.value.length > 0 && h('div', { class: 'contributors' }, [
            h('span', { class: 'vp-meta-label' }, `${locale.value.contributors}: `),
            h('span', { class: 'vp-meta-info' }, contributors.value.map(item => item.name).join(', ')),
          ]),
          time && h('div', { class: 'update-time' }, [
            h('span', { class: 'vp-meta-label' }, `${time.locale}: `),
            h('time', { 'datetime': time.iso, 'data-allow-mismatch': '' }, lang.value.startsWith('zh') ? updateFormat.format(time.date) : time.text),
          ]),
        ]),
        share && hasGlobalComponent('Share') && h('div', { class: ['vp-page-meta-share', `align-${share}`] }, [
          h(resolveComponent('Share'), { inline: true }),
        ]),
      ])
    }
  },
})
