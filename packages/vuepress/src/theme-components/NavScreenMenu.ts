import type { PropType, VNode } from 'vue'
import type { VipNavbarGroup, VipNavbarItem } from './navbar-utils'
import { defineComponent, h, reactive, useId, watch } from 'vue'
import { useRoute } from 'vuepress/client'
import { renderVipIcon } from './icon'
import { isNavGroup, renderNavLink } from './navbar-utils'

/** 手机菜单沿用同一棵树，首次只展示一级。收起后不可见链接不进入 Tab 顺序。 */
export default defineComponent({
  name: 'VipNavScreenMenu',
  props: {
    /** 移动端导航分组配置，支持任意层级的 `children` 嵌套 */
    config: {
      type: Object as PropType<VipNavbarGroup>,
      required: true,
    },
    active: Object as PropType<VipNavbarItem>,
  },
  setup(props) {
    const route = useRoute()
    const menuId = `vp-nav-screen-menu-${useId()}`
    // 收起父级不改变子级的开合状态；切换页面后只展示一级。
    const expanded = reactive(new Set<string>())
    watch(() => route.path, () => expanded.clear())

    function renderItems(items: VipNavbarItem[], parentKey: string, depth: number): VNode[] {
      return items.map((item, index) => {
        const itemKey = `${parentKey}/${index}`
        return h('li', { key: itemKey, class: 'vp-nav-screen-menu-item' }, [
          isNavGroup(item)
            ? renderGroup(item, itemKey, depth + 1)
            : renderNavLink(item, props.active),
        ])
      })
    }

    function renderGroup(config: VipNavbarGroup, key: string, depth: number): VNode {
      const isOpen = expanded.has(key)
      const groupMenuId = `${menuId}-${key.replaceAll('/', '-')}`

      return h('div', {
        class: ['vip-nav-screen-menu-group', { 'is-nested': depth > 0 }],
      }, [
        // 有首页的分组把链接与展开按钮并排，避免重复标题或嵌套可点击元素。
        config.link ? renderNavLink(config, props.active) : null,
        h('button', {
          'type': 'button',
          'class': 'vp-nav-screen-menu-title',
          'aria-label': config.link ? `${config.ariaLabel ?? config.text}子菜单` : config.ariaLabel ?? config.text,
          'aria-expanded': isOpen,
          'aria-controls': groupMenuId,
          'onClick': () => {
            if (isOpen) {
              expanded.delete(key)
            }
            else {
              expanded.add(key)
            }
          },
        }, [
          !config.link && h('span', { class: 'text' }, [
            renderVipIcon(config.icon),
            config.text,
          ]),
          h('span', { class: ['arrow', isOpen ? 'down' : 'end'] }),
        ]),
        h('div', {
          class: ['vip-nav-screen-menu-collapse', { hide: !isOpen }],
          inert: !isOpen,
        }, [
          h('ul', { id: groupMenuId, class: 'vp-nav-screen-menu' }, renderItems(config.children, key, depth)),
        ]),
      ])
    }

    return () => renderGroup(props.config, 'root', 0)
  },
})
