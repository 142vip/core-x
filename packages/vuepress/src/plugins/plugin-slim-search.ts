import type { PluginObject } from '@vuepress/core'
import type { SlimSearchLocaleData } from '@vuepress/plugin-slimsearch'
import { fileURLToPath } from 'node:url'

/**
 * 客户端配置产物绝对路径。
 *
 * 本文件会被 unbuild 打入 `dist/index.mjs`，运行时 `import.meta.url` 指向 `dist/index.mjs`，
 * 因此 `./client-search.mjs` 即同一 `dist` 目录下的客户端入口产物。
 */
const VIP_SEARCH_CLIENT = fileURLToPath(new URL('./client-search.mjs', import.meta.url))

/**
 * 注册搜索框样式修复的客户端配置。
 * 由 {@link getVipHopeTheme} 随主题对象注册，无需使用方手动配置。
 */
export function createVipSearchStylePlugin(): PluginObject {
  return {
    name: '@142vip/vuepress/search-style',
    clientConfigFile: VIP_SEARCH_CLIENT,
  }
}

/**
 * 搜索框支持中文
 * 参考：https://ecosystem.vuejs.press/zh/plugins/search/slimsearch.html#locales
 */
export const slimSearchCNLocals: Partial<SlimSearchLocaleData> = {
  placeholder: '搜索文档',
  search: '搜索文档',
  searching: '搜索中',
  cancel: '取消',
  select: '选择',
  navigate: '切换',
  exit: '关闭',
  loading: '正在搜索…',
  queryHistory: '最近搜索',
  resultHistory: '搜索结果',
  emptyHistory: '输入关键词查找文章',
  emptyResult: '没有找到相关内容，试试更短的关键词',
  defaultTitle: '搜索文档',
  autocomplete: '自动补齐',
}
