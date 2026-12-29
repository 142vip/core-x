import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'

/**
 * 右下角悬浮 Dock（外观切换 / 回到顶部 / 快捷链接 / VIP 联系作者与专栏外链）的配置类型与解析逻辑。
 *
 * Dock 为可选增强项：`dock: false` 关闭；`dock: true` 或传入对象开启；
 * 未传时随主题增强默认开启（`enhance: false` 时默认关闭，以完整还原上游行为）。
 * 开启后由包内接管外观切换与回到顶部入口，并关闭上游 `backToTop` 插件，避免重复按钮。
 *
 * VIP 预设（`contact` / `columns`）默认全部开启，下游无需配置即可获得 142vip.cn 风格的
 * 联系作者与专栏外链出口；按需设为 `false` 或指定项即可关闭，减少下游接入成本。
 */

/** 悬浮 Dock 的单个快捷链接 */
export interface VipVuepressDockLink {
  /** 链接文案，同时用作悬浮提示与无障碍名称 */
  text: string
  /** 链接地址，支持内部路径与外部 URL */
  link: string
  /** 图标：Iconify 图标名或图片地址，未配置时显示内置链接图标 */
  icon?: string
  /** 链接打开方式，外部链接默认在新窗口打开 */
  target?: string
  /** 链接的 `rel` 属性 */
  rel?: string
}

/** VIP 专栏外链站点标识（用于下游按站点开关） */
export enum VipVuepressDockColumn {
  /** 142vip 官网（142vip.cn） */
  Vip = 'vip',
  /** 408 考试站点（408.142vip.cn） */
  Exam408 = 'exam408',
  /** 工作编程站点（code.142vip.cn） */
  Code = 'code',
}

/** 专栏外链的逐项开关；未指定的项按默认开启处理，仅显式 `false` 时隐藏 */
export interface VipVuepressDockColumnsOptions {
  /** 是否显示 142vip 官网入口 */
  vip?: boolean
  /** 是否显示 408 考试站点入口 */
  exam408?: boolean
  /** 是否显示工作编程站点入口 */
  code?: boolean
}

/** 专栏外链开关：`false` 全部隐藏，`true` 或对象按项开启 */
export type VipVuepressDockColumnsBehavior = boolean | VipVuepressDockColumnsOptions

/** 右下角悬浮 Dock 配置 */
export interface VipVuepressDockOptions {
  /** 附加快捷链接，按配置顺序排列在外观切换与回到顶部按钮上方 */
  links?: VipVuepressDockLink[]
  /** 是否显示 VIP 联系作者入口（微信 / 各平台主页），默认开启 */
  contact?: boolean
  /** VIP 专栏外链开关（142vip 官网 / 408 / code），默认全部开启 */
  columns?: VipVuepressDockColumnsBehavior
  /** 是否显示外观主题切换按钮，默认开启 */
  appearance?: boolean
  /** 是否显示回到顶部按钮，默认开启 */
  backToTop?: boolean
  /** 回到顶部按钮出现所需的滚动距离（px），默认 320 */
  backToTopThreshold?: number
}

/** Dock 行为参数：`false` 关闭，`true` 或对象开启（按默认值补全） */
export type VipVuepressDockBehaviorOptions = boolean | VipVuepressDockOptions

/**
 * Dock 预设条目的内置图形。
 *
 * 功能入口统一使用 Iconify（Remix Icon）图标，经全局 `VPIcon` 渲染；
 * 平台入口使用品牌 SVG 图形（微信公众平台 Logo 与各技术社区品牌），
 * 由 `theme-components/dock-graphics.ts` 统一映射，不依赖外链资源，离线构建同样完整。
 */
