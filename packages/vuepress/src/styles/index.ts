/// <reference path="./css.d.ts" />
import type { VipVuepressThemeEnhanceFlags } from '../plugins/plugin-theme-enhance'
import heroActions from '../../../../shared/docs-theme/hero-actions.css'
import markdown from '../../../../shared/docs-theme/markdown.css'
import mermaid from '../../../../shared/docs-theme/mermaid.css'
import navigation from '../../../../shared/docs-theme/navigation.css'
import scrollbar from '../../../../shared/docs-theme/scrollbar.css'
import search from '../../../../shared/docs-theme/search.css'
import themeTransition from '../../../../shared/docs-theme/theme-transition.css'
import { VIP_BLOG_STYLES } from './blog'
import { VIP_BUSINESS_STYLES } from './business'
import { VIP_CONTENT_STYLES } from './content'
import { VIP_DOCK_STYLES } from './dock'
import { VIP_HOME_STYLES } from './home'
import { VIP_MOBILE_ACTIONS_STYLES } from './mobile-actions'
import { VIP_MOTION_STYLES } from './motion'
import { VIP_NAVBAR_STYLES } from './navbar'
import { VIP_PAGENAV_STYLES } from './pagenav'
import { VIP_SEARCH_STYLES } from './search'
import { VIP_SIDEBAR_STYLES } from './sidebar'
import { VIP_SURFACE_STYLES } from './surface'
import { VIP_TOC_STYLES } from './toc'
import { VIP_TOOLTIP_STYLES } from './tooltip'

/** 只把站点启用的样式交给打包器；业务组件可以脱离 Dock 独立使用。 */
export function buildThemeStyles(flags: VipVuepressThemeEnhanceFlags, dock: boolean): string {
  const styles = [VIP_MOTION_STYLES, VIP_BUSINESS_STYLES]
  // 表面层提供主题颜色和悬浮操作间距，任一增强项或 Dock 启用时加载
  if (Object.values(flags).some(Boolean) || dock) {
    styles.push(VIP_SURFACE_STYLES)
  }
  if (flags.scrollbar) {
    styles.push(scrollbar)
  }
  if (flags.navbar) {
    styles.push(navigation, VIP_NAVBAR_STYLES)
  }
  if (flags.search) {
    styles.push(search, VIP_SEARCH_STYLES)
  }
  if (flags.toc) {
    styles.push(VIP_TOC_STYLES)
  }
  if (flags.sidebar) {
    styles.push(VIP_SIDEBAR_STYLES)
  }
  if (flags.home) {
    styles.push(heroActions, VIP_HOME_STYLES)
  }
  if (flags.content) {
    styles.push(markdown, mermaid, VIP_CONTENT_STYLES, VIP_BLOG_STYLES, VIP_PAGENAV_STYLES)
  }
  // 左下操作组接管窄屏侧边栏与目录入口，任一开启即加载
  if (flags.sidebar || flags.toc) {
    styles.push(VIP_MOBILE_ACTIONS_STYLES)
  }
  // Dock 样式包含隐藏上游重复外观入口的规则，仅在 Dock 启用时加载
  if (dock) {
    styles.push(themeTransition, VIP_DOCK_STYLES)
  }
  if (flags.tooltip) {
    styles.push(VIP_TOOLTIP_STYLES)
  }
  return styles.join('\n')
}
