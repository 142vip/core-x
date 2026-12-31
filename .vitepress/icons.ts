import { icons } from '@iconify-json/lucide'

// 只在站点配置和数据加载器中取图标，不把整套图标库打进浏览器。
export function iconSvg(name: string) {
  const icon = icons.icons[name]
  if (!icon)
    throw new Error(`找不到 Lucide 图标：${name}`)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">${icon.body}</svg>`
}

export function navLabel(icon: string, title: string) {
  return `<span class="core-nav-label">${iconSvg(icon)}${title}</span>`
}

const projectIcons: Record<string, string> = {
  'data-source': 'database',
  'vuepress': 'newspaper',
  'vitepress': 'book-open',
  'fairy-cli': 'terminal',
  'agent-skills': 'book-open-text',
  'changelog': 'file-clock',
  'release-version': 'tag',
  'eslint-config': 'file-check',
  'open-source': 'library-big',
  'commit-linter': 'git-commit-horizontal',
  'utils': 'wrench',
  'axios': 'globe',
  'oauth': 'key-round',
  'grpc': 'network',
  'redis': 'layers',
  'typeorm': 'table-2',
  'copyright': 'copyright',
  'egg': 'egg',
  'egg-grpc-client': 'cable',
  'egg-grpc-server': 'server',
  'egg-mysql': 'database',
  'egg-sequelize': 'table-properties',
  'egg-swagger': 'file-braces',
  'egg-validate': 'list-checks',
  'nest': 'boxes',
  'nest-logger': 'logs',
  'nest-starter': 'server',
}

export function projectIcon(dir: string) {
  // 示例与对应模块共用图标；同一能力的框架插件沿用基础包的图标。
  const module = dir.replace(/-demo$/, '')
  const name = projectIcons[module] ?? projectIcons[module.replace(/^(?:egg|nest)-/, '')] ?? 'package'
  return `data:image/svg+xml,${encodeURIComponent(iconSvg(name))}`
}
