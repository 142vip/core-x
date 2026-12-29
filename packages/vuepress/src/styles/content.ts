/**
 * 正文内容区块样式：正文着色、更新日志、贡献者与文档表格。
 *
 * 更新日志与贡献者由 `@vuepress/plugin-git` 注入到 `[vp-content]` 末尾（与 `#markdown-content` 同级）：
 * - 正文沿用站点文字颜色，强调色用于链接与交互反馈
 * - 更新日志：摘要保留行内 Markdown，窄屏优先显示提交编号和日期
 * - 贡献者：由包内 `GitContributors` 组件渲染为无序列表（不可点击跳转）
 * - 文档表格：外层 `.vip-table-wrapper` 承担圆角边框与横向滚动，内部 table 保持原生布局撑满容器
 *
 * 依赖的上游结构与类名（升级插件时需核对）：
 * `.vp-changelog-wrapper`、`.vp-changelog-header`、`.vp-latest-updated`、`.vp-changelog-icon`、
 * `.vp-changelog-menu-icon`、`.vp-changelog-list`、`.vp-changelog-item-commit`、`.vp-changelog-item-tag`、
 * `.vp-changelog-hash`、`.vp-changelog-message`、`.vp-changelog-date`、`.vp-changelog-tag`、
 * `.vp-contributors`、`.vp-contributor`、`.vp-contributor-avatar`、`.vp-contributor-name`、
 * `#doc-changelog`、`#doc-contributors`。
 */
