/**
 * 搜索框样式与交互增强：导航栏触发按钮、命令面板、输入框、建议列表与结果列表。
 *
 * 依赖 `@vuepress/search-helper` 的类名（升级插件时需核对）：
 * `.vp-search-button`、`.vp-search-placeholder`、`.vp-search-key-hints`、
 * `.vp-search-modal-wrapper`、`.vp-search-mask`、`.vp-search-modal`、`.vp-search-box`、
 * `.vp-search-input`、`.vp-search-clear-button`、`.vp-search-close-button`、
 * `.vp-search-suggestions`、`.vp-search-suggestion`、`.vp-search-auto-complete`、
 * `.vp-search-result-wrapper`、`.vp-search-record-title`、`.vp-search-record-matches`、
 * `.vp-search-record-matches mark`、`.vp-search-hints`、`.vp-search-hint`。
 */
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

/* ---------- 搜索弹窗 ---------- */
@keyframes vip-search-fade-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes vip-search-pop-in {
  from {
    opacity: 0;
    transform: translateY(-0.5rem) scale(0.97);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

body .vp-search-mask {
  background: rgb(0 0 0 / 18%);
  animation: vip-search-fade-in var(--vip-motion-normal) var(--vip-motion-ease);
}

[data-theme="dark"] body .vp-search-mask {
  background: rgb(0 0 0 / 46%);
}

body .vp-search-modal {
  overflow: hidden;

  width: calc(100% - 2rem);
  max-width: 44em;

  border: 1px solid var(--vp-c-divider);
  border-radius: 1rem;

  background: var(--vp-c-bg-elv);
  box-shadow:
    0 24px 64px -16px rgb(0 0 0 / 28%),
    0 8px 20px -10px rgb(0 0 0 / 14%);

  animation: vip-search-pop-in var(--vip-motion-normal) var(--vip-motion-ease);
}

body .vp-search-box {
  align-items: center;
  margin: 0;
  padding: 0.75rem 0.875rem;
  border-bottom: 1px solid var(--vp-c-divider);
  background: transparent;
}

body .vp-search-box form {
  align-items: center;
  display: flex;
  flex: 1;
  gap: 0.5rem;
  position: relative;
}

body .vp-search-box label {
  position: absolute;
  inset-inline-start: 0.75rem;
  top: 50%;

  display: inline-flex;

  color: var(--vp-c-text-mute);
  pointer-events: none;
  transform: translateY(-50%);
}

body .vp-search-box label .search-icon {
  width: 1.25rem;
  height: 1.25rem;
}

body .vp-search-input {
  box-sizing: border-box;
  width: 100%;
  min-height: 2.75rem;
  margin: 0;
  padding: 0.5rem 2.5rem;

  border: 1px solid var(--vp-c-divider);
  border-radius: 0.75rem;

  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text);

  font-size: 1rem;
  line-height: 1.5;

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    border-color var(--vip-motion-fast) var(--vip-motion-ease),
    box-shadow var(--vip-motion-fast) var(--vip-motion-ease);
}

body .vp-search-input::placeholder {
  color: var(--vp-c-text-subtle);
}

body .vp-search-input:focus,
body .vp-search-input:focus-visible {
  border-color: var(--vp-c-accent-bg);
  outline: none;
  background: var(--vp-c-bg);
  box-shadow: 0 0 0 3px var(--vp-c-accent-soft);
}

body .vp-search-clear-button {
  position: absolute;
  inset-inline-end: 0.625rem;
  top: 50%;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
  border: 0;
  border-radius: 50%;

  background: transparent;
  color: var(--vp-c-text-mute);

  cursor: pointer;
  transform: translateY(-50%);

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease);
}

body .vp-search-clear-button:hover {
  background: var(--vp-c-control);
  color: var(--vp-c-text);
}

body .vp-search-clear-button svg {
  width: 1rem;
  height: 1rem;
}

body .vp-search-close-button {
  margin-inline: 0.25rem -0.25rem;
  padding: 0.375rem 0.625rem;
  border-radius: 0.5rem;
  color: var(--vp-c-text-mute);
  font-size: 0.875rem;
  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease);
}

body .vp-search-close-button:hover {
  background: var(--vp-c-control);
  color: var(--vp-c-text);
}

/* 输入建议 */
body .vp-search-suggestions {
  max-height: 40vh;
  margin: 0;
  padding: 0.25rem;
  overflow: auto;

  border: 1px solid var(--vp-c-divider);
  border-radius: 0.75rem;

  background: var(--vp-c-bg-elv);
  box-shadow: 0 16px 36px -14px rgb(0 0 0 / 26%);
}

body .vp-search-suggestion {
  display: flex;
  align-items: center;
  justify-content: space-between;

  margin: 0.125rem 0;
  padding: 0.5rem 0.625rem;
  border-top: 0;
  border-radius: 0.5rem;

  color: var(--vp-c-text);

  font-size: 0.875rem;
  line-height: 1.5;

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease);
}

