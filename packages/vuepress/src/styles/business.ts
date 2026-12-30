/** 首页、文章与 Dock 共用，关闭 Dock 时正文组件仍可独立使用。 */
export const VIP_BUSINESS_STYLES = `
html .vip-contact {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  max-width: 21rem;
  margin-inline: auto;
  gap: clamp(0.625rem, 3vw, 1.25rem);
}

html .vip-contact figure {
  min-width: 0;
  margin: 0;
  padding: 0;
  text-align: center;
}

html .vip-contact figure img {
  box-sizing: border-box;
  display: block;
  width: 100%;
  height: auto;
  padding: clamp(4px, 1vw, 7px);
  aspect-ratio: 1;
  object-fit: contain;
  background: white;
  color-scheme: light;
  filter: none;
  opacity: 1;
  /* 扫码留白由图片自身提供，浅色背景上不再叠加卡片边线。 */
  border: 0;
  border-radius: 0.5rem;
  box-shadow: none;
}

html .vip-contact figcaption {
  margin: 0.5rem 0 0;
  color: var(--vp-c-text-mute);
  font-size: 0.8125rem;
  line-height: 1.5;
}

/* 站点提供版权和部署地址，只有使用这组类名的业务页脚才改变布局。 */
html .vp-footer-wrapper:has(.site-footer-meta) {
  gap: 0.75rem 2rem;
  padding-block: 1.375rem;
}

html .vp-footer-wrapper :is(.site-footer-meta, .site-footer-license, .site-footer-links, .site-deploy-links) {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.25rem 0.625rem;
  font-size: 0.8125rem;
  line-height: 1.65;
  color: var(--vp-c-text-mute);
}

html .vp-footer-wrapper .site-footer-meta {
  flex-direction: column;
}

html .vp-footer-wrapper .site-footer-copyright {
  margin: 0;
  color: var(--vp-c-text);
}

html .vp-footer-wrapper .site-footer-divider {
  color: var(--vp-c-border);
}

html .vp-footer-wrapper :is(.site-footer-meta, .site-footer-license, .site-deploy-links) a {
  color: inherit;
  text-decoration: none;
  transition: color var(--vip-ease);
}

html .vp-footer-wrapper :is(.site-footer-meta, .site-footer-license, .site-deploy-links) a:is(:hover, :focus-visible) {
  color: var(--vip-link, var(--vp-c-accent));
}

html .vp-footer-wrapper .site-deploy-links {
  column-gap: 1rem;
  margin-top: 0.25rem;
}

html .vp-footer-wrapper .site-deploy-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 1.5rem;
}

html .vp-footer-wrapper .site-deploy-link svg {
  width: 1.05em;
  height: 1.05em;
}

@media screen and (max-width: 768px) {
  html .vp-footer-wrapper:has(.site-footer-meta) {
    display: grid;
    justify-content: center;
    padding-inline: 1rem;
    gap: 0.5rem;
  }

  html .vp-footer-wrapper:has(.site-footer-meta) :is(.vp-footer, .vp-copyright) {
    margin: 0;
  }

  html .vp-footer-wrapper .site-deploy-link {
    min-height: 2.25rem;
  }
}

html .vip-sponsors {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr));
  gap: 0.625rem;
  margin-block: 1.5rem;
  padding: 0;
}

html .vip-sponsors.compact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

html .vip-sponsors small {
  display: block;
  grid-column: 1 / -1;
  color: var(--vp-c-text-mute);
  font-size: 0.8125rem;
}

html .vip-sponsors a {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.75rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--vip-radius, 10px);
  transition: border-color var(--vip-motion-normal) var(--vip-motion-ease);
  overflow-wrap: anywhere;
}

html .vip-sponsors a img {
  width: 2rem;
  height: 2rem;
  object-fit: contain;
}

html .vip-sponsors a:is(:hover, :focus-visible) {
  border-color: var(--vip-link, var(--vp-c-accent));
}

html .vip-sponsors.compact a {
  padding: 0 0.75rem;
  font-size: 0.875rem;
}

html .vip-ad {
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  padding-inline-end: 1rem;
  border-radius: var(--vip-radius, 10px);
  background: var(--vp-c-bg-soft);
}

html .vip-ad a {
  border: 0;
}

html .vip-ad > small {
  grid-area: 1 / 2;
  padding: 0.1rem 0.375rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.25rem;
  font-size: 0.75rem;
}

html .vip-sponsors a:hover strong { color: var(--vip-link, var(--vp-c-accent)); }

@media screen {
  html:has(.vip-outbound[open], .vip-diagram-dialog[open]) {
    overflow: hidden;
  }
}

html .vip-outbound {
  box-sizing: border-box;
  width: min(27rem, 100% - 2rem);
  max-height: calc(100dvh - 2rem);
  padding: clamp(1rem, 5vw, 1.5rem);
  border: 0;
  border-radius: 0.875rem;
  box-shadow: var(--vip-shadow-float-md, 0 18px 64px rgb(0 0 0 / 18%));
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  overflow-wrap: anywhere;
}

html .vip-outbound[open] {
  animation: vip-dialog-in var(--vip-motion-normal) var(--vip-motion-ease);
}

@keyframes vip-dialog-in {
  from { opacity: 0; transform: translateY(0.5rem); }
}

html .vip-outbound::backdrop {
  background: rgb(12 19 30 / 48%);
  backdrop-filter: blur(4px);
}

html .vip-outbound h2 {
  margin: 0;
  padding: 0;
  border: none;
  font-size: 1.1875rem;
}

html .vip-outbound p {
  margin-block: 0.875rem;
  font-size: 0.9375rem;
  line-height: 1.7;
}

html .vip-outbound code {
  display: block;
  max-height: 7rem;
  overflow: auto;
  white-space: normal;
  padding: 0.75rem;
  background: var(--vp-c-bg-alt);
  border-radius: 0.5rem;
  font: 0.8125rem/1.6 var(--vp-font-mono);
  color: var(--vp-c-text);
}

html .vip-outbound footer {
  display: flex;
  justify-content: end;
  flex-wrap: wrap;
  gap: 0.625rem;
  margin-top: 1.25rem;
}

html .vip-outbound :is(a, button) {
  display: inline-grid;
  place-items: center;
  min-height: 2.75rem;
  padding-inline: 1rem;
  border: 0;
  border-radius: 0.5rem;
  background: var(--vp-c-control);
  color: inherit;
  font: 500 0.875rem var(--vp-font);
  cursor: pointer;
  text-decoration: none;
  transition: background-color var(--vip-motion-fast) var(--vip-motion-ease);
}

html .vip-outbound a {
  background: var(--vip-primary-bg, var(--vp-c-accent-bg));
  color: var(--vip-primary-text, var(--vp-c-accent-text));
}

html .vip-outbound a:hover { background: color-mix(in srgb, var(--vip-primary-bg, var(--vp-c-accent-bg)) 90%, black); }
html .vip-outbound button:hover { background: var(--vp-c-control-hover); }
@media print {
  html :is(.vip-sponsors, .vip-sponsors.compact, .vip-outbound),
  html .vip-outbound::backdrop {
    display: none;
  }
}
`
