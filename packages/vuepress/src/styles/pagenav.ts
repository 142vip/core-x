/**
 * 上一页 / 下一页（PageNav）增强样式：双列卡片、方向箭头与统一交互动效。
 *
 * 视觉约定：
 * - 上一页靠左、下一页靠右，等宽双列卡片，仅剩一项时占满整行
 * - 卡片悬停轻微上浮并切换主题色描边，箭头随方向滑动；按下时回收
 * - 颜色、圆角、阴影全部复用主题 CSS 变量与 motion token
 *
 * 依赖的上游结构（升级 theme-hope 时需核对）：
 * `.vp-page-nav`、`.auto-link.prev`、`.auto-link.next`、`.hint`、`.link`、
 * `.arrow.start`、`.arrow.end`。
 */
export const VIP_PAGENAV_STYLES = `
/* ---------- 容器：双列网格 ---------- */
html .vp-page-nav {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.875rem;

  max-width: var(--content-width);
  min-height: 0;
  margin-top: 0;
  margin-inline: auto;
  padding: 1.25rem 2rem 0.5rem;
  border-top: 1px solid var(--vp-c-divider);
}

/* ---------- 卡片 ---------- */
html .vp-page-nav .auto-link {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.3125rem;

  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: 0.875rem 1rem;

  border: 1px solid var(--vp-c-border);
  border-radius: 0.75rem;

  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text);
  text-decoration: none;

  transition:
    border-color var(--vip-motion-fast) var(--vip-motion-ease),
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    box-shadow var(--vip-motion-normal) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vp-page-nav .auto-link.prev {
  grid-column: 1;
  align-items: flex-start;
  text-align: start;
}

html .vp-page-nav .auto-link.next {
  grid-column: 2;
  align-items: flex-end;
  text-align: end;
}

/* 只有一项时占满整行，并统一靠左排列，避免大块留白 */
html .vp-page-nav .auto-link:only-child {
  grid-column: 1 / -1;
}

html .vp-page-nav .auto-link.next:only-child {
  align-items: flex-start;
  text-align: start;
}

html .vp-page-nav .auto-link:hover {
  border-color: var(--vp-c-accent-bg);
  background: var(--vp-c-bg);
  box-shadow: 0 14px 30px -22px rgb(15 23 42 / 40%);
  transform: translateY(-2px);
}

html[data-theme="dark"] .vp-page-nav .auto-link:hover {
  box-shadow: 0 14px 30px -22px rgb(0 0 0 / 70%);
}

html .vp-page-nav .auto-link:active {
  transform: translateY(0) scale(0.99);
}

html .vp-page-nav .auto-link:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 2px;
}

/* ---------- 文案层级 ---------- */
html .vp-page-nav .auto-link .hint {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;

  color: var(--vp-c-text-mute);

  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: 0.02em;

  transition: color var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vp-page-nav .auto-link .link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;

  max-width: 100%;

  color: var(--vp-c-text);

  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.45;
  overflow-wrap: anywhere;

  transition: color var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vp-page-nav .auto-link .link .vp-icon {
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  margin: 0;

  color: currentColor;
  font-size: 1.125rem;
  opacity: 0.75;
}

html .vp-page-nav .auto-link:hover .hint,
html .vp-page-nav .auto-link:hover .link {
  color: var(--vp-c-accent);
}

/* ---------- 方向箭头：统一替换为线条 chevron ---------- */
html .vp-page-nav .auto-link .arrow {
  flex: none;

  width: 0.875rem;
  height: 0.875rem;

  background-color: currentColor;
  background-image: none;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 6 6 6-6 6'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 6 6 6-6 6'/%3E%3C/svg%3E") center / contain no-repeat;

  transition: transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vp-page-nav .auto-link .arrow.start {
  transform: rotate(180deg);
}

html .vp-page-nav .auto-link .arrow.end {
  transform: rotate(0deg);
}

html .vp-page-nav .auto-link.prev:hover .arrow.start {
  transform: rotate(180deg) translateX(0.1875rem);
}

html .vp-page-nav .auto-link.next:hover .arrow.end {
  transform: translateX(0.1875rem);
}

/* ---------- 响应式 ---------- */
@media (max-width: 959.98px) {
  html .vp-page-nav {
    padding-inline: 1rem;
  }
}

@media (max-width: 419.98px) {
  html .vp-page-nav {
    gap: 0.625rem;
    padding-inline: 1rem;
  }

  html .vp-page-nav .auto-link {
    padding: 0.75rem;
    border-radius: 0.625rem;
  }

  html .vp-page-nav .auto-link .link {
    font-size: 0.875rem;
  }
}
`
