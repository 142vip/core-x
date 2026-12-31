import type {
  DataSourceConfig,
  DataSourceParseResponse,
  MetadataColumn,
  MetadataDatabase,
  MetadataResponse,
  MetadataSchema,
  MetadataTable,
} from './data-source.interface.js'
import { basename } from 'node:path'
import { vipDayjs } from '@142vip/utils'
import { METADATA_CACHE_TTL_MS } from '../config.js'
import { DataSourceType } from './data-source.enums.js'
import { executeConnector } from './data-source.executor.js'
import { cleanMessage } from './data-source.utils.js'
import { inferColumnType } from './query.utils.js'

interface MetadataCacheEntry {
  data: unknown
  storedAtMs: number
  cachedAt: string
}

interface RawRow {
  [key: string]: unknown
}

function isRecord(value: unknown): value is RawRow {
  return value != null && typeof value === 'object' && !Array.isArray(value)
}

function rowsOf(data: unknown): RawRow[] {
  if (!Array.isArray(data))
    return []
  return data.filter(isRecord)
}

function textOf(row: RawRow, keys: string[]): string {
  for (const key of keys) {
    const value = row[key]
    if (value != null && value !== '')
      return String(value)
  }
  return ''
}

function sqlLiteral(value: string): string {
  return `'${value.replaceAll('\'', '\'\'')}'`
}

function isNullable(value: unknown): boolean {
  if (typeof value === 'boolean')
    return value
  const text = String(value ?? '').toLowerCase()
  return text === 'yes' || text === 'true' || text === '1' || text === 'y'
}

function normalizeTableType(value: string): 'table' | 'view' {
  return value.toLowerCase().includes('view') ? 'view' : 'table'
}

