import type { PluginObject } from '@vuepress/core'
import type { ResolvedVipDockOptions, VipVuepressDockPresetItem } from '../theme/dock'
import { fileURLToPath } from 'node:url'
import { getProductionCdnUrl } from '@142vip/cdn'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { VipVuepressDockColumn, VipVuepressDockGraphic } from '../theme/dock'

/** 专栏外链预设文案与图形，链接统一取自 `@142vip/open-source` */
const DOCK_COLUMN_PRESETS: Record<VipVuepressDockColumn, VipVuepressDockPresetItem> = {
  [VipVuepressDockColumn.Vip]: {
    text: '142vip 官网',
    description: '142vip.cn',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP,
    graphic: VipVuepressDockGraphic.Vip,
    logo: getProductionCdnUrl('media/svg/vip-logo.svg'),
  },
  [VipVuepressDockColumn.Exam408]: {
    text: '408 考试',
    description: '408.142vip.cn',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_408,
    graphic: VipVuepressDockGraphic.Exam408,
    logo: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_408}/logo.png`,
  },
  [VipVuepressDockColumn.Code]: {
    text: 'JSC 工作编程',
    description: 'code.142vip.cn',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_JSC,
    graphic: VipVuepressDockGraphic.Code,
    logo: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_JSC}/logo.png`,
  },
}

/** 二维码由 VipContact 渲染，这里只注入需要展示的平台主页。 */
const VIP_DOCK_CONTACT_ITEMS: readonly VipVuepressDockPresetItem[] = [
  {
    text: 'GitHub',
    description: 'github.com/142vip',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_GITHUB_VIP,
    graphic: VipVuepressDockGraphic.GitHub,
  },
  {
    text: 'Gitee',
    description: 'gitee.com/chufan443',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_GITEE_VIP,
    graphic: VipVuepressDockGraphic.Gitee,
  },
  {
    text: '掘金',
    description: 'juejin.im',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_JUE_JIN,
    graphic: VipVuepressDockGraphic.Juejin,
  },
  {
    text: '哔哩哔哩',
    description: 'space.bilibili.com',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_BILIBILI,
    graphic: VipVuepressDockGraphic.Bilibili,
  },
  {
    text: 'CSDN',
    description: 'blog.csdn.net',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_CSDN,
    graphic: VipVuepressDockGraphic.Csdn,
  },
]

export interface VipSponsor {
  name: string
  /** 赞助位只接受公开的 HTTPS 地址。 */
  link: string
  logo?: string
  description?: string
}

/** 站点相对路径只用于本地标志，投放目标必须是公开网页。 */
function isPublicHttps(link: string): boolean {
  const url = URL.parse(link)
  return url?.protocol === 'https:' && !url.username && !url.password
}

export interface VipBusinessOptions {
  /** 确认站外网页跳转，默认关闭。 */
  confirmExternal?: boolean
  /** 在 Markdown 内使用 VipSponsors 决定展示位置。 */
  sponsors?: VipSponsor[]
  /** 按版位分别投放；只接收静态素材，不接收脚本或 HTML。 */
  ads?: Record<string, VipSponsor>
}

/** 主题增强开关：控制客户端注入哪几组增强样式 */
export interface VipVuepressThemeEnhanceFlags {
  /** 导航栏多级下拉、胶囊式选中态与移动端多级菜单 */
  navbar: boolean
  /** 搜索触发按钮与搜索弹窗样式 */
  search: boolean
  /** 页面与侧边栏细滚动条 */
  scrollbar: boolean
  /** 目录卡片与宽屏右侧目录 */
  toc: boolean
  /** 侧边栏自建组件与抽屉样式 */
  sidebar: boolean
  /** 正文排版、日期、更新日志、贡献者与翻页链接 */
  content: boolean
  /** 移动端首页 Hero 布局 */
  home: boolean
  /** 全局悬浮提示 tooltip 样式与文案清理 */
  tooltip: boolean
}

/** 客户端增强样式产物绝对路径（unbuild 输出到 dist 根目录） */
const VIP_THEME_CLIENT = fileURLToPath(new URL('./client-theme.mjs', import.meta.url))

/**
 * 注册主题视觉增强的客户端配置。
 *
 * 通过 `define` 把开关注入客户端模块，客户端据此拼接需要注入的样式段；
 * `dockOptions` 为 `null` 时表示关闭右下角 Dock。
 * 由 {@link getVipHopeTheme} 随主题对象注册，无需使用方手动配置。
 */
export function createVipThemeEnhancePlugin(
  flags: VipVuepressThemeEnhanceFlags,
  dockOptions: ResolvedVipDockOptions | null = null,
  business: VipBusinessOptions = {},
): PluginObject {
  const sponsors = business.sponsors ?? []
  const ads = business.ads ?? {}
  for (const item of [...sponsors, ...Object.values(ads)]) {
    if (!item.name.trim() || !isPublicHttps(item.link)) {
      throw new Error('广告与赞助商须提供名称和不含登录信息的 HTTPS 地址')
    }
    if (item.logo && !/^\/(?![/\\])/.test(item.logo) && !isPublicHttps(item.logo)) {
      throw new Error('标志须使用站点根路径或不含登录信息的 HTTPS 地址')
    }
  }
  return {
    name: '@142vip/vuepress/theme-enhance',
    clientConfigFile: VIP_THEME_CLIENT,
    define: {
      __VIP_VUEPRESS_THEME_ENHANCE__: { ...flags },
      __VIP_VUEPRESS_FLOATING_DOCK__: dockOptions,
      // 只序列化当前需要的入口，客户端不引入包含仓库地址的完整常量表。
      __VIP_DOCK_CONTACTS__: dockOptions?.contact ? VIP_DOCK_CONTACT_ITEMS : [],
      __VIP_DOCK_COLUMNS__: dockOptions?.columns.map(column => DOCK_COLUMN_PRESETS[column]) ?? [],
      __VIP_CONFIRM_EXTERNAL__: business.confirmExternal === true,
      __VIP_SPONSORS__: sponsors,
      __VIP_ADS__: ads,
    },
  }
}
