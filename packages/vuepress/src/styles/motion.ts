/** 主题增强层统一的交互动效变量：导航、搜索、目录、内容区块等交互反馈共用同一套时长与缓动 */
export const VIP_MOTION_STYLES = `
:root {
  --vip-motion-fast: 160ms;
  --vip-motion-normal: 200ms;
  --vip-motion-slow: 320ms;
  --vip-motion-ease: cubic-bezier(0.2, 0, 0, 1);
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
