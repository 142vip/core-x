/** 保留博客索引、分页和筛选行为。文章列表按阅读顺序排列，不给每篇摘要叠一层卡片。 */
export const VIP_BLOG_STYLES = `
html .vp-page .blog-page-wrapper {
  padding-block-start: 1.5rem;
  gap: clamp(1rem, 4vw, 4rem);
}

html .vp-blog-main .vp-article-type-wrapper {
  justify-content: flex-start;
  gap: 1.75rem;
  margin: 0;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 1rem;
}

html .vp-blog-main .vp-article-type {
  margin: 0;
}

html .vp-blog-main .vp-article-type a {
  padding-block: 0.875rem;
  transform: none;
}

html .vp-blog-main .vp-article-type::after {
  content: none;
}

html .vp-article-list .vp-article-wrapper {
  margin: 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

html .vp-article-list .vp-article-item {
  padding: 1.625rem 0;
  background: transparent;
  box-shadow: none;
}

html .vp-article-list .vp-article-cover {
  width: 100%;
  margin: 0 0 1rem;
  border-radius: var(--vip-radius);
}

html .vp-article-list .vp-article-hr,
html .vp-article-list .vp-article-title::after {
  display: none;
}

html .vp-article-list .vp-article-title {
  color: var(--vp-c-text-strong);
  transition: color var(--vip-motion-normal) var(--vip-motion-ease);
}

html .vp-article-list .vp-article-item:is(:hover, :focus-within) .vp-article-title,
html .vp-blog-main .vp-article-type:is(:hover, .active) a {
  color: var(--vip-link);
}

html .vp-article-list .vp-article-excerpt {
  margin-block: 0.375rem 0.75rem;
  color: var(--vp-c-text-mute);
  font-size: 0.9375rem;
}

html .vp-article-list .vp-article-excerpt p {
  line-height: 1.75;
}

/* 正文元信息和归档筛选项都使用同一组色值，不再按标签序号随机配色。 */
html .vp-page .page-info :is(.page-tag-item, .page-category-item),
html .theme-container :is(.vp-tag-list .vp-tag, .vp-category-list .vp-category) {
  padding: 0.2rem 0.5rem;
  border-radius: 0.375rem;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-mute);
  box-shadow: none;
  font: 500 0.8125rem/1.5 var(--vp-font);
  transform: none;
}

html .vp-page .page-info :is(.page-tag-item, .page-category-item).clickable:hover,
html .theme-container :is(.vp-tag-list .vp-tag, .vp-category-list .vp-category):is(.active, :hover) {
  background: var(--vip-accent-soft);
  color: var(--vip-link);
}

html .theme-container .vp-category-list .vp-category .vp-category-count {
  background: transparent;
  color: inherit;
}

html .vp-page .vp-blog-info-wrapper {
  flex-basis: clamp(15rem, 24vw, 19rem);
  min-width: 0;
  margin-inline-start: 0;
}

html .vp-page .vp-blog-info-wrapper .vp-blogger-info {
  background: transparent;
  box-shadow: none;
}

html .vp-page .vp-blogger-avatar {
  width: 4rem;
  height: 4rem;
}

html .vp-page .vp-blogger-name {
  margin: 0.875rem auto;
  font-size: 1.125rem;
  font-weight: 600;
}

/* 文字索引已提供归档链接，不再重复显示作者资料下的四个入口。 */
html .vp-page .vp-blogger-info .vp-blog-counts {
  display: none;
}

.vip-blog-index {
  font-size: 0.875rem;
  padding-inline: 0.375rem;
}

.vp-sidebar .vip-blog-index {
  padding: 0.75rem 1rem;
}

.vip-blog-switch {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.vip-blog-switch button {
  padding: 0;
  min-height: 2.75rem;
  min-width: 2.75rem;
  border: 0;
  background: transparent;
  color: var(--vip-muted);
  font: inherit;
  cursor: pointer;
  transition: color var(--vip-ease);
}

.vip-blog-switch button[aria-pressed="true"] {
  color: var(--vip-link);
  font-weight: 600;
}

.vip-blog-index > :is(ul, .vip-timeline) {
  max-height: 48vh;
  overflow-y: auto;
  margin: 0;
  padding: 0;
  list-style: none;
}

.vip-blog-index .vip-blog-archive {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding-block: 0.75rem;
  color: var(--vip-muted);
  font-size: 0.8125rem;
}

.vip-blog-links a,
.vip-timeline li a {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 2.75rem;
  color: var(--vip-nav-text);
  transition: color var(--vip-ease);
}

.vip-blog-switch button:hover,
.vip-blog-index a:hover,
.vip-timeline li a:hover {
  color: var(--vip-link);
}

.vip-blog-index :focus-visible,
.vip-timeline a:focus-visible {
  outline: 2px solid var(--vip-link);
  outline-offset: -2px;
}

/* 每个年份独立画轨道，首尾节点之间才有连线。切换字号时节点跟着行高居中。 */
.vip-timeline {
  padding: 1rem 0;
}

.vip-timeline > p {
  color: var(--vip-muted);
}

.vip-timeline h3 {
  margin: 1.5rem 0 0.625rem;
  font-size: 1.375rem;
  scroll-margin-top: calc(var(--navbar-height) + 1rem);
}

.vip-timeline.compact h3 {
  margin: 0.625rem 0 0.25rem;
  font-size: 1rem;
}

.vip-timeline ul {
  padding: 0;
  margin: 0;
  list-style: none;
}

.vip-timeline li {
  position: relative;
  display: grid;
  grid-template-columns: 1rem 5ch minmax(0, 1fr);
  gap: 0.75rem;
  align-items: center;
}

.vip-timeline.compact li {
  gap: 0.375rem;
}

.vip-timeline li:not(:last-child)::after {
  content: "";
  position: absolute;
  inset-inline-start: 0.5rem;
  top: 50%;
  height: 100%;
  border-inline-start: 1px solid var(--vp-c-divider);
}

.vip-timeline li::before {
  content: "";
  z-index: 1;
  justify-self: center;
  width: 0.375rem;
  height: 0.375rem;
  border: 1px solid var(--vip-link);
  border-radius: 50%;
  background: var(--vp-c-bg);
  transition: background-color var(--vip-ease);
}

.vip-timeline li:is(:hover, :focus-within)::before {
  background: var(--vip-link);
}

.vip-timeline time {
  font-size: 0.875em;
  font-variant-numeric: tabular-nums;
  color: var(--vip-muted);
  white-space: nowrap;
}

html .vp-blog-main .vp-pagination-list {
  gap: 0.75rem;
  justify-content: space-between;
}

html .vp-pagination .vp-pagination-number {
  height: auto;
  margin: 0;
  border: 0;
  gap: 0.375rem;
  flex-wrap: wrap;
}

html .vp-pagination .vp-pagination-number button {
  min-width: 2.375rem;
  min-height: 2.375rem;
  border-radius: 0.4375rem;
  color: var(--vip-link);
}

html .vp-pagination .vp-pagination-number button::before {
  content: none;
}

html .vp-pagination .vp-pagination-number button:is(:hover, [aria-current="page"]) {
  background: var(--vip-accent-soft);
}

@media (max-width: 719px) {
  html .vp-page .blog-page-wrapper {
    padding: 0.75rem 1.25rem;
  }

  html .vp-pagination .vp-pagination-number button {
    min-width: 2.75rem;
    min-height: 2.75rem;
  }
}
`
