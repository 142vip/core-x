import type { PluginObject } from '@vuepress/core'
import type { ResolvedVipDockOptions } from '../theme/dock'
import { fileURLToPath } from 'node:url'

/** 主题增强开关：控制客户端注入哪几组增强样式 */
export interface VipVuepressThemeEnhanceFlags {
  /** 导航栏多级下拉、胶囊式选中态与移动端多级菜单 */
  navbar: boolean
  /** 搜索触发按钮与搜索弹窗样式 */
  search: boolean
  /** 页面与侧边栏细滚动条 */
  scrollbar: boolean
  /** 目录卡片与宽屏右侧目录 */
  toc: boolean
  /** 侧边栏自建组件与抽屉样式 */
  sidebar: boolean
  /** 正文排版、日期、更新日志、贡献者与翻页链接 */
  content: boolean
  /** 移动端首页 Hero 布局 */
  home: boolean
  /** 全局悬浮提示 tooltip 样式与文案清理 */
  tooltip: boolean
}

/** 客户端增强样式产物绝对路径（unbuild 输出到 dist 根目录） */
const VIP_THEME_CLIENT = fileURLToPath(new URL('./client-theme.mjs', import.meta.url))

/**
 * 注册主题视觉增强的客户端配置。
 *
 * 通过 `define` 把开关注入客户端模块，客户端据此拼接需要注入的样式段；
 * `dockOptions` 为 `null` 时表示关闭右下角 Dock。
 * 由 {@link getVipHopeTheme} 随主题对象注册，无需使用方手动配置。
 */
export function createVipThemeEnhancePlugin(
  flags: VipVuepressThemeEnhanceFlags,
  dockOptions: ResolvedVipDockOptions | null = null,
): PluginObject {
  return {
    name: '@142vip/vuepress/theme-enhance',
    clientConfigFile: VIP_THEME_CLIENT,
    define: {
      __VIP_VUEPRESS_THEME_ENHANCE__: { ...flags },
      __VIP_VUEPRESS_FLOATING_DOCK__: dockOptions,
    },
  }
}
