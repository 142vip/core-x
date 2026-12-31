import type { PluginObject } from '@vuepress/core'
import { fileURLToPath } from 'node:url'

/**
 * 客户端配置产物绝对路径。
 *
 * 本文件会被 unbuild 打入 `dist/index.mjs`，运行时 `import.meta.url` 指向 `dist/index.mjs`，
 * 因此 `./client-color-mode.mjs` 即同一 `dist` 目录下的客户端入口产物。
 */
const VIP_COLOR_MODE_CLIENT = fileURLToPath(new URL('./client-color-mode.mjs', import.meta.url))

/**
 * 注册深色模式切换闪烁修复的客户端配置。
 * 由 {@link getVipHopeTheme} 随主题对象注册，无需使用方手动配置。
 */
export function createVipColorModeTransitionPlugin(): PluginObject {
  return {
    name: '@142vip/vuepress/color-mode-transition',
    clientConfigFile: VIP_COLOR_MODE_CLIENT,
  }
}
