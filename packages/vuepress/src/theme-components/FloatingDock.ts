import type { VipContactQrItem } from '@142vip/vue/constants'
import type { ComponentPublicInstance, PropType, VNode } from 'vue'
import type { ResolvedVipDockOptions, VipVuepressDockLink, VipVuepressDockPresetItem } from '../theme/dock'
import { VIP_CONTACT_QR_ITEMS } from '@142vip/vue/constants'
import { computed, defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref, Transition } from 'vue'
import { AutoLink, onContentUpdated } from 'vuepress/client'
import { getVipDockColumnItems, VIP_DOCK_CONTACT_ITEMS, VIP_DOCK_DEFAULTS, VipVuepressDockColumn, VipVuepressDockGraphic } from '../theme/dock'
import { VIP_THEME_RUNTIME_ICONS } from '../theme/icons'
import { getDockBrandIconSource, getDockGraphicIconName } from './dock-graphics'
import { renderVipIcon } from './icon'

/**
 * 右下角悬浮 Dock：外观主题切换、回到顶部、站点快捷链接与 VIP 预设入口。
 *
 * 设计对齐 142vip.cn 的右下角工具栏：
 * - 普通按钮只保留圆形悬浮按钮 + 悬停滑出的文字标签，移动端收敛尺寸
 * - 功能按钮统一使用 Iconify（Remix Icon）经全局 `VPIcon` 渲染，风格与站点一致
 * - 联系作者：双二维码（复用 `@142vip/vue/constants` 的共享数据源）与平台品牌图标，对齐 142vip.cn 的联系面板
 * - 专栏外链：点击后在按钮左侧呈扇形横向展开
 * - 回到顶部：固定在 Dock 最底部，滚动超过阈值后淡入，不绘制进度环
 * - 桌面端自上而下顺序：快捷链接 → 专栏外链 → 联系作者 → 外观切换 → 回到顶部
 * - 窄屏横向排列，多项快捷入口按需展开，外观与回到顶部直接可用
 * - 收起入口后短暂抑制悬停标签，避免指针停留时反复闪动
 * - 外观切换：写入 theme-hope 的配色存储并派发 `storage` 事件，复用上游的
 *   `useDarkMode` 与 View Transition 圆形扩散动画；非支持环境直接切换 `data-theme`
 *
 * 样式见 `src/styles/dock.ts`。升级 `vuepress-theme-hope` 时需核对：
 * 配色存储键 `vuepress-theme-hope-scheme`、根元素 `data-theme` 属性、上游外观入口类名。
 */

declare const __VIP_VUEPRESS_FLOATING_DOCK__: ResolvedVipDockOptions | null | undefined

/** theme-hope 配色存储键，与上游 `useDarkMode` 的 `useStorage` 保持一致 */
const SCHEME_STORAGE_KEY = 'vuepress-theme-hope-scheme'

/** 主题圆形扩散动画时长（ms），与 theme-hope `ColorModeSwitch` 保持一致 */
const THEME_TRANSITION_DURATION = 400

const CONTACT_PANEL_ID = 'vip-floating-dock-contact-panel'
const COLUMNS_FAN_ID = 'vip-floating-dock-columns-fan'

type ColorScheme = 'light' | 'dark'

/** Dock 预设分组：联系作者 / 专栏外链 */
type DockClusterType = 'contact' | 'columns'

/** 校验是否为受支持的专栏标识 */
function isDockColumn(value: unknown): value is VipVuepressDockColumn {
  return value === VipVuepressDockColumn.Vip
    || value === VipVuepressDockColumn.Exam408
    || value === VipVuepressDockColumn.Code
}

/**
 * 归一化注入的 Dock 配置。
 *
 * dev 模式下 `define` 可能未替换或命中旧配置形状，缺失 `contact` / `columns` 时
 * 按默认值兜底，避免组件渲染直接报错。
 */
function normalizeInjectedDockOptions(value: ResolvedVipDockOptions): ResolvedVipDockOptions {
  const columns = Array.isArray(value.columns)
    ? value.columns.filter(isDockColumn)
    : [...VIP_DOCK_DEFAULTS.columns]
  const links = Array.isArray(value.links) ? value.links : []
  const threshold = value.backToTopThreshold
  return {
    links,
    contact: value.contact !== false,
    columns,
    appearance: value.appearance !== false,
    backToTop: value.backToTop !== false,
    backToTopThreshold: typeof threshold === 'number' && Number.isFinite(threshold) && threshold >= 0
      ? threshold
      : VIP_DOCK_DEFAULTS.backToTopThreshold,
  }
}

