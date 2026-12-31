import type { SidebarConfig } from '@142vip/vitepress'
import type { DefaultTheme } from 'vitepress'
import { defineVipSidebarConfig } from '@142vip/vitepress'

// ============================================================
// 项目分组标识（与导航栏 / 表格分组联动）
// ============================================================

export enum ProjectId {
  BUSINESS = '商业模块',
  TOOLS = '通用工具',
  EGG = 'Egg.js 框架',
  NEST = 'NestJS 框架',
  BLOG = '博客工具',
  INFRA = '工程化',
  DEMO = '最佳实践',
}

// ============================================================
// 根路径侧边栏：`/`
// ============================================================

/**
 * 根路径侧边栏（`/`）
 * - 按项目分组展示全部开源包与最佳实践 Demo 入口
 * - 分组顺序同时决定首页表格的顺序，见 theme/projects.data.ts。
 */
export const rootSidebarConfig = defineVipSidebarConfig([
  {
    text: ProjectId.BUSINESS,
    items: [
      { text: '@142vip/data-source', link: '/packages/data-source/index.md' },
    ],
  },
  {
    text: ProjectId.DEMO,
    items: [
      { text: 'data-source-demo', link: '/apps/data-source-demo/index.md' },
      { text: 'egg-demo', link: '/apps/egg-demo/index.md' },
      { text: 'nest-demo', link: '/apps/nest-demo/index.md' },
      { text: 'vitepress-demo', link: '/apps/vitepress-demo/index.md' },
      { text: 'vuepress-demo', link: '/apps/vuepress-demo/index.md' },
    ],
  },
  {
    text: ProjectId.INFRA,
    items: [
      { text: '@142vip/fairy-cli', link: '/packages/fairy-cli/index.md' },
      { text: '@142vip/agent-skills', link: '/packages/agent-skills/index.md' },
      { text: '@142vip/changelog', link: '/packages/changelog/index.md' },
      { text: '@142vip/release-version', link: '/packages/release-version/index.md' },
      { text: '@142vip/eslint-config', link: '/packages/eslint-config/index.md' },
      { text: '@142vip/open-source', link: '/packages/open-source/index.md' },
      { text: '@142vip/commit-linter', link: '/packages/commit-linter/index.md' },
    ],
  },
  {
    text: ProjectId.TOOLS,
    items: [
      { text: '@142vip/utils', link: '/packages/utils/index.md' },
      { text: '@142vip/axios', link: '/packages/axios/index.md' },
      { text: '@142vip/oauth2.0', link: '/packages/oauth/index.md' },
      { text: '@142vip/grpc', link: '/packages/grpc/index.md' },
      { text: '@142vip/redis', link: '/packages/redis/index.md' },
      { text: '@142vip/typeorm', link: '/packages/typeorm/index.md' },
      { text: '@142vip/copyright', link: '/packages/copyright/index.md' },
    ],
  },
  {
    text: ProjectId.EGG,
    items: [
      { text: '@142vip/egg', link: '/packages/egg/index.md' },
      { text: '@142vip/egg-axios', link: '/packages/egg-axios/index.md' },
      { text: '@142vip/egg-grpc-client', link: '/packages/egg-grpc-client/index.md' },
      { text: '@142vip/egg-grpc-server', link: '/packages/egg-grpc-server/index.md' },
      { text: '@142vip/egg-mysql', link: '/packages/egg-mysql/index.md' },
      { text: '@142vip/egg-redis', link: '/packages/egg-redis/index.md' },
      { text: '@142vip/egg-sequelize', link: '/packages/egg-sequelize/index.md' },
      { text: '@142vip/egg-swagger', link: '/packages/egg-swagger/index.md' },
      { text: '@142vip/egg-validate', link: '/packages/egg-validate/index.md' },
    ],
  },
  {
    text: ProjectId.NEST,
    items: [
      { text: '@142vip/nest', link: '/packages/nest/index.md' },
      { text: '@142vip/nest-logger', link: '/packages/nest-logger/index.md' },
      { text: '@142vip/nest-redis', link: '/packages/nest-redis/index.md' },
      { text: '@142vip/nest-starter', link: '/packages/nest-starter/index.md' },
      { text: '@142vip/nest-typeorm', link: '/packages/nest-typeorm/index.md' },
    ],
  },
  {
    text: ProjectId.BLOG,
    items: [
      { text: '@142vip/vitepress', link: '/packages/vitepress/index.md' },
      { text: '@142vip/vuepress', link: '/packages/vuepress/index.md' },
    ],
  },
])

/** 首页与更新日志按路由取目录，不假定 npm 包名与目录同名（如 oauth2.0）。 */
export const workspaceProjects = rootSidebarConfig.flatMap(({ items = [] }) =>
  items.flatMap(({ link = '', text: name }) => {
    const route = /^\/(apps|packages)\/([^/]+)\/index\.md$/.exec(link)
    if (!route)
      return []

    const [, scope, dir] = route
    return [{
      demo: scope === 'apps',
      name,
      dir,
      path: `${scope}/${dir}`,
      changelog: `/changelogs/${dir}/changelog.md`,
    }]
  }),
)

function getChangelogsSidebar(demo: boolean): SidebarConfig {
  return workspaceProjects
    .filter(project => project.demo === demo)
    .map(({ name, changelog }) => ({ text: name, link: changelog }))
}

// ============================================================
// API 文档侧边栏：`/docs/apis/`
// ============================================================

/** 每页保留完整包目录，只加载当前包的成员。大型包按 TypeDoc 输出目录继续拆分。 */
export function createDocApiSidebarConfig(packages: DefaultTheme.SidebarItem[], htmlUrl: string): DefaultTheme.SidebarMulti {
  const root = '/docs/apis/'
  const catalog = [
    { text: '模块索引', link: root, items: packages.map(({ text, link }) => ({ text, link })) },
    { text: '其他格式', items: [
      { text: 'GitHub Wiki', link: 'https://github.com/142vip/core-x/wiki' },
      { text: 'TypeDoc', link: htmlUrl, target: '_self' },
    ] },
  ]
  const sidebar: DefaultTheme.SidebarMulti = { [root]: catalog }
  const categories = {
    'classes': '类',
    'enumerations': '枚举',
    'functions': '函数',
    'interfaces': '接口',
    'namespaces': '命名空间',
    'type-aliases': '类型别名',
    'variables': '变量',
  }
  for (const { link, text, items = [] } of packages) {
    if (!link)
      continue
    if (items.length <= 100) {
      sidebar[link] = [{ text, link, items }, ...catalog]
      continue
    }

    // 大型包首页已有完整成员索引，详情页只需展示同类符号。
    for (const [dir, label] of Object.entries(categories)) {
      const path = `${link}${dir}/`
      const members = items.filter(item => item.link?.startsWith(path))
      if (members.length)
        sidebar[path] = [{ text: `${text} · ${label}`, link, items: members }, ...catalog]
    }
  }
  return sidebar
}

// ============================================================
// 变更日志侧边栏：`/changelogs/`
// ============================================================

/**
 * 变更日志侧边栏（`/changelogs/`）
 * - 顶部固定展示 core-x 总变更日志
 * - 下方按「最佳实践」/「开源模块」分组派生自根路径侧边栏
 */
export const changelogSidebarConfig: DefaultTheme.SidebarMulti[string] = {
  base: '',
  items: [
    { text: '@142vip/core-x', link: '/changelogs/core-x/changelog.html' },
    { text: '示例项目', items: getChangelogsSidebar(true) },
    { text: '开源模块', items: getChangelogsSidebar(false) },
  ],
}