body .vp-search-suggestion.active,
body .vp-search-suggestion:hover {
  background: var(--vp-c-accent-soft);
  color: var(--vp-c-accent);
}

body .vp-search-auto-complete {
  display: none;
  flex: none;
  float: none;
  order: 2;

  margin: 0 0 0 0.5rem;
  padding: 0.125rem 0.375rem;

  border: 1px solid var(--vp-c-divider);
  border-radius: 0.375rem;

  background: var(--vp-c-bg);
  box-shadow: none;
  color: var(--vp-c-text-mute);

  font-family: var(--vp-font-mono);
  font-size: 0.6875rem;
  line-height: 1.2;
}

body .vp-search-suggestion.active .vp-search-auto-complete {
  display: inline-flex;
}

/* 搜索结果 */
body .vp-search-result-wrapper {
  min-height: 30vh;
  max-height: calc(72vh - 8rem);
  padding: 0 1rem 0.75rem;
}

body .vp-search-result-wrapper.loading,
body .vp-search-result-wrapper.empty {
  color: var(--vp-c-text-mute);
  font-size: 1rem;
  font-weight: 500;
}

body .vp-search-results {
  padding: 0.25rem 0;
}

body .vp-search-record-title {
  top: -2px;

  margin: 0 0 0.25rem;
  padding: 0.5rem 0.25rem 0.375rem;

  background: var(--vp-c-bg-elv);
  color: var(--vp-c-accent);

  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.6;
  letter-spacing: 0.02em;
  text-indent: 0;
}

body .vp-search-record-matches {
  margin: 0.375rem 0;
  padding: 0.5rem 0.625rem;

  border: 1px solid transparent;
  border-radius: 0.625rem;

  background: var(--vp-c-bg-soft);
  box-shadow: none;

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    border-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease);
}

body .vp-search-record-matches strong {
  color: var(--vp-c-accent);
}

/* 模糊搜索命中片段与主题色一致 */
body .vp-search-result-wrapper mark {
  padding: 0.0625em 0.25em;
  border-radius: 0.375em;

  background: var(--vp-c-accent-soft);
  color: var(--vp-c-accent);

  font-weight: 600;

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease);
}

body .vp-search-record-matches:hover,
body .vp-search-record-matches.active {
  border-color: var(--vp-c-accent-soft);
  background: var(--vp-c-accent-soft);
  color: var(--vp-c-text);
}

body .vp-search-record-matches:hover .vp-search-record-type,
body .vp-search-record-matches:hover .vp-search-remove-icon,
body .vp-search-record-matches:hover strong,
body .vp-search-record-matches.active .vp-search-record-type,
body .vp-search-record-matches.active .vp-search-remove-icon,
body .vp-search-record-matches.active strong {
  color: var(--vp-c-accent);
}

/* 选中/悬浮条目时，命中片段改为实心主题色高亮 */
body .vp-search-record-matches:hover mark,
body .vp-search-record-matches.active mark {
  background: var(--vp-c-accent-bg);
  color: var(--vp-c-accent-text);
}

body .vp-search-hints {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;

  margin-top: 0;
  padding: 0.625rem 0.875rem;

  border-top: 1px solid var(--vp-c-divider);

  background: var(--vp-c-bg-soft);
  box-shadow: none;
  color: var(--vp-c-text-mute);

  font-size: 0.75rem;
  line-height: 1;
}

body .vp-search-hint {
  gap: 0.375rem;
  margin: 0;
}

body .vp-search-hint kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 1.25rem;
  margin: 0;
  padding: 0.1875rem 0.375rem;

  border: 1px solid var(--vp-c-divider);
  border-radius: 0.375rem;

  background: var(--vp-c-bg);
  box-shadow: 0 1px 0 var(--vp-c-border);
  color: var(--vp-c-text-mute);

  font-family: var(--vp-font-mono);
  font-size: 0.6875rem;
  line-height: 1;
}

body .vp-search-hint kbd + kbd {
  margin-inline-start: -0.125rem;
}

@media (max-width: 719px) {
  body .vp-search-modal {
    width: 100%;
    max-width: none;
    height: 100%;
    border: 0;
    border-radius: 0;
    animation: vip-search-fade-in var(--vip-motion-normal) var(--vip-motion-ease);
  }

  body .vp-search-box {
    padding: 0.75rem 1rem;
  }

  /* 全屏布局下解除结果区高度上限，让结果列表铺满剩余空间 */
  body .vp-search-result-wrapper {
    min-height: 0;
    max-height: none;
    padding: 0 1rem 1rem;
  }

  /* 键盘快捷键提示触屏设备无意义，隐藏后由顶部“取消”按钮承担关闭入口 */
  body .vp-search-hints {
    display: none;
  }
}
`