export enum VipVuepressDockGraphic {
  /** 微信公众号（微信公众平台 Logo：绿色三个月牙环抱，中心负形对话气泡） */
  Wechat = 'wechat',
  /** 邮箱（信封） */
  Mail = 'mail',
  /** 142vip 官网（Logo 加载失败时显示指南针） */
  Vip = 'vip',
  /** 408 考试站点（Logo 加载失败时显示书本） */
  Exam408 = 'exam408',
  /** 工作编程站点（Logo 加载失败时显示代码图标） */
  Code = 'code',
  /** GitHub 品牌图 */
  GitHub = 'github',
  /** Gitee 品牌图 */
  Gitee = 'gitee',
  /** 掘金品牌图 */
  Juejin = 'juejin',
  /** 哔哩哔哩品牌图 */
  Bilibili = 'bilibili',
  /** CSDN 品牌图 */
  Csdn = 'csdn',
}

/** Dock 预设条目（联系作者 / 专栏外链共用）：无 `link` 时仅展示信息 */
export interface VipVuepressDockPresetItem {
  /** 条目主文案 */
  text: string
  /** 条目副文案（域名、账号或说明） */
  description?: string
  /** 跳转地址；缺省时渲染为不可点击的信息行 */
  link?: string
  /** 内置图形（Element Plus 图标或平台品牌图） */
  graphic: VipVuepressDockGraphic
}

/** 回到顶部按钮默认出现阈值（px） */
const DEFAULT_BACK_TO_TOP_THRESHOLD = 320

/** 专栏外链默认启用顺序：142vip 官网 → 408 考试 → 工作编程 */
const DEFAULT_DOCK_COLUMNS: readonly VipVuepressDockColumn[] = [
  VipVuepressDockColumn.Vip,
  VipVuepressDockColumn.Exam408,
  VipVuepressDockColumn.Code,
]

/** 专栏外链预设文案与图形，链接统一取自 `@142vip/open-source` */
const DOCK_COLUMN_PRESETS: Record<VipVuepressDockColumn, VipVuepressDockPresetItem> = {
  [VipVuepressDockColumn.Vip]: {
    text: '142vip 官网',
    description: '142vip.cn',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP,
    graphic: VipVuepressDockGraphic.Vip,
  },
  [VipVuepressDockColumn.Exam408]: {
    text: '408 考试',
    description: '408.142vip.cn',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_408,
    graphic: VipVuepressDockGraphic.Exam408,
  },
  [VipVuepressDockColumn.Code]: {
    text: 'JSC 工作编程',
    description: 'code.142vip.cn',
    link: OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_JSC,
    graphic: VipVuepressDockGraphic.Code,
  },
}

/** 从「微信公众号：储凡」这类展示名中提取作者昵称，避免信息行文案重复 */
function resolveDockAuthorName(): string {
  const parts = OPEN_SOURCE_ADDRESS.AUTHOR_NAME.split(/[：:]/)
  const name = parts[parts.length - 1]?.trim() ?? ''
  return name === '' ? OPEN_SOURCE_ADDRESS.AUTHOR_NAME : name
}

