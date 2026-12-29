import type { ComponentPublicInstance, PropType, VNode } from 'vue'
import type { AutoLinkConfig } from 'vuepress/client'
import { computed, defineComponent, h, ref, useId } from 'vue'
import { AutoLink, onContentUpdated, useRoute } from 'vuepress/client'
import { renderVipIcon } from './icon'

/**
 * 导航栏多级下拉组件，覆盖 theme-hope 的 `@theme-hope/components/navbar/NavbarDropdown`。
 *
 * 上游仅支持两层（`children` + 平铺的 `grandchildren`），这里改为递归渲染：
 * - 任意深度的分组以飞出式子菜单展示，并按视口宽度自动决定左/右方向
 * - 叶子节点仍复用 VuePress `AutoLink`，保持内链、外链与激活态行为一致
 * - 分支样式见 `src/styles/navbar.ts`（覆盖组件后上游 scss 不再加载，样式必须自包含）
 *
 * 升级 theme-hope 时需核对：`navbar` 配置结构（`children` 嵌套）、
 * `AutoLink` 的 `config` 字段以及全局 `VPIcon` 组件是否仍存在。
 */

interface VipNavbarItemBase {
  text?: string
  icon?: string
  link?: string
  exact?: boolean
  activeMatch?: RegExp | string
  rel?: string
  target?: string
  ariaLabel?: string
}

interface VipNavbarGroupItem extends VipNavbarItemBase {
  children: VipNavbarDropdownItem[]
}

type VipNavbarDropdownItem = VipNavbarItemBase | VipNavbarGroupItem

interface VipNavbarDropdownConfig {
  text?: string
  icon?: string
  ariaLabel?: string
  children: VipNavbarDropdownItem[]
}

/** 子菜单与父级面板之间的像素间隙，用于判断左右翻转 */
const SUBMENU_GAP = 16

/** 根分组键，子级键以 `/` 分隔，避免前缀匹配串号（如 `root/1` 与 `root/10`） */
const ROOT_KEY = 'root'

/** 带协议或协议相对的外链，与 VuePress AutoLink 的内外链判定保持一致 */
const EXTERNAL_LINK_PATTERN = /^[a-z][a-z\d+.-]*:|^\/\//i

function isGroupItem(item: VipNavbarDropdownItem): item is VipNavbarGroupItem {
  return 'children' in item
}

function isExternalLink(link: string): boolean {
  return EXTERNAL_LINK_PATTERN.test(link)
}

