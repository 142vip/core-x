import type { VipMermaidTheme } from '#mermaid-engine'

export type { VipMermaidTheme } from '#mermaid-engine'
export { createVipMermaidConfig, renderVipMermaidSvg } from '#mermaid-engine'

/** 站点级配置：选一个主题即可，自动适配亮/暗 */
export interface VipMermaidOptions {
  /** 默认跟随站点配色；深色模式优先保证图表对比度 */
  theme?: VipMermaidTheme
}

export const VIP_MERMAID_THEMES = [
  'default',
  'dark',
  'forest',
  'neutral',
  'base',
] as const satisfies readonly VipMermaidTheme[]

const THEME_SET = new Set<string>(VIP_MERMAID_THEMES)

let siteTheme: VipMermaidTheme = 'default'

/** 独立调用 Markdown 插件时的默认主题；站点配置使用各自的闭包。 */
export function configureVipMermaid(options: VipMermaidOptions = {}): void {
  siteTheme = options.theme != null && isVipMermaidTheme(options.theme)
    ? options.theme
    : 'default'
}

export function getVipMermaidOptions(): VipMermaidOptions {
  return { theme: siteTheme }
}

export function isVipMermaidTheme(value: string): value is VipMermaidTheme {
  return THEME_SET.has(value)
}

/**
 * 解析本次确定图表配色，具体的渲染参数由共享引擎生成
 *
 * 流程：
 * 1. 暗黑 → 固定 `dark`（所有主题都兼容暗黑展示）
 * 2. 亮色 → fence 指定 > 站点 theme > default；若选了 dark 则回退 default
 */
export function resolveVipMermaidTheme(
  isDark: boolean,
  fenceTheme?: string | null,
): VipMermaidTheme {
  if (isDark) {
    return 'dark'
  }

  if (fenceTheme != null && isVipMermaidTheme(fenceTheme) && fenceTheme !== 'dark') {
    return fenceTheme
  }

  return siteTheme === 'dark' ? 'default' : siteTheme
}

/** 解析 ```mermaid theme=forest */
export function parseVipMermaidFenceInfo(info: string): {
  isMermaid: boolean
  theme?: VipMermaidTheme
} {
  const parts = info.trim().split(/\s+/).filter(Boolean)
  const lang = parts[0]
  if (lang !== 'mermaid' && lang !== 'mmd') {
    return { isMermaid: false }
  }

  for (const part of parts.slice(1)) {
    const matched = part.match(/^theme=(.+)$/)
    const name = matched?.[1] ?? part
    if (name != null && isVipMermaidTheme(name)) {
      return { isMermaid: true, theme: name }
    }
  }

  return { isMermaid: true }
}
