/**
 * 目录（TOC）增强样式：窄屏左下浮层面板 + 宽屏右侧悬浮目录。
 *
 * 视觉约定：
 * - 窄屏（<1280px）目录不再是正文顶部的折叠卡片，改为左下角实色浮层：
 *   与左下操作组的目录按钮联动，由 `#toc:has(.vp-toc-wrapper.open)` 控制显隐
 * - 窄屏目录项按标题层级递进缩进，当前项以主题色高亮
 * - 宽屏（>=1280px）目录常驻正文右侧，不占用正文流式高度
 * - 颜色、圆角与动效全部复用主题变量与 `--vip-*` 令牌，跟随亮暗模式
 *
 * 依赖的上游结构（升级 theme-hope 时需核对）：
 * `.theme-container.has-toc`、`.vp-toc-placeholder`、`#toc`、`.vp-toc-header`、
 * `.vp-toc-title`、`.vp-toc-toggle`、`.vp-toc-wrapper`、`.vp-toc-list`、
 * `.vp-toc-item`、`.vp-toc-link`、`.vp-toc-marker`。
 */
export const VIP_TOC_STYLES = `
:root {
  /* 宽屏右侧目录宽度，以及与正文之间的间距 */
  --vip-toc-width: 14rem;
  --vip-toc-offset: 1rem;
}

/* ---------- 窄屏（<1280px）：左下角浮层面板 ---------- */
@media (max-width: 1279.98px) {
  /* 目录脱离文档流，不占正文位置 */
  html .vp-toc-placeholder {
    position: static;
    top: auto;

    height: 0;
    min-height: 0;
    margin: 0;
    padding: 0;

    max-width: none;
  }

  html .vp-toc-placeholder #toc {
    position: fixed;
    z-index: 124;
    --panel-bottom: calc(var(--vip-fab-bottom) + var(--vip-fab-size) + 0.75rem);
    --panel-height: min(26rem, 60vh, 100dvh - var(--panel-bottom) - var(--navbar-height) - 1rem);

    inset-inline-start: var(--vip-fab-start);
    bottom: var(--panel-bottom);

    box-sizing: border-box;
    width: min(22rem, calc(100vw - var(--vip-fab-start) - var(--vip-fab-edge)));
    max-height: var(--panel-height);
    margin: 0;
    padding: 0.5rem 0.625rem 0.625rem;
    overflow: hidden;

    border: 1px solid var(--vip-color-border);
    border-radius: 1rem;

    background: var(--vp-c-bg);
    box-shadow: var(--vip-shadow-float-md);

    opacity: 0;
    visibility: hidden;
    transform: translateY(0.625rem);
    transform-origin: bottom left;
    pointer-events: none;

    transition:
      opacity var(--vip-motion-normal) var(--vip-motion-ease),
      transform var(--vip-motion-normal) var(--vip-motion-ease),
      visibility var(--vip-motion-normal) var(--vip-motion-ease);
  }

  /* 面板显隐由上游 .vp-toc-wrapper.open 决定，内部 toggle 仅保留给操作组触发 */
  html .vp-toc-placeholder #toc:has(.vp-toc-wrapper.open) {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
    pointer-events: auto;
  }

  /* 优先采用上游提供的本地化目录标题。 */
  html .vp-toc-placeholder #toc::before {
    content: var(--vip-toc-label, attr(aria-label));
    display: block;
    padding: 0.625rem 0.75rem;
    color: var(--vp-c-text);
    font-size: 0.9375rem;
    font-weight: 600;
  }

  html .vp-toc-placeholder .vp-toc-header {
    display: none;
  }

  html .vp-toc-placeholder #toc .vp-toc-wrapper {
    height: auto;
    max-height: calc(var(--panel-height) - 4rem);
    margin: 0;
    padding: 0;
    border: 0;
    overflow: hidden auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: var(--vp-c-border) transparent;
    transition: none;
  }

  html .vp-toc-placeholder .vp-toc-wrapper::-webkit-scrollbar {
    width: 4px;
  }

  html .vp-toc-placeholder .vp-toc-wrapper::-webkit-scrollbar-thumb {
    border-radius: 999px;
    background: var(--vp-c-border);
  }

  html .vp-toc-placeholder .vp-toc-list {
    margin: 0;
    padding: 0;
  }

  html .vp-toc-placeholder .vp-toc-item {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  html .vp-toc-placeholder .vp-toc-item + .vp-toc-item {
    margin-top: 0.125rem;
  }

  html .vp-toc-placeholder .vp-toc-link {
    position: relative;

    display: block;
    box-sizing: border-box;
    min-height: 2.25rem;
    max-width: 100%;
    padding: 0.5rem 0.625rem;
    border-radius: 0.625rem;

    overflow: hidden;

    color: var(--vp-c-text-mute);

    font-size: 0.8125rem;
    line-height: 1.4;
    overflow-wrap: anywhere;
    white-space: normal;

    transition:
      background-color var(--vip-motion-fast) var(--vip-motion-ease),
      color var(--vip-motion-fast) var(--vip-motion-ease),
      transform var(--vip-motion-fast) var(--vip-motion-ease);
  }

  /* 按标题层级递进缩进，父级更醒目、子级逐级淡化 */
  html .vp-toc-placeholder .vp-toc-link.level1,
  html .vp-toc-placeholder .vp-toc-link.level2 {
    padding-inline-start: 0.625rem;
    color: var(--vp-c-text);
    font-size: 0.875rem;
    font-weight: 500;
  }

  html .vp-toc-placeholder .vp-toc-link.level3 {
    padding-inline-start: 1.25rem;
  }

  html .vp-toc-placeholder .vp-toc-link.level4 {
    padding-inline-start: 1.875rem;
  }

  html .vp-toc-placeholder .vp-toc-link.level5 {
    padding-inline-start: 2.5rem;
  }

  html .vp-toc-placeholder .vp-toc-link.level6 {
    padding-inline-start: 3.125rem;
  }

  html .vp-toc-placeholder .vp-toc-item:hover > .vp-toc-link {
    background: var(--vip-menu-hover);
    color: var(--vp-c-text);
    transform: translateX(1px);
  }

  html .vp-toc-placeholder .vp-toc-item.active > .vp-toc-link {
    background: transparent;
    color: var(--vp-c-accent);
    font-weight: 600;
  }

  html .vp-toc-placeholder .vp-toc-marker {
    display: none;
  }
}

/* ---------- 宽屏（>=1280px）：常驻正文右侧 ---------- */
@media (min-width: 1280px) {
  html .vp-toc-placeholder {
    top: calc(var(--navbar-height) + 2rem);
  }

  html .vp-toc-placeholder #toc {
    position: absolute;
    inset-inline-start: calc(100% + var(--vip-toc-offset));
    bottom: auto;

    width: var(--vip-toc-width);
    min-width: 0;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    overflow: visible;

    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;

    opacity: 1;
    visibility: visible;
    transform: none;
    pointer-events: auto;
  }

  /* 1280–1439px 时原组件仍输出折叠按钮，常驻布局只显示标题，不保留无效焦点。 */
  html .vp-toc-placeholder #toc::before {
    content: var(--vip-toc-label, attr(aria-label));
    display: block;
    padding: 0 1rem 0.625rem;
    color: var(--vp-c-text);
    font-size: 0.875rem;
    font-weight: 600;
  }

  html .vp-toc-placeholder .vp-toc-header {
    position: absolute;
    inset: 0 0 auto auto;
    padding: 0;
  }

  html .vp-toc-placeholder .vp-toc-header :is(.vp-toc-title, .vp-toc-toggle) {
    display: none;
  }

  html .vp-toc-placeholder .vp-toc-wrapper {
    height: auto;
    max-height: calc(100dvh - var(--navbar-height) - 6rem);
    margin: 0;
    padding: 0;
    overflow: hidden auto;
    transition: none;
  }

  html .vp-toc-placeholder .vp-toc-wrapper.open {
    height: auto;
    margin: 0;
    padding: 0;
    border-top: 0;
  }

  html .vp-toc-placeholder .vp-toc-wrapper > .vp-toc-list {
    padding-inline-start: 8px;
  }

  html .vp-toc-placeholder .vp-toc-wrapper > .vp-toc-list::before {
    content: " ";

    position: absolute;
    inset-inline-start: 4px;
    top: 0;
    bottom: 0;
    z-index: -1;

    width: 2px;

    border-radius: 999px;
    background: var(--vp-c-border);
  }

  html .vp-toc-placeholder .vp-toc-marker {
    display: block;
    inset-inline-start: 4px;

    width: 2px;

    border-radius: 999px;
    background: var(--vp-c-accent);

    transition: top var(--vip-motion-normal) var(--vip-motion-ease);
  }

  html .vp-toc-placeholder .vp-toc-item {
    padding: 0 0.5rem;
  }

  html .vp-toc-placeholder .vp-toc-item > .vp-toc-link {
    color: var(--vp-c-text-mute);
    line-height: 1.5;
    transition:
      color var(--vip-motion-fast) var(--vip-motion-ease),
      transform var(--vip-motion-fast) var(--vip-motion-ease);
  }

  html .vp-toc-placeholder .vp-toc-item:hover > .vp-toc-link {
    color: var(--vp-c-accent);
    transform: translateX(1px);
  }

  html .vp-toc-placeholder .vp-toc-item.active > .vp-toc-link {
    color: var(--vp-c-accent);
    font-weight: 600;
  }
}

/* 1280–1439px：上游仅在 >=1440px 时为右侧目录预留空间，这里补齐正文的右侧留白 */
@media (min-width: 1280px) and (max-width: 1439.98px) {
  .theme-container.has-toc .vp-page,
  .theme-container.has-toc.no-sidebar .vp-page,
  .theme-container.has-toc.sidebar-collapsed .vp-page {
    padding-inline-end: calc(var(--vip-toc-width) + var(--vip-toc-offset) + 1.5rem);
  }
}

/* 手机：加大触控目标。 */
@media (max-width: 719px) {
  html .vp-toc-placeholder .vp-toc-link {
    min-height: 2.5rem;
    padding-block: 0.5625rem;
    font-size: 0.875rem;
  }

  html .vp-toc-placeholder .vp-toc-link.level1,
  html .vp-toc-placeholder .vp-toc-link.level2 {
    font-size: 0.9375rem;
  }
}
`