function getMetadataSql(type: DataSourceType, operation: 'databases' | 'schemas' | 'tables' | 'columns', params: {
  database?: string
  schema?: string
  table?: string
}): string | null {
  const database = params.database ?? ''
  const schema = params.schema ?? ''
  const table = params.table ?? ''
  const db = sqlLiteral(database)
  const sc = sqlLiteral(schema)
  const tb = sqlLiteral(table)

  switch (type) {
    case DataSourceType.PostgreSQL:
    case DataSourceType.Kingbase:
      if (operation === 'databases')
        return 'SELECT datname AS name FROM pg_database WHERE datistemplate = false ORDER BY datname'
      if (operation === 'schemas')
        return `SELECT schema_name AS name FROM information_schema.schemata WHERE schema_name NOT LIKE 'pg_%' AND schema_name <> 'information_schema' ORDER BY schema_name`
      if (operation === 'tables') {
        return `SELECT c.relname AS name, CASE WHEN c.relkind IN ('v', 'm') THEN 'view' ELSE 'table' END AS type, COALESCE(obj_description(c.oid, 'pg_class'), '') AS comment FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace WHERE n.nspname = ${sc} AND c.relkind IN ('r', 'p', 'v', 'm') ORDER BY c.relname`
      }
      return `SELECT a.attname AS name, format_type(a.atttypid, a.atttypmod) AS type, CASE WHEN a.attnotnull THEN 'NO' ELSE 'YES' END AS nullable, COALESCE(col_description(a.attrelid, a.attnum), '') AS comment FROM pg_attribute a JOIN pg_class c ON c.oid = a.attrelid JOIN pg_namespace n ON n.oid = c.relnamespace WHERE n.nspname = ${sc} AND c.relname = ${tb} AND a.attnum > 0 AND NOT a.attisdropped ORDER BY a.attnum`

    case DataSourceType.MySQL:
      if (operation === 'databases' || operation === 'schemas')
        return 'SELECT schema_name AS name FROM information_schema.schemata WHERE schema_name NOT IN (\'information_schema\', \'mysql\', \'performance_schema\', \'sys\') ORDER BY schema_name'
      if (operation === 'tables') {
        return `SELECT table_name AS name, CASE WHEN table_type = 'VIEW' THEN 'view' ELSE 'table' END AS type, table_comment AS comment FROM information_schema.tables WHERE table_schema = ${db} ORDER BY table_name`
      }
      return `SELECT column_name AS name, column_type AS type, is_nullable AS nullable, column_comment AS comment FROM information_schema.columns WHERE table_schema = ${db} AND table_name = ${tb} ORDER BY ordinal_position`

    case DataSourceType.ClickHouse:
      if (operation === 'databases')
        return 'SELECT name FROM system.databases ORDER BY name'
      if (operation === 'schemas')
        return `SELECT name FROM system.databases WHERE name = ${db}`
      if (operation === 'tables')
        return `SELECT name, 'table' AS type, comment FROM system.tables WHERE database = ${db} ORDER BY name`
      return `SELECT name, type, comment FROM system.columns WHERE database = ${db} AND table = ${tb} ORDER BY position`

    case DataSourceType.SQLServer:
      if (operation === 'databases')
        return 'SELECT name FROM sys.databases ORDER BY name'
      if (operation === 'schemas')
        return 'SELECT name FROM sys.schemas WHERE name NOT IN (\'sys\', \'INFORMATION_SCHEMA\', \'guest\') ORDER BY name'
      if (operation === 'tables') {
        return `SELECT t.name AS name, 'table' AS type, '' AS comment FROM sys.tables t JOIN sys.schemas s ON s.schema_id = t.schema_id WHERE s.name = ${sc} UNION ALL SELECT v.name AS name, 'view' AS type, '' AS comment FROM sys.views v JOIN sys.schemas s ON s.schema_id = v.schema_id WHERE s.name = ${sc} ORDER BY name`
      }
      return `SELECT c.name AS name, tp.name AS type, CASE WHEN c.is_nullable = 1 THEN 'YES' ELSE 'NO' END AS nullable, '' AS comment FROM sys.columns c JOIN sys.tables t ON t.object_id = c.object_id JOIN sys.schemas s ON s.schema_id = t.schema_id JOIN sys.types tp ON tp.user_type_id = c.user_type_id WHERE s.name = ${sc} AND t.name = ${tb} ORDER BY c.column_id`

    case DataSourceType.Oracle:
    case DataSourceType.DaMeng:
      if (operation === 'databases')
        return 'SELECT username AS name FROM all_users ORDER BY username'
      if (operation === 'schemas')
        return `SELECT DISTINCT owner AS name FROM all_tables WHERE owner = ${db} ORDER BY owner`
      if (operation === 'tables') {
        return `SELECT o.object_name AS name, CASE WHEN o.object_type = 'VIEW' THEN 'view' ELSE 'table' END AS type, c.comments AS comment FROM all_objects o LEFT JOIN all_tab_comments c ON c.owner = o.owner AND c.table_name = o.object_name WHERE o.owner = ${sc} AND o.object_type IN ('TABLE', 'VIEW') ORDER BY o.object_name`
      }
      return `SELECT c.column_name AS name, c.data_type || CASE WHEN c.data_length IS NOT NULL THEN '(' || c.data_length || ')' ELSE '' END AS type, CASE WHEN c.nullable = 'Y' THEN 'YES' ELSE 'NO' END AS nullable, m.comments AS comment FROM all_tab_columns c LEFT JOIN all_col_comments m ON m.owner = c.owner AND m.table_name = c.table_name AND m.column_name = c.column_name WHERE c.owner = ${sc} AND c.table_name = ${tb} ORDER BY c.column_id`

    case DataSourceType.IBMDB2:
      if (operation === 'databases')
        return 'SELECT CURRENT SERVER AS name FROM SYSIBM.SYSDUMMY1'
      if (operation === 'schemas')
        return 'SELECT DISTINCT schemaname AS name FROM syscat.schemata WHERE schemaname NOT LIKE \'SYS%\' ORDER BY schemaname'
      if (operation === 'tables')
        return `SELECT tabname AS name, CASE WHEN type = 'V' THEN 'view' ELSE 'table' END AS type, remarks AS comment FROM syscat.tables WHERE tabschema = ${sc} ORDER BY tabname`
      return `SELECT colname AS name, typename AS type, CASE WHEN nulls = 'Y' THEN 'YES' ELSE 'NO' END AS nullable, remarks AS comment FROM syscat.columns WHERE tabschema = ${sc} AND tabname = ${tb} ORDER BY colno`

    default:
      return null
  }
}

/**
 * 元信息浏览：数据库 / Schema / 数据表 / 字段，带本地 TTL 缓存
 */
export class MetadataService {
  private readonly cache = new Map<string, MetadataCacheEntry>()

  public async getDatabases(source: DataSourceConfig, refresh = false): Promise<MetadataResponse<MetadataDatabase[]>> {
    if (refresh)
      this.clearSourceCache(source.id)
    const key = `${source.id}:databases`
    if (source.type === DataSourceType.Csv) {
      return this.cached(key, refresh, async () => ({
        success: true,
        data: [{ name: 'csv' }],
      }))
    }
    const sql = getMetadataSql(source.type, 'databases', {})
    if (sql == null)
      return this.unsupported()
    return this.cached(key, refresh, () => executeConnector(source, sql), data =>
      rowsOf(data).map(row => ({ name: textOf(row, ['name', 'datname', 'Database']) })).filter(item => item.name !== ''))
  }

  public async getSchemas(source: DataSourceConfig, database: string, refresh = false): Promise<MetadataResponse<MetadataSchema[]>> {
    if (refresh)
      this.clearSourceCache(source.id)
    const key = `${source.id}:schemas:${database}`
    if (source.type === DataSourceType.Csv) {
      return this.cached(key, refresh, async () => ({
        success: true,
        data: [{ name: 'file' }],
      }))
    }
    // MySQL / Oracle / 达梦 中数据库与 Schema 同名，直接复用当前数据库名
    if ([DataSourceType.MySQL, DataSourceType.Oracle, DataSourceType.DaMeng].includes(source.type)) {
      return this.cached(key, refresh, async () => ({
        success: true,
        data: [{ name: database || source.database || '' }],
      }))
    }
    const sql = getMetadataSql(source.type, 'schemas', { database })
    if (sql == null)
      return this.unsupported()
    const target = this.withDatabase(source, database)
    return this.cached(key, refresh, () => executeConnector(target, sql), data =>
      rowsOf(data).map(row => ({ name: textOf(row, ['name', 'schema_name', 'owner']) })).filter(item => item.name !== ''))
  }

