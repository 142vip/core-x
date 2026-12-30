import type { Component, VNode } from 'vue'
import { useNavbarItems } from '@theme-hope/composables/navbar/useNavbarItems'
import { computed, defineComponent, h } from 'vue'
import { AutoLink, RouteLink, useRoute } from 'vuepress/client'
import { renderVipIcon } from './icon'

export interface VipNavbarItem {
  text?: string
  icon?: string
  link?: string
  exact?: boolean
  activeMatch?: RegExp | string
  rel?: string
  target?: string
  ariaLabel?: string
  children?: VipNavbarItem[]
}

export interface VipNavbarGroup extends VipNavbarItem {
  children: VipNavbarItem[]
}

export function isNavGroup(item: VipNavbarItem): item is VipNavbarGroup {
  return !!item.children
}

function isExternal(item: VipNavbarItem): boolean {
  return item.target === '_blank' || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(item.link ?? '')
}

/** 整棵菜单只选一个入口。同一优先级保留配置顺序，目录兜底时取最长前缀。 */
export function findActiveNav(items: VipNavbarItem[], path: string) {
  let match: { root: VipNavbarItem, item: VipNavbarItem } | undefined
  let best = 0
  function visit(item: VipNavbarItem, root: VipNavbarItem): void {
    const { link, activeMatch } = item
    if (link && !isExternal(item)) {
      let score = 0
      if (link === path) {
        score = path.length + 2
      }
      else if (activeMatch) {
        const pattern = typeof activeMatch === 'string' ? new RegExp(activeMatch, 'u') : new RegExp(activeMatch)
        if (pattern.test(path)) {
          score = path.length + 1
        }
      }
      else if (!item.exact && link !== '/' && link.endsWith('/') && path.startsWith(link)) {
        score = link.length
      }
      if (score > best) {
        best = score
        match = { root, item }
      }
    }
    item.children?.forEach(child => visit(child, root))
  }
  items.forEach(item => visit(item, item))
  return match
}

/** 内链复用路由跳转，避免每个 AutoLink 各自按前缀高亮；外链仍由 VuePress 处理。 */
export function renderNavLink(item: VipNavbarItem, active?: VipNavbarItem, className = ''): VNode {
  const { link = '', text = '', icon, ariaLabel, target, rel } = item
  const before = () => renderVipIcon(icon)
  if (isExternal(item)) {
    return h(AutoLink, { config: { link, text, ariaLabel, target, rel }, class: className }, { before })
  }
  return h(RouteLink, {
    'to': link,
    'class': ['auto-link', className],
    'active': item === active,
    'aria-current': item === active ? 'page' : undefined,
    'aria-label': ariaLabel ?? text,
  }, () => [before(), text])
}

/** 保留原有的前缀、语言和路由解析，桌面与手机仅展开方式不同。 */
export function createNavbarLinks(group: Component, mobile = false) {
  return defineComponent({
    name: mobile ? 'VipNavScreenLinks' : 'VipNavbarLinks',
    setup() {
      const items = useNavbarItems()
      const route = useRoute()
      const active = computed(() => findActiveNav(items.value, route.path))

      return () => items.value.length
        ? h('nav', { class: mobile ? 'nav-screen-links' : 'vp-nav-links' }, items.value.map(config =>
            h('div', { class: mobile ? 'navbar-links-item' : 'vp-nav-item hide-in-mobile' }, [
              'children' in config
                ? h(group, {
                    config,
                    active: active.value?.root === config ? active.value.item : undefined,
                  })
                : renderNavLink(config, active.value?.item),
            ])))
        : null
    },
  })
}
