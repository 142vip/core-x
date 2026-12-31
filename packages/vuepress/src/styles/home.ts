/** 沿用项目首页的 frontmatter 和插槽。无插图时居中，有图时把首屏的阅读起点留给标题。 */
export const VIP_HOME_STYLES = `
html .vp-project-home {
  --vip-home-gutter: clamp(1.25rem, 5vw, 4rem);
}

html .vp-project-home .vp-hero-info-wrapper:not(.hero-fullscreen) {
  padding-block: clamp(2.5rem, 5vw, 5rem);
}

html .vp-project-home :is(.vp-hero-info, .vp-feature) {
  padding-inline: var(--vip-home-gutter);
}

html .vp-project-home .vp-hero-info {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4%;
}

html .vp-project-home .vp-hero-image {
  order: 1;
  max-width: 42%;
  max-height: 20rem;
  margin: 0 auto;
  object-fit: contain;
}

html .vp-project-home .vp-hero-infos {
  min-width: 0;
  margin: 0;
}

html .vp-project-home .vp-hero-infos:only-child {
  text-align: center;
}

html .vp-project-home .vp-hero-infos:only-child :is(.vp-hero-actions, #main-description) {
  justify-content: center;
  margin-inline: auto;
}

html .vp-project-home #main-title {
  margin: 0;
  background: none;
  color: var(--vip-primary-bg);
  -webkit-text-fill-color: currentcolor;
  font: 750 clamp(2rem, 4.1vw, 3.6rem)/1.16 var(--vp-font-heading);
  letter-spacing: -0.035em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

html .vp-project-home #main-description {
  max-width: 28em;
  margin: 1.25rem 0 0;
  color: var(--vp-c-text-mute);
  font: 400 clamp(1.0625rem, 1.55vw, 1.25rem)/1.75 var(--vp-font);
  text-wrap: pretty;
}

html .vp-project-home .vp-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.875rem;
  margin: 2rem 0 0;
}

html .vp-project-home .vp-hero-actions .vp-hero-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  box-sizing: border-box;
  min-height: 2.75rem;
  margin: 0;
  padding: 0.625rem 1.375rem;
  border: 0;
  border-radius: 0.5rem;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-strong);
  font: 600 0.9375rem/1.5 var(--vp-font);
  text-decoration: none;
  transition: background-color var(--vip-motion-normal) var(--vip-motion-ease),
    color var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vp-project-home .vp-hero-action .vp-icon {
  margin-inline-end: 0;
  color: currentColor;
}

html .vp-project-home .vp-hero-actions .vp-hero-action.primary {
  background: var(--vip-primary-bg);
  color: var(--vip-primary-text);
}

html .vp-project-home .vp-hero-actions .vp-hero-action:hover {
  background: var(--vip-accent-soft);
  color: var(--vip-link);
}

html .vp-project-home .vp-hero-actions .vp-hero-action.primary:hover {
  background: color-mix(in srgb, var(--vip-primary-bg) 90%, black);
  color: var(--vip-primary-text);
}

/* 不按设备猜测列数。侧边留白和站点宽度都可能改变可用空间。 */
html .vp-project-home .vp-feature {
  container-type: inline-size;
  padding-block: 0 1.5rem;
}

html .vp-project-home .vp-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, max(15rem, 25% - 0.75rem)), 1fr));
  gap: 1rem;
  margin: 0;
  padding-block: 1.75rem;
  border-block: 1px solid var(--vp-c-divider);
}

@container (min-width: 31rem) and (max-width: 62.99rem) {
  html .vp-project-home .vp-features:has(> :last-child:is(:nth-child(4), :nth-child(8))) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

html .vp-project-home .vp-feature-item {
  min-width: 0;
  margin: 0;
  padding: 0.875rem;
  border-radius: var(--vip-radius);
  text-decoration: none;
  transition: background-color var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vp-project-home .vp-feature-item.link:hover::before {
  content: none;
}

html .vp-project-home .vp-feature-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 0.75rem;
  color: var(--vp-c-text-strong);
  font-size: 1.0625rem;
  line-height: 1.4;
  transition: color var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vp-project-home .vp-feature-title .vp-icon {
  flex: none;
  width: 1.375rem;
  height: 1.375rem;
  margin: 0;
  color: var(--vip-link);
  font-size: 1.375rem;
}

html .vp-project-home .vp-feature-details {
  margin: 0;
  color: var(--vp-c-text-mute);
  text-wrap: pretty;
  font-size: 0.9375rem;
  line-height: 1.75;
  overflow-wrap: anywhere;
}

html .vp-project-home .vp-feature-item.link:is(:hover, :focus-visible) {
  background: var(--vp-c-bg-soft);
}

html .vp-project-home .vp-feature-item.link:is(:hover, :focus-visible) .vp-feature-title {
  color: var(--vip-link);
}

@media (max-width: 959px) {
  html .vp-project-home .vp-hero-info {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }

  html .vp-project-home .vp-hero-image {
    order: 0;
    max-width: 75%;
    max-height: clamp(8rem, 32vw, 13rem);
  }

  html .vp-project-home #main-title {
    font-size: clamp(1.6rem, 8vw, 2.875rem);
  }

  html .vp-project-home #main-description {
    margin: 0.875rem auto 0;
    font-size: 1rem;
    text-wrap: balance;
  }

  html .vp-project-home .vp-hero-actions {
    justify-content: center;
    margin-top: 1.5rem;
  }
}

@media (max-width: 539px) {
  html .vp-project-home .vp-hero-info-wrapper:not(.hero-fullscreen) {
    padding-block: 1.75rem 2.25rem;
  }

  html .vp-project-home .vp-hero-actions .vp-hero-action {
    flex: 1 1 7rem;
    padding-inline: 0.75rem;
  }

  html .vp-project-home .vp-features {
    gap: 0.375rem;
    padding-block: 0.875rem;
  }

  html .vp-project-home .vp-feature-item {
    padding-inline: 0.25rem;
  }

  html .vp-project-home .vp-feature-title {
    margin-bottom: 0.375rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  html .vp-project-home .vp-hero-info * {
    animation: none !important;
    transition: none !important;
  }
}
`
