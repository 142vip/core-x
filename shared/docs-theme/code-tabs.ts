/** 在框架切换选中项之前记录位置。只增强指示线，不接管选择、焦点和滚动。 */
export function setupCodeTabs(app: { onUnmount: (cleanup: () => void) => void }): void {
  if (typeof window === 'undefined')
    return
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')

  function clearOrigin(event: AnimationEvent): void {
    if (event.animationName === 'vip-tab-slide' && event.target instanceof HTMLElement)
      event.target.style.removeProperty('--vip-tab-from')
  }

  function prepare(event: MouseEvent): void {
    if (!motion.matches || !(event.target instanceof Element))
      return
    const tab = event.target.closest<HTMLElement>('.vp-code-group > .tabs label, .vp-code-tabs-nav .vp-code-tab-nav')
    const active = tab?.parentElement?.querySelector<HTMLElement>('input:checked + label, .vp-code-tab-nav.active')
    if (!tab || !active || tab === active)
      return

    // 连续点击时从指示线当前所在位置继续，避免跳回上个标签的中心。
    const line = getComputedStyle(active, '::after')
    const matrix = new DOMMatrixReadOnly(line.transform === 'none' ? undefined : line.transform)
    const from = active.getBoundingClientRect()
    const to = tab.getBoundingClientRect()
    const width = to.width - 2 * Number.parseFloat(getComputedStyle(tab).paddingLeft)
    const distance = from.left - to.left + (from.width - to.width) / 2 + matrix.e
    const scale = Number.parseFloat(line.width) * matrix.a / width
    if (width > 0 && Number.isFinite(scale)) {
      tab.style.setProperty('--vip-tab-from', `translateX(${distance}px) scaleX(${scale})`)
      tab.addEventListener('animationend', clearOrigin, { once: true })
    }
  }

  document.addEventListener('click', prepare, true)
  app.onUnmount(() => document.removeEventListener('click', prepare, true))
}
