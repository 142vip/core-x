import type {
  VipFooterBadgeLink,
  VipFooterContent,
  VipFooterLink,
  VipFooterSocialLink,
  VipFooterLabels as VueVipFooterLabels,
} from '@142vip/vue/components'
import type { VipTableAppearance } from '#markdown-table'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'

export type { VipFooterBadgeLink, VipFooterLink, VipFooterSocialLink }

/**
 * 页脚参数（`getVipFooter` 生成 VitePress 默认单行 footer 文案）
 */
interface FooterParams {
  license: string
  pkgName: string
  pkgVersion: string
  orgName?: string
  orgLink: string
  owner?: string
  ownerLink: string
  copyrightYear?: number
}

/**
 * VitePress 默认单行页脚（message / copyright）
 */
interface VipFooter {
  message: string
  copyright: string
}

/**
 * 获取通用型页脚内容
 */
export function getVipFooter(params: FooterParams): VipFooter {
  return {
    message: `The License <a href="${params.license}">📖 MIT </a>`,
    copyright: `
Release ${params.pkgName}@${params.pkgVersion} 😏<br> Copyright © 2019-${params.copyrightYear ?? 'present'}.&nbsp;
Repo <a href="${params.orgLink}" style="margin-right:5px;">${params.orgName ?? '@142vip'}</a>&nbsp;
Author <a href="${params.ownerLink}">👉${params.owner ?? '储凡'}</a>
`,
  }
}

/** 与 `@142vip/vue` `VipFooter` 文案对齐；`backTop` 仅用于 `VipBackTop` 无障碍文案 */
export type VipFooterLabels = VueVipFooterLabels & {
  backTop?: string
}

/**
 * VitePress `themeConfig.vipFooter` 配置。
 * - 设为 `false` 可关闭 `defineVipExtendsTheme` 注入的全局页脚
 * - 通过 `labels.copyright` 自定义版权行，`{year}` 会替换为当前年份。
 */
export interface VipFooterConfig extends VipFooterContent {
  labels?: Partial<VipFooterLabels>
  /** 随品牌页脚显示回顶按钮；全站回顶请使用 `themeConfig.backTop`。 */
  showBackTop?: boolean
  /** 仅 `getVipFooter` 使用；全局页脚请用 `VipFooter` */
  license?: string
}

/** 剥离 VitePress 扩展字段，其余透传 `VipFooter`（`variant: admin` 为文档站约定） */
export function toVipFooterComponentProps(config: VipFooterConfig) {
  const { showBackTop: _showBackTop, license: _license, labels, ...rest } = config
  const { backTop: _backTop, ...footerLabels } = labels ?? {}

  return {
    variant: 'admin' as const,
    ...rest,
    // 年份由页脚组件渲染，站点可以单独覆盖署名。
    labels: {
      copyright: `All Rights Reserved © 2015 - {year}. ${OPEN_SOURCE_ADDRESS.AUTHOR_NAME}`,
      ...footerLabels,
    },
  }
}

/** `getVipThemeConfig` 可展开的页脚片段（`footer: false` + `vipFooter`） */
export interface VipThemeFooterSlice {
  footer: false
  vipFooter: VipFooterConfig
}

/**
 * 启用品牌页脚并关闭 VitePress 默认页脚。默认署名为「微信公众号：储凡」。
 * 与 `getVipThemeConfig` 搭配：`getVipThemeConfig({ ...enableVipFooter(params), nav })`
 *
 * @example
 * ```ts
 * enableVipFooter({
 *   labels: { copyright: '© {year} 示例站' },
 *   showBadge: true,
 *   pkgName: pkg.name,
 *   pkgVersion: pkg.version,
 * })
 * ```
 */
export function enableVipFooter(
  params?: VipFooterConfig,
): VipThemeFooterSlice {
  return {
    footer: false,
    vipFooter: params ?? {},
  }
}

/**
 * 团队成员
 */
export const vipTeamMembers = [
  {
    avatar: 'https://www.github.com/142vip.png',
    name: '142vip',
    title: '开源组织',
    links: [
      { icon: 'github', link: 'https://github.com/142vip' },
    ],
  },
  {
    avatar: 'https://www.github.com/mmdapl.png',
    name: '储凡',
    title: 'Creator',
    org: '142vip',
    orgLink: 'https://github.com/142vip',
    links: [
      { icon: 'github', link: 'https://github.com/mmdapl' },
    ],
  },
]

/**
 * 基本包结构。
 * `extends Record<string, unknown>` 便于在 `getPackageJSON<T>()` 等泛型场景下访问扩展字段。
 */
export interface VipPackageJSON extends Record<string, unknown> {
  name: string
  version: string
  description: string
  private?: boolean
}

/**
 * 模块项目结构
 */
export interface VipProject extends VipPackageJSON {
  /** 单色图标 URL，按主题色绘制；未指定时保留原有 id 前缀。 */
  icon?: string
  id?: string
  npm?: string
  changelog: string
  readme: string
  sourceCode: string
}

/** 首页、独立正文共用。默认不显示工具栏，避免给小型目录增加操作负担。 */
export interface VipProjectTableProps extends VipTableAppearance {
  title?: string
  data: VipProject[]
  searchable?: boolean
  emptyText?: string
}

/** id 用于首页多表锚点，不用项目分组名作为 DOM id。 */
export interface VipHomeTableConfig extends VipProjectTableProps {
  title: string
  id?: string
}