export const VIP_CONTENT_STYLES = `
/* 锚点偏移不占布局空间，避免贡献者标题覆盖前一行的日志按钮。 */
html [vp-content] > :is(#doc-changelog, #doc-contributors) {
  margin-block: 1.5rem 0.5rem;
  padding-top: 0;
  scroll-margin-top: calc(var(--navbar-height) + 1rem);
}

/* 页面标题：实色标题，与首页标题呼应 */
html .vp-page-title h1 {
  color: var(--vp-c-text-strong, var(--vp-c-text));
  font-family: var(--vp-font-heading);
  letter-spacing: -0.02em;
}

@media (max-width: 419px) {
  html .vp-page-title h1 {
    font-size: clamp(1.5rem, 7.5vw, 1.875rem);
    line-height: 1.35;
    text-wrap: balance;
  }
}

/* 正文保持中性色，主题色只用于链接、焦点和必要的状态提示。 */
html [vp-content] {
  color: var(--vp-c-text);
  overflow-wrap: anywhere;
}

html [vp-content] :is(h2, h3, h4, strong) {
  color: var(--vp-c-text-strong, var(--vp-c-text));
}

html [vp-content] :is(h2, h3, h4) {
  font-family: var(--vp-font-heading);
  line-height: 1.45;
}

html [vp-content] :is(p, li) {
  line-height: 1.8;
}

html [vp-content] a:not(.header-anchor) {
  color: var(--vp-c-accent);
  text-decoration: none;
  transition: color var(--vip-motion-fast) var(--vip-motion-ease);
}

html [vp-content] a:not(.header-anchor):hover {
  color: var(--vp-c-accent-hover);
  text-decoration: none;
}

html [vp-content] a:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 3px;
}

/* 行内代码可以换行，但不改变 pre 的空格、缩进和语法高亮。 */
html [vp-content] :not(pre) > code {
  padding: 0.12em 0.34em;
  border: 0;
  border-radius: 0.25rem;
  background: color-mix(in srgb, var(--vp-c-text) 7%, transparent);
  color: inherit;
  font: 0.89em/1.5 var(--vp-font-mono);
  overflow-wrap: anywhere;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

html [vp-content] blockquote {
  margin: 1.25rem 0;
  padding: 0.125rem 1rem;
  border: 0;
  border-inline-start: 3px solid var(--vp-c-border);
  border-radius: 0;
  background: transparent;
  color: var(--vp-c-text-mute);
}

html [vp-content] :is(blockquote, .hint-container:not(.details)) > :first-child {
  margin-block-start: 0;
}

html [vp-content] :is(blockquote, .hint-container:not(.details)) > :last-child {
  margin-block-end: 0;
}

/* 语义色保留在标题和图标，正文使用同一阅读色。details 由业务页控制展开与打印。 */
html [vp-content] .hint-container {
  margin-inline: 0;
}

html [vp-content] .hint-container:not(.details) {
  margin-block: 1.25rem;
  padding: 0.875rem 1rem;
  border: none;
  border-radius: 0.625rem;
  background: color-mix(in srgb, var(--hint-c-title, var(--vp-c-accent)) 5%, var(--vp-c-bg));
  color: var(--vp-c-text);
  font-size: 0.9375rem;
}

html [vp-content] .hint-container > .hint-container-title {
  margin-block: 0 0.375rem;
  font-weight: 600;
  line-height: 1.5;
}

html [vp-content] .hint-container-title + p {
  margin-top: 0;
}

html [vp-content] details.hint-container {
  margin-block: 1rem;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.625rem;
  background: transparent;
  color: var(--vp-c-text);
}

html [vp-content] details.hint-container > summary {
  margin: -1rem;
  padding-block: 0.875rem;
  color: var(--vp-c-text);
  font-weight: 500;
}

html [vp-content] details.hint-container[open] > summary {
  margin-bottom: 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

html [vp-content] hr {
  height: 1px;
  border: 0;
  background: var(--vp-c-divider);
}

/* 仅处理独立插图，行内表情、徽章和公式保持原始尺寸。 */
html [vp-content] :is(p, figure) > img:only-child:not(.vp-icon, [no-view]) {
  display: block;
  max-width: 100%;
  height: auto;
  margin-inline: auto;
  border-radius: 0;
  cursor: zoom-in;
}

/* 长算式保留数学排版，只允许公式本身横向滚动。 */
html [vp-content] .katex-display {
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  padding-block: 0.375rem;
}

html [vp-content] .katex-display > .katex {
  width: max-content;
  margin-inline: auto;
}

html [vp-content] mark {
  color: inherit;
  background: color-mix(in srgb, #f5b83d 27%, transparent);
  border-radius: 0.1875rem;
  padding: 0.06em 0.18em;
}

html [vp-content] .katex { font-size: 1.06em; }

html [vp-content] .echarts-wrapper {
  margin: 1rem 0 1.5rem;
  transition: none;
}

html [vp-content] .echarts-title {
  font: 600 1rem/1.5 var(--vp-font-heading);
  color: var(--vp-c-text);
}

html [vp-content] .echarts-container {
  min-height: clamp(16rem, 42vw, 24rem);
}

html [vp-content] .mermaid-wrapper {
  margin: 0 0 1.25rem;
  padding: 0.5rem 0;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  transition: none;
}

html [vp-content] .mermaid-content > svg {
  max-width: 100%;
  height: auto;
}

/* 复杂导图按内容宽度局部滚动，避免整张图缩成难以辨认的小字。 */
@media screen {
  html [vp-content] .mermaid-content > svg[aria-roledescription="mindmap"]:has(.mindmap-node:nth-child(n+10)) {
    /* Mermaid 内联的 max-width 保留原图上限，短标题的小图不会被拉伸。 */
    width: 58rem;
    flex: none;
  }
}

html :is(.mermaid-content, .mermaid-preview) svg[aria-roledescription="mindmap"] {
  --vip-branch: color-mix(in srgb, var(--vp-c-accent) 38%, var(--vp-c-divider));
}

html svg[aria-roledescription="mindmap"] .edgePaths .edge {
  stroke: var(--vip-branch) !important;
  stroke-width: 2px !important;
  stroke-linecap: round;
}

html svg[aria-roledescription="mindmap"] .mindmap-node :is(.node-bkg, .label-container) {
  fill: color-mix(in srgb, var(--vp-c-accent) 8%, var(--vp-c-bg)) !important;
  stroke: var(--vip-branch) !important;
  stroke-width: 1px !important;
}

html svg[aria-roledescription="mindmap"] .mindmap-node.section-root .label-container {
  fill: color-mix(in srgb, var(--vp-c-accent) 21%, var(--vp-c-bg)) !important;
  stroke: var(--vp-c-accent) !important;
}

html svg[aria-roledescription="mindmap"] .mindmap-node :is(.nodeLabel, text, p, span) {
  fill: var(--vp-c-text) !important;
  color: var(--vp-c-text) !important;
}

html svg[aria-roledescription="mindmap"] .mindmap-node line {
  stroke: none !important;
}

html [vp-content] .mermaid-actions {
  margin-top: 1rem;
  line-height: 1;
}

html [vp-content] .mermaid-actions button {
  box-sizing: border-box;
  width: 2.75rem;
  height: 2.75rem;
  margin: 0;
  padding: 0.75rem;
  background: transparent;
  transition: color var(--vip-motion-fast) var(--vip-motion-ease),
    background-color var(--vip-motion-fast) var(--vip-motion-ease);
}

html [vp-content] .mermaid-actions button:is(:hover, :focus-visible) {
  background: var(--vp-c-control);
  color: var(--vp-c-accent);
}

/* 图表和照片共用遮罩色。透明 SVG 仍需主题底色，避免深浅主题切换后文字失去对比。 */
html .pswp {
  --pswp-bg: #080f1e;
  --pswp-transition-duration: var(--vip-motion-normal);
  --pswp-icon-stroke-width: 0;
  --pswp-icon-color: #fff;
}

html .pswp .pswp__button {
  border-radius: 50%;
  background: rgb(15 23 36 / 56%);
  color: white;
  opacity: 1;
  transition: background-color var(--vip-motion-fast) var(--vip-motion-ease);
}

html .pswp .pswp__top-bar .pswp__button {
  flex: 0 0 2.75rem;
  width: 2.75rem;
  height: 2.75rem;
  margin: 0;
}

html .pswp .pswp__top-bar .pswp__icn {
  inset: 0;
  margin: auto;
}

html .pswp .pswp__counter {
  min-width: 0;
  margin: 0 auto 0 0;
  line-height: 2.75rem;
  white-space: nowrap;
}

html .pswp .pswp__bg { backdrop-filter: blur(8px); }
html .pswp .pswp__button:hover { background: rgb(15 23 36 / 85%); }
html .pswp .pswp__button:focus-visible { outline: 2px solid white; }
html .pswp .pswp__top-bar {
  box-sizing: border-box;
  padding: max(0.625rem, env(safe-area-inset-top)) max(0.75rem, env(safe-area-inset-right));
  gap: 0.375rem;
}

html .pswp .pswp__button--arrow {
  width: 3.125rem;
  height: 3.125rem;
  margin: -1.5625rem 0.875rem 0;
}

html .pswp .pswp__button--arrow .pswp__icn {
  inset: 0;
  margin: auto;
}

html .pswp .pswp__counter { font-variant-numeric: tabular-nums; }

/* 占位图的圆角会随缩放放大。与正文、原图保持直角，切换时边缘不跳动。 */
html .pswp .pswp__img { border-radius: 0; }

body > .mermaid-preview {
  padding: clamp(0.75rem, 3vw, 2rem);
  background: rgb(16 20 28 / 88%);
  cursor: zoom-out;
  animation: vip-preview-in var(--vip-motion-normal) var(--vip-motion-ease);
}

body > .mermaid-preview svg {
  height: auto;
  box-sizing: border-box;
  padding: 0.75rem;
  border-radius: 0.5rem;
  background: var(--vp-c-bg);
}

@keyframes vip-preview-in {
  from { opacity: 0; }
}

/* 小屏也保留正文边距。代码、标题栏和选项卡只在最外层画一次轮廓。 */
html [vp-content] :is(div[class*="language-"], .vp-code-tabs, .code-block-with-title) {
  --code-border-radius: 0.625rem;
  box-sizing: border-box;
  max-width: 100%;
  margin: 1.25rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--code-border-radius);
  box-shadow: none;
  background: var(--code-c-bg, var(--vp-c-bg-alt));
}

@media (max-width: 719px) {
  html [vp-content] div[class*="language-"] {
    --code-line-number-width: 2.25rem;
    --code-font-size: 0.8125rem;
  }

  /* 给触屏复制按钮单独留位，避免覆盖第一行代码。 */
  html [vp-content] div[class*="language-"]:has(.vp-copy-code-button) {
    padding-top: 2rem;
  }

  html [vp-content] div[class*="language-"]:has(.vp-copy-code-button)::before {
    inset-inline: 0.875rem auto;
    top: 0.625rem;
    color: var(--vp-c-text-mute);
  }

  html [vp-content] div[class*="language-"]:has(.vp-copy-code-button) .line-numbers {
    top: 2rem;
  }

  html [vp-content] .vp-copy-code-button {
    top: 0.125rem;
    opacity: 1;
  }
}

html [vp-content] :is(.vp-code-tabs, .code-block-with-title) {
  overflow: hidden;
}

html [vp-content] :is(.vp-code-tab, .code-block-with-title) > div[class*="language-"] {
  margin: 0;
  border: 0;
  border-radius: 0;
}

html [vp-content] .vp-code-tabs div[class*="language-"]::before {
  content: none;
}

@media (max-width: 719px) {
  /* 代码选项卡已有标题栏，复制入口放在同一行。 */
  html [vp-content] .vp-code-tabs .vp-code-tabs-nav {
    margin-inline-end: 2.5rem;
  }

  html [vp-content] .vp-code-tabs div[class*="language-"]:has(.vp-copy-code-button) {
    padding-top: 0;
  }

  html [vp-content] .vp-code-tabs div[class*="language-"]:has(.vp-copy-code-button) .line-numbers {
    top: 0;
  }

  html [vp-content] .vp-code-tabs .vp-copy-code-button {
    top: -2.5rem;
  }
}

html [vp-content] div[class*="language-"] pre {
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  overflow-wrap: normal;
}

html [vp-content] .vp-tabs {
  border-color: var(--vp-c-divider);
  border-radius: 0.625rem;
}

html [vp-content] :is(.vp-tabs-nav, .vp-code-tabs-nav, .code-block-title-bar) {
  display: flex;
  margin: 0;
  padding-inline: 0.5rem;
  overflow-x: auto;
  border: 0;
  border-bottom: 1px solid var(--vp-c-divider);
  border-radius: 0;
  background: transparent;
  color: var(--vp-c-text-mute);
  scrollbar-width: thin;
}

html [vp-content] :is(.vp-tabs, .vp-code-tabs) :is(.vp-tab-nav, .vp-code-tab-nav) {
  flex: none;
  margin: 0;
  padding: 0.625rem 0.875rem;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--vp-c-text-mute);
  font-size: 0.875rem;
  line-height: 1.5;
  transition: color var(--vip-motion-fast) var(--vip-motion-ease);
}

html [vp-content] :is(.vp-tabs, .vp-code-tabs) :is(.vp-tab-nav, .vp-code-tab-nav)::before,
html [vp-content] :is(.vp-tabs, .vp-code-tabs) :is(.vp-tab-nav, .vp-code-tab-nav)::after {
  content: none;
}

html [vp-content] :is(.vp-tabs, .vp-code-tabs) :is(.vp-tab-nav, .vp-code-tab-nav):hover {
  color: var(--vp-c-text);
}

html [vp-content] :is(.vp-tabs, .vp-code-tabs) :is(.vp-tab-nav, .vp-code-tab-nav).active {
  box-shadow: inset 0 -2px var(--vp-c-accent);
  color: var(--vp-c-accent);
  font-weight: 600;
}

@media (max-width: 419px) {
  html [vp-content] :is(.vp-tabs, .vp-code-tabs) :is(.vp-tab-nav, .vp-code-tab-nav) {
    padding-inline: 0.4375rem;
    font-size: 0.8125rem;
  }
}

/* 编辑链接在左，时间始终靠右；空间不足时允许整组移到下一行。 */
html .vp-page-meta .update-time {
  margin-inline-start: auto;
  width: fit-content;
  max-width: 100%;
  font-size: 0.8125rem;
  line-height: 1.7;
  color: var(--vp-c-text-mute);
}

html .vp-page-meta .update-time time { white-space: nowrap; }

html .vp-page-meta .git-info {
  flex: 1 1 auto;
  min-width: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

/* 日志与正文共用底色，用字重和等宽日期列区分信息层级。 */
html [vp-content] .vp-changelog-wrapper {
  --changelog-bg: transparent;
  margin-block: 0.25rem 1rem;
  padding: 0;
  background: transparent;
  font-variant-numeric: tabular-nums;
}

html [vp-content] .vp-changelog-header {
  white-space: nowrap;
  flex-wrap: wrap;
  gap: 0.375rem;
  min-height: 2.75rem;
  padding: 0.5rem 0;
  font-weight: 500;
}

html [vp-content] .vp-latest-updated {
  order: 1;
  margin-inline-start: auto;
  display: inline-flex;
  align-items: center;
  min-width: 0;
  color: var(--vp-c-text);
  line-height: 1.5;
}

html [vp-content] .vip-updated-label {
  margin-inline-end: 0.375rem;
}

@media (max-width: 419px) {
  html [vp-content] .vp-latest-updated {
    font-size: 0.75rem;
  }

  html [vp-content] .vp-latest-updated :is(.vip-updated-label, .vp-changelog-icon) {
    display: none;
  }
}

html [vp-content] .vp-changelog-icon {
  flex: none;
  margin-inline-end: 0.375rem;
  color: var(--vp-c-text-mute);
}

html [vp-content] .vp-changelog-header > span:last-child {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  color: var(--vp-c-text-mute);
  font-size: 0.8125rem;
}

html [vp-content] .vp-changelog-menu-icon {
  flex: none;
  width: 1rem;
  height: 1rem;
  margin-inline-end: 0;
  color: var(--vp-c-text-subtle);
  transform: translateY(0);
  transition:
    color var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
  --icon: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
}

html [vp-content] .vp-changelog-header:hover .vp-changelog-menu-icon,
html [vp-content] .vp-changelog-wrapper.active .vp-changelog-menu-icon {
  color: var(--vp-c-accent);
}

html [vp-content] .vp-changelog-wrapper.active .vp-changelog-menu-icon {
  transform: rotate(180deg);
}

html [vp-content] .vp-changelog-list {
  margin-block: 0.25rem 0.75rem;
  padding-inline-start: 0;
}

html [vp-content] .vp-changelog-wrapper.active .vp-changelog-list {
  animation: vip-changelog-expand var(--vip-motion-normal) var(--vip-motion-ease);
}

@keyframes vip-changelog-expand {
  from {
    opacity: 0;
    transform: translateY(-0.25rem);
  }
}

html [vp-content] .vp-changelog-list > li {
  display: flex;
  align-items: baseline;
  flex-wrap: nowrap;
  gap: clamp(0.375rem, 1.5vw, 0.625rem);
  min-width: 0;
  padding-inline-start: 0;
}

html [vp-content] .vp-changelog-list > li::before {
  content: none;
}

html [vp-content] :is(.vp-changelog-tag, .vp-changelog-message) {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

html [vp-content] .vp-changelog-tag {
  max-width: 25%;
}

html [vp-content] .vp-changelog-message {
  flex: 1 1 0;
  margin: 0;
  line-height: 1.7;
}

html [vp-content] .vp-changelog-list :is(.vp-changelog-hash, code) {
  flex: none;
  white-space: nowrap;
}

html [vp-content] .vp-changelog-message a {
  color: var(--vp-c-accent);
}

html [vp-content] .vp-changelog-message strong {
  color: var(--vp-c-text);
  font-weight: 600;
}

html [vp-content] .vp-changelog-message del {
  opacity: 0.65;
}

html [vp-content] .vp-changelog-message code {
  padding: 0.125em 0.375em;
  border-radius: 0.3125rem;
  background: var(--vp-c-control);
  font-family: var(--vp-font-mono);
  font-size: 0.8125em;
}

html [vp-content] .vp-changelog-hash code,
html [vp-content] .vp-changelog-tag code {
  padding: 0;
  border: none;
  box-shadow: none;
  background: transparent;
  font-family: var(--vp-font-mono);
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
}

html [vp-content] .vp-changelog-tag code {
  font-weight: 500;
}

html [vp-content] a.vp-changelog-hash code {
  color: var(--vp-c-accent);
}

html [vp-content] .vp-changelog-date {
  flex: none;
  margin-inline-start: auto;
  color: var(--vp-c-text-mute);
  font-family: var(--vp-font-mono);
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Markdown 表格保留原生列对齐。只有实际过宽时才滚动，不按列数强制最小宽度。 */
html [vp-content] :is(.vip-table-wrapper, table) {
  max-width: 100%;
  box-sizing: border-box;
  margin-block: 1.25rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.625rem;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
}

html [vp-content] table {
  display: block;
  border-collapse: collapse;
  font-size: 0.9375rem;
  line-height: 1.65;
}

html [vp-content] .vip-table-wrapper > table {
  display: table;
  width: 100%;
  margin: 0;
  border: 0;
}

html [vp-content] table :is(th, td) {
  padding: 0.7rem 1rem;
  border: 0;
  border-bottom: 1px solid var(--vp-c-divider);
  vertical-align: top;
  overflow-wrap: normal;
  word-break: normal;
}

html [vp-content] table thead th {
  background: color-mix(in srgb, var(--vp-c-text) 4%, var(--vp-c-bg));
  color: var(--vp-c-text);
  font-weight: 600;
  white-space: nowrap;
}

html [vp-content] table tbody tr:nth-child(n) {
  background: transparent;
  border: none;
  transition: background-color var(--vip-motion-fast) var(--vip-motion-ease);
}

@media (hover: hover) {
  html [vp-content] table tbody tr:hover {
    background: var(--vp-c-bg-alt);
  }
}

html [vp-content] table tbody tr:last-child td {
  border-bottom: 0;
}

@media (max-width: 719px) {
  html [vp-content] table {
    font-size: 0.875rem;
  }

  html [vp-content] table :is(th, td) {
    padding: 0.5625rem 0.75rem;
  }

  html [vp-content] td {
    min-width: 4em;
    overflow-wrap: anywhere;
  }
}

/* ---------- 贡献者：上下排列的无序列表，超过 5 位折叠 ---------- */
html [vp-content] .vp-contributors {
  /* 覆盖上游插件的 flex 横向布局，改为上下排列的无序列表 */
  display: block;
  margin: 0.75rem 0 0.625rem;
  padding-inline-start: 1.375rem;
  list-style: disc outside;
}

html [vp-content] .vp-contributor {
  display: list-item;
  margin: 0.125rem 0;
  padding: 0;

  background: transparent;
  color: var(--vp-c-text);

  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.7;

  list-style: disc;
  cursor: default;
}

html [vp-content] .vp-contributor::marker {
  color: var(--vp-c-text-mute);
}

html [vp-content] .vp-contributor-avatar {
  display: inline-block;
  vertical-align: -0.3em;

  width: 1.25rem;
  height: 1.25rem;
  margin-inline-end: 0.375rem;

  border-radius: 50%;
  background: var(--vp-c-bg-alt);
  object-fit: cover;
}

html [vp-content] .vp-contributor-name {
  vertical-align: baseline;
  white-space: normal;
}

html [vp-content] .vp-contributors-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;

  box-sizing: border-box;
  height: 2rem;
  margin: 0 0 1.25rem;
  padding: 0 0.875rem;
  border: 1px solid var(--vip-color-border);
  border-radius: 999px;

  background: var(--vip-panel-bg);
  color: var(--vp-c-text-mute);

  font-family: inherit;
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1;
  cursor: pointer;

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    border-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html [vp-content] .vp-contributors-toggle:hover {
  border-color: var(--vip-fab-active-border);
  background: var(--vip-card-bg-hover);
  color: var(--vp-c-accent);
}

html [vp-content] .vp-contributors-toggle:active {
  transform: scale(0.97);
}

html [vp-content] .vp-contributors-toggle:focus-visible {
  outline: 2px solid var(--vp-c-accent);
  outline-offset: 2px;
}

html [vp-content] .vp-contributors-toggle-icon {
  display: inline-block;

  width: 0.875rem;
  height: 0.875rem;

  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") center / contain no-repeat;

  transition: transform var(--vip-motion-normal) var(--vip-motion-ease);
}

html [vp-content] .vp-contributors-toggle.is-expanded .vp-contributors-toggle-icon {
  transform: rotate(180deg);
}

@media (max-width: 719px) {
  html [vp-content] .vp-contributors {
    padding-inline-start: 1.25rem;
  }

  html [vp-content] .vp-contributor {
    font-size: 0.9375rem;
    line-height: 1.65;
  }
}
`
