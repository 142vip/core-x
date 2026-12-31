import type { QueryCell, QueryColumn, QueryResult, QueryRow } from './data-source.interface.js'
import { Buffer } from 'node:buffer'
import { DateFormatTemplate, vipDayjs } from '@142vip/utils'
import { QueryColumnType } from './data-source.enums.js'
import { getErrorMessage } from './data-source.utils.js'

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}:\d{2})?/

export function inferColumnType(value: unknown): QueryColumnType {
  if (typeof value === 'number' || typeof value === 'bigint')
    return QueryColumnType.Number
  if (typeof value === 'boolean')
    return QueryColumnType.Boolean
  if (value instanceof Date)
    return QueryColumnType.Datetime
  if (typeof value === 'string' && DATE_PATTERN.test(value))
    return QueryColumnType.Datetime
  if (Buffer.isBuffer(value))
    return QueryColumnType.Text
  if (value != null && typeof value === 'object')
    return QueryColumnType.Json
  return QueryColumnType.Text
}

function formatCell(value: unknown): QueryCell {
  if (value == null)
    return null
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'string')
    return value
  if (typeof value === 'bigint')
    return value.toString()
  if (value instanceof Date) {
    const dayjs = vipDayjs.getOriginDayjs(value)
    if (!dayjs.isValid())
      return vipDayjs.formatDateToStr(value, DateFormatTemplate.DATETIME)
    if (dayjs.hour() === 0 && dayjs.minute() === 0 && dayjs.second() === 0)
      return vipDayjs.formatDateToStr(value, DateFormatTemplate.DATE)
    return vipDayjs.formatDateToStr(value, DateFormatTemplate.DATETIME)
  }
  if (Buffer.isBuffer(value))
    return `[Buffer ${value.byteLength} bytes]`
  if (typeof value === 'object') {
    const record = value as { toHexString?: unknown }
    if (typeof record.toHexString === 'function')
      return String((record.toHexString as () => string)())
    try {
      return JSON.stringify(value)
    }
    catch {
      return String(value)
    }
  }
  return getErrorMessage(value, '')
}

function isRowRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date) && !Buffer.isBuffer(value)
}

/**
 * 把各连接器返回的原始数据整理成前端表格结构，同时识别列名与数据类型
 */
export function toQueryResult(data: unknown): QueryResult {
  if (data == null)
    return { columns: [], rows: [] }
  const list: unknown[] = Array.isArray(data) ? data : [data]
  if (list.length === 0)
    return { columns: [], rows: [] }

  const first = list[0]
  if (!isRowRecord(first)) {
    const columns: QueryColumn[] = [{ name: 'value', type: inferColumnType(first) }]
    const rows: QueryRow[] = list.map(item => ({ value: formatCell(item) }))
    return { columns, rows }
  }

  const keys: string[] = []
  for (const item of list) {
    if (!isRowRecord(item))
      continue
    for (const key of Object.keys(item)) {
      if (!keys.includes(key))
        keys.push(key)
    }
  }

  const columns: QueryColumn[] = keys.map((key) => {
    const sample = list.find(item => isRowRecord(item) && item[key] != null)
    const value = isRowRecord(sample) ? sample[key] : undefined
    return { name: key, type: inferColumnType(value) }
  })
  const rows: QueryRow[] = list.map((item) => {
    const row: QueryRow = {}
    for (const key of keys) {
      row[key] = isRowRecord(item) ? formatCell(item[key]) : null
    }
    return row
  })
  return { columns, rows }
}
