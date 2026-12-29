/**
 * 侧边栏增强样式：分组缩进、当前页标记、分组展开动效、移动端抽屉与遮罩。
 *
 * 注意：`SidebarLinks` / `SidebarGroup` 通过 `@theme-hope` 别名替换为包内组件后，
 * 上游组件携带的 `sidebar-links.scss` / `sidebar-child.scss` / `sidebar-group.scss`
 * 不会随组件加载；因此本文件必须自包含这几块基础样式。容器 `sidebar.scss` 仍由
 * 未替换的 `Sidebar` 组件加载，这里只做增量覆盖。
 *
 * 通过缩进和字重区分层级。当前页只标记叶子链接，避免父级与子级同时铺色。
 *
 * 依赖的上游类名（升级 theme-hope 时需核对）：
 * `.vp-sidebar`、`.vp-sidebar-mask`、`.theme-container.sidebar-open`、
 * `.vp-sidebar-links`、`.vp-sidebar-group`、`.vp-sidebar-header`、`.vp-sidebar-title`、
 * `.vp-sidebar-toggle`、`.vp-sidebar-link`、`.vp-arrow`、`.vp-sidebar-text`。
 */
export const VIP_SIDEBAR_STYLES = `
/* ---------- 容器：正文同色、过渡与遮罩 ---------- */
/* 桌面常驻侧栏，不占用正文与侧栏之间的整条点击区。手机抽屉有独立入口。 */
html .theme-container .toggle-sidebar-wrapper {
  display: none;
}

html .vp-sidebar {
  overscroll-behavior: contain;

  border-inline-end: 1px solid var(--vip-color-border);

  background: var(--vp-c-bg);
  box-shadow: none;

  transition:
    padding var(--vip-motion-slow) var(--vip-motion-ease),
    transform var(--vip-motion-slow) var(--vip-motion-ease),
    visibility 0s linear var(--vip-motion-slow);
}

html .vp-sidebar-mask {
  background: rgb(0 0 0 / 32%);
  animation: vip-sidebar-mask-in var(--vip-motion-normal) var(--vip-motion-ease);
}

html[data-theme="dark"] .vp-sidebar-mask {
  background: rgb(0 0 0 / 52%);
}

@keyframes vip-sidebar-mask-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

/* ---------- 列表与叶子链接 ---------- */
html .vp-sidebar .vp-sidebar-links {
  margin: 0;
  padding: 0;
  list-style: none;
}

html .vp-sidebar .vp-sidebar-links li {
  list-style: none;
}

html .vp-sidebar > .vp-sidebar-links {
  padding: 1.25rem 1.125rem;
}

html .vp-sidebar > .vp-sidebar-links > li + li:has(> .vp-sidebar-group) {
  margin-top: 0.875rem;
}

html .vp-sidebar :is(.vp-sidebar-link, .vp-sidebar-header) {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  box-sizing: border-box;
  width: 100%;
  min-height: 2.25rem;
  margin: 0;
  padding: 0.375rem 0.5rem;
  border: 0;
  border-radius: 0.625rem;
  background: transparent;
  color: var(--vip-menu-text);
  font-family: inherit;
  font-size: 0.875rem;
  line-height: 1.5;
  text-align: start;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition:
    color var(--vip-motion-fast) var(--vip-motion-ease),
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    box-shadow var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vp-sidebar .vp-sidebar-header {
  color: color-mix(in srgb, var(--vp-c-accent) 18%, var(--vp-c-text));
  font-weight: 600;
  user-select: none;
}

html .vp-sidebar .vp-sidebar-header.clickable {
  cursor: pointer;
}

html .vp-sidebar :is(.vp-sidebar-header, .vp-sidebar-link) .vp-icon {
  flex: none;
  margin-inline-end: 0;
  font-size: 1.0625rem;
  color: inherit;
  transition:
    color var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vp-sidebar .vp-sidebar-header.clickable:hover,
html .vp-sidebar .vp-sidebar-link:not(.vp-sidebar-text):hover {
  color: var(--vp-c-accent);
  transform: translateX(1px);
}

html .vp-sidebar .vp-sidebar-header.clickable:hover .vp-icon,
html .vp-sidebar .vp-sidebar-link:not(.vp-sidebar-text):hover .vp-icon {
  color: var(--vp-c-accent);
  transform: scale(1.06);
}

html .vp-sidebar .vp-sidebar-header.exact {
  color: var(--vp-c-accent);
}

html .vp-sidebar .vp-sidebar-link.active {
  color: var(--vp-c-accent);
  font-weight: 600;
}

html .vp-sidebar .vp-sidebar-link.active .vp-icon {
  color: var(--vp-c-accent);
}

html .vp-sidebar .vp-sidebar-header .vp-sidebar-title {
  flex: 1;
  min-width: 0;
  color: inherit;

  font-weight: inherit;
  text-decoration: none;
  white-space: normal;
}

html .vp-sidebar .vp-sidebar-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;

  width: 2rem;
  height: 2rem;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0.4375rem;

  background: transparent;
  color: var(--vp-c-text-mute);

  cursor: pointer;

  transition: color var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vp-sidebar .vp-sidebar-toggle:hover {
  color: var(--vp-c-accent);
}

html .vp-sidebar .vp-sidebar-toggle:focus-visible,
html .vp-sidebar .vp-sidebar-header.clickable:focus-visible,
html .vp-sidebar .vp-sidebar-link:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 1px;
}

html .vp-sidebar .vp-arrow {
  display: inline-block;
  flex: none;

  width: 0.875rem;
  height: 0.875rem;

  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 6 6 6-6 6'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 6 6 6-6 6'/%3E%3C/svg%3E") center / contain no-repeat;

  opacity: 0.65;
  transform: rotate(0deg);
  transition:
    transform var(--vip-motion-normal) var(--vip-motion-ease),
    opacity var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vp-sidebar .vp-arrow.down {
  opacity: 0.9;
  transform: rotate(90deg);
}

/* ---------- 分组展开 / 收起：grid-template-rows 0fr ↔ 1fr ---------- */
html .vp-sidebar .vp-sidebar-group-content {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows var(--vip-motion-normal) var(--vip-motion-ease),
    opacity var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vp-sidebar .vp-sidebar-group-content.open {
  grid-template-rows: 1fr;
  opacity: 1;
}

html .vp-sidebar .vp-sidebar-group-content-inner {
  overflow: hidden;
  min-height: 0;
}

/* 层级只靠缩进区分，不在每一级叠加竖线或色块。 */
html .vp-sidebar .vp-sidebar-links .vp-sidebar-links {
  margin: 0.125rem 0 0.375rem;
  margin-inline-start: 1rem;
}

/* 抽屉底部为悬浮操作预留可滚动空间。 */
@media (max-width: 719px) {
  html .vp-sidebar {
    width: min(19.5rem, calc(100vw - 2.75rem));
    padding-inline-start: 0;
    padding-bottom: calc(var(--vip-fab-bottom) + var(--vip-fab-size) + 1rem);
    border-radius: 0;
    background: var(--vp-c-bg);
  }

  html .theme-container.sidebar-open .vp-sidebar {
    box-shadow: var(--vip-shadow-float-md);
    visibility: visible;
    transition: transform var(--vip-motion-slow) var(--vip-motion-ease), visibility 0s;
    transform: translateX(0);
  }
}

@media (max-width: 719px), (pointer: coarse) {
  html .vp-sidebar :is(.vp-sidebar-link, .vp-sidebar-header) {
    min-height: 2.75rem;
    font-size: 0.9375rem;
  }

  html .vp-sidebar .vp-sidebar-toggle {
    width: 2.75rem;
    height: 2.75rem;
    margin-block: -0.375rem;
  }
}
`
