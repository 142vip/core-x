import type { VipSponsor } from '../plugins/plugin-theme-enhance'
import { defineAsyncComponent, defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import { useSiteData, withBase } from 'vuepress/client'

declare const __VIP_CONTACT__: boolean
declare const __VIP_ADS__: Record<string, VipSponsor>
declare const __VIP_SPONSORS__: VipSponsor[]

/** 正文和 Dock 共享本地图片。关闭品牌入口时移除动态导入，避免普通站点产出二维码。 */
export const VipContact = __VIP_CONTACT__
  ? defineAsyncComponent(async () => {
      const { VIP_CONTACT_QR_ITEMS } = await import('@142vip/vue/constants')
      return defineComponent({
        name: 'VipContact',
        render() {
          return h(
            'div',
            { 'class': 'vip-contact', 'aria-label': '联系作者' },
            VIP_CONTACT_QR_ITEMS.map(item => h('figure', { key: item.caption }, [
              h('img', {
                'src': item.src,
                'alt': item.alt,
                'width': 450,
                'height': 450,
                'no-view': '',
                'loading': 'lazy',
                'draggable': false,
              }),
              h('figcaption', item.caption),
            ])),
          )
        },
      })
    })
  : () => null

/** 广告和赞助链接共用展示规则；投放位置由 Markdown 指定，不自动插入正文。 */
function renderPlacement(item: VipSponsor, compact = false) {
  return h('a', {
    key: item.link,
    href: item.link,
    rel: 'sponsored noopener noreferrer',
    target: '_blank',
  }, [
    item.logo && h('img', { 'src': withBase(item.logo), 'alt': '', 'no-view': '' }),
    h('span', [h('strong', item.name), !compact && item.description && h('small', item.description)]),
  ])
}

export const VipSponsors = defineComponent({
  name: 'VipSponsors',
  props: { compact: Boolean },
  setup(props) {
    const items = typeof __VIP_SPONSORS__ === 'undefined' ? [] : __VIP_SPONSORS__
    return () => items.length
      ? h('aside', { 'class': ['vip-sponsors', { compact: props.compact }], 'aria-label': '赞助商' }, [
          h('small', '赞助商'),
          ...items.map(item => renderPlacement(item, props.compact)),
        ])
      : null
  },
})

export const VipAd = defineComponent({
  name: 'VipAd',
  props: { placement: { type: String, required: true } },
  setup(props) {
    const ads = typeof __VIP_ADS__ === 'undefined' ? {} : __VIP_ADS__
    return () => Object.hasOwn(ads, props.placement)
      ? h('aside', { 'class': 'vip-sponsors vip-ad', 'aria-label': '广告' }, [
          h('small', '广告'),
          renderPlacement(ads[props.placement]),
        ])
      : null
  },
})

/** 只接管网页链接。用浏览器解析后的地址做判断，确认时不再读取原链接。 */
export const VipOutbound = defineComponent({
  name: 'VipOutbound',
  setup() {
    const site = useSiteData()
    const dialog = ref<HTMLDialogElement>()
    const target = ref<URL>()
    const newTab = ref(false)

    function intercept(event: MouseEvent): void {
      if (event.defaultPrevented || event.button > 1) {
        return
      }
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute('download') || dialog.value?.contains(link)) {
        return
      }
      if (!['http:', 'https:'].includes(link.protocol)) {
        return
      }
      const url = new URL(link.href)
      const hasCredentials = Boolean(url.username || url.password)
      const trusted = url.origin === location.origin || url.hostname === '142vip.cn' || url.hostname.endsWith('.142vip.cn')
      if (!hasCredentials && trusted) {
        return
      }
      event.preventDefault()
      target.value = hasCredentials ? undefined : url
      newTab.value = event.button === 1 || event.metaKey || event.ctrlKey || event.shiftKey || link.target === '_blank'
      dialog.value?.showModal()
    }

    onMounted(() => {
      document.addEventListener('click', intercept)
      document.addEventListener('auxclick', intercept)
    })
    onBeforeUnmount(() => {
      document.removeEventListener('click', intercept)
      document.removeEventListener('auxclick', intercept)
    })

    return () => h('dialog', {
      'ref': dialog,
      'class': 'vip-outbound',
      'aria-labelledby': 'vip-outbound-title',
      'onClose': () => { target.value = undefined },
    }, [
      h('h2', { id: 'vip-outbound-title' }, target.value ? '即将离开本站' : '无法打开链接'),
      target.value
        ? h('p', [`你将离开「${site.value.title}」，前往 `, h('strong', target.value.host), '。请核对地址后再访问。'])
        : h('p', '目标地址包含登录信息，请使用不含账号和密码的链接。'),
      target.value && h('code', { dir: 'ltr' }, target.value.href),
      h('footer', [
        h('button', { type: 'button', autofocus: true, onClick: () => dialog.value?.close() }, '留在本站'),
        target.value && h('a', {
          href: target.value.href,
          target: newTab.value ? '_blank' : '_self',
          rel: 'noopener noreferrer',
          onClick: () => dialog.value?.close(),
        }, '继续访问'),
      ]),
    ])
  },
})
