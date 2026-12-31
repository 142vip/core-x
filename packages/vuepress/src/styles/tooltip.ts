/**
 * 全局悬浮提示（tooltip）样式：统一页面元信息等 `aria-label` 气泡提示的外观与动效。
 *
 * 提示气泡由 `balloon-css@1.2` 提供（theme-hope 页面元信息组件引入），
 * 这里通过 `--balloon-*` 变量与更高特异性的伪元素规则重绘：
 * 更紧凑的留白、大圆角、柔和投影与亮暗自适应底色，并缩短出现/消失动效。
 *
 * 依赖的上游结构（升级 `vuepress-theme-hope` 或 `balloon-css` 时需核对）：
 * `[aria-label][data-balloon-pos]`、`:before` / `:after` 伪元素、
 * `--balloon-color` / `--balloon-text-color` / `--balloon-font-size` / `--balloon-border-radius` / `--balloon-move`。
 */
export const VIP_TOOLTIP_STYLES = `
:root {
  --balloon-border-radius: 0.5rem;
  --balloon-color: #1d2129;
  --balloon-text-color: rgb(255 255 255 / 94%);
  --balloon-font-size: 0.75rem;
  --balloon-move: 5px;
  --vip-tooltip-shadow:
    0 12px 28px -12px rgb(15 23 42 / 34%),
    0 2px 8px -2px rgb(15 23 42 / 18%);
}

[data-theme="dark"] {
  --balloon-color: #333842;
  --balloon-text-color: rgb(255 255 255 / 92%);
  --vip-tooltip-shadow:
    0 12px 28px -12px rgb(0 0 0 / 64%),
    0 2px 8px -2px rgb(0 0 0 / 42%);
}

/* 覆盖 balloon 默认的 2px 圆角、.5em 1em 内边距与系统字体栈 */
html [aria-label][data-balloon-pos]:after {
  padding: 0.375rem 0.625rem;

  border-radius: var(--balloon-border-radius);

  box-shadow:
    var(--vip-tooltip-shadow),
    inset 0 0 0 1px rgb(255 255 255 / 8%);

  font-family: inherit;
  font-size: var(--balloon-font-size);
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: 0.01em;
}

/* 出现时稍作延迟避免误触闪烁，消失时立即淡出 */
html [aria-label][data-balloon-pos]:before,
html [aria-label][data-balloon-pos]:after {
  transition:
    opacity var(--vip-motion-fast) var(--vip-motion-ease),
    transform var(--vip-motion-fast) var(--vip-motion-ease);
  transition-delay: 0s;
}

html [aria-label][data-balloon-pos]:hover:before,
html [aria-label][data-balloon-pos]:hover:after,
html [aria-label][data-balloon-pos][data-balloon-visible]:before,
html [aria-label][data-balloon-pos][data-balloon-visible]:after {
  transition-delay: 0.14s;
}

/* 页面元信息只是悬浮说明而非可点击控件，避免误导性的手型光标 */
html .page-info [aria-label][data-balloon-pos] {
  cursor: default;
}

/* 触屏设备没有悬浮态，隐藏气泡避免点击时残留 */
@media (hover: none) {
  html [aria-label][data-balloon-pos]:before,
  html [aria-label][data-balloon-pos]:after {
    display: none;
  }
}
`
