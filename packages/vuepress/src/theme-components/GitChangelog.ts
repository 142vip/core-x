import type { GitChangelogItem } from '@vuepress/plugin-git/client'
import { useChangelog, useGitLocale, useLastUpdated, VPHeader } from '@vuepress/plugin-git/client'
import { defineComponent, h, ref, useId } from 'vue'
import { renderDate } from './DateInfo'

function renderEntry(item: GitChangelogItem) {
  const url = item.tag ? item.tagUrl : item.commitUrl
  const link = url ? { href: url, target: '_blank', rel: 'noopener noreferrer' } : {}
  return h('li', {
    key: item.hash,
    class: item.tag ? 'vp-changelog-item-tag' : 'vp-changelog-item-commit',
  }, [
    h(url ? 'a' : 'span', { ...link, class: item.tag ? 'vp-changelog-tag' : 'vp-changelog-hash' }, [
      h('code', item.tag ?? item.hash.slice(0, 5)),
    ]),
    // 提交摘要已由 git 插件渲染为行内 Markdown，保留代码、链接和 issue 引用。
    h('span', { class: 'vp-changelog-message', innerHTML: item.message }),
    h('span', { class: 'vp-changelog-date' }, [renderDate(item.time)]),
  ])
}

/** 复用 plugin-git 的页面开关、仓库链接和本地化标题，只调整日期和折叠布局。 */
export default defineComponent({
  name: 'VipGitChangelog',
  props: {
    title: String,
    headerLevel: { type: Number, default: 2 },
  },
  setup(props) {
    const entries = useChangelog()
    const updated = useLastUpdated()
    const locale = useGitLocale()
    const open = ref(false)
    const id = `changelog-${useId()}`

    return () => {
      const latest = entries.value[0]
      const time = updated.value
      if (!latest) {
        return null
      }
      return [
        h(VPHeader, { level: props.headerLevel, anchor: 'doc-changelog', text: props.title || locale.value.changelog }),
        h('div', { class: ['vp-changelog-wrapper', { active: open.value }] }, [
          h('button', {
            'type': 'button',
            'class': 'vp-changelog-header',
            'aria-controls': id,
            'aria-expanded': open.value,
            'onClick': () => { open.value = !open.value },
          }, [
            h('span', { class: 'vp-latest-updated' }, [
              h('span', { class: 'vp-changelog-icon' }),
              time && h('span', { class: 'vip-updated-label' }, `${time.locale}: `),
              time
                ? h('time', { 'datetime': time.iso, 'data-allow-mismatch': 'text' }, time.text)
                : renderDate(latest.time),
            ]),
            h('span', [locale.value.viewChangelog, h('span', { class: 'vp-changelog-menu-icon' })]),
          ]),
          h('ul', { class: 'vp-changelog-list', id, hidden: !open.value }, entries.value.map(renderEntry)),
        ]),
      ]
    }
  },
})
