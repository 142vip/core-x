import type { Theme } from '@vuepress/core'
import type { ThemeBehaviorOptions, ThemeOptions, ThemePluginsOptions } from 'vuepress-theme-hope'
import { createThemeSidebarHelper, getSidebarScopes, getThemeData, getThemeStatus, hopeTheme } from 'vuepress-theme-hope'

/**
 * 本包对上游主题行为的默认值。
 *
 * 与上游默认值的差异：
 * - `custom: true`：启用 `@theme-hope` 别名与 `hope-custom` 条件导出，便于覆盖组件与布局
 * - `compact: false`：按 V2 标准配置加载，不再转换 v1 / v2-beta 废弃配置
 * - `checkVuePress: false`：包内已内置 vuepress，无需使用方单独声明
 * - `check: true`、`debug: false` 与上游默认一致，便于统一查看与调整
 */
export const VIP_THEME_BEHAVIOR_DEFAULTS: ThemeBehaviorOptions = {
  check: true,
  compact: false,
  custom: true,
  debug: false,
  checkVuePress: false,
}

/**
 * 调用上游 `hopeTheme` 的统一入口。
 *
 * 所有与上游主题版本强耦合的行为参数、函数签名集中在这里，
 * 其余模块只依赖本函数。升级上游主题时优先检查本文件：
 * 行为默认值是否变化、`hopeTheme` 签名或返回类型是否变化。
 *
 * 用户传入的行为选项会逐项透传，上游新增的行为字段无需修改本包即可生效。
 */
export function createUpstreamTheme(
  options: ThemeOptions,
  behavior: ThemeBehaviorOptions = {},
): Theme {
  const mergedBehavior = Object.fromEntries(
    Object.entries({ ...VIP_THEME_BEHAVIOR_DEFAULTS, ...behavior })
      .filter(([, value]) => value !== undefined),
  ) as ThemeBehaviorOptions

  return (app) => {
    if (!app.env.isDev)
      return hopeTheme(options, mergedBehavior)(app)

    // 保留 Dock 设置的不可枚举 backToTop，避免开发预览多出一个回顶按钮。
    const plugins: ThemePluginsOptions = Object.defineProperties({}, Object.getOwnPropertyDescriptors(options.plugins ?? {}))
    const hotReload = options.hotReload ?? true
    if (plugins.blog) {
      const blog = plugins.blog === true ? {} : plugins.blog
      plugins.blog = { ...blog, hotReload: blog.hotReload ?? hotReload }
    }
    if (plugins.slimsearch) {
      const search = plugins.slimsearch === true ? {} : plugins.slimsearch
      plugins.slimsearch = { ...search, hotReload: search.hotReload ?? hotReload }
    }

    // 上游的总开关还会启用 Git 和旧版的临时文件监听，开发时只更新实际启用的索引。
    const theme = hopeTheme({ ...options, plugins, hotReload: false }, mergedBehavior)(app)
    if (!hotReload || !getSidebarScopes(options).length)
      return theme

    // VuePress rc.33 直接加载 Markdown，不再为它生成临时 .vue 文件。
    // 改用页面事件重算结构侧栏，沿用主题的分组与排序；内容未变时 writeTemp 不会写盘。
    const data = getThemeData(app, options, getThemeStatus(app, options))
    const sidebar = createThemeSidebarHelper(data, options.sidebarSorter)
    return {
      ...theme,
      onPageUpdated: sidebar.prepare,
    }
  }
}