  public async getTables(source: DataSourceConfig, database: string, schema: string, refresh = false): Promise<MetadataResponse<MetadataTable[]>> {
    if (refresh)
      this.clearSourceCache(source.id)
    const key = `${source.id}:tables:${database}:${schema}`
    if (source.type === DataSourceType.Csv) {
      const tableName = basename(source.filePath ?? 'export.csv')
      return this.cached(key, refresh, async () => ({
        success: true,
        data: [{ name: tableName, type: 'table' as const, comment: 'CSV 文件' }],
      }))
    }
    const sql = getMetadataSql(source.type, 'tables', { database, schema })
    if (sql == null)
      return this.unsupported()
    const target = this.withDatabase(source, database)
    return this.cached(key, refresh, () => executeConnector(target, sql), data =>
      rowsOf(data).map((row) => {
        const comment = textOf(row, ['comment', 'remarks'])
        return {
          name: textOf(row, ['name', 'table_name', 'tabname', 'object_name']),
          type: normalizeTableType(textOf(row, ['type', 'table_type'])),
          comment: comment === '' ? undefined : comment,
        }
      }).filter(item => item.name !== ''))
  }

  public async getColumns(source: DataSourceConfig, params: {
    database: string
    schema: string
    table: string
  }, refresh = false): Promise<MetadataResponse<MetadataColumn[]>> {
    if (refresh)
      this.clearSourceCache(source.id)
    const key = `${source.id}:columns:${params.database}:${params.schema}:${params.table}`
    if (source.type === DataSourceType.Csv) {
      return this.cached(key, refresh, () => executeConnector(source, ''), (data) => {
        const rows = rowsOf(data)
        const keys: string[] = []
        for (const row of rows) {
          for (const column of Object.keys(row)) {
            if (!keys.includes(column))
              keys.push(column)
          }
        }
        return keys.map((column) => {
          const sampleRow = rows.find(row => row[column] != null)
          const sampleValue = sampleRow == null ? undefined : sampleRow[column]
          return {
            name: column,
            type: inferColumnType(sampleValue),
            nullable: true,
            comment: '',
          }
        })
      })
    }
    const sql = getMetadataSql(source.type, 'columns', params)
    if (sql == null)
      return this.unsupported()
    const target = this.withDatabase(source, params.database)
    return this.cached(key, refresh, () => executeConnector(target, sql), data =>
      rowsOf(data).map(row => ({
        name: textOf(row, ['name', 'column_name', 'colname']),
        type: textOf(row, ['type', 'data_type', 'typename']),
        nullable: isNullable(row.nullable ?? row.is_nullable),
        comment: textOf(row, ['comment', 'remarks']),
      })).filter(item => item.name !== ''))
  }

  private withDatabase(source: DataSourceConfig, database: string): DataSourceConfig {
    if (database === '' || source.type === DataSourceType.Csv)
      return source
    return { ...source, database }
  }

  private async cached<T>(
    key: string,
    refresh: boolean,
    loader: () => Promise<DataSourceParseResponse>,
    map: (data: unknown) => T = data => data as T,
  ): Promise<MetadataResponse<T>> {
    // refresh 为 true 时跳过缓存直接回源，回源成功后覆盖旧缓存
    if (!refresh) {
      const hit = this.cache.get(key)
      if (hit != null && vipDayjs.isBeforeByTtl(hit.storedAtMs, METADATA_CACHE_TTL_MS)) {
        return {
          success: true,
          data: hit.data as T,
          cached: true,
          cachedAt: hit.cachedAt,
        }
      }
    }
    let response: DataSourceParseResponse
    try {
      response = await loader()
    }
    catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : '获取元信息失败',
        cached: false,
      }
    }
    if (!response.success) {
      return {
        success: false,
        message: cleanMessage(response.message) ?? '获取元信息失败',
        cached: false,
      }
    }
    const data = map(response.data)
    const cachedAt = vipDayjs.formatCurrentDateToStr()
    this.cache.set(key, {
      data,
      storedAtMs: vipDayjs.getCurrentTimestamp(),
      cachedAt,
    })
    return {
      success: true,
      data,
      cached: false,
      cachedAt,
    }
  }

  private unsupported<T>(): MetadataResponse<T> {
    return {
      success: false,
      message: '该数据源类型暂不支持元信息浏览',
      cached: false,
    }
  }

  private clearSourceCache(sourceId: string): void {
    for (const key of this.cache.keys()) {
      if (key.startsWith(`${sourceId}:`))
        this.cache.delete(key)
    }
  }
}
