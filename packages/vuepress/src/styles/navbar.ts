/**
 * 导航栏增强样式：多级下拉、文字高亮、移动端多级菜单。
 *
 * 注意：`NavbarDropdown` / `NavScreenMenu` 通过 `@theme-hope` 别名替换为包内组件后，
 * 上游组件携带的 `navbar-dropdown.scss` / `nav-screen-menu.scss` 不会随组件加载；
 * 桌面分组面板由共享 navigation.css 提供，导航屏和顶栏按钮样式在此维护。
 * 依赖的上游类名（升级 theme-hope 时需核对）：
 * `.vp-navbar`、`.vp-nav-item`、`.vp-nav-links`、`.vp-dropdown-title`、`.vp-dropdown`、
 * `.vip-menu-panel`、`.nav-screen-links`、`.navbar-links-item`、`.vp-nav-screen-menu*`。
 */
export const VIP_NAVBAR_STYLES = `
/* ---------- 导航栏高度与内边距：更紧凑的一体化顶栏 ---------- */
html:root {
  --navbar-height: 3.875rem;
  --navbar-padding-x: 1.25rem;
  --navbar-padding-y: 0.5rem;
  --navbar-mobile-height: 3.25rem;
  --navbar-mobile-padding-x: 0.875rem;
  --navbar-mobile-padding-y: 0.375rem;
}

/* 顶栏与页面同底色，仅用细发丝线与滚动投影做分隔，避免色块突兀。 */
#navbar.vp-navbar {
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  transition:
    background-color var(--vip-motion-normal) var(--vip-motion-ease),
    border-color var(--vip-motion-normal) var(--vip-motion-ease),
    box-shadow var(--vip-motion-normal) var(--vip-motion-ease);
}

/* 页面滚动后追加极轻投影，让顶栏与正文分层（纯 CSS 过渡，无布局抖动） */
#navbar.vp-navbar.vip-navbar-scrolled {
  box-shadow: 0 1px 2px rgb(15 23 42 / 4%), 0 8px 24px -18px rgb(15 23 42 / 40%);
}

html[data-theme="dark"] #navbar.vp-navbar.vip-navbar-scrolled {
  box-shadow: 0 1px 2px rgb(0 0 0 / 30%), 0 10px 28px -18px rgb(0 0 0 / 70%);
}

/* 桌面和移动菜单共用同一份主题色列表，长列表允许折行。 */
html .vp-appearance-dropdown:has(.vp-theme-color-picker) {
  width: max-content;
  max-width: min(18rem, 85vw);
}

html .vp-appearance-dropdown .vp-theme-color:not(:last-child) {
  padding-bottom: 0;
  border-bottom: none;
}

html .vp-theme-color-picker {
  flex-wrap: wrap;
  max-width: min(16rem, 75vw);
}

html .vp-theme-color-picker li .theme-color {
  width: 36px;
  height: 36px;
  margin: 0;
  border: 6px solid transparent;
  border-radius: 50%;
  background-clip: padding-box !important;
  transition: transform var(--vip-ease);
}

@media (prefers-reduced-motion: no-preference) {
  html .vp-theme-color-picker .theme-color:hover {
    transform: scale(1.1);
  }
}

/* ---------- 一级导航：文字高亮，移除底部下划线 ---------- */
.vp-navbar .vp-nav-links {
  gap: 0.25rem;
}

.vp-navbar .vp-navbar-start,
.vp-navbar .vp-navbar-center,
.vp-navbar .vp-navbar-end {
  gap: 0.25rem;
}

/* 上游用子项左右 margin 拉开间距，这里统一交给 gap，避免间距翻倍 */
.vp-navbar .vp-navbar-start > *,
.vp-navbar .vp-navbar-center > *,
.vp-navbar .vp-navbar-end > * {
  margin-inline: 0 !important;
}

.vp-navbar .vp-brand {
  display: inline-flex;
  align-items: center;
}

.vp-navbar .vp-nav-logo {
  height: 1.75rem;
  margin-inline-end: 0.5rem;
}

.vp-navbar .vp-site-name {
  color: var(--vp-c-text-strong, var(--vp-c-text));
  font-family: var(--vp-font-heading);
  font-size: 1.0625rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  transition: color var(--vip-ease);
}

.vp-navbar .vp-brand:is(:hover, :focus-visible) .vp-site-name {
  color: var(--vip-link);
}

.vp-navbar .vp-nav-item {
  margin: 0;
}

.vp-navbar .vp-nav-item > .auto-link .vp-icon,
.vp-navbar .vp-dropdown-wrapper > .vp-dropdown-title .vp-icon {
  font-size: 1rem;
  color: currentColor;
  transition: color var(--vip-motion-fast) var(--vip-motion-ease), transform var(--vip-motion-fast) var(--vip-motion-ease);
}

.vp-navbar .vp-nav-item > .auto-link:hover .vp-icon,
.vp-navbar .vp-dropdown-wrapper:hover > .vp-dropdown-title .vp-icon {
  color: var(--vip-link);
  transform: scale(1.08);
}

/* 上游 hover / active 使用底部下划线，这里统一隐藏，只用强调色和字重标记当前页 */
.vp-navbar .vp-nav-item > .auto-link::before,
.vp-navbar .vp-nav-item > .auto-link::after {
  content: none !important;
  display: none !important;
}

.vp-navbar .vp-nav-item > .auto-link.route-link-active .vp-icon,
.vp-navbar .vp-dropdown-wrapper.is-active > .vp-dropdown-title .vp-icon,
.vp-navbar .vp-dropdown-wrapper.open > .vp-dropdown-title .vp-icon,
.vp-navbar .vp-nav-item > .auto-link.route-link-active:hover .vp-icon,
.vp-navbar .vp-dropdown-wrapper.is-active > .vp-dropdown-title:hover .vp-icon,
.vp-navbar .vp-dropdown-wrapper.open > .vp-dropdown-title:hover .vp-icon {
  color: currentColor;
  transform: none;
}

.vp-navbar .vp-nav-item > .auto-link .vp-icon,
.vp-navbar .vp-dropdown-title .vp-icon {
  margin-inline-end: 0;
}

.vp-navbar .vp-dropdown-title {
  cursor: pointer;
}

.vp-navbar .vp-dropdown-title .arrow {
  display: inline-block;
  flex: none;

  width: 1em;
  height: 1em;
  margin-inline-start: 0.125rem;

  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z'/%3E%3C/svg%3E") center / contain no-repeat;

  opacity: 0.65;
  transform: rotate(0deg);
  transition:
    transform var(--vip-motion-normal) var(--vip-motion-ease),
    opacity var(--vip-motion-fast) var(--vip-motion-ease);
}

.vp-navbar .vp-dropdown-wrapper.open > .vp-dropdown-title .arrow {
  opacity: 1;
  transform: rotate(180deg);
}

/* ---------- 移动端导航屏 ---------- */
html .vp-nav-screen {
  border-top: 1px solid var(--vip-color-border);
  padding: 0 1.25rem;

  border-radius: 0;

  background: var(--vp-c-bg);
  box-shadow: none;
}

.vp-nav-screen .vp-nav-screen-container {
  max-width: 420px;
  padding: 1.25rem 0 3rem;
}

.vp-nav-screen .vp-appearance-wrapper {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--vp-c-divider);
}

.vp-nav-screen .nav-screen-links {
  padding-bottom: 1rem;
}

.vp-nav-screen .nav-screen-links .navbar-links-item {
  margin-bottom: 0.25rem;
  padding: 0;
  border-bottom: 0;
}

.vp-nav-screen .vip-nav-screen-menu-group > .auto-link,
.vp-nav-screen .nav-screen-links .navbar-links-item > .auto-link,
.vp-nav-screen .vip-nav-screen-menu-group > .vp-nav-screen-menu-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  box-sizing: border-box;
  width: 100%;
  padding: 0.625rem 0.75rem;
  border: 0;
  border-radius: 0.75rem;

  background: transparent;
  color: var(--vp-c-text);

  font-weight: 500;
  font-size: 1rem;
  line-height: 1.5rem;
  text-align: start;

  cursor: pointer;

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease);
}

@media (hover: hover) {
  .vp-nav-screen .nav-screen-links .navbar-links-item > .auto-link:hover,
  .vp-nav-screen .vip-nav-screen-menu-group > .vp-nav-screen-menu-title:hover {
    color: var(--vip-link);
  }
}

.vp-nav-screen .vip-nav-screen-menu-group > .auto-link.route-link-active,
.vp-nav-screen .nav-screen-links .navbar-links-item > .auto-link.route-link-active {
  background: transparent;
  color: var(--vip-link);
  font-weight: 600;
}

.vp-nav-screen .nav-screen-links .auto-link .vp-icon,
.vp-nav-screen .vp-nav-screen-menu-title .vp-icon {
  flex: none;
  margin-inline-end: 0;
  color: color-mix(in srgb, var(--vp-c-accent) 72%, var(--vp-c-text));
}

.vp-nav-screen .nav-screen-links .auto-link.route-link-active .vp-icon {
  color: var(--vip-link);
}

.vp-nav-screen .vp-nav-screen-menu-title .text {
  display: inline-flex;
  align-items: center;
  flex: 1;
  gap: 0.5rem;
  min-width: 0;
}

.vp-nav-screen .vp-nav-screen-menu-title .arrow {
  display: inline-block;
  flex: none;

  width: 1em;
  height: 1em;

  background-color: currentColor;
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z'/%3E%3C/svg%3E") center / contain no-repeat;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z'/%3E%3C/svg%3E") center / contain no-repeat;

  opacity: 0.6;
  transform: rotate(-90deg);
  transition:
    transform var(--vip-motion-normal) var(--vip-motion-ease),
    opacity var(--vip-motion-fast) var(--vip-motion-ease);
}

.vp-nav-screen .vp-nav-screen-menu-title .arrow.down {
  opacity: 1;
  transform: rotate(0deg);
}

/* 折叠面板：grid-template-rows 0fr ↔ 1fr，任意层级内容都能平滑展开 */
.vip-nav-screen-menu-collapse {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition:
    grid-template-rows var(--vip-motion-normal) var(--vip-motion-ease),
    opacity var(--vip-motion-fast) var(--vip-motion-ease);
}

.vip-nav-screen-menu-collapse.hide {
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
}

.vip-nav-screen-menu-collapse > .vp-nav-screen-menu {
  overflow: hidden;
  min-height: 0;
  margin: 0.125rem 0 0.5rem;
  padding: 0;
  list-style: none;
}

.vp-nav-screen .vp-nav-screen-menu-item {
  line-height: 1.5rem;
}

.vp-nav-screen .vp-nav-screen-menu .auto-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;

  box-sizing: border-box;
  width: 100%;
  padding: 0.5rem 0.75rem;
  border-radius: 0.625rem;

  color: var(--vp-c-text);

  font-weight: 400;
  font-size: 0.94rem;
  line-height: 1.5;

  transition:
    background-color var(--vip-motion-fast) var(--vip-motion-ease),
    color var(--vip-motion-fast) var(--vip-motion-ease);
}

.vp-nav-screen .vp-nav-screen-menu .auto-link:hover {
  background: var(--vip-menu-hover);
  color: var(--vip-link);
}

.vp-nav-screen .vp-nav-screen-menu .auto-link.route-link-active {
  background: transparent;
  color: var(--vip-link);
  font-weight: 500;
}

.vp-nav-screen .vp-nav-screen-menu-item > .vip-nav-screen-menu-group {
  margin: 0.125rem 0;
  padding-inline-start: 0.75rem;
}

.vp-nav-screen .vp-nav-screen-menu .vp-nav-screen-menu-title {
  padding: 0.5rem 0.625rem;
  border-radius: 0.625rem;
  font-weight: 500;
  font-size: 0.94rem;
  line-height: 1.5;
}

.vip-nav-screen-menu-group:has(> .auto-link) {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 2.75rem;
  align-items: center;
}

.vp-nav-screen .vip-nav-screen-menu-group > .auto-link + button {
  min-height: 2.75rem;
  justify-content: center;
}

.vip-nav-screen-menu-group > .vip-nav-screen-menu-collapse {
  grid-column: 1 / -1;
}

/* Hope 在 720px 以上显示整行导航。长菜单优先保留标题、下拉箭头和搜索。 */
@media (min-width: 720px) and (max-width: 1119px) {
  .vp-navbar .vp-nav-links:has(> :nth-child(6)) :is(.vp-nav-item > .auto-link, .vp-dropdown-title) {
    gap: 0.25rem;
    padding-inline: 0.375rem;
  }

  .vp-navbar:has(.vp-nav-links > :nth-child(6)) .vp-site-name {
    display: none !important;
  }
}

@media (min-width: 720px) and (max-width: 959px) {
  .vp-navbar .vp-nav-links:has(> :nth-child(5)) :is(.vp-nav-item > .auto-link, .vp-dropdown-title) {
    font-size: 0.8125rem;
    padding-inline: 0.25rem;
  }

  .vp-navbar .vp-nav-links:has(> :nth-child(8)) {
    gap: 0;
  }

  .vp-navbar .vp-nav-links:has(> :nth-child(4)) :is(.vp-nav-item > .auto-link, .vp-dropdown-title) .vp-icon {
    display: none;
  }
}

/* ---------- 平板与移动端：三段布局、slogan 与重绘的菜单按钮 ---------- */
@media (max-width: 959px) {
  .vp-navbar .vp-navbar-start {
    flex: 1 1 auto;
    gap: 0.25rem;
    min-width: 0;
  }

  .vp-navbar .vp-navbar-center {
    flex: 0 0 auto;
  }

  .vp-navbar .vp-navbar-end {
    flex: 0 0 auto;
    gap: 0.25rem;
  }

  .vp-navbar .vp-navbar-start > *,
  .vp-navbar .vp-navbar-center > *,
  .vp-navbar .vp-navbar-end > * {
    margin: 0 !important;
  }

  .vp-navbar .vp-brand {
    gap: 0.5rem;

    min-width: 0;
    overflow: hidden;

    color: inherit;
    text-decoration: none;
  }

  .vp-navbar .vp-nav-logo {
    flex: none;
    margin-inline-end: 0;
  }

  /* 小尺寸下在 Logo 右侧展示站点名称（slogan），超长时省略 */
  .vp-navbar .vp-site-name.hide-in-pad {
    display: inline-block !important;

    width: auto;
    min-width: 0;
    max-width: min(46vw, 13rem);
    overflow: hidden;

    color: var(--vp-c-text-strong, var(--vp-c-text));

    font-size: 0.9375rem;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.01em;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .vp-navbar .vp-brand:hover .vp-site-name {
    color: var(--vip-link);
  }
}

@media (max-width: 359px) {
  .vp-navbar .vp-brand .vp-site-name.hide-in-pad {
    font-size: 0.8125rem;
  }
}

@media (max-width: 719px) {
  .vp-navbar .vp-navbar-end {
    gap: 0.25rem;
  }

  /* 手机端左上角只保留 Logo 与 slogan，更多空间留给站点名 */
  .vp-navbar .vp-site-name.hide-in-pad {
    max-width: min(52vw, 13.5rem);
    font-size: 0.9375rem;
  }

  /* 侧边栏入口：40×40 触控热区，三线圆角图标，打开时平滑收拢为 X */
  html .vp-navbar .vp-toggle-sidebar-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;

    box-sizing: border-box;
    width: 2.5rem;
    height: 2.5rem;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0.625rem;

    background: transparent;
    color: var(--vp-c-text);

    font: unset;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    transition:
      background-color var(--vip-motion-fast) var(--vip-motion-ease),
      color var(--vip-motion-fast) var(--vip-motion-ease),
      transform var(--vip-motion-fast) var(--vip-motion-ease);
  }

  html .vp-navbar .vp-toggle-sidebar-button:hover {
    background: var(--vip-menu-hover);
    color: var(--vip-link);
  }

  html .vp-navbar .vp-toggle-sidebar-button:active {
    transform: scale(0.94);
  }

  html .vp-navbar .vp-toggle-sidebar-button:focus-visible {
    outline: 2px solid var(--vp-c-accent);
    outline-offset: 1px;
  }

  html .vp-navbar .vp-toggle-sidebar-button::before,
  html .vp-navbar .vp-toggle-sidebar-button::after,
  html .vp-navbar .vp-toggle-sidebar-button .icon {
    position: absolute;
    top: 50%;
    left: 50%;

    display: block;
    width: 1.125rem;
    height: 2px;
    margin: 0;
    border-radius: 999px;

    background: currentColor;
    content: "";

    transition:
      transform var(--vip-motion-normal) var(--vip-motion-ease),
      opacity var(--vip-motion-fast) var(--vip-motion-ease);
  }

  html .vp-navbar .vp-toggle-sidebar-button::before {
    transform: translate(-50%, calc(-50% - 5px));
  }

  html .vp-navbar .vp-toggle-sidebar-button .icon {
    transform: translate(-50%, -50%);
  }

  html .vp-navbar .vp-toggle-sidebar-button::after {
    transform: translate(-50%, calc(-50% + 5px));
  }

  html .sidebar-open .vp-navbar .vp-toggle-sidebar-button::before {
    transform: translate(-50%, -50%) rotate(45deg);
  }

  html .sidebar-open .vp-navbar .vp-toggle-sidebar-button::after {
    transform: translate(-50%, -50%) rotate(-45deg);
  }

  html .sidebar-open .vp-navbar .vp-toggle-sidebar-button .icon {
    opacity: 0;
    transform: translate(-50%, -50%) scaleX(0.4);
  }

  /* 导航栏菜单按钮：44×44 热区与等宽圆角三线，展开时聚合为 X */
  html .vp-navbar .vp-toggle-navbar-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;

    box-sizing: border-box;
    width: 2.75rem;
    height: 2.75rem;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 0.625rem;

    background: transparent;
    color: var(--vp-c-text);

    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    transition:
      background-color var(--vip-motion-fast) var(--vip-motion-ease),
      color var(--vip-motion-fast) var(--vip-motion-ease),
      transform var(--vip-motion-fast) var(--vip-motion-ease);
  }

  html .vp-navbar .vp-toggle-navbar-button:hover {
    color: var(--vip-link);
  }

  html .vp-navbar .vp-toggle-navbar-button:active {
    transform: scale(0.94);
  }

  html .vp-navbar .vp-toggle-navbar-button:focus-visible {
    outline: 2px solid var(--vp-c-accent);
    outline-offset: 1px;
  }

  html .vp-navbar .vp-toggle-navbar-button > span {
    position: relative;
    display: block;
    overflow: visible;
    width: 1.125rem;
    height: 0.875rem;
  }

  html .vp-navbar .vp-toggle-navbar-button .vp-top,
  html .vp-navbar .vp-toggle-navbar-button .vp-middle,
  html .vp-navbar .vp-toggle-navbar-button .vp-bottom {
    position: absolute;
    top: 50%;
    left: 50%;

    width: 1.125rem;
    height: 2px;
    border-radius: 999px;

    background: currentColor;

    transition:
      transform var(--vip-motion-normal) var(--vip-motion-ease),
      opacity var(--vip-motion-fast) var(--vip-motion-ease);
  }

  html .vp-navbar .vp-toggle-navbar-button .vp-top {
    transform: translate(-50%, calc(-50% - 5.5px));
  }

  html .vp-navbar .vp-toggle-navbar-button .vp-middle {
    transform: translate(-50%, -50%);
  }

  html .vp-navbar .vp-toggle-navbar-button .vp-bottom {
    transform: translate(-50%, calc(-50% + 5.5px));
  }

  html .vp-navbar .vp-toggle-navbar-button:hover .vp-top {
    transform: translate(-50%, calc(-50% - 6.5px));
  }

  html .vp-navbar .vp-toggle-navbar-button:hover .vp-bottom {
    transform: translate(-50%, calc(-50% + 6.5px));
  }

  html .vp-navbar .vp-toggle-navbar-button.is-active .vp-top {
    transform: translate(-50%, -50%) rotate(45deg);
  }

  html .vp-navbar .vp-toggle-navbar-button.is-active .vp-middle {
    opacity: 0;
    transform: translate(-50%, -50%) scaleX(0.4);
  }

  html .vp-navbar .vp-toggle-navbar-button.is-active .vp-bottom {
    transform: translate(-50%, -50%) rotate(-45deg);
  }
}
`
