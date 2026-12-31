import type { DataSourceDetail, DataSourceLog, MetadataColumn, MetadataTable } from 'data-source-demo'
import type { LogQuery } from './api'
import { DataSourceStatus, DataSourceStatusLabel, DataSourceType, DataSourceTypeLabel, LogType } from 'data-source-demo/enums'

export const isPreview = import.meta.env.MODE === 'pages'

// 仅使用虚构的目录和日志；不读取服务端的初始化配置、连接参数或持久化文件。
const createdAt = '2026-04-12 09:00:00'
const sourceId = 'library'
const sourceName = '图书目录'
const connection: DataSourceLog = {
  id: 'connection',
  sourceId,
  sourceName,
  createdAt,
  type: LogType.ConnectionTest,
  success: true,
  elapsedMs: 8,
  message: '连接成功',
}
const query: DataSourceLog = {
  id: 'query',
  sourceId,
  sourceName,
  createdAt: '2026-04-12 09:05:00',
  type: LogType.Query,
  success: true,
  elapsedMs: 12,
  message: '返回 3 行',
  sql: 'SELECT id, title FROM books ORDER BY id LIMIT 3',
}
const library: DataSourceDetail = {
  id: sourceId,
  name: sourceName,
  type: DataSourceType.PostgreSQL,
  typeLabel: DataSourceTypeLabel[DataSourceType.PostgreSQL],
  description: 'PostgreSQL · 馆藏书目与出版信息',
  database: 'library',
  address: 'library.example.org:5432',
  displayParams: [{ label: '数据库', value: 'library' }, { label: 'Schema', value: 'public' }],
  status: DataSourceStatus.Normal,
  statusLabel: DataSourceStatusLabel[DataSourceStatus.Normal],
  statusMessage: '静态示例，不连接实际数据库',
  createdAt,
  updatedAt: createdAt,
  lastTestedAt: createdAt,
  connectionHistory: [connection],
  queryLogs: [query],
}
const tables: MetadataTable[] = [{ name: 'books', type: 'table', comment: '馆藏图书' }]
const columns: MetadataColumn[] = [
  { name: 'id', type: 'bigint', nullable: false, comment: '图书编号' },
  { name: 'title', type: 'text', nullable: false, comment: '书名' },
  { name: 'published_on', type: 'date', nullable: true, comment: '出版日期' },
]

export const previewApi = {
  async listSources() {
    return [library]
  },
  async getSource(id: string) {
    if (id !== sourceId)
      throw new Error('示例数据源不存在')
    return library
  },
  async listLogs({ sourceId, type, limit }: LogQuery = {}) {
    return [query, connection].filter(log =>
      (!sourceId || sourceId === log.sourceId) && (!type || type === log.type),
    ).slice(0, limit)
  },
  async metadataDatabases() {
    return { success: true, cached: false, data: [{ name: 'library' }] }
  },
  async metadataSchemas() {
    return { success: true, cached: false, data: [{ name: 'public' }] }
  },
  async metadataTables() {
    return { success: true, cached: false, data: tables }
  },
  async metadataColumns() {
    return { success: true, cached: false, data: columns }
  },
}
