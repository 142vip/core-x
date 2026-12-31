/**
 * 主题内置图标与品牌资源。
 *
 * - 功能图标使用 Iconify 的 Lucide 与 Remix Icon（`lucide:*`、`ri:*`，由 `iconify-icon` 渲染，离线打包时
 *   经 `plugins.icon.scan.scanner` 自动内联），回顶按钮单独对齐官网 ArrowUp
 * - 微信公众号使用「微信公众平台」官方形态（三个月牙状图形环抱、中心负形气泡），
 *   Iconify 中没有对应图标，因此由包内提供一份 SVG：
 *   - `VIP_WECHAT_MP_SVG`：Dock 等客户端场景内联渲染
 *   - `VIP_ICON_WECHAT_MP`：导航 / 侧栏 / 首页配置中的图片图标路径，站点需把同款
 *     SVG 放到 `docs/.vuepress/public/wechat-mp.svg`（或 `docs/public/wechat-mp.svg`）
 *
 * 注意：`ri:wechat-fill` 是微信双气泡（微信 App）图标，不可用于公众号入口。
 */

/** 微信公众号（微信公众平台）图标在站点 public 中的路径，供导航 / 侧栏 / frontmatter 配置使用 */
export const VIP_ICON_WECHAT_MP = '/wechat-mp.svg'

/** 微信公众号（微信公众平台）Logo：绿色三个月牙环抱，中心负形为对话气泡 */
export const VIP_WECHAT_MP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="4 4 16 16" fill="none" aria-hidden="true"><path fill="#07C160" d="M5.3 9.98A7 7 0 0 1 18.7 9.98 10 10 0 0 0 5.3 9.98Z"/><path fill="#07C160" d="M17.1 7.21A7 7 0 0 1 10.4 18.81 10 10 0 0 0 17.1 7.21Z"/><path fill="#07C160" d="M13.6 18.81A7 7 0 0 1 6.9 7.21 10 10 0 0 0 13.6 18.81Z"/></svg>`

/**
 * 主题客户端动态渲染的 Iconify 图标名。
 *
 * 这些图标不在页面 / 主题配置中静态出现，离线图标扫描无法自动发现，
 * 需由 `theme/options.ts` 显式合并进 `plugins.icon.scan.scanner`。
 */
export const VIP_THEME_RUNTIME_ICONS = {
  /** Dock：快捷链接折叠入口 */
  dockMore: 'lucide:ellipsis-vertical',
  /** Dock：专栏外链入口 */
  dockColumns: 'lucide:compass',
  /** 文章发布时间 */
  calendar: 'lucide:calendar-days',
  /** Dock：联系作者入口 */
  dockContact: 'lucide:message-circle-more',
  /** Dock：收起入口 */
  dockClose: 'lucide:x',
  /** Dock：浅色模式下展示的月亮（切换深色） */
  dockMoon: 'lucide:moon',
  /** Dock：深色模式下展示的太阳（切换浅色） */
  dockSun: 'lucide:sun',
  /** Dock：未配置图标时的链接默认图标 */
  dockLink: 'ri:links-line',
  /** Dock：邮箱预设 */
  dockMail: 'ri:mail-line',
  /** Dock：142vip 官网预设 */
  dockVip: 'ri:compass-3-line',
  /** Dock：408 考试预设 */
  dockExam408: 'ri:book-open-line',
  /** Dock：工作编程预设 */
  dockCode: 'ri:code-box-line',
  /** 左下操作组：侧边栏展开 / 收起 */
  mobileSidebar: 'ri:sidebar-unfold-line',
  /** 左下操作组：文章目录 */
  mobileToc: 'ri:list-unordered',
} as const

/** 主题运行时依赖的全部 Iconify 图标名（去重后交由离线扫描内联） */
export const VIP_THEME_RUNTIME_ICON_NAMES: readonly string[] = [...new Set(Object.values(VIP_THEME_RUNTIME_ICONS))]
