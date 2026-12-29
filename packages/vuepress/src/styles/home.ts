/**
 * 首页 Hero 与功能卡片视觉：顶部留白、实色按钮、实色标题与卡片。
 *
 * - 继承 hope 结构：保留上游 hero 布局，功能区按容器宽度排布，只增强视觉层次
 * - 现代主流平面质感：实色表面 + 细描边 + 柔和投影，强调色用于按钮、图标与交互反馈
 * - 按钮与功能卡片悬停轻微上浮，动效克制，跟随 hope 的过渡节奏
 *
 * 依赖的上游结构（升级 theme-hope 时需核对）：
 * `.vp-page.vp-project-home`、`.vp-hero-info-wrapper`、`.vp-hero-info`、`.vp-hero-infos`、
 * `#main-title.vp-hero-title`、`#main-description`、`.vp-hero-actions`、`.vp-hero-action`、
 * `.vp-feature`、`.vp-features`、`.vp-feature-item`、`.vp-feature-title`、`.vp-feature-details`。
 */
export const VIP_HOME_STYLES = `
/* ---------- Hero：加大顶部留白，保持纯净背景 ---------- */
html .vp-page.vp-project-home .vp-hero-info-wrapper:not(.hero-fullscreen) {
  padding-block: clamp(4.75rem, 9vh, 7rem) clamp(2.75rem, 5vh, 4rem);
}

/* ---------- 标题 / 描述：实色标题，描述轻混强调色 ---------- */
html .vp-page.vp-project-home #main-title.vp-hero-title {
  margin: 0 0 0.75rem;

  /* 上游默认用渐变背景 + 透明字填充做渐变字，这里整体还原为实色 */
  background: none;
  -webkit-background-clip: initial;
  background-clip: initial;
  color: var(--vp-c-text-strong, var(--vp-c-text));
  -webkit-text-fill-color: currentcolor;

  font-family: var(--vp-font-heading);
  font-size: clamp(2.5rem, 5vw, 3.75rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.025em;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

html .vp-page.vp-project-home #main-description {
  color: color-mix(in srgb, var(--vp-c-accent) 24%, var(--vp-c-text-mute));
  text-wrap: balance;
}

/* ---------- Hero 按钮：实色胶囊，主按钮强调色实底 ---------- */
html .vp-page.vp-project-home .vp-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 2rem;
}

html .vp-page.vp-project-home .vp-hero-action {
  position: relative;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;

  box-sizing: border-box;
  min-width: 0;
  min-height: 2.75rem;
  margin: 0;
  padding: 0.65rem 1.4rem;
  overflow: hidden;
  border: 1px solid var(--vip-color-border);
  border-radius: 999px;

  background: var(--vip-panel-bg);
  box-shadow: var(--vip-shadow-float-sm);
  color: color-mix(in srgb, var(--vp-c-accent) 30%, var(--vp-c-text));

  font-size: 1rem;
  font-weight: 500;
  line-height: 1.4;
  text-align: center;
  text-decoration: none;

  transition:
    color var(--vip-motion-fast) var(--vip-motion-ease),
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    border-color var(--vip-motion-fast) var(--vip-motion-ease),
    box-shadow var(--vip-motion-normal) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vp-page.vp-project-home .vp-hero-action:hover {
  border-color: var(--vip-accent-border);
  background: var(--vip-card-bg-hover);
  color: var(--vp-c-accent);
  box-shadow: var(--vip-shadow-card-hover);
  transform: translateY(-2px);
}

html .vp-page.vp-project-home .vp-hero-action:active {
  transform: translateY(0) scale(0.97);
}

html .vp-page.vp-project-home .vp-hero-action.primary {
  border-color: transparent;
  background: var(--vp-c-accent);
  box-shadow: 0 8px 20px -10px color-mix(in srgb, var(--vp-c-accent) 60%, transparent);
  color: var(--vp-c-white);
  font-weight: 600;
}

html .vp-page.vp-project-home .vp-hero-action.primary:hover {
  border-color: transparent;
  background: var(--vp-c-accent-hover, var(--vp-c-accent));
  color: var(--vp-c-white);
  filter: brightness(1.04);
  transform: translateY(-2px);
}

html .vp-page.vp-project-home .vp-hero-action .vp-icon {
  flex: none;
  margin-inline-end: 0;
  color: currentColor;
}

/* ---------- 功能卡片：自适应列宽与主题色图标 ---------- */
html .vp-page.vp-project-home .vp-feature {
  container-type: inline-size;
  padding-block: 1.5rem 2.5rem;
}

/* 依实际可用宽度排版。四科总览和八个专栏优先排成完整的两列或四列。 */
html .vp-page.vp-project-home .vp-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, max(16rem, 25% - 0.75rem)), 1fr));
  gap: 1rem;
  border: 0;
}

@container (min-width: 33rem) and (max-width: 67rem) {
  html .vp-page.vp-project-home .vp-features:has(> :last-child:is(:nth-child(4), :nth-child(8))) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

html .vp-page.vp-project-home .vp-feature-item {
  position: relative;

  min-width: 0;
  margin: 0;
  padding: 1.25rem 1.25rem 1.15rem;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.875rem;

  background: transparent;
  box-shadow: none;

  transition:
    border-color var(--vip-motion-normal) var(--vip-motion-ease),
    background-color var(--vip-motion-normal) var(--vip-motion-ease),
    box-shadow var(--vip-motion-normal) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vp-page.vp-project-home .vp-feature-item.link {
  cursor: pointer;
}

/* 用轻微上浮替代上游的 ➜ 箭头 */
html .vp-page.vp-project-home .vp-feature-item.link:hover::before {
  content: none;
  display: none;
}

html .vp-page.vp-project-home .vp-feature-item.link:hover {
  border-color: var(--vip-accent-border);
  background: var(--vip-card-bg-hover);
  box-shadow: var(--vip-shadow-card-hover);
  transform: translateY(-3px);
}

html .vp-page.vp-project-home .vp-feature-item.link:active {
  transform: translateY(-1px) scale(0.99);
}

html .vp-page.vp-project-home .vp-feature-title {
  position: relative;
  z-index: 1;

  display: flex;
  align-items: center;
  gap: 0.625rem;

  margin: 0 0 0.625rem;
  color: color-mix(in srgb, var(--vp-c-accent) 26%, var(--vp-c-text-strong, var(--vp-c-text)));
  font-family: var(--vp-font-heading);
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.35;
}

html .vp-page.vp-project-home .vp-feature-title .vp-icon {
  flex: none;
  box-sizing: content-box;
  width: 1.15rem;
  height: 1.15rem;
  margin-inline-end: 0;
  padding: 0;
  background: transparent;
  box-shadow: none;
  color: var(--vp-c-accent);
  font-size: 1.15rem;
  vertical-align: middle;

  transition:
    background-color var(--vip-motion-normal) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vp-page.vp-project-home .vp-feature-item.link:hover .vp-feature-title .vp-icon {
  transform: scale(1.06);
}

html .vp-page.vp-project-home .vp-feature-details {
  position: relative;
  z-index: 1;
  margin: 0;
  color: var(--vp-c-text-mute);
  font-size: 0.875rem;
  line-height: 1.65;
}

@media (max-width: 959px) {
  html .vp-page.vp-project-home .vp-hero-info-wrapper:not(.hero-fullscreen) {
    padding-block: 3.75rem 2.5rem;
  }

  html .vp-page.vp-project-home .vp-hero-info {
    padding-inline: 1.5rem;
  }

  html .vp-page.vp-project-home .vp-hero-infos {
    width: 100%;
    max-width: 36rem;
    margin: 0 auto;
  }

  html .vp-page.vp-project-home #main-title.vp-hero-title {
    margin: 0 0 0.75rem;
    font-size: clamp(2rem, 6vw, 2.5rem);
    line-height: 1.2;
  }

  html .vp-page.vp-project-home #main-description {
    max-width: 30rem;
    margin: 0 auto;
    font-size: 1.0625rem;
    line-height: 1.7;
  }

  /* 操作区改为弹性布局：平板横向排列、手机纵向铺满，不再因自然折行导致参差不齐 */
  html .vp-page.vp-project-home .vp-hero-actions {
    justify-content: center;

    box-sizing: border-box;
    width: 100%;
    max-width: 34rem;
    margin: 1.75rem auto 0;
    padding: 0;

    text-align: center;
  }

  html .vp-page.vp-project-home .vp-hero-action {
    min-height: 2.75rem;
    padding: 0.65rem 1.25rem;
    font-size: 0.9375rem;
  }

  html .vp-page.vp-project-home .vp-feature {
    padding-block: 1.25rem 2rem;
  }
}

@media (max-width: 719px) {
  html .vp-page.vp-project-home .vp-hero-info-wrapper:not(.hero-fullscreen) {
    padding-block: 2.875rem 2rem;
  }

  html .vp-page.vp-project-home .vp-hero-info {
    padding-inline: 1.25rem;
  }

  html .vp-page.vp-project-home #main-title.vp-hero-title {
    margin-bottom: 0.625rem;
    font-size: clamp(1.75rem, 8.5vw, 2.125rem);
    line-height: 1.22;
  }

  html .vp-page.vp-project-home #main-description {
    max-width: 24rem;
    font-size: 0.9688rem;
    line-height: 1.65;
  }

  html .vp-page.vp-project-home .vp-hero-actions {
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
    gap: 0.625rem;

    max-width: 19rem;
    margin-top: 1.75rem;
  }

  html .vp-page.vp-project-home .vp-hero-action {
    width: 100%;
    min-height: 2.875rem;
    padding: 0.75rem 1.25rem;
    font-size: 0.9688rem;
  }

  html .vp-page.vp-project-home .vp-feature-item {
    padding: 1rem 1rem 0.9375rem;
    border-radius: 1rem;
  }
}

@media (max-width: 419px) {
  html .vp-page.vp-project-home #main-title.vp-hero-title {
    font-size: clamp(1.5rem, 7.75vw, 2rem);
  }

  html .vp-page.vp-project-home #main-description {
    max-width: 21rem;
    font-size: 0.9375rem;
  }

  html .vp-page.vp-project-home .vp-hero-actions {
    max-width: 17.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  html .vp-page.vp-project-home .vp-hero-action:hover,
  html .vp-page.vp-project-home .vp-feature-item.link:hover {
    transform: none;
  }
}
`
