import { getProductionCdnUrl } from '@142vip/cdn'
import { OPEN_SOURCE_ADDRESS, OPEN_SOURCE_AUTHOR } from '@142vip/open-source'
import { vipDocSite, VipPackageJSON } from '@142vip/utils'
import {
  createVipViteBuildPlugin,
  defineVipNavbarConfig,
  defineVipSidebarConfig,
  defineVipVuepressConfig,
  getVipHopeTheme,
  handleImportCodePath,
} from '@142vip/vuepress'

const pkg = VipPackageJSON.getPackageJSON<{ description: string }>()

/** 品牌与开源项目 Logo（生产 CDN，参考 142vip-oauth vip-main） */
const VIP_LOGO_URL = getProductionCdnUrl('media/svg/x-logo.svg')
const VIP_FAVICON_URL = getProductionCdnUrl('media/icons/x-favicon.ico')
const LOGO_408_URL = getProductionCdnUrl('408/logo-408.png')
const LOGO_JS_COLLECTION_URL = getProductionCdnUrl('jsc/logo-jsc.png')

/**
 * 导航栏
 */
export const navbarConfig = defineVipNavbarConfig([
  { text: '首页', icon: 'ri:home-5-line', link: '/' },
  {
    text: '示例文档',
    icon: 'ri:file-list-line',
    children: [
      { text: '示例文档-1', icon: 'ri:file-text-line', link: '/example/test-1.md' },
      { text: '示例文档-2', icon: 'ri:file-list-2-line', link: '/example/test-2.md' },
      { text: '示例文档-3', icon: 'ri:file-list-3-line', link: '/example/test-3.md' },
    ],
  },
  {
    text: '了解更多',
    icon: 'ri:more-line',
    children: [
      { text: '更新日志', icon: 'ri:history-line', link: '/changelog' },
      {
        text: '开源博客',
        icon: 'ri:open-source-line',
        children: [
          {
            text: 'Core-X',
            icon: VIP_LOGO_URL,
            link: OPEN_SOURCE_ADDRESS.SITE_DEPLOY_CORE_X_GITHUB,
          },
          {
            text: '408CSFamily',
            icon: LOGO_408_URL,
            link: OPEN_SOURCE_ADDRESS.SITE_DEPLOY_408CS_FAMILY_GITHUB,
          },
          {
            text: 'JavaScriptCollection',
            icon: LOGO_JS_COLLECTION_URL,
            link: OPEN_SOURCE_ADDRESS.SITE_DEPLOY_JavaScriptCollection_GITHUB,
          },
        ],
      },

    ],
  },
])

/**
 * 侧边栏
 */
export const sidebarConfig = defineVipSidebarConfig({
  '/example': [
    {
      text: '示例文档',
      collapsible: false,
      children: [
        { text: '示例文档-1', link: 'test-1.md' },
        { text: '示例文档-2', link: 'test-2.md' },
        { text: '示例文档-3', link: 'test-3.md' },
      ],
    },
  ],
})

/**
 * 页脚
 */
const footerHtmlStr = `
<div>
    All Rights Reserved
    <a href="https://github.com/142vip" target="_blank">@142vip</a> .
    ${pkg.name}@v${pkg.version} 
    &nbsp;&nbsp;
</div>
<div style="margin-top: 5px">
  <a href="${OPEN_SOURCE_ADDRESS.BAIDU_STATISTICS_URL}" target="_blank">${OPEN_SOURCE_ADDRESS.BAIDU_STATISTICS_NAME}</a> 
  <span style="margin: 0 5px;">|</span>
  <a href="${OPEN_SOURCE_ADDRESS.BEI_AN_URL}" target="_blank">${OPEN_SOURCE_ADDRESS.BEI_AN_NAME} </a>
</div>
`

/**
 * 版权信息
 */
const copyrightHtmlStr = `
<strong>MIT 协议</strong> | Copyrights © 2015-${new Date().getFullYear()} ${OPEN_SOURCE_AUTHOR.name}
`

/**
 * 站点配置
 * - `locales` / `lang` 由 `defineVipVuepressConfig` 默认注入 zh-CN，此处可不写
 * - `appBuildLog`：控制台输出版本与构建时间
 */
export default defineVipVuepressConfig({
  base: vipDocSite.getBase(''),
  title: pkg.name,
  description: pkg.description,
  port: 5200,
  plugins: [
    // theme-hope 默认 chunk 告警阈值较低，大文档站需通过插件 extendsBundlerOptions 合并
    createVipViteBuildPlugin(),
  ],
  // 默认会给 favicon；站点使用品牌 CDN 图标时显式声明 head
  head: [
    ['link', { rel: 'icon', href: VIP_FAVICON_URL }],
  ],
  source: '',
  markdown: {
    importCode: {
      handleImportPath: handleImportCodePath([
        ['@code', 'code/'],
        ['~', ''],
      ]),
    },
    headers: {
      level: [2, 3, 4],
    },
  },
  // 主题配置
  theme: getVipHopeTheme({
    // 站点 Logo 与 favicon
    logo: VIP_LOGO_URL,
    favicon: VIP_FAVICON_URL,
    // 导航栏
    navbar: navbarConfig,
    // 侧边栏
    sidebar: sidebarConfig,
    // 页脚
    footer: footerHtmlStr,
    // 版权
    copyright: copyrightHtmlStr,
    // 仓库
    repo: '142vip/core-x/tree/next/packages/vuepress',
    repoLabel: 'GitHub',
    // `author` / `docsDir` / `docsBranch` / `contributors` 由 getVipHopeTheme 默认注入

    changelog: true,

    plugins: {
      // 水印
      watermark: {
        enabled: false,
        watermarkOptions: {
          content: OPEN_SOURCE_AUTHOR.name,
        },
      },
    },
  }),
}, {
  appBuildLog: { version: pkg.version },
})
