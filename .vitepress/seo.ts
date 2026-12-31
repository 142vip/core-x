import type { HeadConfig, UserConfig } from 'vitepress'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { vipDocSite } from '@142vip/utils'

export const siteBase = vipDocSite.getBase('core-x')
export const SITE_URL = `${OPEN_SOURCE_ADDRESS.SITE_DEPLOY_CORE_X_GITHUB}/`
export const SITE_DESCRIPTION = 'core-x 是 142VIP 的 TypeScript 工具库。查阅 Node.js、Egg、Nest、数据源和文档站模块的接入指南、API 与在线示例。'

export const siteLogo = '/core-x.svg'
const logo = new URL(siteLogo.slice(1), SITE_URL).href
const siteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  'name': '142VIP · core-x',
  'url': SITE_URL,
  'inLanguage': 'zh-CN',
  'publisher': {
    '@type': 'Organization',
    'name': '142VIP',
    'url': OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP,
    logo,
    'sameAs': [OPEN_SOURCE_ADDRESS.HOME_PAGE_GITHUB_VIP, OPEN_SOURCE_ADDRESS.HOME_PAGE_GITEE_VIP],
  },
}

export const seoHead: HeadConfig[] = [
  ['link', { rel: 'icon', type: 'image/svg+xml', href: `${siteBase}${siteLogo.slice(1)}` }],
  ['meta', { name: 'author', content: '142VIP' }],
  ['meta', { property: 'og:locale', content: 'zh_CN' }],
  ['meta', { property: 'og:site_name', content: '142VIP · core-x' }],
  ['meta', { property: 'og:image', content: logo }],
  ['meta', { name: 'twitter:card', content: 'summary' }],
  ['meta', { name: 'twitter:image', content: logo }],
]

// page 是重写后的文件名；镜像站和本地预览也指向同一份 Pages 正文。
export const transformHead: UserConfig['transformHead'] = ({ page, title, description }) => {
  if (page === '404.md' || page.startsWith('docs/wiki/'))
    return [['meta', { name: 'robots', content: 'noindex,follow' }]]

  const path = page.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
  const url = new URL(path, SITE_URL).href
  const tags: HeadConfig[] = [
    ['link', { rel: 'canonical', href: url }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { property: 'og:type', content: path ? 'article' : 'website' }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:description', content: description }],
  ]
  if (!path)
    tags.push(['script', { type: 'application/ld+json' }, JSON.stringify(siteSchema).replace(/</g, '\\u003c')])
  return tags
}