/** 解析通过 `define` 注入的 Dock 配置；未注入常量时按默认配置兜底，显式 `null` 表示关闭 */
export function resolveInjectedDockOptions(): ResolvedVipDockOptions | null {
  if (typeof __VIP_VUEPRESS_FLOATING_DOCK__ === 'undefined') {
    return { ...VIP_DOCK_DEFAULTS, links: [], columns: [...VIP_DOCK_DEFAULTS.columns] }
  }
  const injected = __VIP_VUEPRESS_FLOATING_DOCK__
  if (injected == null) {
    return null
  }
  return normalizeInjectedDockOptions(injected)
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * 写入配色方案并同步给 theme-hope。
 *
 * 直接通过 `StorageEvent` 驱动 `@vueuse/core` 的 `useStorage`，与上游组件走同一状态通道；
 * 存储不可用（无痕模式等）时退化为直接设置根元素 `data-theme`，保证切换仍然生效。
 */
function applyColorScheme(scheme: ColorScheme): void {
  try {
    const storage = window.localStorage
    const oldValue = storage.getItem(SCHEME_STORAGE_KEY)
    storage.setItem(SCHEME_STORAGE_KEY, scheme)
    window.dispatchEvent(new StorageEvent('storage', {
      key: SCHEME_STORAGE_KEY,
      oldValue,
      newValue: scheme,
      storageArea: storage,
    }))
  }
  catch {
    document.documentElement.dataset.theme = scheme
  }
}

/** 按点击位置（键盘触发取按钮中心）播放圆形扩散动画并切换外观 */
async function toggleColorScheme(event: MouseEvent): Promise<void> {
  const isDark = document.documentElement.dataset.theme === 'dark'
  const next: ColorScheme = isDark ? 'light' : 'dark'
  const canTransition = typeof document.startViewTransition === 'function' && !prefersReducedMotion()
  if (!canTransition) {
    applyColorScheme(next)
    return
  }

  const target = event.currentTarget
  const rect = target instanceof HTMLElement ? target.getBoundingClientRect() : null
  const fromKeyboard = event.detail === 0 && rect != null
  const x = fromKeyboard && rect != null ? rect.left + rect.width / 2 : event.clientX
  const y = fromKeyboard && rect != null ? rect.top + rect.height / 2 : event.clientY
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  )

  try {
    const transition = document.startViewTransition(async () => {
      applyColorScheme(next)
      await nextTick()
    })
    await transition.ready
    const animation = document.documentElement.animate(
      {
        clipPath: next === 'dark'
          ? [`circle(${endRadius}px at ${x}px ${y}px)`, `circle(0px at ${x}px ${y}px)`]
          : [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
      },
      {
        duration: THEME_TRANSITION_DURATION,
        fill: 'both',
        pseudoElement: next === 'dark' ? '::view-transition-old(root)' : '::view-transition-new(root)',
      },
    )
    await animation.finished.catch(() => {})
  }
  catch {
    // 快速连续点击会跳过进行中的过渡，此时忽略即可
  }
}

function renderDockIcon(icon: string, className: string): VNode | null {
  return renderVipIcon(icon, { class: className })
}

function renderMoonIcon(): VNode | null {
  return renderDockIcon(VIP_THEME_RUNTIME_ICONS.dockMoon, 'vip-floating-dock-icon-moon')
}

function renderSunIcon(): VNode | null {
  return renderDockIcon(VIP_THEME_RUNTIME_ICONS.dockSun, 'vip-floating-dock-icon-sun')
}

/** 官网 VipBackTop 使用 ArrowUp，保留其细线轮廓，不为一个图标引入整套组件库。 */
function renderArrowUpIcon(): VNode {
  return h('svg', { 'class': 'vp-icon vip-floating-dock-icon-arrow', 'viewBox': '0 0 24 24', 'aria-hidden': 'true' }, [
    h('path', { 'd': 'M3.5 17 12 8l8.5 9', 'fill': 'none', 'stroke': 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
  ])
}

function renderLinkIcon(): VNode | null {
  return renderDockIcon(VIP_THEME_RUNTIME_ICONS.dockLink, 'vip-floating-dock-icon-link')
}

function renderMessageIcon(): VNode | null {
  return renderDockIcon(VIP_THEME_RUNTIME_ICONS.dockContact, 'vip-floating-dock-icon-contact')
}

function renderColumnsIcon(): VNode | null {
  return renderDockIcon(VIP_THEME_RUNTIME_ICONS.dockColumns, 'vip-floating-dock-icon-columns')
}

function renderCloseIcon(): VNode | null {
  return renderDockIcon(VIP_THEME_RUNTIME_ICONS.dockClose, 'vip-floating-dock-icon-close')
}

const unavailableLogos = ref(new Set<VipVuepressDockGraphic>())

/** 预设条目图形：品牌平台渲染为图片（含微信公众平台 Logo），其余渲染为 Iconify 图标 */
function renderPresetIcon(graphic: VipVuepressDockGraphic): VNode {
  const brandSource = getDockBrandIconSource(graphic)
  if (brandSource != null && !unavailableLogos.value.has(graphic)) {
    return h('img', {
      class: 'vip-floating-dock-brand-icon',
      src: brandSource,
      onError: () => unavailableLogos.value.add(graphic),
      alt: '',
      draggable: false,
    })
  }
  const iconName = getDockGraphicIconName(graphic) ?? VIP_THEME_RUNTIME_ICONS.dockLink
  return h('span', { class: 'vip-floating-dock-preset-icon' }, [renderVipIcon(iconName)])
}

function renderLinkItemIcon(icon: string | undefined): VNode | null {
  if (icon != null && icon !== '') {
    return renderVipIcon(icon)
  }
  return renderLinkIcon()
}

/** 联系作者条目中无链接或 `mailto:` 的项由二维码区块承接，其余归入平台图标 */
function isContactInfoItem(item: VipVuepressDockPresetItem): boolean {
  const link = item.link
  return link == null || link === '' || link.startsWith('mailto:')
}

/** 计算专栏外链扇形展开的最大宽度，随 `--vip-dock-fab-size` 响应移动端尺寸 */
function clusterFanMaxWidth(count: number): string {
  const fanCount = Math.max(1, count)
  if (fanCount === 1) {
    return 'var(--vip-dock-fab-size)'
  }
  return `calc(var(--vip-dock-fab-size) * ${fanCount} + var(--vip-dock-fab-gap) * ${fanCount - 1})`
}

export default defineComponent({
  name: 'VipFloatingDock',
  props: {
    /** Dock 配置，默认读取主题注入值，便于独立预览或测试时显式传入 */
    options: {
      type: Object as PropType<ResolvedVipDockOptions>,
      default: undefined,
    },
  },
  setup(props) {
    const options = computed<ResolvedVipDockOptions | null>(() => props.options ?? resolveInjectedDockOptions())
    const showBackToTop = ref(false)
    // 小屏只折叠次要操作，主题切换和回到顶部仍可一步触达。
    const expanded = ref(false)
    const dock = ref<HTMLElement | null>(null)
    const moreTrigger = ref<HTMLButtonElement | null>(null)
    const openCluster = ref<DockClusterType | null>(null)
    /** 收起后需重新 pointerenter hub 才恢复悬停标签，避免 X→移开时闪一下 */
    const suppressHubHover = ref<Record<DockClusterType, boolean>>({
      contact: false,
      columns: false,
    })
    const contactClusterRoot = ref<HTMLElement | null>(null)
    const columnsClusterRoot = ref<HTMLElement | null>(null)
    const triggerElements = new Map<DockClusterType, HTMLButtonElement>()
    let frameId = 0

    const updateScrollState = (): void => {
      const current = options.value
      if (current == null) {
        return
      }
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0
      showBackToTop.value = scrollTop > current.backToTopThreshold
    }

    const handleScroll = (): void => {
      if (frameId !== 0) {
        return
      }
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        updateScrollState()
      })
    }

    const clusterRoot = (type: DockClusterType): HTMLElement | null => {
      return type === 'contact' ? contactClusterRoot.value : columnsClusterRoot.value
    }

    const armHubHoverSuppress = (type: DockClusterType): void => {
      suppressHubHover.value[type] = true
      const active = document.activeElement
      if (active instanceof HTMLElement) {
        active.blur()
      }
    }

    const setClusterOpen = (type: DockClusterType, open: boolean): void => {
      const previous = openCluster.value
      if (open) {
        if (previous != null && previous !== type) {
          armHubHoverSuppress(previous)
        }
        openCluster.value = type
        return
      }
      if (previous === type) {
        openCluster.value = null
        armHubHoverSuppress(type)
      }
    }

    const toggleCluster = (type: DockClusterType): void => {
      setClusterOpen(type, openCluster.value !== type)
    }

    const closeOpenCluster = (): void => {
      const current = openCluster.value
      if (current != null) {
        setClusterOpen(current, false)
      }
    }

    const onHubRowPointerEnter = (type: DockClusterType): void => {
      if (openCluster.value !== type) {
        suppressHubHover.value[type] = false
      }
    }

    const handleDocumentPointerDown = (event: PointerEvent): void => {
      const target = event.target
      if (target instanceof Node && !dock.value?.contains(target)) {
        expanded.value = false
      }
      const current = openCluster.value
      if (current == null) {
        return
      }
      const root = clusterRoot(current)
      if (root != null && target instanceof Node && root.contains(target)) {
        return
      }
      setClusterOpen(current, false)
    }

    const handleDocumentKeydown = (event: KeyboardEvent): void => {
      const current = openCluster.value
      if (event.key !== 'Escape') {
        return
      }
      if (current != null) {
        closeOpenCluster()
        triggerElements.get(current)?.focus()
      }
      else if (expanded.value) {
        expanded.value = false
        moreTrigger.value?.focus()
      }
    }

    const setContactClusterRoot = (element: Element | ComponentPublicInstance | null): void => {
      contactClusterRoot.value = element instanceof HTMLElement ? element : null
    }

    const setColumnsClusterRoot = (element: Element | ComponentPublicInstance | null): void => {
      columnsClusterRoot.value = element instanceof HTMLElement ? element : null
    }

    const setTriggerElement = (type: DockClusterType, element: Element | ComponentPublicInstance | null): void => {
      if (element instanceof HTMLButtonElement) {
        triggerElements.set(type, element)
        return
      }
      triggerElements.delete(type)
    }

    onMounted(() => {
      updateScrollState()
      window.addEventListener('scroll', handleScroll, { passive: true })
      window.addEventListener('resize', handleScroll, { passive: true })
      document.addEventListener('pointerdown', handleDocumentPointerDown)
      document.addEventListener('keydown', handleDocumentKeydown)
    })

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      document.removeEventListener('pointerdown', handleDocumentPointerDown)
      document.removeEventListener('keydown', handleDocumentKeydown)
      triggerElements.clear()
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    })

    onContentUpdated(() => {
      expanded.value = false
      openCluster.value = null
    })

    const scrollToTop = (): void => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
    }

    const renderLabel = (label: string | VNode[]): VNode => h('span', {
      'class': 'vip-floating-dock-label',
      'aria-hidden': 'true',
    }, label)

    const renderLink = (item: VipVuepressDockLink, index: number): VNode => h('div', {
      key: `link-${index}-${item.link}`,
      class: 'vip-floating-dock-item',
    }, [
      renderLabel(item.text),
      h(AutoLink, {
        class: ['vip-floating-dock-fab', 'vip-floating-dock-link'],
        config: {
          link: item.link,
          text: item.text,
          ariaLabel: item.text,
          ...(item.target !== undefined ? { target: item.target } : {}),
          ...(item.rel !== undefined ? { rel: item.rel } : {}),
        },
      }, {
        default: () => [renderLinkItemIcon(item.icon)],
      }),
    ])

    const renderContactQrItem = (item: VipContactQrItem, index: number): VNode => h('figure', {
      key: `contact-qr-${index}-${item.caption}`,
      class: 'vip-floating-dock-contact-qr-item',
    }, [
      h('img', {
        class: 'vip-floating-dock-contact-qr-img',
        src: item.src,
        alt: item.alt,
        title: item.alt,
        loading: 'lazy',
        draggable: false,
      }),
      h('figcaption', { class: 'vip-floating-dock-contact-qr-caption' }, item.caption),
    ])

    const renderContactPlatform = (item: VipVuepressDockPresetItem, index: number): VNode => {
      const caption = item.description ?? ''
      const titleText = caption === '' ? item.text : `${item.text} ${caption}`
      return h('a', {
        'key': `contact-platform-${index}-${item.text}`,
        'class': 'vip-floating-dock-contact-platform',
        'href': item.link ?? '',
        'target': '_blank',
        'rel': 'noopener noreferrer',
        'title': titleText,
        'aria-label': titleText,
        'onClick': closeOpenCluster,
      }, [renderPresetIcon(item.graphic)])
    }

    const renderContactPanel = (): VNode => {
      const platformItems = VIP_DOCK_CONTACT_ITEMS.filter(item => !isContactInfoItem(item))
      const sections: VNode[] = [
        h('section', { class: 'vip-floating-dock-contact-section' }, [
          h('div', { class: 'vip-floating-dock-contact-qr' }, VIP_CONTACT_QR_ITEMS.map(renderContactQrItem)),
        ]),
      ]
      if (platformItems.length > 0) {
        sections.push(h('section', { class: 'vip-floating-dock-contact-section' }, [
          h('div', { class: 'vip-floating-dock-contact-platforms' }, platformItems.map(renderContactPlatform)),
        ]))
      }
      return h('div', {
        'id': CONTACT_PANEL_ID,
        'class': 'vip-floating-dock-contact-panel',
        'aria-label': '联系作者',
        'aria-hidden': openCluster.value !== 'contact',
      }, sections)
    }

    const renderClusterHubRow = (type: DockClusterType, label: string, open: boolean, icon: VNode | null): VNode => {
      const suppress = suppressHubHover.value[type]
      return h('div', {
        class: 'vip-floating-dock-cluster-hub-row',
        onPointerenter: () => onHubRowPointerEnter(type),
      }, [
        !open && !suppress
          ? h('span', {
              'class': 'vip-floating-dock-cluster-label',
              'aria-hidden': 'true',
            }, label)
          : null,
        h('button', {
          'ref': (element: Element | ComponentPublicInstance | null) => setTriggerElement(type, element),
          'type': 'button',
          'class': ['vip-floating-dock-fab', 'vip-floating-dock-cluster-hub', { 'is-active': open }],
          'aria-label': open ? `收起${label}` : `展开${label}`,
          'aria-expanded': open,
          'aria-controls': type === 'contact' ? CONTACT_PANEL_ID : COLUMNS_FAN_ID,
          'onClick': (event: MouseEvent) => {
            event.stopPropagation()
            toggleCluster(type)
          },
        }, [open && !expanded.value ? renderCloseIcon() : icon]),
      ])
    }

    const renderContactCluster = (): VNode => {
      const open = openCluster.value === 'contact'
      return h('div', {
        key: 'cluster-contact',
        ref: setContactClusterRoot,
        class: [
          'vip-floating-dock-cluster',
          'vip-floating-dock-cluster-contact',
          {
            'is-expanded': open,
            'is-suppress-hub-hover': suppressHubHover.value.contact,
          },
        ],
      }, [
        h('div', { class: 'vip-floating-dock-cluster-track' }, [
          renderContactPanel(),
          renderClusterHubRow('contact', '联系作者', open, renderMessageIcon()),
        ]),
      ])
    }

    const renderColumnFanItem = (item: VipVuepressDockPresetItem, index: number, open: boolean): VNode => {
      const caption = item.description ?? ''
      const titleText = caption === '' ? item.text : `${item.text} ${caption}`
      return h('a', {
        'key': `column-${index}-${item.text}`,
        'class': 'vip-floating-dock-cluster-fan-item',
        'href': item.link ?? '',
        'target': '_blank',
        'rel': 'noopener noreferrer',
        'title': titleText,
        'aria-label': titleText,
        'tabindex': open ? 0 : -1,
        'onClick': closeOpenCluster,
      }, [
        h('span', { class: 'vip-floating-dock-cluster-fan-fab' }, [renderPresetIcon(item.graphic)]),
      ])
    }

    const renderColumnsCluster = (columnItems: readonly VipVuepressDockPresetItem[]): VNode => {
      const open = openCluster.value === 'columns'
      return h('div', {
        key: 'cluster-columns',
        ref: setColumnsClusterRoot,
        class: [
          'vip-floating-dock-cluster',
          'vip-floating-dock-cluster-columns',
          {
            'is-expanded': open,
            'is-suppress-hub-hover': suppressHubHover.value.columns,
          },
        ],
        style: { '--vip-dock-fan-max-width': clusterFanMaxWidth(columnItems.length) },
      }, [
        h('div', { class: 'vip-floating-dock-cluster-track' }, [
          h('div', {
            'id': COLUMNS_FAN_ID,
            'class': 'vip-floating-dock-cluster-fan',
            'aria-hidden': !open,
          }, columnItems.map((item, index) => renderColumnFanItem(item, index, open))),
          renderClusterHubRow('columns', '专栏外链', open, renderColumnsIcon()),
        ]),
      ])
    }

    const renderAppearance = (): VNode => h('div', {
      key: 'appearance',
      class: 'vip-floating-dock-item',
    }, [
      renderLabel([
        h('span', { class: 'vip-floating-dock-label-light' }, '切换到深色'),
        h('span', { class: 'vip-floating-dock-label-dark' }, '切换到浅色'),
      ]),
      h('button', {
        'type': 'button',
        'class': 'vip-floating-dock-fab vip-floating-dock-theme',
        'aria-label': '切换外观主题',
        'onClick': (event: MouseEvent) => {
          void toggleColorScheme(event)
        },
      }, [
        h('span', { 'class': 'vip-floating-dock-theme-icons', 'aria-hidden': 'true' }, [
          renderMoonIcon(),
          renderSunIcon(),
        ]),
      ]),
    ])

    const renderBackToTop = (): VNode => h(Transition, { name: 'vip-floating-dock-fade' }, {
      default: () => showBackToTop.value
        ? h('div', {
            key: 'back-to-top',
            class: 'vip-floating-dock-item',
          }, [
            renderLabel('回到顶部'),
            h('button', {
              'type': 'button',
              'class': 'vip-floating-dock-fab vip-floating-dock-top',
              'aria-label': '回到顶部',
              'onClick': scrollToTop,
            }, [renderArrowUpIcon()]),
          ])
        : null,
    })

    return () => {
      const current = options.value
      if (current == null) {
        return null
      }

      const columnItems = getVipDockColumnItems(current.columns)
      const hasContact = current.contact
      if (!current.appearance && !current.backToTop && !hasContact && columnItems.length === 0 && current.links.length === 0) {
        return null
      }

      const items: VNode[] = []
      const shortcuts = current.links.map(renderLink)
      if (columnItems.length > 0) {
        shortcuts.push(renderColumnsCluster(columnItems))
      }
      if (hasContact) {
        shortcuts.push(renderContactCluster())
      }

      // 只有一个入口时直接展示，避免先点“更多”才能打开联系面板。
      if (shortcuts.length > 1) {
        items.push(h('button', {
          'key': 'more',
          'ref': moreTrigger,
          'class': ['vip-floating-dock-fab vip-dock-more', { 'is-active': expanded.value }],
          'type': 'button',
          'aria-label': expanded.value ? '收起快捷操作' : '展开快捷操作',
          'aria-expanded': expanded.value,
          'onClick': () => {
            closeOpenCluster()
            expanded.value = !expanded.value
          },
        }, [expanded.value ? renderCloseIcon() : renderDockIcon(VIP_THEME_RUNTIME_ICONS.dockMore, 'vip-dock-more-icon')]))
        items.push(h('div', { class: 'vip-dock-shortcuts' }, shortcuts))
      }
      else {
        items.push(...shortcuts)
      }
      if (current.appearance) {
        items.push(renderAppearance())
      }
      // 回到顶部固定在 Dock 最底部
      if (current.backToTop) {
        items.push(renderBackToTop())
      }

      return h('div', {
        'ref': dock,
        'class': ['vip-floating-dock', { 'is-expanded': expanded.value }],
        'role': 'group',
        'aria-label': '快捷操作',
      }, items)
    }
  },
})
