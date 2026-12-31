/** 主题增强层统一的交互动效变量：导航、搜索、目录、内容区块等交互反馈共用同一套时长与缓动 */
export const VIP_MOTION_STYLES = `
:root {
  --vip-motion-fast: 140ms;
  --vip-motion-normal: 180ms;
  --vip-ease: var(--vip-motion-normal) var(--vip-motion-ease);
  --vip-motion-slow: 280ms;
  --vip-motion-ease: cubic-bezier(0.2, 0.65, 0.35, 1);
}

/* 用户开启“减少动态效果”时压缩到近乎瞬时，避免位移动画引起不适 */
@media (prefers-reduced-motion: reduce) {
  :root {
    --vip-motion-fast: 1ms;
    --vip-motion-normal: 1ms;
    --vip-motion-slow: 1ms;
  }
}
`
