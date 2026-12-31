import { nextTick, ref, useId, watch } from 'vue'

// 两个包可能使用不同的小版本，只读 DOM 元素，不依赖 Vue 内部的 Ref 标记。
interface MenuElement {
  readonly value: HTMLElement | null
}

const GUTTER = 12

/** 同级只展开一个分支。路径由各级索引组成，标题重复也能分别操作。 */
export function useNavMenu(trigger: MenuElement, panel: MenuElement) {
  const open = ref(false)
  const expanded = ref('')
  const panelId = `vip-nav-${useId()}`

  function closeOutside(event: Event): void {
    const path = event.composedPath()
    if (trigger.value && panel.value && !path.includes(trigger.value) && !path.includes(panel.value))
      open.value = false
  }

  function select(event: MouseEvent): void {
    if (event.target instanceof Element && event.target.closest('a'))
      open.value = false
  }

  // 短屏或触屏上改为原地展开。让根面板滚动，避免父级 overflow 裁掉子菜单。
  function place(): void {
    const el = panel.value
    const button = trigger.value
    if (!el || !button?.offsetWidth) {
      open.value = false
      return
    }
    el.classList.remove('is-inline')
    const anchor = button.getBoundingClientRect()
    const width = document.documentElement.clientWidth
    const minTop = anchor.bottom + GUTTER
    const maxHeight = window.innerHeight - minTop - GUTTER
    const align = () => {
      const end = width - el.offsetWidth - GUTTER
      el.style.left = `${Math.max(GUTTER, Math.min(anchor.left, end)) - anchor.left}px`
    }
    align()
    let inline = window.matchMedia('(hover: none), (max-height: 32rem)').matches || el.offsetHeight > maxHeight
    let opensLeft: boolean | undefined
    const submenus = el.querySelectorAll<HTMLElement>('.vip-submenu:not([hidden])')
    for (const child of Array.from(submenus)) {
      const row = child.parentElement
      if (!row || inline)
        break
      const bounds = row.getBoundingClientRect()
      const space = child.offsetWidth + GUTTER * 2
      // 更深一层如果调头会遮住祖先菜单，此时整棵分组改为内联。
      opensLeft ??= bounds.right + space > width
      if ((opensLeft ? bounds.left : width - bounds.right) < space || child.offsetHeight > maxHeight) {
        inline = true
        break
      }
      child.classList.toggle('opens-left', opensLeft)
      const top = Math.min(bounds.top - 6, window.innerHeight - child.offsetHeight - GUTTER)
      child.style.top = `${Math.max(minTop, top) - bounds.top}px`
    }
    if (inline) {
      el.classList.add('is-inline')
      align()
    }
  }

  function isExpanded(path: string): boolean {
    return expanded.value === path || expanded.value.startsWith(`${path}-`)
  }

  function toggleBranch(path: string): void {
    expanded.value = isExpanded(path) ? path.split('-').slice(0, -1).join('-') : path
  }

  function focusFirst(root: HTMLElement | null): void {
    root?.querySelector<HTMLElement>('a, button')?.focus()
  }

  async function firstLink(event: KeyboardEvent): Promise<void> {
    if (event.key !== 'ArrowDown')
      return
    event.preventDefault()
    open.value = true
    await nextTick()
    focusFirst(panel.value)
  }

  // 保留原生 Tab 顺序。方向键仅在当前层移动，Esc 优先返回父级。
  async function navigate(event: KeyboardEvent): Promise<void> {
    const el = panel.value
    const target = event.target
    if (!el || !(target instanceof HTMLElement) || target.matches('input, textarea, select'))
      return
    if (target !== trigger.value && !el.contains(target) && event.key !== 'Escape')
      return
    const current = target.closest<HTMLElement>('.vip-submenu, .vip-menu-panel')
    if (event.key === 'Escape' || (event.key === 'ArrowLeft' && current && current !== el)) {
      const parent = el.querySelector<HTMLButtonElement>(`[aria-controls="sub-${panelId}-${expanded.value}"]`)
      if (parent) {
        parent.click()
        parent.focus()
      }
      else {
        open.value = false
        trigger.value?.focus()
      }
    }
    else if (current && event.key === 'ArrowRight' && target.matches('.vip-branch-toggle')) {
      if (target.getAttribute('aria-expanded') !== 'true')
        target.click()
      await nextTick()
      focusFirst(target.parentElement?.querySelector<HTMLElement>(':scope > .vip-submenu') ?? null)
    }
    else if (current && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      const entries = Array.from(current.querySelectorAll<HTMLElement>('a, button')).filter(item =>
        item.closest('.vip-submenu, .vip-menu-panel') === current && !item.matches(':disabled'))
      if (!entries.length)
        return
      const index = entries.indexOf(target) + (event.key === 'ArrowDown' ? 1 : -1)
      entries.at(index % entries.length)?.focus()
    }
    else {
      return
    }
    event.preventDefault()
  }

  watch(expanded, () => {
    if (open.value)
      place()
  }, { flush: 'post' })
  watch(open, (visible, _, cleanup) => {
    if (!visible) {
      expanded.value = ''
      return
    }
    place()
    document.addEventListener('pointerdown', closeOutside, true)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', navigate)
    window.addEventListener('resize', place)
    cleanup(() => {
      document.removeEventListener('pointerdown', closeOutside, true)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', navigate)
      window.removeEventListener('resize', place)
    })
  }, { flush: 'post' })

  return { open, panelId, firstLink, select, isExpanded, toggleBranch }
}
