import type { VipThemeConfig } from '../../core/config'
import type { VipFooterConfig } from '../../core/vip'
import { useData } from 'vitepress'
import { useSidebar } from 'vitepress/theme'
import { computed } from 'vue'
import { toVipFooterComponentProps } from '../../core/vip'

/**
 * `themeConfig.vipFooter` 解析、显隐与 `@142vip/vue` `VipFooter` props。
 * 由 `defineVipExtendsTheme` 内 `LayoutFooter` 使用。
 *
 * 显示条件：
 * - `themeConfig.vipFooter !== false`
 * - 页面 frontmatter `footer !== false`
 * - `layout: home` 始终展示
 * - 其它页：无侧边栏时展示
 */
export function useVipFooter() {
  const { theme, frontmatter } = useData<VipThemeConfig>()
  const { hasSidebar } = useSidebar()

  const resolvedConfig = computed<VipFooterConfig>(() => {
    const fromTheme = theme.value.vipFooter
    return fromTheme || {}
  })

  const isVisible = computed(() => {
    if (theme.value.vipFooter === false || theme.value.footer) {
      return false
    }
    if (frontmatter.value.footer === false) {
      return false
    }
    if (frontmatter.value.layout === 'home') {
      return true
    }
    return !hasSidebar.value
  })

  // 单页设置优先；旧版 showBackTop 仍只跟随品牌页脚显示。
  const showBackTop = computed(() => {
    const override = frontmatter.value.backTop
    if (typeof override === 'boolean')
      return override
    return theme.value.backTop ?? (isVisible.value && resolvedConfig.value.showBackTop === true)
  })
  const backTopLabel = computed(() => resolvedConfig.value.labels?.backTop ?? '回到顶部')
  // 默认徽章使用随主题打包的图标；自定义徽章仍交给 VipFooter 渲染。
  const showBrandLinks = computed(() => resolvedConfig.value.showBadge === true)
  const footerProps = computed(() => {
    const props = toVipFooterComponentProps(resolvedConfig.value)
    return showBrandLinks.value ? { ...props, showBadge: false } : props
  })

  return {
    backTopLabel,
    footerProps,
    hasSidebar,
    isVisible,
    showBackTop,
    showBrandLinks,
  }
}
