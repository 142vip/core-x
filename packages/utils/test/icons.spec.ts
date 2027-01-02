import { describe, expect, it } from '@jest/globals'
import { iconDataUrl, iconSvg, navLabel, VipIcons } from '../src/icons'

describe('VipIcons', () => {
  it('支持 Lucide 名称、Iconify 前缀和旧名', () => {
    const svg = VipIcons.svg('house')
    expect(svg).toContain('aria-hidden="true"')
    expect(svg).toContain('stroke="currentColor"')
    expect(iconSvg('lucide:house')).toBe(svg)
    expect(iconSvg('alert-circle')).toBe(iconSvg('circle-exclamation-point'))
  })

  it('使用单个图标的画布尺寸，未指定时沿用图标集的默认值', () => {
    expect(iconSvg('search-large')).toContain('viewBox="0 0 32 32"')
    expect(iconSvg('house')).toContain('viewBox="0 0 24 24"')
  })

  it.each(['', 'unknown-icon-name', '__proto__', 'constructor', 'ri:house'])('构建时拒绝无效名称 %s', (name) => {
    expect(() => VipIcons.svg(name)).toThrow('找不到 Lucide 图标')
  })

  it('图片地址和导航标签只使用请求的 SVG，标题不解释为 HTML', () => {
    const svg = iconSvg('book-open')
    expect(iconDataUrl('book-open')).toBe(`data:image/svg+xml,${encodeURIComponent(svg)}`)
    expect(navLabel('book-open', 'A & <B>')).toBe(`<span class="vip-nav-label">${svg}A &amp; &lt;B&gt;</span>`)
  })
})