/** 转成 VuePress `AutoLink` 所需配置，避免把 `icon` 等扩展字段直接透传 */
function toAutoLinkConfig(item: VipNavbarDropdownItem): AutoLinkConfig {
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

/** 与 VuePress AutoLink 一致的激活态判定，用于下拉标题的高亮 */
function isLinkActive(item: VipNavbarItemBase, routePath: string): boolean {
  const link = item.link
  if (link == null || link === '' || isExternalLink(link)) {
    return false
  }
  if (item.activeMatch != null) {
    const pattern = item.activeMatch instanceof RegExp
      ? item.activeMatch
      : new RegExp(item.activeMatch, 'u')
    return pattern.test(routePath)
  }
  if (item.exact === true || link === '/') {
    return routePath === link
  }
  return routePath.startsWith(link)
}

function isItemActive(item: VipNavbarDropdownItem, routePath: string): boolean {
  if (isGroupItem(item)) {
    return isLinkActive(item, routePath) || item.children.some(child => isItemActive(child, routePath))
  }
  return isLinkActive(item, routePath)
}

function hasGroupItem(items: VipNavbarDropdownItem[]): boolean {
  return items.some(item => isGroupItem(item))
}

export default defineComponent({
  name: 'VipNavbarDropdown',
  props: {
    /** 下拉列表配置，支持任意层级的 `children` 嵌套 */
    config: {
      type: Object as PropType<VipNavbarDropdownConfig>,
      required: true,
    },
  },
  setup(props, { slots }) {
    const route = useRoute()
    const open = ref(false)
    const openSubmenuKeys = ref<string[]>([])
    const submenuDirections = ref<Record<string, 'left' | 'right'>>({})
    const triggerElement = ref<HTMLButtonElement | null>(null)
    const groupElements = new Map<string, HTMLElement>()
    const panelId = `vp-dropdown-${useId()}`

    const ariaLabel = computed(() => props.config.ariaLabel ?? props.config.text)
    const isActive = computed(() => props.config.children.some(child => isItemActive(child, route.path)))

    const setGroupElement = (key: string, element: Element | ComponentPublicInstance | null): void => {
      if (element instanceof HTMLElement) {
        groupElements.set(key, element)
        return
      }
      groupElements.delete(key)
    }

    /** 根据父级与子菜单宽度判断是否需要翻转到左侧，避免超出视口 */
    const updateSubmenuDirection = (key: string): void => {
      const groupElement = groupElements.get(key)
      if (groupElement == null || typeof window === 'undefined') {
        return
      }
      const submenu = groupElement.querySelector<HTMLElement>(':scope > .vip-dropdown-submenu')
      if (submenu == null) {
        return
      }
      if (getComputedStyle(submenu).position === 'static') {
        return
      }
      const rect = groupElement.getBoundingClientRect()
      // 飞出层靠近视口底部时上移，给末项留出点击空间。
      const overflow = rect.top + submenu.offsetHeight + SUBMENU_GAP - window.innerHeight
      submenu.style.setProperty('--vip-submenu-shift', `${Math.max(0, overflow)}px`)
      const submenuWidth = submenu.offsetWidth
      const overflowRight = rect.right + submenuWidth + SUBMENU_GAP > window.innerWidth
      const fitsLeft = rect.left - submenuWidth - SUBMENU_GAP >= 0
      const direction = overflowRight && fitsLeft ? 'left' : 'right'
      if (submenuDirections.value[key] !== direction) {
        submenuDirections.value = { ...submenuDirections.value, [key]: direction }
      }
    }

    const closeSubmenu = (key: string): void => {
      const prefix = `${key}/`
      openSubmenuKeys.value = openSubmenuKeys.value.filter(item => item !== key && !item.startsWith(prefix))
      const nextDirections: Record<string, 'left' | 'right'> = {}
      for (const [itemKey, direction] of Object.entries(submenuDirections.value)) {
        if (itemKey !== key && !itemKey.startsWith(prefix)) {
          nextDirections[itemKey] = direction
        }
      }
      submenuDirections.value = nextDirections
    }

    const toggleSubmenu = (key: string): void => {
      if (openSubmenuKeys.value.includes(key)) {
        openSubmenuKeys.value = openSubmenuKeys.value.filter(item => item !== key)
        return
      }
      openSubmenuKeys.value = [...openSubmenuKeys.value, key]
      updateSubmenuDirection(key)
    }

    const closeDropdown = (): void => {
      open.value = false
      openSubmenuKeys.value = []
      submenuDirections.value = {}
    }

    onContentUpdated(() => {
      closeDropdown()
    })

    function renderItems(items: VipNavbarDropdownItem[], parentKey: string): VNode[] {
      return items.map((item, index) => {
        const itemKey = `${parentKey}/${index}`
        if (!isGroupItem(item)) {
          return h('li', { key: itemKey, class: 'vp-dropdown-item vip-dropdown-entry' }, [
            h(AutoLink, { config: toAutoLinkConfig(item), class: 'vip-dropdown-link' }, {
              before: () => renderVipIcon(item.icon),
            }),
          ])
        }

        const isSubmenuOpen = openSubmenuKeys.value.includes(itemKey)
        const direction = submenuDirections.value[itemKey] ?? 'right'
        const submenuId = `${panelId}-submenu-${itemKey.replaceAll('/', '-')}`

        const toggleProps = {
          'type': 'button',
          'aria-label': item.ariaLabel ?? item.text,
          'aria-expanded': isSubmenuOpen,
          'aria-controls': submenuId,
          'onClick': () => toggleSubmenu(itemKey),
        }
        const arrow = h('span', { class: 'arrow' })
        const row = item.link
          ? h('div', { class: 'vip-dropdown-group-row' }, [
              h(AutoLink, { config: toAutoLinkConfig(item), class: 'vip-dropdown-group-link' }, {
                before: () => renderVipIcon(item.icon),
              }),
              h('button', { ...toggleProps, class: 'vip-dropdown-group-toggle' }, [arrow]),
            ])
          : h('button', { ...toggleProps, class: 'vip-dropdown-group-row' }, [
              h('span', { class: 'vip-dropdown-group-label' }, [
                renderVipIcon(item.icon),
                h('span', { class: 'vip-dropdown-group-text' }, item.text ?? ''),
              ]),
              h('span', { class: 'vip-dropdown-group-toggle' }, [arrow]),
            ])

        return h('li', {
          key: itemKey,
          ref: (element: Element | ComponentPublicInstance | null) => setGroupElement(itemKey, element),
          class: ['vp-dropdown-item', 'vip-dropdown-group', { open: isSubmenuOpen }],
          onFocusin: () => updateSubmenuDirection(itemKey),
          onPointerenter: (event: PointerEvent) => {
            if (event.pointerType === 'mouse') {
              updateSubmenuDirection(itemKey)
            }
          },
          onPointerleave: (event: PointerEvent) => {
            const panel = groupElements.get(itemKey)?.querySelector(':scope > .vip-dropdown-submenu')
            if (event.pointerType === 'mouse' && panel && getComputedStyle(panel).position !== 'static') {
              closeSubmenu(itemKey)
            }
          },
        }, [
          row,
          h('ul', {
            'id': submenuId,
            'class': [
              'vp-dropdown',
              'vip-dropdown-submenu',
              { 'vip-dropdown-panel-has-groups': hasGroupItem(item.children) },
            ],
            'data-direction': direction,
          }, renderItems(item.children, itemKey)),
        ])
      })
    }

    return () => {
      const panel = h('ul', {
        id: panelId,
        class: [
          'vp-dropdown',
          'vip-dropdown-panel',
          { 'vip-dropdown-panel-has-groups': hasGroupItem(props.config.children) },
        ],
      }, renderItems(props.config.children, ROOT_KEY))

      return h('div', {
        class: ['vp-dropdown-wrapper', 'vip-nav-dropdown', { 'open': open.value, 'is-active': isActive.value }],
        onPointerenter: (event: PointerEvent) => {
          if (event.pointerType === 'mouse') {
            open.value = true
          }
        },
        onMouseleave: (event: MouseEvent) => {
          const currentTarget = event.currentTarget
          if (currentTarget instanceof HTMLElement && currentTarget.contains(document.activeElement)) {
            return
          }
          closeDropdown()
        },
        onFocusout: (event: FocusEvent) => {
          const currentTarget = event.currentTarget
          const relatedTarget = event.relatedTarget
          if (currentTarget instanceof HTMLElement && relatedTarget instanceof Node && currentTarget.contains(relatedTarget)) {
            return
          }
          closeDropdown()
        },
        onKeydown: (event: KeyboardEvent) => {
          if (event.key !== 'Escape' || !open.value) {
            return
          }
          closeDropdown()
          triggerElement.value?.focus()
        },
      }, [
        h('button', {
          'ref': triggerElement,
          'type': 'button',
          'class': 'vp-dropdown-title',
          'aria-label': ariaLabel.value,
          'aria-expanded': open.value,
          'aria-controls': panelId,
          'onClick': (event: MouseEvent) => {
            // event.detail 为 0 表示键盘触发（Tab 聚焦后 Enter/Space）
            const isTriggeredByKeyboard = event.detail === 0
            if (isTriggeredByKeyboard) {
              if (open.value) {
                closeDropdown()
                return
              }
              open.value = true
              return
            }
            if (open.value && window.matchMedia('(hover: none)').matches) {
              closeDropdown()
              return
            }
            if (!open.value) {
              open.value = true
            }
          },
        }, [
          slots.title?.() ?? [
            renderVipIcon(props.config.icon),
            props.config.text,
          ],
          h('span', { class: 'arrow' }),
        ]),
        panel,
      ])
    }
  },
})
