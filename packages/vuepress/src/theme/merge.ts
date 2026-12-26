import type { ThemeOptions } from 'vuepress-theme-hope'

type PlainRecord = Record<string, unknown>

/** 包内默认项与用户配置的合并方式 */
export type VipVuepressThemeMergeMode = 'deep' | 'shallow'

function isPlainRecord(value: unknown): value is PlainRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * 合并主题配置：用户值优先。
 *
 * - `deep`（默认）：普通对象递归合并；数组、基本值以及 `false` 直接整体替换
 * - `shallow`：仅顶层覆盖，与旧版浅合并行为一致
 */
export function mergeThemeOptions(
  base: ThemeOptions,
  override: ThemeOptions,
  mode: VipVuepressThemeMergeMode = 'deep',
): ThemeOptions {
  if (mode === 'shallow') {
    return { ...base, ...override }
  }

  const merged = mergePlainRecords(
    base as PlainRecord,
    override as PlainRecord,
  ) as ThemeOptions

  // `highlighter` 是按 `type` 区分的联合类型，用户显式配置时整体替换，
  // 避免默认 Shiki 的 `langs` 等字段混入 PrismJS 配置。
  // 上游若调整该选项结构，需同步检查此处。
  if (override.markdown?.highlighter !== undefined && merged.markdown != null) {
    merged.markdown.highlighter = override.markdown.highlighter
  }

  return merged
}

function mergePlainRecords(base: PlainRecord, override: PlainRecord): PlainRecord {
  const merged: PlainRecord = { ...base }

  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) {
      continue
    }
    const baseValue = merged[key]
    merged[key] = isPlainRecord(baseValue) && isPlainRecord(value)
      ? mergePlainRecords(baseValue, value)
      : value
  }

  return merged
}
