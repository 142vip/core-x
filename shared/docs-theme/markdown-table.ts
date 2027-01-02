import MarkdownIt from 'markdown-it'

// 说明只需要行内排版，不解析原始 HTML 和图片，链接沿用 markdown-it 的协议检查。
const inline = new MarkdownIt('zero').enable(['escape', 'backticks', 'emphasis', 'strikethrough', 'link', 'entity'])

export function renderVipInlineMarkdown(text: string, allowLinks = true): string {
  if (allowLinks)
    return inline.renderInline(text)

  // 整张卡片已经是链接时，只保留链接文字，避免嵌套锚点。
  const tokens = inline.parseInline(text, {})[0]?.children ?? []
  const content = tokens.filter(token => token.type !== 'link_open' && token.type !== 'link_close')
  return inline.renderer.renderInline(content, inline.options, {})
}

enum TableSize {
  Small = 'small',
  Default = 'default',
  Large = 'large',
}

enum TableAlign {
  Left = 'left',
  Center = 'center',
  Right = 'right',
}

/** 项目目录与正文共用外观。项目目录在窄屏重排，不使用固定列。 */
export interface VipTableAppearance {
  border?: boolean
  stripe?: boolean
  /** 兼容已有配置。显式指定 size 时优先使用 size。 */
  compact?: boolean
  size?: `${TableSize}`
  /** 仅控制表头底色，不移除列标题。 */
  header?: boolean
  hover?: boolean
}

export interface VipTableOptions extends VipTableAppearance {
  /** 只影响未指定对齐方式的列。 */
  align?: `${TableAlign}`
  stickyHeader?: boolean
  fixedFirst?: boolean
  nowrap?: boolean
}

export interface VipTableColumn {
  key: string
  label: string
  align?: VipTableOptions['align']
  /** 最小列宽（像素），内容较多时由表格内部滚动。 */
  minWidth?: number
  sortable?: boolean
  /** 仅解析字符串单元格；默认按纯文本显示。 */
  markdown?: boolean
}

export type VipTableRow = Record<string, string | number | boolean | null | undefined>

/** 只匹配表格声明的字段，忽略未展示的标识和链接。 */
export function filterTableRows<T>(rows: readonly T[], keys: readonly (keyof T)[], query: string): readonly T[] {
  const keyword = query.trim().toLowerCase()
  if (!keyword)
    return rows

  return rows.filter(row => keys.some(key => String(row[key] ?? '').toLowerCase().includes(keyword)))
}

const switches = [
  ['border', 'border'],
  ['stripe', 'stripe'],
  ['size', 'size'],
  ['header', 'header'],
  ['hover', 'hover'],
  ['stickyHeader', 'sticky-header'],
  ['fixedFirst', 'fixed-first'],
  ['nowrap', 'nowrap'],
] as const

/** 站点、单表注释和组件走同一份白名单。绝不把注释里的任意字符串拼入 HTML。 */
export function tableAttributes(options: VipTableOptions = {}, comment = ''): string {
  const overrides = comment.trim().match(/^<!--\s*vip-table((?:\s+[\w=-]+)+)\s*-->$/u)?.[1].trim().split(/\s+/u) ?? []
  const flags: string[] = []

  for (const [key, flag] of switches) {
    if (key === 'size') {
      // 单表优先于全站，同一层 size 优先于 compact。小号继续输出旧标记。
      const local = Object.values(TableSize).find(value => overrides.includes(`size=${value}`))
      const legacy = overrides.includes('no-compact') ? TableSize.Default : overrides.includes('compact') ? TableSize.Small : undefined
      const size = local ?? legacy ?? options.size ?? (options.compact ? TableSize.Small : TableSize.Default)
      if (size === TableSize.Small)
        flags.push('compact')
      else if (size === TableSize.Large)
        flags.push('large')
      continue
    }

    const initial = key === 'hover'
    const enabled = !overrides.includes(`no-${flag}`) && (overrides.includes(flag) || (options[key] ?? initial))
    if (enabled !== initial)
      flags.push(enabled ? flag : `no-${flag}`)
  }

  const choices = Object.values(TableAlign)
  const align = choices.find(value => overrides.includes(`align=${value}`)) ?? choices.find(value => value === options.align)
  if (align)
    flags.push(`align-${align}`)
  return flags.join(' ')
}
