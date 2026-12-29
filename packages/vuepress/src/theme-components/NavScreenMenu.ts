import type { PropType, VNode } from 'vue'
import type { AutoLinkConfig } from 'vuepress/client'
import { defineComponent, h, reactive, useId, watch } from 'vue'
import { AutoLink, useRoute } from 'vuepress/client'
import { renderVipIcon } from './icon'

/**
 * 移动端导航菜单组件，覆盖 theme-hope 的 `@theme-hope/components/navbar/NavScreenMenu`。
 *
 * 上游仅支持两层平铺，这里改为递归折叠面板：任意层级的分组通过
 * `grid-template-rows: 0fr ↔ 1fr` 平滑展开，叶子节点复用 VuePress `AutoLink`。
 * 首次只展示一级导航，点开分组后再展示下一层。
 * 样式见 `src/styles/navbar.ts`（覆盖组件后上游 scss 不再加载，样式必须自包含）。
 *
 * 升级 theme-hope 时需核对：`navbar` 配置结构（`children` 嵌套）、
 * `NavScreenLinks` 对 `.navbar-links-item > NavScreenMenu` 的使用方式以及全局 `VPIcon`。
 */

interface VipNavScreenItemBase {
  text?: string
  icon?: string
  link?: string
  exact?: boolean
  activeMatch?: RegExp | string
  rel?: string
  target?: string
  ariaLabel?: string
}

interface VipNavScreenGroupItem extends VipNavScreenItemBase {
  children: VipNavScreenItem[]
}

type VipNavScreenItem = VipNavScreenItemBase | VipNavScreenGroupItem

interface VipNavScreenMenuConfig {
  text?: string
  icon?: string
  ariaLabel?: string
  children: VipNavScreenItem[]
}

/** 根分组键，子级键以 `/` 分隔，避免 `root/1` 与 `root/10` 前缀误匹配 */
const ROOT_KEY = 'root'

function isGroupItem(item: VipNavScreenItem): item is VipNavScreenGroupItem {
  return 'children' in item
}

/** 转成 VuePress `AutoLink` 所需配置，避免把 `icon` 等扩展字段直接透传 */
function toAutoLinkConfig(item: VipNavScreenItem): AutoLinkConfig {
  return {
    link: item.link ?? '',
    text: item.text ?? '',
    ...(item.exact !== undefined ? { exact: item.exact } : {}),
    ...(item.activeMatch !== undefined ? { activeMatch: item.activeMatch } : {}),
    ...(item.rel !== undefined ? { rel: item.rel } : {}),
    ...(item.target !== undefined ? { target: item.target } : {}),
    ...(item.ariaLabel !== undefined ? { ariaLabel: item.ariaLabel } : {}),
  }
}

export default defineComponent({
  name: 'VipNavScreenMenu',
  props: {
    /** 移动端导航分组配置，支持任意层级的 `children` 嵌套 */
    config: {
      type: Object as PropType<VipNavScreenMenuConfig>,
      required: true,
    },
  },
  setup(props) {
    const route = useRoute()
    const menuId = `vp-nav-screen-menu-${useId()}`
    // 收起父级不改变子级的开合状态；切换页面后只展示一级。
    const expanded = reactive(new Set<string>())
    watch(() => route.path, () => expanded.clear())

    function renderItems(items: VipNavScreenItem[], parentKey: string, depth: number): VNode[] {
      return items.map((item, index) => {
        const itemKey = `${parentKey}/${index}`
        if (isGroupItem(item)) {
          return h('li', { key: itemKey, class: 'vp-nav-screen-menu-item' }, [
            renderGroup(item, itemKey, depth + 1),
          ])
        }
        return h('li', { key: itemKey, class: 'vp-nav-screen-menu-item' }, [
          h(AutoLink, { config: toAutoLinkConfig(item) }, {
            before: () => renderVipIcon(item.icon),
          }),
        ])
      })
    }

    function renderGroup(config: VipNavScreenGroupItem, key: string, depth: number): VNode {
      const isOpen = expanded.has(key)
      const groupMenuId = `${menuId}-${key.replaceAll('/', '-')}`

      return h('div', {
        class: ['vip-nav-screen-menu-group', { 'is-nested': depth > 0 }],
      }, [
        h('button', {
          'type': 'button',
          'class': ['vp-nav-screen-menu-title', { active: isOpen }],
          'aria-label': config.ariaLabel ?? config.text,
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
          h('span', { class: 'text' }, [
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

    return () => renderGroup(props.config, ROOT_KEY, 0)
  },
})
