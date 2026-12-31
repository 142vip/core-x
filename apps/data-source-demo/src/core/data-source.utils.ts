import type { DataSourceConfig } from './data-source.interface.js'
import { vipDayjs } from '@142vip/utils'
import { DataSourceType } from './data-source.enums.js'

/**
 * 日志 / 错误文案中的密码脱敏
 */
export function maskSecrets(source: Pick<DataSourceConfig, 'password' | 'appSecret' | 'apiKey'>, text: string): string {
  let result = text
  const secrets = [source.password, source.appSecret, source.apiKey]
    .filter((secret): secret is string => secret != null && secret.length > 0)
  for (const secret of secrets) {
    result = result.replaceAll(secret, '******')
  }
  // 连接串与查询参数形式兜底
  result = result.replace(/(\/\/[^:\s/]+:)([^@\s]+)(@)/g, '$1******$3')
  result = result.replace(/([?&](?:password|passwd|pwd)=)[^&\s]+/gi, '$1******')
  result = result.replace(/((?:password|passwd|pwd)\s*[=:]\s*)[^\s;,)]+/gi, '$1******')
  return result
}

/**
 * 清理连接器返回的报错文案（部分驱动错误信息带 JSON 引号）
 */
export function cleanMessage(message?: string): string | undefined {
  if (message == null)
    return undefined
  const text = message.trim()
  if (text.length >= 2 && text.startsWith('"') && text.endsWith('"')) {
    try {
      const parsed: unknown = JSON.parse(text)
      if (typeof parsed === 'string')
        return parsed
    }
    catch {
      // 保持原样返回
    }
  }
  return text
}

/**
 * 解析 JSON 文本为对象，空值返回空对象
 */
export function parseJsonObject(text?: string): Record<string, unknown> {
  if (text == null || text.trim() === '')
    return {}
  const value: unknown = JSON.parse(text)
  if (value == null || typeof value !== 'object' || Array.isArray(value))
    throw new Error('需要填写 JSON 对象')
  return value as Record<string, unknown>
}

/**
 * 解析 JSON 文本为任意值，空值返回 undefined
 */
export function parseJsonValue(text?: string): unknown {
  if (text == null || text.trim() === '')
    return undefined
  return JSON.parse(text) as unknown
}

/**
 * 从错误对象中提取可读信息
 */
export function getErrorMessage(error: unknown, fallback = '执行失败'): string {
  if (error instanceof Error && error.message !== '')
    return error.message
  if (typeof error === 'string' && error !== '')
    return error
  return fallback
}

/**
 * 从查询结果第一行中读取字段值
 */
export function readFirstValue(data: unknown, keys: string[]): string | undefined {
  if (!Array.isArray(data) || data.length === 0)
    return undefined
  const first: unknown = data[0]
  if (first == null)
    return undefined
  if (typeof first !== 'object')
    return String(first)
  const record = first as Record<string, unknown>
  for (const key of keys) {
    const value = record[key]
    if (value != null && value !== '')
      return String(value)
  }
  const values = Object.values(record)
  if (values.length > 0 && values[0] != null)
    return String(values[0])
  return undefined
}

/**
 * 生成稳定可读的请求 / 日志编号
 */
export function generateId(prefix: string): string {
  return `${prefix}-${vipDayjs.getCurrentTimestamp().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

/**
 * 判断数据源是否为关系型 / 分析型 SQL 数据源
 */
export function isSqlDataSource(type: DataSourceType): boolean {
  return [
    DataSourceType.MySQL,
    DataSourceType.PostgreSQL,
    DataSourceType.Oracle,
    DataSourceType.SQLServer,
    DataSourceType.ClickHouse,
    DataSourceType.DaMeng,
    DataSourceType.Kingbase,
    DataSourceType.IBMDB2,
  ].includes(type)
}
