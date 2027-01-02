import { iconDataUrl } from '@142vip/vitepress'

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
  return iconDataUrl(name)
}
