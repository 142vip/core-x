import type { ClientDataSource, DataSourceConfig, DisplayParam } from './data-source.interface.js'
import { DataSourceStatusLabel, DataSourceType, DataSourceTypeLabel } from './data-source.enums.js'

const MASK_VALUE = '******'

/**
 * 推导数据源卡片上展示的连接地址
 */
export function getSourceAddress(source: DataSourceConfig): string {
  if (source.address != null && source.address !== '')
    return source.address
  if (source.host != null && source.host !== '')
    return `${source.host}:${source.port ?? ''}`
  if (source.filePath != null && source.filePath !== '')
    return source.filePath
  if (source.url != null && source.url !== '') {
    try {
      return new URL(source.url).host
    }
    catch {
      return source.url
    }
  }
  return '-'
}

/**
 * 连接参数展示项（不包含密码等敏感字段）
 */
export function getDisplayParams(source: DataSourceConfig): DisplayParam[] {
  const host = source.host ?? '-'
  const port = String(source.port ?? '-')
  const username = source.username ?? '-'
  switch (source.type) {
    case DataSourceType.MySQL:
    case DataSourceType.PostgreSQL:
    case DataSourceType.Oracle:
    case DataSourceType.SQLServer:
    case DataSourceType.ClickHouse:
    case DataSourceType.DaMeng:
    case DataSourceType.Kingbase:
    case DataSourceType.IBMDB2:
      return [
        { label: '主机地址', value: host },
        { label: '端口', value: port },
        { label: '用户名', value: username },
        { label: '默认数据库', value: source.database ?? '-' },
      ]
    case DataSourceType.MongoDB:
      return [
        { label: '主机地址', value: host },
        { label: '端口', value: port },
        { label: '用户名', value: username },
        { label: '集合名', value: source.collection ?? '-' },
      ]
    case DataSourceType.Csv:
      return [
        { label: '文件路径', value: source.filePath ?? '-' },
        { label: '文件编码', value: source.encoding ?? 'auto' },
      ]
    case DataSourceType.HttpApi:
    case DataSourceType.AliGateway:
    case DataSourceType.RealtimeApi:
      return [
        { label: '请求地址', value: source.url ?? '-' },
        { label: '请求方法', value: source.method ?? '-' },
      ]
    case DataSourceType.DTable:
      return [
        { label: '表 ID', value: source.tableId ?? '-' },
        { label: '视图 ID', value: source.viewId ?? '-' },
      ]
  }
}

/**
 * 脱敏后返回给前端，密码类字段不再回显明文
 */
export function toClientSource(source: DataSourceConfig): ClientDataSource {
  return {
    ...source,
    password: source.password ? MASK_VALUE : '',
    appSecret: source.appSecret ? MASK_VALUE : '',
    apiKey: source.apiKey ? MASK_VALUE : '',
    typeLabel: DataSourceTypeLabel[source.type],
    statusLabel: DataSourceStatusLabel[source.status],
    address: getSourceAddress(source),
    displayParams: getDisplayParams(source),
  }
}
