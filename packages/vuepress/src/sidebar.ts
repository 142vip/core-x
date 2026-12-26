import type {
  SidebarArrayOptions,
  SidebarGroupOptions,
  SidebarItemOptions,
  SidebarLinkOptions,
} from 'vuepress-theme-hope'

export type {
  SidebarArrayOptions,
  SidebarGroupOptions,
  SidebarItemOptions,
  SidebarLinkOptions,
  SidebarObjectOptions,
  SidebarOptions,
  SidebarStructureOptions,
} from 'vuepress-theme-hope'

/** 侧边栏直链项（兼容旧命名，等价于 theme-hope `SidebarLinkOptions`） */
export type DocsSidebarLink = SidebarLinkOptions

/** 侧边栏分组项（兼容旧命名，等价于 theme-hope `SidebarGroupOptions`） */
export type DocsSidebarGroup = SidebarGroupOptions

/** 侧边栏项（兼容旧命名，等价于 theme-hope `SidebarItemOptions`） */
export type DocsSidebarItem = SidebarItemOptions

/** 侧边栏数组配置（兼容旧命名，等价于 theme-hope `SidebarArrayOptions`） */
export type DocsSidebarConfig = SidebarArrayOptions
