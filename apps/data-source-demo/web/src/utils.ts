import type { DataSourceLog, QueryCell } from 'data-source-demo'
import { DataSourceStatus, DataSourceType, LogType } from 'data-source-demo/enums'

const SQL_SOURCE_TYPES = new Set<DataSourceType>([
  DataSourceType.MySQL,
  DataSourceType.PostgreSQL,
  DataSourceType.Oracle,
  DataSourceType.SQLServer,
  DataSourceType.ClickHouse,
  DataSourceType.DaMeng,
  DataSourceType.Kingbase,
  DataSourceType.IBMDB2,
])

export function truncateText(text: string, maxLength = 120): string {
  if (text.length <= maxLength)
    return text
  return `${text.slice(0, maxLength)}…`
}

export function formatCell(value: QueryCell): string {
  if (value == null)
    return 'NULL'
  if (typeof value === 'object')
    return JSON.stringify(value)
  return String(value)
}

export function logTypeLabel(type: string): string {
  return type === LogType.ConnectionTest ? '连接测试' : '查询'
}

export function sourceStatusTone(status: DataSourceStatus): 'success' | 'warning' | 'danger' {
  if (status === DataSourceStatus.Normal)
    return 'success'
  if (status === DataSourceStatus.Maintenance)
    return 'warning'
  return 'danger'
}

export function logTagTone(log: DataSourceLog): 'success' | 'warning' | 'danger' | 'info' {
  if (log.success)
    return 'success'
  if (log.message.includes('取消'))
    return 'warning'
  return 'danger'
}

export function logTagLabel(log: DataSourceLog): string {
  if (log.success)
    return '成功'
  if (log.message.includes('取消'))
    return '已取消'
  return '失败'
}

export function defaultSqlFor(type: DataSourceType): string {
  if (SQL_SOURCE_TYPES.has(type))
    return 'SELECT date(create_time) AS dt, COUNT(*) AS cnt\nFROM trade.orders\nGROUP BY dt ORDER BY dt DESC LIMIT 7;'
  if (type === DataSourceType.MongoDB)
    return '{}'
  return ''
}

export function probeDescription(type: DataSourceType): string {
  switch (type) {
    case DataSourceType.MySQL:
    case DataSourceType.PostgreSQL:
    case DataSourceType.ClickHouse:
    case DataSourceType.SQLServer:
    case DataSourceType.DaMeng:
    case DataSourceType.Kingbase:
      return 'SELECT 1 '
    case DataSourceType.Oracle:
      return 'SELECT 1 FROM DUAL '
    case DataSourceType.IBMDB2:
      return 'SELECT 1 FROM SYSIBM.SYSDUMMY1 '
    case DataSourceType.MongoDB:
      return 'find '
    case DataSourceType.Csv:
      return '文件读取 '
    case DataSourceType.HttpApi:
      return 'GET 请求 '
    default:
      return '接口请求 '
  }
}
