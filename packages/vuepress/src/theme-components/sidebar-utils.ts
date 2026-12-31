import type { VNode } from 'vue'
import type { AutoLinkConfig } from 'vuepress/client'
import { h } from 'vue'
import { AutoLink } from 'vuepress/client'
import { renderVipIcon } from './icon'

/**
 * 侧边栏共享类型与激活态判定。
 *
 * 激活态规则与 `@vuepress/theme-helper/shared` 的 `isLinkActive` / `hasActiveLink`
 * 保持一致：覆盖规范化（去掉 `index`/`readme` 与 `.md`/`.html` 后缀）、前缀匹配、
 * hash 匹配以及 `activeMatch` 正则，确保侧栏高亮与上游组件行为一致。
 */

export interface VipSidebarItemBase {
  text?: string
  icon?: string
  link?: string
  exact?: boolean
  activeMatch?: RegExp | string
  rel?: string
  target?: string
  ariaLabel?: string
  collapsible?: boolean
  expanded?: boolean
  prefix?: string
}

export interface VipSidebarGroupItem extends VipSidebarItemBase {
  children?: VipSidebarItem[]
  items?: VipSidebarItem[]
}

export type VipSidebarItem = VipSidebarItemBase | VipSidebarGroupItem

interface SidebarLinkActiveOptions {
  activeMatch?: RegExp | string
  exact?: boolean
  skipHashCheck?: boolean
}

function ensureLeadingSlash(path: string): string {
  return path.startsWith('/') ? path : `/${path}`
}

function tryDecodePath(path: string): string {
  try {
    return decodeURI(path)
  }
  catch {
    return path
  }
}

/** 取链接 hash 部分，遇到 `:~:` 文本片段指令时截断 */
function getHash(link: string): string {
  const index = link.indexOf('#')
  if (index < 0) {
    return ''
  }
  const hash = link.slice(index)
  const textFragmentIndex = hash.indexOf(':~:')
  return textFragmentIndex < 0 ? hash : hash.slice(0, textFragmentIndex)
}

/** 规范化路径：去掉查询串 / hash、解码、去掉 `index|readme` 与 `.md|.html` 后缀 */
function normalizePath(path: string): string {
  const decoded = tryDecodePath(path)
  let endIndex = decoded.length
  const hashIndex = decoded.indexOf('#')
  if (hashIndex >= 0) {
    endIndex = Math.min(endIndex, hashIndex)
  }
  const queryIndex = decoded.indexOf('?')
  if (queryIndex >= 0) {
    endIndex = Math.min(endIndex, queryIndex)
  }
  return decoded
    .slice(0, endIndex)
    .replace(/(?:(?<slash>^|\/)(?:index|readme))?(?:\.(?:md|html))?$/iu, '$<slash>')
}

function isActivePath(path: string, hash: string, link: string, skipHashCheck: boolean): boolean {
  const activePath = normalizePath(ensureLeadingSlash(path))
  if (normalizePath(link) !== activePath) {
    return false
  }
  if (skipHashCheck) {
    return true
  }
  const targetHash = getHash(link)
  return targetHash === '' || hash === targetHash
}

/** 判断链接在当前路由下是否处于激活态，规则与上游 `isLinkActive` 一致 */
export function isSidebarLinkActive(
  path: string,
  hash: string,
  link: string | undefined,
  options: SidebarLinkActiveOptions = {},
): boolean {
  if (link == null || link === '') {
    return false
  }
  if (link.startsWith('#')) {
    return link === hash
  }

  const { activeMatch, exact = false, skipHashCheck = false } = options
  if (activeMatch != null) {
    try {
      const pattern = typeof activeMatch === 'string' ? new RegExp(activeMatch, 'u') : activeMatch
      return pattern.test(normalizePath(ensureLeadingSlash(path)))
    }
    catch {
      return false
    }
  }

  if (isActivePath(path, hash, ensureLeadingSlash(link), skipHashCheck)) {
    return true
  }
  if (exact) {
    return false
  }

  const normalizedTarget = normalizePath(ensureLeadingSlash(link))
  if (normalizedTarget === '/') {
    return false
  }
  const activePath = normalizePath(ensureLeadingSlash(path))
  const prefix = normalizedTarget.endsWith('/') ? normalizedTarget : `${normalizedTarget}/`
  return activePath === normalizedTarget || activePath.startsWith(prefix)
}

/** 取分组子项，兼容上游 `children` 与 `items` 两种字段 */
export function getSidebarChildren(item: VipSidebarItemBase): VipSidebarItem[] {
  if ('children' in item && Array.isArray(item.children)) {
    return item.children
  }
  if ('items' in item && Array.isArray(item.items)) {
    return item.items
  }
  return []
}

/** 是否为包含子项的分组配置 */
export function isSidebarGroupItem(item: VipSidebarItem): item is VipSidebarGroupItem {
  return 'children' in item || 'items' in item
}

function hasActiveSidebarItem(path: string, hash: string, item: VipSidebarItem): boolean {
  if (item.link != null && isSidebarLinkActive(path, hash, item.link, {
    exact: item.exact ?? true,
    ...(item.activeMatch !== undefined ? { activeMatch: item.activeMatch } : {}),
  })) {
    return true
  }
  return getSidebarChildren(item).some(child => hasActiveSidebarItem(path, hash, child))
}

/** 判断侧栏项（叶子或分组）是否包含当前路由的激活链接，规则与上游一致 */
export function isActiveSidebarItem(path: string, hash: string, item: VipSidebarItem): boolean {
  if (hasActiveSidebarItem(path, hash, item)) {
    return true
  }
  return 'children' in item && isSidebarLinkActive(path, hash, item.prefix, { exact: true })
}

/** 转成 VuePress `AutoLink` 所需配置，避免把 `icon` 等扩展字段直接透传 */
function toAutoLinkConfig(item: VipSidebarItemBase): AutoLinkConfig {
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

/** 渲染侧栏图标；未配置图标时返回 null，避免产生空白占位 */
export function renderSidebarIcon(icon: string | undefined): VNode | null {
  return renderVipIcon(icon)
}

/** 渲染侧栏叶子项：有链接时用 `AutoLink`，否则输出纯文本段落 */
export function renderSidebarLeaf(item: VipSidebarItemBase, path: string, hash: string): VNode {
  if (item.link != null && item.link !== '') {
    const active = isSidebarLinkActive(path, hash, item.link, {
      exact: item.exact ?? true,
      ...(item.activeMatch !== undefined ? { activeMatch: item.activeMatch } : {}),
    })
    return h(AutoLink, {
      class: ['vp-sidebar-link', { active }],
      config: toAutoLinkConfig({ ...item, exact: true }),
    }, {
      before: () => renderSidebarIcon(item.icon),
    })
  }
  return h('p', { class: 'vp-sidebar-link vp-sidebar-text' }, [
    renderSidebarIcon(item.icon),
    item.text ?? '',
  ])
}
