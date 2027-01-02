import type { DefaultTheme, HeadConfig, MarkdownOptions, UserConfig } from 'vitepress'
import type { ZhSearchConfig } from './types'
import type { VipFooterConfig } from './vip'
import { getProductionCdnUrl } from '@142vip/cdn'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'

// ============================================================
// 品牌资源（`@142vip/cdn` 生产 CDN）
// ============================================================

/** 默认 favicon（`media/icons/vip-favicon.ico`） */
export const VIP_DEFAULT_FAVICON = getProductionCdnUrl('media/icons/vip-favicon.ico')

/** 默认 Logo（`media/svg/vip-logo.svg`） */
export const VIP_DEFAULT_LOGO = getProductionCdnUrl('media/svg/vip-logo.svg')

/** 默认 favicon `head` 元组；站点在 `head` 配置 `rel="icon"` 时不注入 */
export const defaultVipFaviconHead: HeadConfig = [
  'link',
  { rel: 'icon', href: VIP_DEFAULT_FAVICON },
]

/**
 * 将 `@142vip/cdn` media 相对路径转为生产 CDN URL。
 * @param relativePath 如 `svg/x-logo.svg` 或 `media/svg/vip-logo.svg`
 * @example getVipBrandCdnUrl('icons/x-favicon.ico')
 */
export function getVipBrandCdnUrl(relativePath: string): string {
  const path = relativePath.replace(/^\/+/, '')
  return getProductionCdnUrl(path.startsWith('media/') ? path : `media/${path}`)
}

function headHasFavicon(head: HeadConfig[]): boolean {
  return head.some((item) => {
    if (!Array.isArray(item) || item[0] !== 'link') {
      return false
    }
    const attrs = item[1]
    return attrs != null && typeof attrs === 'object' && 'rel' in attrs && attrs.rel === 'icon'
  })
}

/**
 * 合并默认 favicon；`head` 已含 `rel="icon"` 时不注入（站点可覆盖 vip 默认）。
 */
export function mergeVipDefaultHead(head: HeadConfig[] = []): HeadConfig[] {
  if (headHasFavicon(head)) {
    return head
  }

  return [defaultVipFaviconHead, ...head]
}

// ============================================================
// 国际化与搜索
// ============================================================

/**
 * 中文语言包配置
 */
export const i18n = {
  search: '搜索',
  menu: '菜单',
  toc: '本页目录',
  returnToTop: '返回顶部',
  appearance: '外观',
  previous: '上一篇',
  next: '下一篇',
  pageNotFound: '页面未找到',
  deadLink: {
    before: '你打开了一个不存在的链接：',
    after: '。',
  },
  deadLinkReport: {
    before: '不介意的话请提交到',
    link: '这里',
    after: '，我们会跟进修复。',
  },
  footerLicense: {
    before: '',
    after: '',
  },
  ariaAnnouncer: {
    before: '',
    after: '已经加载完毕',
  },
  ariaDarkMode: '切换深色模式',
  ariaSkipToContent: '直接跳到内容',
  ariaToC: '当前页面的目录',
  ariaMainNav: '主导航',
  ariaMobileNav: '移动版导航',
  ariaSidebarNav: '侧边栏导航',
}

/** 搜索-中文（Algolia DocSearch `locales`） */
export const zhSearch: ZhSearchConfig = {
  root: {
    placeholder: '搜索文档',
    translations: {
      button: {
        buttonText: '搜索文档',
        buttonAriaLabel: '搜索文档',
      },
      modal: {
        searchBox: {
          resetButtonTitle: '清除查询条件',
          resetButtonAriaLabel: '清除查询条件',
          cancelButtonText: '取消',
          cancelButtonAriaLabel: '取消',
        },
        startScreen: {
          recentSearchesTitle: '搜索历史',
          noRecentSearchesText: '没有搜索历史',
          saveRecentSearchButtonTitle: '保存至搜索历史',
          removeRecentSearchButtonTitle: '从搜索历史中移除',
          favoriteSearchesTitle: '收藏',
          removeFavoriteSearchButtonTitle: '从收藏中移除',
        },
        errorScreen: {
          titleText: '无法获取结果',
          helpText: '你可能需要检查你的网络连接',
        },
        footer: {
          selectText: '选择',
          navigateText: '切换',
          closeText: '关闭',
          searchByText: '搜索供应商',
        },
        noResultsScreen: {
          noResultsText: '无法找到相关结果',
          suggestedQueryText: '你可以尝试查询',
          reportMissingResultsText: '你认为该查询应该有结果？',
          reportMissingResultsLinkText: '点击反馈',
        },
      },
    },
  },
}

// ============================================================
// 主题默认项
// ============================================================

/** 预设社交 icon 顺序（`resolveVipSocialLinks` 合并时按此排序） */
export const VIP_SOCIAL_LINK_ICONS = [
  'github',
  'gitee',
  'npm',
  'csdn',
  'bilibili',
  'juejin',
] as const

export type VipSocialLinkIcon = typeof VIP_SOCIAL_LINK_ICONS[number]

/**
 * 按 icon 名覆盖链接；未传入的项保留 `defaultVipSocialLinks` 默认值。
 * github / gitee 各项目仓库不同，默认不含，由站点传入。
 */
export type VipSocialLinkMap = Partial<Record<VipSocialLinkIcon, string>>

function getSocialLinkIconName(icon: DefaultTheme.SocialLinkIcon): string {
  return typeof icon === 'string' ? icon : 'custom'
}

/**
 * 142vip 通用社交链接（不含 github / gitee，各项目仓库地址由站点 `socialLinks` 补充）
 */
