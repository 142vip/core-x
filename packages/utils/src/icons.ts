import { icons } from '@iconify-json/lucide'

/**
 * 在站点配置或数据加载器中生成 SVG。图标库只从独立入口加载，
 * 页面接收生成的字符串，无需在浏览器里解析整套 Lucide 数据。
 */
export function iconSvg(name: string): string {
  const key = name.replace(/^lucide:/, '')
  const icon = icons.icons[icons.aliases?.[key]?.parent ?? key]
  if (!icon?.body)
    throw new Error(`找不到 Lucide 图标：${name}`)

  // 个别图标（如 search-large）使用独立画布，不能套用图标集的默认尺寸。
  const width = icon.width ?? icons.width ?? 24
  const height = icon.height ?? icons.height ?? 24
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" aria-hidden="true">${icon.body}</svg>`
}

/** 用于图片地址或项目表的 icon 字段。 */
export function iconDataUrl(name: string): string {
  return `data:image/svg+xml,${encodeURIComponent(iconSvg(name))}`
}

/** 只信任图标库的 SVG，标题按纯文本处理。 */
export function navLabel(icon: string, title: string): string {
  const text = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  return `<span class="vip-nav-label">${iconSvg(icon)}${text}</span>`
}

export const VipIcons = {
  svg: iconSvg,
  dataUrl: iconDataUrl,
  navLabel,
}
