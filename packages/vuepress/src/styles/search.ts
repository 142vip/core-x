/** 顶栏入口和 SlimSearch 的建议、分组；弹窗外观与本地搜索共用 search.css。 */
export const VIP_SEARCH_STYLES = `
/* 搜索按钮沿用插件的 aria-label 和快捷键。只改变图标颜色，触屏点击后也不残留圆底。 */
#navbar .vp-search-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  box-sizing: border-box;
  width: 2.25rem;
  height: 2.25rem;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: var(--vip-menu-text);
  -webkit-tap-highlight-color: transparent;
  transition: color var(--vip-motion-normal) var(--vip-motion-ease);
}

#navbar .vp-search-button:hover {
  color: var(--vp-c-text);
}

#navbar .vp-search-button:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: -2px;
}

#navbar .vp-search-button .search-icon {
  width: 1.5rem;
  height: 1.5rem;
  margin: 0;
  color: inherit;
}

#navbar .vp-search-placeholder,
#navbar .vp-search-key-hints {
  display: none;
}

@media (pointer: coarse), (max-width: 719px) {
  #navbar .vp-search-button {
    width: 2.75rem;
    height: 2.75rem;
  }
}

body .vp-search-box form {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
  flex-wrap: wrap;
  row-gap: 0;
  padding-block: 0.625rem;
}

body .vp-search-box label {
  position: static;
  display: flex;
}

body .vp-search-clear-button {
  display: inline-flex;
}

body .vp-search-clear-button svg {
  width: 1rem;
  height: 1rem;
}

/* 补全建议留在表单内，不盖住第一条搜索结果。取消按钮始终和输入框对齐。 */
body .vp-search-box:has(.vp-search-suggestions) .vp-search-close-button {
  align-self: flex-start;
  margin-top: 0.625rem;
}

body .vp-search-suggestions {
  position: static;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem;
  flex-basis: 100%;
  min-width: 0;
  max-height: min(22dvh, 7rem);
  margin: 0;
  padding-top: 0.25rem;
  border-radius: 0;
  box-shadow: none;
  overscroll-behavior: contain;
}

html body .vp-search-box .vp-search-suggestion {
  display: flex;
  align-items: center;
  min-width: 0;
  padding: 0.375rem 0.625rem;
  font-size: 0.875rem;
}

body .vp-search-suggestion .vp-search-auto-complete {
  display: inline-flex;
  visibility: hidden;
  flex: none;
  order: 2;
  margin-inline: 0.5rem 0;
  padding: 0;
  border: 0;
  box-shadow: none;
  color: var(--vip-muted);
}

body .vp-search-suggestion.active .vp-search-auto-complete {
  visibility: visible;
}

@media (hover: none) {
  body .vp-search-box .vp-search-suggestion .vp-search-auto-complete {
    display: none;
  }
}

/* 标题吸顶时保持不透明，正文片段不再逐条加底色。 */
body .vp-search-record-title {
  top: -0.5rem;
  margin: 0;
  padding: 0.625rem 0.75rem 0.375rem;
  background: var(--vp-c-bg);
  color: var(--vip-muted);
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.5;
  text-indent: 0;
}

body .vp-search-record + .vp-search-record {
  margin-top: 0.375rem;
  border-top: 1px solid var(--vp-c-divider);
}

body .vp-search-record-matches > a {
  gap: 0.5rem;
  color: inherit;
  text-decoration: none;
}

body .vp-search-record-matches .vp-search-record-type {
  flex: none;
  margin: 0;
  padding: 0;
}

body .vp-search-record-matches :is(.vp-search-record-type, .vp-search-remove-icon, strong),
body .vp-search-record-matches:is(:hover, .active) :is(.vp-search-record-type, .vp-search-remove-icon, strong) {
  color: var(--vip-link);
}

body .vp-search-record-content {
  min-width: 0;
  line-height: 1.6;
  font-size: 0.875rem;
}

/* 无类型图标的是正文片段；标题和标签保持更高的对比度。 */
body .vp-search-record-matches:not(.active) a > .vp-search-record-content:only-child {
  color: var(--vip-muted);
}

body .vp-search-record-content-header {
  margin-bottom: 0.125rem;
  border: 0;
  color: var(--vip-muted);
}
`
