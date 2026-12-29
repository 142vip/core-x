/**
 * 滚动条视觉统一：页面、侧边栏、目录、下拉菜单、搜索结果与代码块。
 *
 * 上游 theme-hope 默认给 webkit 滚动条加了 10% 黑轨道与强调色滑块；
 * 这里统一为 4px 透明轨道 + 中性半透明圆角滑块，亮暗色分别取中性灰。
 *
 * 注意：Chrome 121+ 只要设置了标准属性 `scrollbar-width` / `scrollbar-color`（非 auto），
 * 就会忽略 `::-webkit-scrollbar` 伪元素。因此按浏览器能力分支：
 * - 支持 webkit 伪元素的浏览器：重置标准属性为 auto，统一走 4px 细滚动条
 * - 仅支持标准属性的浏览器（Firefox）：退化为 `thin` + 配色
 */
export const VIP_SCROLLBAR_STYLES = `
:root {
  --vip-scrollbar-size: 4px;
  --vip-scrollbar-radius: 999px;
  --vip-scrollbar-thumb: rgb(0 0 0 / 22%);
  --vip-scrollbar-thumb-hover: rgb(0 0 0 / 38%);
  --vip-scrollbar-thumb-active: rgb(0 0 0 / 52%);
  --vip-scrollbar-track: transparent;
}

:root[data-theme="dark"] {
  --vip-scrollbar-thumb: rgb(255 255 255 / 24%);
  --vip-scrollbar-thumb-hover: rgb(255 255 255 / 40%);
  --vip-scrollbar-thumb-active: rgb(255 255 255 / 56%);
}

/* Chromium / Safari：重置标准属性，避免其覆盖下面的 ::-webkit-scrollbar 细滚动条 */
@supports selector(::-webkit-scrollbar) {
  html body,
  html :is(
    .vp-sidebar,
    .vp-nav-screen,
    .vp-toc-wrapper,
    .vp-dropdown,
    .vp-search-result-wrapper,
    .vp-search-suggestions,
    .vp-appearance-dropdown,
    .vp-page-meta,
    pre,
    div[class*="language-"],
    table
  ) {
    scrollbar-width: auto;
    scrollbar-color: auto;
  }
}

/* Firefox：仅支持标准属性，使用 thin 与自定义配色 */
@supports not selector(::-webkit-scrollbar) {
  html body,
  html :is(
    .vp-sidebar,
    .vp-nav-screen,
    .vp-toc-wrapper,
    .vp-dropdown,
    .vp-search-result-wrapper,
    .vp-search-suggestions,
    .vp-appearance-dropdown,
    .vp-page-meta,
    pre,
    div[class*="language-"],
    table
  ) {
    scrollbar-width: thin;
    scrollbar-color: var(--vip-scrollbar-thumb) var(--vip-scrollbar-track);
  }

  @media (hover: hover) {
    html :is(
      .vp-sidebar,
      .vp-nav-screen,
      .vp-toc-wrapper,
      .vp-dropdown,
      .vp-search-result-wrapper,
      .vp-search-suggestions
    ):hover {
      scrollbar-color: var(--vip-scrollbar-thumb-hover) var(--vip-scrollbar-track);
    }
  }
}

/* WebKit：全局 4px，透明轨道，圆角滑块 */
html::-webkit-scrollbar,
html *::-webkit-scrollbar {
  width: var(--vip-scrollbar-size);
  height: var(--vip-scrollbar-size);
}

/* 内部滚动区域的宽度由上游按容器单独声明，需要更高权重覆盖 */
html :is(
  .vp-sidebar,
  .vp-nav-screen,
  .vp-toc-wrapper,
  .vp-dropdown,
  .vp-search-result-wrapper,
  .vp-search-suggestions,
  .vp-appearance-dropdown,
  .vp-page-meta
)::-webkit-scrollbar {
  width: var(--vip-scrollbar-size);
  height: var(--vip-scrollbar-size);
}

html::-webkit-scrollbar-track,
html::-webkit-scrollbar-track-piece,
html::-webkit-scrollbar-corner,
html *::-webkit-scrollbar-track,
html *::-webkit-scrollbar-track-piece,
html *::-webkit-scrollbar-corner,
html :is(
  .vp-sidebar,
  .vp-nav-screen,
  .vp-toc-wrapper,
  .vp-dropdown,
  .vp-search-result-wrapper,
  .vp-search-suggestions,
  .vp-appearance-dropdown,
  .vp-page-meta
)::-webkit-scrollbar-track,
html :is(
  .vp-sidebar,
  .vp-nav-screen,
  .vp-toc-wrapper,
  .vp-dropdown,
  .vp-search-result-wrapper,
  .vp-search-suggestions,
  .vp-appearance-dropdown,
  .vp-page-meta
)::-webkit-scrollbar-track-piece {
  border-radius: 0;
  background: var(--vip-scrollbar-track);
}

html::-webkit-scrollbar-thumb,
html *::-webkit-scrollbar-thumb {
  border: 0;
  border-radius: var(--vip-scrollbar-radius);
  background: var(--vip-scrollbar-thumb);
}

html :is(
  .vp-sidebar,
  .vp-nav-screen,
  .vp-toc-wrapper,
  .vp-dropdown,
  .vp-search-result-wrapper,
  .vp-search-suggestions,
  .vp-appearance-dropdown,
  .vp-page-meta
)::-webkit-scrollbar-thumb:vertical,
html :is(
  .vp-sidebar,
  .vp-nav-screen,
  .vp-toc-wrapper,
  .vp-dropdown,
  .vp-search-result-wrapper,
  .vp-search-suggestions,
  .vp-appearance-dropdown,
  .vp-page-meta
)::-webkit-scrollbar-thumb:horizontal {
  border: 0;
  border-radius: var(--vip-scrollbar-radius);
  background: var(--vip-scrollbar-thumb);
}

html::-webkit-scrollbar-thumb:hover,
html *::-webkit-scrollbar-thumb:hover,
html :is(
  .vp-sidebar,
  .vp-nav-screen,
  .vp-toc-wrapper,
  .vp-dropdown,
  .vp-search-result-wrapper,
  .vp-search-suggestions,
  .vp-appearance-dropdown,
  .vp-page-meta
)::-webkit-scrollbar-thumb:hover {
  border: 0;
  border-radius: var(--vip-scrollbar-radius);
  background: var(--vip-scrollbar-thumb-hover);
}

html::-webkit-scrollbar-thumb:active,
html *::-webkit-scrollbar-thumb:active,
html :is(
  .vp-sidebar,
  .vp-nav-screen,
  .vp-toc-wrapper,
  .vp-dropdown,
  .vp-search-result-wrapper,
  .vp-search-suggestions,
  .vp-appearance-dropdown,
  .vp-page-meta
)::-webkit-scrollbar-thumb:active {
  border: 0;
  border-radius: var(--vip-scrollbar-radius);
  background: var(--vip-scrollbar-thumb-active);
}

/* 隐藏根滚动条：固定玻璃导航栏横跨视口顶部，视口滚动条会从其下方“穿过”非常突兀；
   隐藏后仍可用滚轮 / 触控板 / 键盘滚动，内部容器保留 4px 细滚动条。 */
html:root {
  scrollbar-width: none;
}

html:root::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}
`
