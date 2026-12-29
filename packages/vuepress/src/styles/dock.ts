/**
 * 右下角悬浮 Dock 样式：外观切换、回到顶部、快捷链接、联系作者面板与专栏外链扇形。
 *
 * 视觉对齐 142vip.cn 的右下角工具栏：实色圆钮 + 细描边 + 柔和投影，
 * 悬停时左侧滑出文字标签；预设入口收起后短暂抑制悬停反馈避免闪动。
 * 所有按钮共用 `--vip-fab-*` 令牌与 `--vip-motion-*` 动效变量，跟随亮暗主题；
 * 桌面端纵向排列，小屏和短屏改用横向工具栏，避开底部安全区。
 * Dock 开启时同时隐藏上游导航栏与移动端导航屏中的重复外观切换入口
 * （保留主题色选择器与全屏按钮等其它外观设置能力）。
 *
 * 依赖的上游结构（升级 theme-hope 时需核对）：
 * `.vp-nav-item`、`.vp-color-mode-switch`、`.vp-appearance-dropdown`、
 * `.vp-color-mode`、`.vp-nav-screen .vp-appearance-wrapper`。
 */
export const VIP_DOCK_STYLES = `
/* ---------- 容器与单项 ---------- */
html .vip-floating-dock {
  --vip-dock-fab-size: var(--vip-fab-size);
  --vip-dock-fab-gap: 0.625rem;

  position: fixed;
  z-index: 1200;
  inset-inline-end: max(var(--vip-fab-edge), env(safe-area-inset-right, 0px));
  bottom: var(--vip-fab-bottom);

  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--vip-dock-fab-gap);

  pointer-events: none;
}

/* 桌面端隐藏展开入口；侧栏、导航屏与搜索打开时由 surface 统一隐藏整个 Dock。 */
html .vip-floating-dock .vip-floating-dock-fab.vip-dock-more {
  display: none;
}

@media (max-width: 1279.98px) {
  html:has(.vp-toc-wrapper.open) .vip-floating-dock {
    display: none;
  }
}

html .vip-floating-dock-item {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;

  pointer-events: auto;
}

/* ---------- 左侧文字标签：悬停 / 键盘聚焦时滑出 ---------- */
html .vip-floating-dock-label,
html .vip-floating-dock-cluster-label {
  display: inline-flex;
  align-items: center;

  box-sizing: border-box;
  position: absolute;
  inset-inline-end: 100%;
  margin-inline-end: 0;
  padding: 0.4375rem 0.75rem;
  border: 1px solid var(--vip-fab-border);
  border-radius: 0.625rem;

  background: var(--vip-panel-bg);
  box-shadow: var(--vip-fab-shadow);
  color: var(--vp-c-text);

  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;

  opacity: 0;
  transform: translateX(0.375rem);
  pointer-events: none;

  transition:
    opacity var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-fast) var(--vip-motion-ease),
    margin-inline-end var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vip-floating-dock-item:hover .vip-floating-dock-label,
html .vip-floating-dock-item:focus-within .vip-floating-dock-label,
html .vip-floating-dock-cluster-hub-row:hover .vip-floating-dock-cluster-label,
html .vip-floating-dock-cluster-hub-row:focus-within .vip-floating-dock-cluster-label {
  margin-inline-end: 0.5rem;
  opacity: 1;
  transform: translateX(0);
}

/* 收起入口后抑制标签闪烁，直到指针重新进入 hub 行 */
html .vip-floating-dock-cluster.is-suppress-hub-hover .vip-floating-dock-cluster-label {
  transition: none;
}

html .vip-floating-dock-cluster.is-suppress-hub-hover .vip-floating-dock-cluster-hub-row:hover .vip-floating-dock-cluster-label,
html .vip-floating-dock-cluster.is-suppress-hub-hover .vip-floating-dock-cluster-hub-row:focus-within .vip-floating-dock-cluster-label {
  margin-inline-end: 0;
  opacity: 0;
  transform: translateX(0.375rem);
}

/* 外观切换标签按当前主题展示相反动作：浅色提示切换到深色，深色反之 */
html .vip-floating-dock-label-dark {
  display: none;
}

html[data-theme="dark"] .vip-floating-dock-label-light {
  display: none;
}

html[data-theme="dark"] .vip-floating-dock-label-dark {
  display: inline;
}

/* ---------- 圆形悬浮按钮 ---------- */
html .vip-floating-dock .vip-floating-dock-fab {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;
  width: var(--vip-dock-fab-size);
  height: var(--vip-dock-fab-size);
  margin: 0;
  padding: 0;
  border: 1px solid var(--vip-fab-border);
  border-radius: 999px;

  background: var(--vip-fab-bg);
  box-shadow: var(--vip-fab-shadow);
  color: var(--vip-fab-fg);

  font-family: inherit;
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    border-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease),
    box-shadow var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vip-floating-dock .vip-floating-dock-fab:hover {
  border-color: var(--vip-fab-active-border);
  background: var(--vip-fab-bg-hover);
  color: var(--vp-c-accent);
}

html .vip-floating-dock .vip-floating-dock-fab:active {
  transform: scale(0.96);
}

html .vip-floating-dock .vip-floating-dock-fab:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 2px;
}

html .vip-floating-dock .vip-floating-dock-fab.is-active {
  border-color: var(--vip-fab-active-border);
  background: var(--vip-fab-bg-active);
  box-shadow:
    inset 0 0 0 1px var(--vip-fab-active-border),
    var(--vip-fab-shadow);
  color: var(--vp-c-accent);
}

html .vip-floating-dock .vp-icon {
  display: block;
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  margin: 0;
  color: currentColor;
  font-size: 1.125rem;
}

html .vip-floating-dock-brand-icon {
  display: block;
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
}

html .vip-floating-dock-preset-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
}

/* ---------- 预设入口分组（联系作者 / 专栏外链） ---------- */
html .vip-floating-dock-cluster {
  position: relative;
  display: flex;
  flex: none;
  pointer-events: auto;
}

html .vip-floating-dock-cluster-track {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: var(--vip-dock-fab-gap);
}

html .vip-floating-dock-cluster-hub-row {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: flex-end;
  gap: 0;
}

html .vip-floating-dock-cluster-hub-row:hover .vip-floating-dock-cluster-hub:not(.is-active) {
  border-color: var(--vip-fab-active-border);
  background: var(--vip-fab-bg-hover);
  color: var(--vp-c-accent);
}

html .vip-floating-dock-cluster.is-suppress-hub-hover .vip-floating-dock-cluster-hub-row:hover .vip-floating-dock-cluster-hub:not(.is-active) {
  border-color: var(--vip-fab-border);
  background: var(--vip-fab-bg);
  box-shadow: var(--vip-fab-shadow);
  color: var(--vip-fab-fg);
}

/* 专栏外链：按钮左侧横向扇形展开 */
html .vip-floating-dock-cluster-fan {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: var(--vip-dock-fab-gap);

  max-width: 0;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;

  transition:
    max-width var(--vip-motion-normal) var(--vip-motion-ease),
    opacity var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vip-floating-dock-cluster.is-expanded .vip-floating-dock-cluster-fan {
  max-width: var(--vip-dock-fan-max-width, 0px);
  opacity: 1;
  pointer-events: auto;
}

html .vip-floating-dock-cluster-fan-item {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;

  margin: 0;
  padding: 0;
  border: none;

  background: none;
  color: inherit;
  text-decoration: none;
  cursor: pointer;

  opacity: 0;
  transform: translateX(0.5rem) scale(0.94);

  transition:
    opacity var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vip-floating-dock-cluster.is-expanded .vip-floating-dock-cluster-fan-item {
  opacity: 1;
  transform: translateX(0) scale(1);
}

html .vip-floating-dock-cluster.is-expanded .vip-floating-dock-cluster-fan-item:nth-child(1) {
  transition-delay: 0ms;
}

html .vip-floating-dock-cluster.is-expanded .vip-floating-dock-cluster-fan-item:nth-child(2) {
  transition-delay: 30ms;
}

html .vip-floating-dock-cluster.is-expanded .vip-floating-dock-cluster-fan-item:nth-child(3) {
  transition-delay: 60ms;
}

html .vip-floating-dock-cluster.is-suppress-hub-hover.is-expanded .vip-floating-dock-cluster-fan-item {
  transition-delay: 0ms;
}

html .vip-floating-dock-cluster-fan-fab {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;
  width: var(--vip-dock-fab-size);
  height: var(--vip-dock-fab-size);
  border: 1px solid var(--vip-fab-border);
  border-radius: 999px;

  background: var(--vip-fab-bg);
  color: var(--vip-fab-fg);

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    border-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vip-floating-dock-cluster-fan-fab > .vip-floating-dock-brand-icon {
  width: 58%;
  height: 58%;
}

/* 图标在圆钮内部做微动效，避免整颗圆钮缩放时被扇形容器裁切。 */
html .vip-floating-dock-cluster-fan-fab > :is(.vp-icon, .vip-floating-dock-preset-icon, .vip-floating-dock-brand-icon) {
  transition: transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vip-floating-dock-cluster-fan-item:hover .vip-floating-dock-cluster-fan-fab,
html .vip-floating-dock-cluster-fan-item:focus-visible .vip-floating-dock-cluster-fan-fab {
  border-color: var(--vip-fab-active-border);
  background: var(--vip-fab-bg-hover);
  color: var(--vp-c-accent);
}

html .vip-floating-dock-cluster-fan-item:hover .vip-floating-dock-cluster-fan-fab > :is(.vp-icon, .vip-floating-dock-preset-icon, .vip-floating-dock-brand-icon),
html .vip-floating-dock-cluster-fan-item:focus-visible .vip-floating-dock-cluster-fan-fab > :is(.vp-icon, .vip-floating-dock-preset-icon, .vip-floating-dock-brand-icon) {
  transform: translateY(-1px) scale(1.08);
}

html .vip-floating-dock-cluster-fan-item:active .vip-floating-dock-cluster-fan-fab > :is(.vp-icon, .vip-floating-dock-preset-icon, .vip-floating-dock-brand-icon) {
  transform: scale(0.94);
}

html .vip-floating-dock-cluster-fan-item:focus-visible {
  outline: none;
}

/* 展开态的触发按钮只保留内描边，避免与展开项叠加投影。 */
html .vip-floating-dock-cluster.is-expanded .vip-floating-dock-cluster-hub.is-active {
  box-shadow: inset 0 0 0 1px var(--vip-fab-active-border);
}

/* 联系作者：双二维码 + 平台品牌圆钮，对齐 142vip.cn 的联系面板 */
html .vip-floating-dock-contact-panel {
  position: absolute;
  z-index: 1;
  inset-inline-end: calc(var(--vip-dock-fab-size) + var(--vip-dock-fab-gap));
  bottom: 0;

  box-sizing: border-box;
  width: min(17.25rem, calc(100vw - var(--vip-fab-edge) - var(--vip-dock-fab-size) - 1.25rem));
  max-height: calc(100dvh - var(--navbar-height) - var(--vip-fab-bottom) - 8.5rem);
  overflow-y: auto;
  padding: 0.75rem;
  border: 1px solid var(--vip-fab-border);
  border-radius: 0.875rem;

  background: var(--vip-fab-bg);
  box-shadow: var(--vip-fab-shadow);

  opacity: 0;
  visibility: hidden;
  transform: translateX(0.5rem) scale(0.94);
  transform-origin: right bottom;
  pointer-events: none;

  transition:
    opacity var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease),
    visibility 0ms linear var(--vip-motion-fast);
}

html .vip-floating-dock-cluster.is-expanded .vip-floating-dock-contact-panel {
  opacity: 1;
  visibility: visible;
  transform: translateX(0) scale(1);
  pointer-events: auto;

  transition:
    opacity var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease),
    visibility 0ms linear 0ms;
}

html .vip-floating-dock-contact-section + .vip-floating-dock-contact-section {
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--vip-fab-border);
}

html .vip-floating-dock-contact-qr {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
}

html .vip-floating-dock-contact-qr-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
  min-width: 0;
  margin: 0;
}

/* 扫码区不跟随页面反色。保留原图边缘的定位点和留白，面板与图注仍用主题色。 */
html .vip-floating-dock-contact-qr-img {
  display: block;
  box-sizing: border-box;
  width: 100%;
  aspect-ratio: 1;
  padding: 0.25rem;
  border-radius: 0.5rem;
  object-fit: contain;
  background: #fff;
  color-scheme: light;
  filter: none;
  opacity: 1;
  box-shadow: 0 0 0 1px var(--vp-c-divider);
}

html .vip-floating-dock-contact-qr-caption {
  color: var(--vp-c-text);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.5;
  white-space: nowrap;
}

html .vip-floating-dock-contact-platforms {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
}

html .vip-floating-dock-contact-platform {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;

  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: 1px solid var(--vip-fab-border);
  border-radius: 999px;

  background: var(--vip-fab-bg);
  color: var(--vp-c-text);
  text-decoration: none;

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    border-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vip-floating-dock-contact-platform:hover,
html .vip-floating-dock-contact-platform:focus-visible {
  border-color: var(--vip-fab-active-border);
  background: var(--vip-fab-bg-hover);
  color: var(--vp-c-accent);
  transform: scale(1.04);
}

html .vip-floating-dock-contact-platform:active {
  transform: scale(0.96);
}

html .vip-floating-dock-contact-platform:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 2px;
}

/* ---------- 外观切换：月亮 / 太阳图标随主题旋转切换 ---------- */
html .vip-floating-dock-theme-icons {
  position: relative;
  display: block;
  width: 1.125rem;
  height: 1.125rem;
}

html .vip-floating-dock-theme-icons .vp-icon {
  position: absolute;
  inset: 0;
  transition:
    opacity var(--vip-motion-normal) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vip-floating-dock-theme .vip-floating-dock-theme-icons {
  transition: transform var(--vip-motion-slow) var(--vip-motion-ease);
}

html .vip-floating-dock-theme:hover .vip-floating-dock-theme-icons {
  transform: rotate(28deg) scale(1.06);
}

html .vip-floating-dock-theme:active .vip-floating-dock-theme-icons {
  transform: rotate(-18deg) scale(0.94);
}

html .vip-floating-dock-theme-icons .vip-floating-dock-icon-moon {
  opacity: 1;
  transform: rotate(0deg) scale(1);
}

html .vip-floating-dock-theme-icons .vip-floating-dock-icon-sun {
  opacity: 0;
  transform: rotate(-90deg) scale(0.6);
}

html[data-theme="dark"] .vip-floating-dock-theme-icons .vip-floating-dock-icon-moon {
  opacity: 0;
  transform: rotate(90deg) scale(0.6);
}

html[data-theme="dark"] .vip-floating-dock-theme-icons .vip-floating-dock-icon-sun {
  opacity: 1;
  transform: rotate(0deg) scale(1);
}

/* ---------- 回到顶部：对齐 142vip.cn 的 ArrowUp 与悬停微动效 ---------- */
html .vip-floating-dock-top .vp-icon {
  width: 1.0625rem;
  height: 1.0625rem;
  font-size: 1.0625rem;
  transition: transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vip-floating-dock .vip-floating-dock-fab.vip-floating-dock-top:hover {
  border-color: var(--vip-fab-active-border);
  color: var(--vp-c-accent);
  transform: translateY(-2px);
}

html .vip-floating-dock .vip-floating-dock-fab.vip-floating-dock-top:hover .vp-icon {
  transform: translateY(-1px);
}

html .vip-floating-dock .vip-floating-dock-fab.vip-floating-dock-top:active {
  transform: scale(0.96);
}

/* 回到顶部按钮出现 / 消失动画 */
html .vip-floating-dock-fade-enter-active,
html .vip-floating-dock-fade-leave-active {
  transition:
    opacity var(--vip-motion-normal) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vip-floating-dock-fade-enter-from,
html .vip-floating-dock-fade-leave-to {
  opacity: 0;
  transform: translateY(0.5rem) scale(0.9);
}

/* ---------- 隐藏上游重复的外观切换入口（Dock 已接管） ---------- */
html .vp-navbar .vp-nav-item:has(> button.vp-color-mode-switch) {
  display: none !important;
}

html .vp-navbar .vp-appearance-dropdown .vp-color-mode {
  display: none;
}

html .vp-nav-screen .vp-appearance-wrapper .vp-color-mode {
  display: none;
}

html .vp-nav-screen .vp-appearance-wrapper:has(> .vp-color-mode:only-child) {
  display: none !important;
}

html .vip-dock-shortcuts {
  display: contents;
}

/* 窄屏只占一行。面板以视口为参照，不因回顶按钮出现而左右跳动。 */
@media (max-width: 959px), (max-height: 520px) {
  html .vip-floating-dock {
    --vip-dock-fab-gap: 0.375rem;
    gap: 0;
    --vip-dock-panel-bottom: calc(var(--vip-fab-bottom) + var(--vip-fab-size) + 0.625rem);
    flex-direction: row;
  }

  html .vip-floating-dock .vip-floating-dock-cluster-track {
    gap: 0;
  }

  html .vip-floating-dock:not(:has(.vip-floating-dock-fab)) {
    display: none;
  }

  html .vip-floating-dock .vip-floating-dock-fab.vip-dock-more {
    display: inline-flex;
    pointer-events: auto;
  }

  html .vip-dock-shortcuts {
    display: none;
    position: absolute;
    inset-inline-end: 0;
    bottom: calc(100% + 0.625rem);
    width: max-content;
    max-width: calc(100vw - 2 * var(--vip-fab-edge));
    max-height: calc(100dvh - var(--navbar-height) - var(--vip-dock-panel-bottom) - 1rem);
    overflow: auto;
    overscroll-behavior: contain;
    pointer-events: auto;
  }

  html .vip-floating-dock.is-expanded .vip-dock-shortcuts {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  html .vip-floating-dock :is(.vip-floating-dock-label, .vip-floating-dock-cluster-label) {
    display: none;
  }

  html .vip-floating-dock :is(.vip-floating-dock-contact-panel, .vip-floating-dock-cluster-fan) {
    position: fixed;
    inset-inline-end: max(var(--vip-fab-edge), env(safe-area-inset-right, 0px));
    bottom: var(--vip-dock-panel-bottom);
    width: min(18rem, calc(100vw - 2 * var(--vip-fab-edge)));
    max-height: calc(100dvh - var(--navbar-height) - var(--vip-dock-panel-bottom) - 1rem);
    transform-origin: bottom right;
  }

  html .vip-floating-dock .vip-floating-dock-cluster-fan {
    width: auto;
    gap: var(--vip-dock-fab-gap);
    border-radius: 0.875rem;
    background: var(--vp-c-bg);
    box-shadow: var(--vip-fab-shadow);
  }

  html .vip-floating-dock .vip-floating-dock-cluster-fan-fab {
    background: transparent;
    border: none;
  }

  /* 多个快捷入口时，二级面板位于快捷栏上方。 */
  html .vip-floating-dock.is-expanded {
    --vip-dock-panel-bottom: calc(var(--vip-fab-bottom) + 2 * var(--vip-fab-size) + 1.25rem);
  }

  html .vip-floating-dock .vp-icon,
  html .vip-floating-dock-brand-icon {
    width: 1.0625rem;
    height: 1.0625rem;
    font-size: 1.0625rem;
  }

  html .vip-floating-dock-top .vp-icon {
    width: 1rem;
    height: 1rem;
    font-size: 1rem;
  }
}

@media (hover: none) {
  html .vip-floating-dock-label,
  html .vip-floating-dock-cluster-label {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  html .vip-floating-dock-label,
  html .vip-floating-dock-cluster-label,
  html .vip-floating-dock .vip-floating-dock-fab,
  html .vip-floating-dock-cluster-fan,
  html .vip-floating-dock-cluster-fan-item,
  html .vip-floating-dock-contact-panel,
  html .vip-floating-dock-contact-platform,
  html .vip-floating-dock-cluster-fan-fab > :is(.vp-icon, .vip-floating-dock-preset-icon, .vip-floating-dock-brand-icon),
  html .vip-floating-dock-top .vp-icon,
  html .vip-floating-dock-theme-icons,
  html .vip-floating-dock-theme-icons .vp-icon,
  html .vip-floating-dock-fade-enter-active,
  html .vip-floating-dock-fade-leave-active {
    transition: none;
  }

  html .vip-floating-dock .vip-floating-dock-fab.vip-floating-dock-top:hover {
    transform: none;
  }

  html .vip-floating-dock .vip-floating-dock-fab.vip-floating-dock-top:hover .vp-icon,
  html .vip-floating-dock-cluster-fan-item:hover .vip-floating-dock-cluster-fan-fab > :is(.vp-icon, .vip-floating-dock-preset-icon, .vip-floating-dock-brand-icon) {
    transform: none;
  }

  html .vip-floating-dock-theme .vip-floating-dock-theme-icons,
  html .vip-floating-dock-theme:hover .vip-floating-dock-theme-icons,
  html .vip-floating-dock-theme:active .vip-floating-dock-theme-icons {
    transition: none;
    transform: none;
  }
}
`
