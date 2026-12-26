import type { PluginObject, ThemeObject } from '@vuepress/core'
import type { ThemeBehaviorOptions, ThemeOptions } from 'vuepress-theme-hope'
import type { VipVuepressThemeMergeMode } from './merge'
import {
  createVipColorModeTransitionPlugin,
  createVipSearchStylePlugin,
} from '../plugins'
import { createUpstreamTheme } from './compat'
import { resolveVipHopeThemeOptions } from './options'

export { VIP_VUEPRESS_DEFAULT_DOCS_BRANCH, VUEPRESS_DEFAULT_DOCS_DIR } from '../constants'
export { VIP_THEME_BEHAVIOR_DEFAULTS } from './compat'
export type { VipVuepressThemeMergeMode } from './merge'
export { baseThemePluginOptions } from './options'

/** 主题别名配置，透传给 VuePress 主题对象 */
export type VipVuepressThemeAlias = NonNullable<ThemeObject['alias']>

/** 内置客户端修复的开关项 */
export interface VipVuepressClientFixOptions {
  /** 深色模式切换闪屏与滚动条同步修复，默认开启 */
  colorModeTransition?: boolean
  /** 搜索框聚焦外描边修复，默认开启 */
  searchStyle?: boolean
}

/**
 * `getVipHopeTheme` 扩展参数。
 *
 * 在行为参数基础上增加本包自己的控制项；其余字段原样透传给上游主题。
 */
export interface VipVuepressThemeBehaviorOptions extends ThemeBehaviorOptions {
  /**
   * 主题别名覆盖；默认 `custom: true` 时可替换 `@theme-hope/...` 组件
   *
   * @example
   * ```ts
   * alias: {
   *   '@theme-hope/components/home/HomePage': path.resolve(__dirname, './components/HomePage.vue'),
   * }
   * ```
   */
  alias?: VipVuepressThemeAlias
  /**
   * 内置客户端修复开关，默认全部开启。
   *
   * 设为 `false` 关闭全部修复；也可按项关闭。上游主题修复对应问题后可直接关掉。
   */
  clientFixes?: boolean | VipVuepressClientFixOptions
  /**
   * 包内默认项与用户配置的合并方式，默认 `'deep'`。
   *
   * - `'deep'`：普通对象递归合并，只写差异项
   * - `'shallow'`：仅顶层覆盖（旧行为）；上游配置结构调整时可临时切回
   */
  mergeMode?: VipVuepressThemeMergeMode
}

/** 按 clientFixes 开关生成内置客户端修复插件列表 */
function resolveClientFixPlugins(
  clientFixes: VipVuepressThemeBehaviorOptions['clientFixes'],
): PluginObject[] {
  const fixes = clientFixes === false
    ? {}
    : clientFixes === true || clientFixes == null
      ? { colorModeTransition: true, searchStyle: true }
      : clientFixes

  const plugins: PluginObject[] = []
  if (fixes.colorModeTransition !== false) {
    plugins.push(createVipColorModeTransitionPlugin())
  }
  if (fixes.searchStyle !== false) {
    plugins.push(createVipSearchStylePlugin())
  }
  return plugins
}

/**
 * 创建本站使用的主题：继承上游主题，并注册本包新增的默认配置与客户端修复。
 *
 * 参考：https://theme-hope.vuejs.press/zh/guide/advanced/extend.html
 *
 * 默认行为沿用 `VIP_THEME_BEHAVIOR_DEFAULTS`（见 `./compat`），
 * 与上游默认不同的主要是 `custom: true`、`compact: false`、`checkVuePress: false`。
 * 需要过渡期兼容旧配置时，可显式传入 `{ compact: true }`。
 */
export function getVipHopeTheme(
  userConfig: ThemeOptions = {},
  behavior: VipVuepressThemeBehaviorOptions = {},
): ThemeObject {
  const { alias, clientFixes, mergeMode, ...hopeBehavior } = behavior

  return {
    name: '@142vip/vuepress',
    extends: createUpstreamTheme(resolveVipHopeThemeOptions(userConfig, mergeMode), hopeBehavior),
    plugins: resolveClientFixPlugins(clientFixes),
    ...(alias != null ? { alias } : {}),
  }
}
