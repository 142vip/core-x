import type { DefaultTheme } from 'vitepress'
import process from 'node:process'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { VipJSON, VipNodeJS, VipPackageJSON } from '@142vip/utils'
import {
  defineVipNavbarConfig,
  defineVipVitepressConfig,
  enableVipFooter,
  getVipThemeConfig,
  renderVipInlineMarkdown,
  zhLocalSearch,
} from '@142vip/vitepress'

import { iconSvg, navLabel } from './icons'
import { seoHead, SITE_DESCRIPTION, SITE_URL, siteBase, siteLogo, transformHead } from './seo'
import { changelogSidebarConfig, createDocApiSidebarConfig, rootSidebarConfig } from './sidebar'

const homePage = 'docs/README.md'
const pkg = VipPackageJSON.getPackageJSON()

// 构建时读取生成的 API 目录，侧栏模块本身不依赖 Node.js。
const typedocSidebar = VipJSON.parse<DefaultTheme.SidebarItem[]>(
  VipNodeJS.readFileToStrByUTF8(VipNodeJS.pathResolve(__dirname, '../docs/apis/typedoc-sidebar.json')),
  [],
)

if (!typedocSidebar.length)
  throw new Error('缺少 API 目录，请先运行 pnpm typedoc:md')

const moduleLink = '/packages/fairy-cli/'
const demoModules = ['vuepress', 'vitepress', 'data-source']
const includeDemos = process.env.CORE_X_PAGES === 'true'

const navbarConfig = defineVipNavbarConfig([
  { text: navLabel('house', '首页'), link: '/' },
  { text: navLabel('package', '模块'), link: moduleLink, activeMatch: '^/(packages|apps)/' },
  { text: navLabel('braces', 'API 参考'), link: '/docs/apis/', activeMatch: '^/docs/apis/' },
  {
    text: navLabel('monitor-play', '示例项目'),
    // 独立站点必须整页加载，不能交给主站的前端路由。
    items: demoModules.map(name => ({
      text: `${name}-demo`,
      link: includeDemos ? `/${name}-demo/` : new URL(`${name}-demo/`, SITE_URL).href,
      target: '_self',
      noIcon: true,
    })),
  },
  { text: navLabel('file-clock', '版本迭代'), link: '/changelogs/core-x/changelog.md', activeMatch: '^/changelogs/' },
  { text: navLabel('tag', pkg.version), link: `${OPEN_SOURCE_ADDRESS.GITHUB_REPO_CORE_X}/releases`, noIcon: true },
])

// ============================================================
// 站点主配置
// ============================================================

/**
 * vitepress 站点配置
 * - 通用项（lang / markdown / 目录等）由 `defaultVipThemeConfig` 合并，此处只写站点差异
 * - 站点标识、标签页图标和分享图片共用本地资源，见 `seo.ts`
 */
export default defineVipVitepressConfig({
  base: siteBase,
  title: 'core-x',
  titleTemplate: ':title | 142VIP · core-x',
  lastUpdated: true,
  description: SITE_DESCRIPTION,
  // 这里会覆盖包内默认排除项，所以 node_modules、scripts 要保留。
  // 技能 Markdown 里有示例标签，不是文档页；扫进来会按 Vue 模板编译失败。
  srcExclude: [
    'README.md',
    '**/AGENTS.md',
    'node_modules',
    'scripts',
    'docs/wiki',
    'packages/_example',
    'packages/agent-skills/skills',
    '.agents/skills',
    // 两个独立站点各有自己的 public 目录和路由，根站只收录应用 README 和更新日志。
    'apps/vuepress-demo/docs',
    'apps/vitepress-demo/docs',
    'shared/docs-examples',
  ],
  head: seoHead,
  transformHead,
  transformPageData(page) {
    // API 页由源码注释生成，直接编辑生成文件会在下次发版时被覆盖。
    if (page.filePath.startsWith('docs/apis/'))
      page.frontmatter.editLink = false

    // 客户端和服务端构建共用 Markdown 缓存，不能把 SVG 写回原始图标名。
    if (page.frontmatter.layout === 'home' && Array.isArray(page.frontmatter.features)) {
      const features: { icon: string, title: string, details?: string, link?: string }[] = page.frontmatter.features
      page.frontmatter = {
        ...page.frontmatter,
        features: features.map(feature => ({
          ...feature,
          icon: iconSvg(feature.icon),
          title: renderVipInlineMarkdown(feature.title, false),
          details: renderVipInlineMarkdown(feature.details ?? '', !feature.link),
        })),
      }
    }

    if (!page.description && page.title) {
      const pkg = page.relativePath.match(/^docs\/apis\/(@142vip\/[^/]+)\//)?.[1]
      page.description = pkg ? `${page.title} · ${pkg} API 参考` : `${page.title} · core-x 开发文档`
    }
  },
  sitemap: {
    hostname: SITE_URL,
  },
  themeConfig: getVipThemeConfig({
    logo: siteLogo,
    // logoLink 不经过导航链接的路径转换，需要显式带上站点前缀。
    logoLink: `${siteBase}${moduleLink.slice(1)}`,
    nav: navbarConfig,
    sidebar: {
      '/': rootSidebarConfig,
      ...createDocApiSidebarConfig(typedocSidebar, includeDemos ? '/apis/' : new URL('apis/', SITE_URL).href),
      '/changelogs/': changelogSidebarConfig,
    },
    socialLinks: [],
    floatingAppearance: true,
    floatingContact: true,
    backTop: true,
    ...enableVipFooter({
      labels: { copyright: `版权所有 © 2015–{year} ${OPEN_SOURCE_ADDRESS.AUTHOR_NAME} ✨` },
      showBadge: true,
      pkgVersion: pkg.version,
    }),
    siteTitle: '@142vip工程化',
    search: {
      ...zhLocalSearch,
      options: {
        ...zhLocalSearch.options,
        _render(source, env, md) {
          // 变更记录重复正文；API 只索引符号名与包名，避免首次搜索下载整个类型库。
          const path = env.relativePath
          if (path.endsWith('CHANGELOG.md'))
            return ''
          if (path.startsWith('docs/apis/')) {
            const heading = source.match(/^# .+$/m)?.[0]
            const pkg = path.split('/').slice(2, 4).join('/')
            return heading ? md.render(`${heading}\n\n${pkg}`, env) : ''
          }
          const html = md.render(source, env)
          return env.frontmatter?.search === false ? '' : html
        },
      },
    },
    // 编辑链接：跳转 GitHub 对应源码文件
    editLink: {
      pattern: `${OPEN_SOURCE_ADDRESS.GITHUB_REPO_CORE_X}/edit/next/:path`,
      text: '在 GitHub 上对本页提出修改建议',
    },
  }),
  // 路径重写：README/CHANGELOG 统一映射
  rewrites: {
    ':packages/:pkg/README.md': ':packages/:pkg/index.md',
    ':packages/:pkg/CHANGELOG.md': 'changelogs/:pkg/changelog.md',
    ':apps/:pkg/README.md': ':apps/:pkg/index.md',
    ':apps/:pkg/CHANGELOG.md': 'changelogs/:pkg/changelog.md',
    'CHANGELOG.md': 'changelogs/core-x/changelog.md',
    [homePage]: 'index.md',
  },
}, {
  appBuildLog: { version: pkg.version },
  mermaid: true,
})
