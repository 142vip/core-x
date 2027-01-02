export * from './config'
export * from './helpers'
export * from './plugins'
export * from './sidebar'
export * from './theme'
export { iconDataUrl, iconSvg, navLabel, VipIcons } from '@142vip/utils/icons'

/**
 * 透传 theme-hope 的导航 / 侧栏助手与常用类型，下游无需直接依赖 `vuepress-theme-hope`。
 */
export {
  arraySidebar,
  hopeTheme,
  navbar,
  objectSidebar,
  sidebar,
} from 'vuepress-theme-hope'

export type {
  Author,
  AuthorInfo,
  AuthorName,
  NavbarComponent,
  NavbarGroupOptions,
  NavbarLayoutOptions,
  NavbarLinkOptions,
  NavbarOptions,
  PageInfoType,
  SidebarArrayOptions,
  SidebarGroupOptions,
  SidebarItemOptions,
  SidebarLinkOptions,
  SidebarObjectOptions,
  SidebarOptions,
  SidebarStructureOptions,
  ThemeBehaviorOptions,
  ThemeLocaleOptions,
  ThemeMarkdownOptions,
  ThemeOptions,
  ThemePluginsOptions,
} from 'vuepress-theme-hope'
