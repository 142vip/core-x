import type { DataSourceStatus, DataSourceType, LogType, QueryStatus } from './data-source.enums.js'

export type DataSourceFieldType = 'text' | 'password' | 'number' | 'select' | 'textarea'

export interface DataSourceFieldOption {
  label: string
  value: string
}

/**
 * 新建数据源时按类型动态渲染的字段定义
 */
export interface DataSourceField {
  key: string
  label: string
  type: DataSourceFieldType
  placeholder?: string
  required?: boolean
  defaultValue?: string | number
  options?: DataSourceFieldOption[]
}

export interface DataSourceParseResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
}

export interface DataSourceTypeMeta {
  type: DataSourceType
  label: string
  fields: DataSourceField[]
}

/**
 * 控制台中保存的数据源配置
 */
export interface DataSourceConfig {
  id: string
  name: string
  type: DataSourceType
  description: string
  status: DataSourceStatus
  address?: string
  host?: string
  port?: number
  username?: string
  password?: string
  database?: string
  collection?: string
  filePath?: string
  encoding?: string
  url?: string
  method?: string
  headers?: string
  params?: string
  body?: string
  appKey?: string
  appSecret?: string
  apiKey?: string
  tableId?: string
  viewId?: string
  maxRecords?: number
  apiId?: number
  pathParams?: string
  headerParams?: string
  bodyParams?: string
  queryParams?: string
  statusMessage?: string
  lastTestedAt?: string
  createdAt: string
  updatedAt: string
}

export interface DisplayParam {
  label: string
  value: string
}

/**
 * 返回给前端的脱敏数据源
 */
export interface ClientDataSource extends DataSourceConfig {
  typeLabel: string
  statusLabel: string
  address: string
  displayParams: DisplayParam[]
}

export interface ConnectionTestResult {
  success: boolean
  elapsedMs: number
  message?: string
  serverVersion?: string
  charset?: string
  testedAt: string
}

export interface DataSourceLog {
  id: string
  sourceId: string
  sourceName: string
  type: LogType
  success: boolean
  elapsedMs: number
  message: string
  sql?: string
  createdAt: string
}

export interface DataSourceDetail extends ClientDataSource {
  connectionHistory: DataSourceLog[]
  queryLogs: DataSourceLog[]
}

export interface QueryColumn {
  name: string
  type: string
}

export type QueryCell = string | number | boolean | null

export type QueryRow = Record<string, QueryCell>

export interface QueryResult {
  columns: QueryColumn[]
  rows: QueryRow[]
}

export interface QueryJobView {
  id: string
  sourceId: string
  status: QueryStatus
  sql: string
  createdAt: string
  elapsedMs?: number
  columns?: QueryColumn[]
  rows?: QueryRow[]
  message?: string
}

export interface MetadataDatabase {
  name: string
}

export interface MetadataSchema {
  name: string
}

export interface MetadataTable {
  name: string
  type: 'table' | 'view'
  comment?: string
}

export interface MetadataColumn {
  name: string
  type: string
  nullable: boolean
  comment?: string
}

export interface MetadataResponse<T> {
  success: boolean
  data?: T
  message?: string
  cached: boolean
  cachedAt?: string
}

/**
 * 查询任务管理接口：由服务端基于 worker 线程实现
 */
export interface QueryRunner {
  start: (source: DataSourceConfig, sql: string) => QueryJobView
  get: (id: string) => QueryJobView | undefined
  cancel: (id: string) => QueryJobView | undefined
}
