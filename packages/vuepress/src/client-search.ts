import { defineClientConfig } from 'vuepress/client'

/** 注入样式标签的 id，避免热更新重复插入 `<style>` */
const SEARCH_STYLE_ID = 'vip-vuepress-search-style'

/**
 * 搜索框聚焦样式修复。
 *
 * `@vuepress/search-helper` 的 `.vp-search-input` 自带 `2px solid` 强调色边框，
 * theme-hope 全局 `:focus-visible { outline: 2px solid ...; outline-offset: 2px }`
 * 会再叠加一圈外描边，用户输入时呈现双层边框。这里去掉输入框的 outline，
 * 仅保留组件自身边框作为聚焦反馈。
 */
const SEARCH_STYLES = `
.vp-search-input:focus,
.vp-search-input:focus-visible {
  outline: none;
}
`

/**
 * 注入搜索框样式修复（幂等）。
 */
function injectSearchStyles(): void {
  if (typeof document === 'undefined' || document.getElementById(SEARCH_STYLE_ID) != null) {
    return
  }

  const style = document.createElement('style')
  style.id = SEARCH_STYLE_ID
  style.textContent = SEARCH_STYLES
  document.head.appendChild(style)
}

export default defineClientConfig({
  enhance() {
    injectSearchStyles()
  },
})
