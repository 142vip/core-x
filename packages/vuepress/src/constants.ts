/**
 * 默认的文档目录
 * - docs
 */
export const VUEPRESS_DEFAULT_DOCS_DIR: string = 'docs'

/** theme-hope 默认文档分支（与仓库 npm 发版分支 `next` 对齐） */
export const VIP_VUEPRESS_DEFAULT_DOCS_BRANCH = 'next'

/** 每篇文章最多保留的提交数。 */
export const VIP_CHANGELOG_LIMIT = 10

/** 布局样式与浮层状态共用断点，避免旋转屏幕后恢复已失效的展开状态。 */
export const VIP_COMPACT_TOC_QUERY = '(max-width: 1279.98px)'
export const VIP_COMPACT_DOCK_QUERY = `${VIP_COMPACT_TOC_QUERY}, (max-height: 520px)`
