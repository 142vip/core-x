/**
 * 阅读页使用主题底色；顶栏、抽屉与浮层使用不透明的实色表面。
 *
 * 所有表面、描边、悬浮按钮令牌都从 `--vp-c-accent` 混色派生：
 * 站点切换主题色（hope `$theme-color` 多色选择器）或亮暗模式时，顶栏、下拉、
 * 侧栏与右下角 Dock 会一起跟随变色，不依赖站点在 `index.scss` 中覆写固定色值。
 *
 * 视觉基调：现代主流的平面质感——实色表面 + 细描边 + 柔和投影，
 * 不使用毛玻璃 /  backdrop-filter，强调色只用于点缀与交互反馈。
 */
export const VIP_SURFACE_STYLES = `
:root {
  --vip-menu-text: color-mix(in srgb, var(--vp-c-accent) 14%, rgb(30 35 44 / 80%));
  --vip-menu-hover: color-mix(in srgb, var(--vp-c-accent) 8%, transparent);
  --vip-menu-active: color-mix(in srgb, var(--vp-c-accent) 14%, transparent);
  --vip-panel-bg: color-mix(in srgb, var(--vp-c-accent) 3%, rgb(255 255 255));
  --vip-card-bg: color-mix(in srgb, var(--vp-c-accent) 2%, rgb(255 255 255));
  --vip-card-bg-hover: color-mix(in srgb, var(--vp-c-accent) 5%, rgb(255 255 255));
  --vip-color-border: color-mix(in srgb, var(--vp-c-accent) 18%, rgb(16 17 20 / 8%));
  --vip-color-border-strong: color-mix(in srgb, var(--vp-c-accent) 28%, rgb(16 17 20 / 14%));
  --vip-shadow-float-sm: 0 1px 2px rgb(15 23 42 / 6%), 0 4px 14px rgb(15 23 42 / 8%);
  --vip-shadow-float-md: 0 2px 6px rgb(15 23 42 / 6%), 0 14px 36px -12px rgb(15 23 42 / 18%);
  --vip-accent-tint: color-mix(in srgb, var(--vp-c-accent) 16%, transparent);
  --vip-accent-soft: color-mix(in srgb, var(--vp-c-accent) 10%, transparent);
  --vip-accent-border: color-mix(in srgb, var(--vp-c-accent) 40%, transparent);
  --vip-accent-ring: color-mix(in srgb, var(--vp-c-accent) 26%, transparent);
  --vip-fab-bg: var(--vip-panel-bg);
  --vip-fab-fg: color-mix(in srgb, var(--vp-c-accent) 45%, rgb(60 66 78));
  --vip-fab-border: var(--vip-color-border);
  --vip-fab-shadow: var(--vip-shadow-float-sm);
  --vip-fab-bg-hover: color-mix(in srgb, var(--vp-c-accent) 10%, rgb(255 255 255));
  --vip-fab-bg-active: color-mix(in srgb, var(--vp-c-accent) 16%, rgb(255 255 255));
  --vip-fab-active-border: var(--vip-accent-border);

  /* 字体：继承 hope 的 Inter，补齐系统中文字体回退，避免中英混排字重与基线突兀 */
  --vp-font: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", "Helvetica Neue", Arial, sans-serif;
  --vp-font-heading: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", "Helvetica Neue", Arial, sans-serif;
  --vp-font-mono: "JetBrains Mono", "SF Mono", ui-monospace, Menlo, Monaco, Consolas, "Liberation Mono", monospace;

  /* 卡片柔和投影：中性灰底 + 极淡强调色，悬停时略微加深 */
  --vip-shadow-card: 0 1px 2px rgb(15 23 42 / 4%), 0 10px 30px -18px rgb(15 23 42 / 16%);
  --vip-shadow-card-hover: 0 2px 6px rgb(15 23 42 / 6%), 0 18px 40px -16px rgb(15 23 42 / 22%);
}

html[data-theme="dark"] {
  --vip-menu-text: color-mix(in srgb, var(--vp-c-accent) 12%, rgb(255 255 255 / 80%));
  --vip-menu-hover: color-mix(in srgb, var(--vp-c-accent) 12%, transparent);
  --vip-menu-active: color-mix(in srgb, var(--vp-c-accent) 20%, transparent);
  --vip-panel-bg: color-mix(in srgb, var(--vp-c-accent) 5%, rgb(30 30 36));
  --vip-card-bg: color-mix(in srgb, var(--vp-c-accent) 4%, rgb(26 26 32));
  --vip-card-bg-hover: color-mix(in srgb, var(--vp-c-accent) 7%, rgb(34 34 42));
  --vip-color-border: color-mix(in srgb, var(--vp-c-accent) 22%, rgb(255 255 255 / 8%));
  --vip-color-border-strong: color-mix(in srgb, var(--vp-c-accent) 32%, rgb(255 255 255 / 12%));
  --vip-shadow-float-sm: 0 1px 2px rgb(0 0 0 / 24%), 0 6px 18px rgb(0 0 0 / 30%);
  --vip-shadow-float-md: 0 2px 8px rgb(0 0 0 / 30%), 0 18px 44px -12px rgb(0 0 0 / 50%);
  --vip-accent-tint: color-mix(in srgb, var(--vp-c-accent) 22%, transparent);
  --vip-accent-soft: color-mix(in srgb, var(--vp-c-accent) 16%, transparent);
  --vip-accent-border: color-mix(in srgb, var(--vp-c-accent) 48%, transparent);
  --vip-accent-ring: color-mix(in srgb, var(--vp-c-accent) 34%, transparent);
  --vip-fab-fg: color-mix(in srgb, var(--vp-c-accent) 38%, rgb(255 255 255 / 84%));
  --vip-fab-bg-hover: color-mix(in srgb, var(--vp-c-accent) 12%, rgb(40 40 48));
  --vip-fab-bg-active: color-mix(in srgb, var(--vp-c-accent) 18%, rgb(40 40 48));

  --vip-shadow-card: 0 2px 6px rgb(0 0 0 / 28%), 0 14px 36px -18px rgb(0 0 0 / 50%);
  --vip-shadow-card-hover: 0 4px 10px rgb(0 0 0 / 34%), 0 22px 48px -18px rgb(0 0 0 / 56%);
}

/* 统一的字体渲染与文本选中反馈，跟随主题色。 */
html {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  scroll-padding-top: calc(var(--navbar-height) + 1rem);
  text-rendering: optimizeLegibility;
  -webkit-text-size-adjust: 100%;
}

/* 页面底色保持 hope 的纯净背景，仅统一字体渲染。 */
body {
  font-family: var(--vp-font);
}

::selection {
  background: var(--vip-accent-ring);
  color: inherit;
}

/* 搜索、导航全屏或移动端侧栏打开时，操作组让出浮层及其遮罩。 */
html:has(.vp-toggle-navbar-button.is-active, .vp-search-modal, .mermaid-preview, .pswp--open, .sidebar-open) :is(.vip-mobile-actions, .vip-floating-dock) {
  display: none;
}

/* 左右操作组与目录浮层共用安全区基线：桌面留白对齐 142vip.cn，窄屏与短视口收紧。 */
:root {
  --vip-fab-size: 2.75rem;
  --vip-fab-edge: clamp(1rem, 3vw, 3rem);
  --vip-fab-bottom: calc(2.5rem + env(safe-area-inset-bottom, 0px));
  --vip-fab-start: max(var(--vip-fab-edge), env(safe-area-inset-left, 0px));
}

/* 移动阅读工具在同一基线上分组，不给每个图标单独加边框和阴影。 */
@media (max-width: 959px), (max-height: 520px) {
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
    color: var(--vp-c-accent);
  }
}

/* 手机底栏占用独立的安全区，正文最后一行及页脚可完整滚出底栏。 */
@media screen and (max-width: 719px) {
  :root {
    --vip-fab-bottom: calc(0.625rem + env(safe-area-inset-bottom, 0px));
    --vip-toolbar-height: calc(var(--vip-fab-size) + var(--vip-fab-bottom) + 0.625rem);
  }

  body:has(.vip-mobile-actions, .vip-floating-dock-fab:not(.vip-dock-more)) {
    padding-bottom: var(--vip-toolbar-height);
  }

  body:has(.vip-mobile-actions, .vip-floating-dock-fab:not(.vip-dock-more)):not(:has(.sidebar-open, .vp-toggle-navbar-button.is-active, .vp-search-modal, .mermaid-preview, .pswp--open))::after {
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

@media (min-width: 720px) and (max-height: 520px) {
  :root {
    --vip-fab-bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
  }
}

@media (min-width: 720px) and (max-width: 1279.98px) {
  html:has(.theme-container:not(.no-sidebar):not(.sidebar-collapsed)) {
    --vip-fab-start: calc(var(--sidebar-width) + 1.25rem);
  }
}

/* 纸张宽度也可能匹配移动端断点，固定工具栏不能随每页重复输出。 */
@media print {
  html body :is(.vip-mobile-actions, .vip-floating-dock, .mermaid-actions) {
    display: none !important;
  }
}
`
