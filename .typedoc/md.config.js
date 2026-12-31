import path from 'node:path'
import { defineVipTypedocConfig } from '@142vip/vitepress'
import { defaultTypedocConfig, repoRoot } from './config.js'

export default defineVipTypedocConfig({
  ...defaultTypedocConfig,
  out: path.join(repoRoot, 'docs/apis'),
  // 显式指定标题 ID，保留枚举成员名中的下划线。
  useCustomAnchors: true,
  // 参数与类属性同名时，分级标题会抢占属性锚点。
  parametersFormat: 'table',
  plugin: [
    'typedoc-plugin-markdown',
    'typedoc-vitepress-theme',
    path.join(repoRoot, '.typedoc/links.js'),
  ],
  sidebar: {
    autoConfiguration: true,
    format: 'vitepress',
    pretty: false,
    collapsed: true,
  },
  // 转义 JSDoc 注释中的特殊字符，避免 Vue 把 Partial<T> 等泛型当作 HTML 标签。
  sanitizeComments: true,
})