export const defaultVipSocialLinks: DefaultTheme.SocialLink[] = [
  // { icon: 'github', link: '...' },
  // { icon: 'gitee', link: '...' },
  { icon: 'npm', link: OPEN_SOURCE_ADDRESS.HOME_PAGE_NPM_MMDAPL },
  { icon: 'csdn', link: OPEN_SOURCE_ADDRESS.HOME_PAGE_CSDN },
  { icon: 'bilibili', link: OPEN_SOURCE_ADDRESS.HOME_PAGE_BILIBILI },
  { icon: 'juejin', link: OPEN_SOURCE_ADDRESS.HOME_PAGE_JUE_JIN },
]

/**
 * 合并默认社交链接与用户配置。
 * - 传数组：整表替换（完全自定义）
 * - 传对象：按 icon 名覆盖或追加（如仅补 `github` / `gitee` URL）
 */
export function resolveVipSocialLinks(
  input?: DefaultTheme.SocialLink[] | VipSocialLinkMap,
): DefaultTheme.SocialLink[] {
  if (Array.isArray(input)) {
    return input
  }

  const linkByIcon = new Map<string, DefaultTheme.SocialLink>()
  for (const item of defaultVipSocialLinks) {
    linkByIcon.set(getSocialLinkIconName(item.icon), item)
  }

  if (input != null) {
    for (const icon of VIP_SOCIAL_LINK_ICONS) {
      const url = input[icon]
      if (url != null && url !== '') {
        linkByIcon.set(icon, { icon, link: url })
      }
    }
  }

  return VIP_SOCIAL_LINK_ICONS
    .filter(icon => linkByIcon.has(icon))
    .map(icon => linkByIcon.get(icon)!)
}

/** 扩展后的 VitePress 主题配置（含 `vipFooter`） */
export type VipThemeConfig = Omit<DefaultTheme.Config, 'footer'> & {
  footer?: DefaultTheme.Footer | false
  vipFooter?: false | VipFooterConfig
  /** 独立于品牌页脚，带侧栏的文章也能返回顶部。 */
  backTop?: boolean
  /** 将明暗切换从导航栏移到右下角，不改变站点的外观偏好与存储。 */
  floatingAppearance?: boolean
  /** 无品牌页脚时显示联系作者。页面可通过同名 frontmatter 单独调整。 */
  floatingContact?: boolean
  /** 在导航栏显示预设配色。关闭时不读写颜色偏好，保留站点自己的 CSS 变量。 */
  themeColor?: boolean
}

/** `getVipThemeConfig` 入参；`socialLinks` 支持数组或按 icon 名覆盖 */
export type VipThemeConfigInput = Omit<Partial<VipThemeConfig>, 'socialLinks'> & {
  socialLinks?: DefaultTheme.SocialLink[] | VipSocialLinkMap
}

/** 默认 Markdown 配置（代码高亮主题、属性定界符） */
export const defaultVipMarkdown: MarkdownOptions = {
  codeCopyButtonTitle: '复制代码',
  lineNumbers: true,
  theme: {
    dark: 'one-dark-pro',
    light: 'one-light',
  },
  attrs: {
    leftDelimiter: '%{',
    rightDelimiter: '}%',
  },
}

/**
 * 站点级默认配置（`defineVipVitepressConfig` 自动合并）
 * - favicon：经 `mergeVipDefaultHead` 注入；`head` 已配置 `rel="icon"` 时不覆盖
 * - logo / socialLinks：经 `getVipThemeConfig` 注入；传入字段可覆盖
 */
export const defaultVipThemeConfig: UserConfig<VipThemeConfig> = {
  lang: 'zh-CN',
  srcDir: './',
  srcExclude: ['node_modules', 'scripts'],
  outDir: './dist',
  cacheDir: './.vitepress/.vite',
  assetsDir: 'static',
  metaChunk: true,
  markdown: defaultVipMarkdown,
}

/** 中文文档默认值不包含品牌、账号或第三方搜索服务。 */
export function getDocsThemeConfig(theme: VipThemeConfig = {}): VipThemeConfig {
  return {
    aside: true,
    vipFooter: false,
    lastUpdated: {
      text: theme.lastUpdatedText ?? '最近更新',
      formatOptions: {
        forceLocale: true,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
      },
    },
    notFound: {
      title: '找不到这个页面',
      quote: '链接可能已失效。请从首页或搜索框查找文档。',
      linkText: '返回首页',
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
    outline: {
      label: '目录',
    },
    externalLinkIcon: false,
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    darkModeSwitchTitle: '切换到深色模式',
    lightModeSwitchTitle: '切换到浅色模式',
    ...theme,
  }
}

/** 兼容原有站点的品牌默认值。指定原生 footer 时不再重复挂载品牌页脚。 */
export function getVipThemeConfig(themeConfig: VipThemeConfigInput = {}): VipThemeConfig {
  const { socialLinks, ...rest } = themeConfig
  return getDocsThemeConfig({
    logo: VIP_DEFAULT_LOGO,
    socialLinks: resolveVipSocialLinks(socialLinks),
    vipFooter: rest.footer ? false : {},
    ...rest,
  })
}

/** 本地全文检索，无需申请 Algolia 账号。 */
export const zhLocalSearch = {
  provider: 'local',
  options: {
    translations: {
      button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
      modal: {
        displayDetails: '显示摘要',
        resetButtonTitle: '清空搜索',
        backButtonTitle: '返回',
        noResultsText: '没有找到相关内容：',
        footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
      },
    },
  },
} satisfies DefaultTheme.Config['search']
