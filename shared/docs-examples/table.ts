// 用相同的发布记录验证数字排序、空值与窄屏滚动，不依赖站点的构建时间。
export const switches = {
  border: '边框',
  stripe: '斑马纹',
  header: '表头底色',
  hover: '行高亮',
  stickyHeader: '固定表头',
  fixedFirst: '固定首列',
  nowrap: '不换行',
  searchable: '表内搜索',
}

export const initialOptions = {
  size: 'default',
  align: 'left',
  border: false,
  stripe: true,
  header: true,
  hover: true,
  stickyHeader: true,
  fixedFirst: true,
  nowrap: false,
  searchable: false,
}

export const columns = [
  { key: 'section', label: '栏目', minWidth: 100 },
  { key: 'articles', label: '文章数', align: 'right', sortable: true, minWidth: 108 },
  { key: 'editor', label: '负责小组', minWidth: 116 },
  { key: 'status', label: '发布状态', align: 'center', minWidth: 108 },
  { key: 'update', label: '本次改动', markdown: true, minWidth: 180 },
] as const

export const releases = [
  { section: '指南', articles: 12, editor: '编辑组', status: '已发布', update: '更新 `pnpm` 安装命令' },
  { section: '示例', articles: 3, editor: '前端组', status: '校对中', update: '补充**深色模式**截图' },
  { section: '手册', articles: 28, editor: '平台组', status: '已发布', update: '校对配置项的默认值' },
  { section: '专栏', articles: 7, editor: '编辑组', status: '校对中', update: '检查转载链接' },
  { section: '日志', articles: 16, editor: '平台组', status: '已发布', update: '整理版本变更' },
  { section: '教程', articles: 9, editor: '前端组', status: '待发布', update: '复核表格示例' },
  { section: '问答', articles: 10, editor: '平台组', status: '校对中', update: '修订部署说明' },
  { section: '归档', articles: null, editor: '编辑组', status: '待统计', update: '清点旧版文章' },
]
