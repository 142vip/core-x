import type { VNode } from 'vue'
import { h, resolveComponent } from 'vue'

/**
 * 统一的图标渲染入口。
 *
 * 包内所有动态图标（导航、侧栏、Dock、移动端操作组）都通过全局 `VPIcon`（Iconify）
 * 渲染，保证图标风格、尺寸与离线扫描策略一致；不要再手写 Element Plus path 或独立 SVG。
 */

export interface VipIconRenderOptions {
  /** 附加到图标根节点的 class，便于局部样式控制动效与尺寸 */
  class?: string
  /** 尺寸模式，默认 `both`（宽高同时取 1em），与上游图标默认表现一致 */
  sizing?: 'height' | 'both'
}

/** 渲染图标；未配置图标时返回 `null`，避免产生空白占位 */
export function renderVipIcon(icon: string | undefined, options: VipIconRenderOptions = {}): VNode | null {
  if (icon == null || icon === '') {
    return null
  }
  const { class: className, sizing = 'both' } = options
  return h(resolveComponent('VPIcon'), {
    icon,
    sizing,
    ...(className != null ? { class: className } : {}),
  })
}
