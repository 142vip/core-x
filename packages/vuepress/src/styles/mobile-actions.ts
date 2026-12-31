import { VIP_COMPACT_TOC_QUERY } from '../constants'

/**
 * 左下角移动端悬浮操作组样式：侧边栏展开 / 收起与文章目录切换。
 *
 * 与右下角 Dock 使用同一套实色按钮视觉与 hover / active 动效，
 * 窄屏（<1280px）展示目录按钮，手机（<=719px）追加侧边栏按钮。
 *
 * 依赖的上游结构（升级 theme-hope 时需核对）：
 * `.vp-navbar .vp-toggle-sidebar-button`、`.theme-container.sidebar-open`。
 */
export const VIP_MOBILE_ACTIONS_STYLES = `
html .vip-mobile-actions {
  display: none;
}

/* 操作组接管移动端侧边栏入口后，隐藏导航栏左上角的旧入口 */
@media (max-width: 719px) {
  html.vip-mobile-actions-sidebar .vp-navbar .vp-toggle-sidebar-button {
    display: none !important;
  }
}

@media ${VIP_COMPACT_TOC_QUERY} {
  html .vip-mobile-actions {
    position: fixed;
    z-index: 126;
    inset-inline-start: var(--vip-fab-start);
    bottom: var(--vip-fab-bottom);

    display: flex;
    align-items: center;
    gap: 0.625rem;

    pointer-events: none;
  }

  html .vip-mobile-actions .vip-mobile-fab {
    position: relative;
    display: none;
    align-items: center;
    justify-content: center;

    box-sizing: border-box;
    width: var(--vip-fab-size);
    height: var(--vip-fab-size);
    margin: 0;
    padding: 0;
    border: 1px solid var(--vip-fab-border);
    border-radius: var(--vip-radius);

    background: var(--vip-fab-bg);
    box-shadow: var(--vip-fab-shadow);
    color: var(--vip-fab-fg);

    font-family: inherit;
    line-height: 1;
    cursor: pointer;
    pointer-events: auto;
    -webkit-tap-highlight-color: transparent;

    transition:
      background-color var(--vip-motion-fast) var(--vip-motion-ease),
      border-color var(--vip-motion-fast) var(--vip-motion-ease),
      color var(--vip-motion-fast) var(--vip-motion-ease),
      box-shadow var(--vip-motion-fast) var(--vip-motion-ease),
      transform var(--vip-motion-normal) var(--vip-motion-ease);
  }

  html .vip-mobile-actions .vip-mobile-fab:hover {
    border-color: var(--vip-fab-active-border);
    background: var(--vip-fab-bg-hover);
    color: var(--vip-link);
  }

  html .vip-mobile-actions .vip-mobile-fab:active {
    transform: scale(0.96);
  }

  html .vip-mobile-actions .vip-mobile-fab:focus-visible {
    outline: 2px solid var(--vp-c-accent);
    outline-offset: 2px;
  }

  html .vip-mobile-actions .vip-mobile-fab.is-active {
    border-color: var(--vip-fab-active-border);
    background: var(--vip-fab-bg-active);
    box-shadow:
      inset 0 0 0 1px var(--vip-fab-active-border),
      var(--vip-fab-shadow);
    color: var(--vip-link);
  }

  html .vip-mobile-actions .vp-icon {
    display: block;
    width: 1.125rem;
    height: 1.125rem;
    font-size: 1.125rem;
    color: currentColor;
  }

  /* 目录按钮：窄屏常驻；侧边栏按钮：仅手机（<=719px）展示 */
  html .vip-mobile-actions .vip-mobile-fab-toc {
    display: inline-flex;
  }
}

/* 手机（<=719px）追加侧边栏按钮；侧栏打开时操作组由 surface 统一隐藏。 */
@media (max-width: 719px) {
  html .vip-mobile-actions .vip-mobile-fab-sidebar {
    display: inline-flex;
  }
}
`
