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
  border-radius: 0.75rem;
  box-shadow: 0 0 0 1px var(--vp-c-divider);
}

html .vip-contact figcaption {
  margin: 0.5rem 0 0;
  color: var(--vp-c-text-mute);
  font-size: 0.8125rem;
  line-height: 1.5;
}

html .vip-sponsors {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr));
  gap: 0.5rem 1rem;
  margin-block: 1.5rem;
  padding-block: 1rem;
  border-bottom: 1px solid var(--vp-c-divider);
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
  overflow-wrap: anywhere;
}

html .vip-sponsors a img {
  width: 2rem;
  height: 2rem;
  object-fit: contain;
}

html .vip-ad {
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  padding-block: 0.75rem;
}

html .vip-ad > small {
  grid-area: 1 / 2;
  padding: 0.1rem 0.375rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.25rem;
  font-size: 0.75rem;
}

html .vip-sponsors a:hover strong { color: var(--vp-c-accent); }

@media screen {
  html:has(.vip-outbound[open], .mermaid-preview) {
    overflow: hidden;
  }
}

html .vip-outbound {
  box-sizing: border-box;
  width: min(27rem, 100% - 2rem);
  max-height: calc(100dvh - 2rem);
  padding: clamp(1rem, 5vw, 1.5rem);
  border: 1px solid var(--vp-c-divider);
  border-radius: 1rem;
  box-shadow: 0 18px 64px rgb(0 0 0 / 18%);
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
  background: var(--vp-c-accent-bg);
  color: var(--vp-c-accent-text);
}

html .vip-outbound a:hover { background: var(--vp-c-accent-hover); }
html .vip-outbound button:hover { background: var(--vp-c-control-hover); }
@media print {
  html :is(.vip-sponsors, .vip-sponsors.compact, .vip-outbound),
  html .vip-outbound::backdrop {
    display: none;
  }
}
`
