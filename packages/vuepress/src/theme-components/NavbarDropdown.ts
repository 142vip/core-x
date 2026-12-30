import type { PropType, VNode } from 'vue'
import type { VipNavbarGroup, VipNavbarItem } from './navbar-utils'
import { defineComponent, h, useTemplateRef } from 'vue'
import { onContentUpdated } from 'vuepress/client'
import { useNavMenu } from '../../../../shared/docs-theme/nav-menu'
import { renderVipIcon } from './icon'
import { isNavGroup, renderNavLink } from './navbar-utils'

/** 分组标题本身有地址时仍可直接访问，箭头单独负责展开。 */
export default defineComponent({
  name: 'VipNavbarDropdown',
  props: {
    config: {
      type: Object as PropType<VipNavbarGroup>,
      required: true,
    },
    active: Object as PropType<VipNavbarItem>,
  },
  setup(props, { slots }) {
    const trigger = useTemplateRef<HTMLButtonElement>('trigger')
    const panel = useTemplateRef<HTMLElement>('panel')
    const { open, panelId, firstLink, select, isExpanded, toggleBranch } = useNavMenu(trigger, panel)
    onContentUpdated(() => {
      open.value = false
    })

    function renderEntries(items: VipNavbarItem[], prefix = ''): VNode[] {
      return items.map((item, index) => {
        if (!isNavGroup(item))
          return h('li', renderNavLink(item, props.active))

        const path = prefix ? `${prefix}-${index}` : String(index)
        const id = `sub-${panelId}-${path}`
        const visible = isExpanded(path)
        return h('li', { class: 'vip-nav-branch' }, [
          item.link ? renderNavLink(item, props.active) : null,
          h('button', {
            'type': 'button',
            'class': 'vip-branch-toggle',
            'aria-label': item.link ? `${item.text}子菜单` : item.ariaLabel,
            'aria-controls': id,
            'aria-expanded': visible,
            'onClick': () => toggleBranch(path),
          }, item.link ? [] : [renderVipIcon(item.icon), item.text]),
          h('ul', { id, class: 'vip-submenu', hidden: !visible }, renderEntries(item.children, path)),
        ])
      })
    }

    return () => {
      const { config } = props
      const sections = renderEntries(config.children)
      if (config.link)
        sections.unshift(h('li', renderNavLink(config, props.active)))
      return h('div', {
        class: ['vp-dropdown-wrapper', 'vip-nav-dropdown', { 'open': open.value, 'is-active': !!props.active }],
      }, [
        h('button', {
          'ref': 'trigger',
          'type': 'button',
          'class': 'vp-dropdown-title',
          'aria-label': config.ariaLabel ?? config.text,
          'aria-expanded': open.value,
          'aria-controls': panelId,
          'onClick': () => { open.value = !open.value },
          'onKeydown': firstLink,
        }, [
          slots.title?.() ?? [renderVipIcon(config.icon), config.text],
          h('span', { class: 'arrow' }),
        ]),
        h('ul', {
          id: panelId,
          ref: 'panel',
          class: 'vp-dropdown vip-menu-panel',
          hidden: !open.value,
          onClick: select,
        }, sections),
      ])
    }
  },
})
