import { VIP_COMPACT_DOCK_QUERY, VIP_COMPACT_TOC_QUERY } from '../constants'

/** 与文档站共用中性色阶。交互状态从站点强调色派生，切换色盘时无需重载。 */
export const VIP_SURFACE_STYLES = `
:root {
  --vp-c-text: #24344c;
  --vp-c-text-strong: #192941;
  --vp-c-text-mute: #52627a;
  --vp-c-bg-soft: #f5f8fc;
  --vp-c-bg-alt: #f8fafd;
  --vp-c-divider: #e0e6ee;
  --vp-c-border: #d4ddea;
  --vp-font: "DM Sans", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif;
  --vp-font-heading: var(--vp-font);
  --vp-font-mono: "JetBrains Mono", "SF Mono", Menlo, Consolas, monospace;

  /* 色盘分别生成链接色和填充色，深色文字不能直接沿用按钮的底色。 */
  --vip-link: color-mix(in srgb, var(--vp-c-accent) 85%, #081b39);
  --vip-primary-bg: color-mix(in srgb, var(--vp-c-accent-bg) 76%, #091e45);
  --vip-primary-text: #fff;
  --vip-radius: 10px;
  --vip-nav-text: var(--vp-c-text);
  --vip-muted: var(--vp-c-text-mute);
  --vip-mono: var(--vp-font-mono);
  --vip-table-hover: color-mix(in srgb, var(--vip-accent-soft) 54%, var(--vp-c-bg));
  --vip-menu-text: var(--vp-c-text-mute);
  --vip-menu-hover: var(--vp-c-bg-soft);
  --vip-menu-active: var(--vip-accent-soft);
  --vip-panel-bg: var(--vp-c-bg);
  --vip-card-bg: var(--vp-c-bg-alt);
  --vip-card-bg-hover: var(--vp-c-bg-soft);
  --vip-color-border: var(--vp-c-divider);
  --vip-color-border-strong: var(--vp-c-border);
  --vip-shadow-float-sm: 0 2px 8px rgb(25 42 68 / 9%);
  --vip-shadow-float-md: 0 8px 28px rgb(25 42 68 / 12%);
  --vip-accent-tint: color-mix(in srgb, var(--vp-c-accent) 15%, transparent);
  --vip-accent-soft: color-mix(in srgb, var(--vp-c-accent) 9%, transparent);
  --vip-accent-border: color-mix(in srgb, var(--vp-c-accent) 40%, transparent);
  --vip-accent-ring: color-mix(in srgb, var(--vp-c-accent) 26%, transparent);
  --vip-fab-bg: var(--vip-panel-bg);
  --vip-fab-fg: var(--vp-c-text-mute);
  --vip-fab-border: var(--vip-color-border);
  --vip-fab-shadow: var(--vip-shadow-float-sm);
  --vip-fab-bg-hover: var(--vp-c-bg-soft);
  --vip-fab-bg-active: color-mix(in srgb, var(--vp-c-accent) 10%, var(--vip-panel-bg));
  --vip-fab-active-border: var(--vip-accent-border);
}

html[data-theme="dark"] {
  --vp-c-text: #d6e1f1;
  --vp-c-text-strong: #e4ebf6;
  --vp-c-text-mute: #abb8ce;
  --vp-c-bg: #111722;
  --vp-c-bg-elv: #161e2a;
  --vp-c-bg-soft: #1b2433;
  --vip-link: color-mix(in srgb, var(--vp-c-accent) 56%, white);
  --vip-primary-bg: var(--vip-link);
  --vip-primary-text: #111722;
  --vp-c-bg-alt: #161e2a;
  --vp-c-divider: #2d394c;
  --vp-c-border: #3e4c62;
  --vip-panel-bg: var(--vp-c-bg-alt);
  --vip-accent-soft: color-mix(in srgb, var(--vp-c-accent) 14%, transparent);
  --vip-shadow-float-sm: 0 3px 10px rgb(0 0 0 / 20%);
  --vip-shadow-float-md: 0 10px 32px rgb(0 0 0 / 34%);
}

/* 统一的字体渲染与文本选中反馈，跟随主题色。 */
html {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  scroll-padding-top: calc(var(--navbar-height) + 1rem);
  text-rendering: optimizeLegibility;
  -webkit-text-size-adjust: 100%;
}

body {
  font-family: var(--vp-font);
}

html :focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 3px;
}

::selection {
  background: var(--vip-accent-ring);
  color: inherit;
}

/* 搜索、导航全屏或移动端侧栏打开时，操作组让出浮层及其遮罩。 */
html:has(.vp-toggle-navbar-button.is-active, .vp-search-modal, .vip-diagram-dialog[open], .pswp--open, .sidebar-open) :is(.vip-mobile-actions, .vip-floating-dock) {
  display: none;
}

/* 左右操作组与目录浮层共用安全区基线：桌面留白对齐 142vip.cn，窄屏与短视口收紧。 */
:root {
  --vip-fab-size: 2.75rem;
  --vip-fab-edge: clamp(1rem, 5vw - 3rem, 2rem);
  --vip-fab-bottom: calc(2.5rem + env(safe-area-inset-bottom, 0px));
  --vip-fab-start: max(var(--vip-fab-edge), env(safe-area-inset-left, 0px));
}

/* 移动阅读工具在同一基线上分组，不给每个图标单独加边框和阴影。 */
@media ${VIP_COMPACT_DOCK_QUERY} {
  html {
    scroll-padding-bottom: calc(var(--vip-fab-bottom) + var(--vip-fab-size) + 0.75rem);
  }

  html body :is(.vip-mobile-actions, .vip-floating-dock, .vip-dock-shortcuts) {
    gap: 0;
    border-radius: 0.875rem;
    background: var(--vp-c-bg);
    box-shadow: 0 3px 16px rgb(0 0 0 / 12%), 0 0 0 1px var(--vp-c-divider);
  }

  html :is(.vip-mobile-actions, .vip-floating-dock) :is(button.vip-mobile-fab, .vip-floating-dock-fab) {
    border: none;
    border-radius: 0.875rem;
    background: transparent;
    box-shadow: none;
    color: var(--vp-c-text);
  }

  html body :is(.vip-mobile-actions, .vip-floating-dock) :is(.vip-mobile-fab, .vip-floating-dock-fab).is-active {
    background: var(--vip-menu-hover);
    box-shadow: none;
    color: var(--vip-link);
  }
}

/* 目录切入底栏后，两侧操作共用安全区，页脚可完整滚出底栏。 */
@media screen and ${VIP_COMPACT_TOC_QUERY} {
  :root {
    --vip-fab-bottom: calc(0.625rem + env(safe-area-inset-bottom, 0px));
    --vip-toolbar-height: calc(var(--vip-fab-size) + var(--vip-fab-bottom) + 0.625rem);
  }

  body:has(.vip-mobile-actions, .vip-floating-dock-fab:not(.vip-dock-more)) {
    padding-bottom: var(--vip-toolbar-height);
  }

  body:has(.vip-mobile-actions, .vip-floating-dock-fab:not(.vip-dock-more)):not(:has(.sidebar-open, .vp-toggle-navbar-button.is-active, .vp-search-modal, .vip-diagram-dialog[open], .pswp--open))::after {
    content: "";
    position: fixed;
    inset: auto 0 0;
    z-index: 110;
    height: var(--vip-toolbar-height);
    border-top: 1px solid var(--vp-c-divider);
    background: var(--vp-c-bg);
  }

  html body :is(.vip-mobile-actions, .vip-floating-dock) {
    background: transparent;
    box-shadow: none;
    gap: 0.25rem;
  }
}

@media (min-width: 1280px) and (max-height: 520px) {
  :root {
    --vip-fab-bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
  }
}

@media (min-width: 720px) and ${VIP_COMPACT_TOC_QUERY} {
  html .vp-sidebar {
    padding-bottom: var(--vip-toolbar-height);
  }

  html:has(.theme-container:not(.no-sidebar):not(.sidebar-collapsed)) {
    --vip-fab-start: calc(var(--sidebar-width) + 1.25rem);
  }
}

/* 纸张宽度也可能匹配移动端断点，固定工具栏不能随每页重复输出。 */
@media print {
  html body :is(.vip-mobile-actions, .vip-floating-dock) {
    display: none !important;
  }
}
`