/** 联系作者预设：微信公众号与邮箱由二维码区块承接（见 `@142vip/vue/constants` 的 `VIP_CONTACT_QR_ITEMS`），其余为各技术社区主页 */
export const VIP_DOCK_CONTACT_ITEMS: readonly VipVuepressDockPresetItem[] = [
  {
    text: '微信公众号',
    description: resolveDockAuthorName(),
    graphic: VipVuepressDockGraphic.Wechat,
  },
  {
    text: '邮箱',
    description: OPEN_SOURCE_ADDRESS.AUTHOR_EMAIL,
    link: `mailto:${OPEN_SOURCE_ADDRESS.AUTHOR_EMAIL}`,
    graphic: VipVuepressDockGraphic.Mail,
  },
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

/** 按启用列表返回专栏外链条目，保持官网 → 408 → code 的固定顺序 */
export function getVipDockColumnItems(columns: readonly VipVuepressDockColumn[]): VipVuepressDockPresetItem[] {
  return DEFAULT_DOCK_COLUMNS
    .filter(column => columns.includes(column))
    .map(column => DOCK_COLUMN_PRESETS[column])
}

/** 归一化后的 Dock 配置，所有字段均为必填 */
export interface ResolvedVipDockOptions {
  links: VipVuepressDockLink[]
  contact: boolean
  columns: VipVuepressDockColumn[]
  appearance: boolean
  backToTop: boolean
  backToTopThreshold: number
}

/** Dock 默认配置 */
export const VIP_DOCK_DEFAULTS: ResolvedVipDockOptions = {
  links: [],
  contact: true,
  columns: [...DEFAULT_DOCK_COLUMNS],
  appearance: true,
  backToTop: true,
  backToTopThreshold: DEFAULT_BACK_TO_TOP_THRESHOLD,
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** 过滤掉缺少文案或链接的无效项，并去掉多余空值 */
function normalizeDockLinks(links: unknown): VipVuepressDockLink[] {
  if (!Array.isArray(links)) {
    return []
  }
  const result: VipVuepressDockLink[] = []
  for (const item of links) {
    if (!isRecord(item)) {
      continue
    }
    const { text, link, icon, target, rel } = item
    if (typeof text !== 'string' || text.trim() === '' || typeof link !== 'string' || link.trim() === '') {
      continue
    }
    result.push({
      text: text.trim(),
      link: link.trim(),
      ...(typeof icon === 'string' && icon.trim() !== '' ? { icon: icon.trim() } : {}),
      ...(typeof target === 'string' && target !== '' ? { target } : {}),
      ...(typeof rel === 'string' && rel !== '' ? { rel } : {}),
    })
  }
  return result
}

/** 解析专栏外链开关：`false` 全隐藏，对象按项启用（未指定项默认开启） */
function resolveDockColumns(columns: VipVuepressDockColumnsBehavior | undefined): VipVuepressDockColumn[] {
  if (columns === false) {
    return []
  }
  if (columns == null || columns === true) {
    return [...DEFAULT_DOCK_COLUMNS]
  }
  const result: VipVuepressDockColumn[] = []
  if (columns.vip !== false) {
    result.push(VipVuepressDockColumn.Vip)
  }
  if (columns.exam408 !== false) {
    result.push(VipVuepressDockColumn.Exam408)
  }
  if (columns.code !== false) {
    result.push(VipVuepressDockColumn.Code)
  }
  return result
}

/**
 * 解析 Dock 行为参数。
 *
 * @param dock 用户传入的 `dock` 行为参数
 * @param enabledByDefault 未显式配置时是否默认开启（`enhance: false` 时为 `false`）
 * @returns 归一化配置；关闭时返回 `null`
 */
export function resolveDockOptions(
  dock: VipVuepressDockBehaviorOptions | null | undefined,
  enabledByDefault = true,
): ResolvedVipDockOptions | null {
  if (dock === false) {
    return null
  }
  if (dock === true || dock == null) {
    if (!enabledByDefault && dock == null) {
      return null
    }
    return { ...VIP_DOCK_DEFAULTS, links: [], columns: [...DEFAULT_DOCK_COLUMNS] }
  }

  const threshold = dock.backToTopThreshold
  return {
    links: normalizeDockLinks(dock.links),
    contact: dock.contact ?? true,
    columns: resolveDockColumns(dock.columns),
    appearance: dock.appearance ?? true,
    backToTop: dock.backToTop ?? true,
    backToTopThreshold: typeof threshold === 'number' && Number.isFinite(threshold) && threshold >= 0
      ? threshold
      : DEFAULT_BACK_TO_TOP_THRESHOLD,
  }
}

/**
 * 提取自定义快捷链接使用的 Iconify 图标名，供离线图标扫描合并打包。
 *
 * 主题组件动态渲染的内置图标（Dock / 移动端操作组）由 `VIP_THEME_RUNTIME_ICON_NAMES` 单独收集，
 * 这里只负责用户通过 `dock.links` 配置的 `icon`。
 */
export function collectDockIconNames(options: ResolvedVipDockOptions): string[] {
  const icons = new Set<string>()
  for (const item of options.links) {
    if (item.icon != null && item.icon.includes(':')) {
      icons.add(item.icon)
    }
  }
  return [...icons]
}
