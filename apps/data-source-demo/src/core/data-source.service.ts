import type {
  ClientDataSource,
  ConnectionTestResult,
  DataSourceConfig,
  DataSourceDetail,
  DataSourceParseResponse,
  MetadataColumn,
  MetadataDatabase,
  MetadataResponse,
  MetadataSchema,
  MetadataTable,
  QueryJobView,
  QueryRunner,
} from './data-source.interface.js'
import type { DataSourceStore, LogFilter } from './data-source.store.js'
import type { MetadataService } from './metadata.service.js'
import { HttpStatus, vipDayjs } from '@142vip/utils'
import { DEFAULT_HTTP_PROBE_TIMEOUT_MS } from '../config.js'
import {
  DataSourceStatus,
  DataSourceType,
  DataSourceTypeLabel,
  DataSourceTypeOrder,
  LogType,
} from './data-source.enums.js'
import { executeConnector } from './data-source.executor.js'
import { getDataSourceFields, isJsonField } from './data-source.fields.js'
import { toClientSource } from './data-source.presenter.js'
import {
  cleanMessage,
  generateId,
  getErrorMessage,
  isSqlDataSource,
  maskSecrets,
  parseJsonObject,
  readFirstValue,
} from './data-source.utils.js'
import { HttpError } from './http.error.js'

interface ProbeResult {
  success: boolean
  message?: string
  serverVersion?: string
  charset?: string
  data?: unknown
}

interface TestSourceOptions {
  persistStatus: boolean
}

interface DraftTestPayload {
  sourceId?: string
  config?: Record<string, unknown>
}

function getProbeSql(type: DataSourceType): string {
  switch (type) {
    case DataSourceType.MySQL:
    case DataSourceType.PostgreSQL:
    case DataSourceType.ClickHouse:
    case DataSourceType.SQLServer:
    case DataSourceType.DaMeng:
    case DataSourceType.Kingbase:
      return 'SELECT 1'
    case DataSourceType.Oracle:
      return 'SELECT 1 FROM DUAL'
    case DataSourceType.IBMDB2:
      return 'SELECT 1 FROM SYSIBM.SYSDUMMY1'
    case DataSourceType.MongoDB:
      return '{}'
    case DataSourceType.Csv:
      return ''
    default:
      return ''
  }
}

function normalizeResponse(response: DataSourceParseResponse): DataSourceParseResponse {
  if (typeof response.success === 'boolean')
    return response
  return { success: true, data: response }
}

/**
 * 数据源控制台业务逻辑：配置管理、连接测试、查询调度、元信息查询
 */
export class DataSourceService {
  constructor(
    private readonly store: DataSourceStore,
    private readonly queryManager: QueryRunner,
    private readonly metadataService: MetadataService,
  ) {}

  public listSources(): ClientDataSource[] {
    return this.store.listSources().map(source => toClientSource(source))
  }

  public getSourceDetail(id: string): DataSourceDetail {
    const source = this.requireSource(id)
    return {
      ...toClientSource(source),
      connectionHistory: this.store.listLogs({
        sourceId: id,
        type: LogType.ConnectionTest,
        limit: 10,
      }),
      queryLogs: this.store.listLogs({
        sourceId: id,
        type: LogType.Query,
        limit: 10,
      }),
    }
  }

  public createSource(input: Record<string, unknown>): ClientDataSource {
    const source = this.buildSource(input)
    this.store.createSource(source)
    return toClientSource(source)
  }

  public async testExistingSource(id: string): Promise<ConnectionTestResult> {
    const source = this.requireSource(id)
    return this.testSource(source, { persistStatus: true })
  }

  public async testDraftSource(payload: DraftTestPayload): Promise<ConnectionTestResult> {
    const existing = payload.sourceId != null && payload.sourceId !== ''
      ? this.requireSource(payload.sourceId)
      : undefined
    const source = existing == null
      ? this.buildSource(payload.config ?? {})
      : this.buildSource({ ...existing, ...payload.config }, existing)
    return this.testSource(source, { persistStatus: existing != null })
  }

  public listLogs(filter: LogFilter): ReturnType<DataSourceStore['listLogs']> {
    return this.store.listLogs(filter)
  }

  public startQuery(sourceId: string, sql: string): QueryJobView {
    const source = this.requireSource(sourceId)
    const querySql = sql.trim()
    if (source.type === DataSourceType.MongoDB) {
      try {
        parseJsonObject(querySql === '' ? '{}' : querySql)
      }
      catch {
        throw new HttpError('MongoDB 查询条件需要填写合法的 JSON 对象')
      }
      return this.queryManager.start(source, querySql === '' ? '{}' : querySql)
    }
    if (isSqlDataSource(source.type) && querySql === '')
      throw new HttpError('请输入 SQL 语句')
    return this.queryManager.start(source, querySql)
  }

  public getQuery(queryId: string): QueryJobView {
    const job = this.queryManager.get(queryId)
    if (job == null)
      throw new HttpError('查询任务不存在', HttpStatus.NOT_FOUND)
    return job
  }

  public cancelQuery(queryId: string): QueryJobView {
    const job = this.queryManager.cancel(queryId)
    if (job == null)
      throw new HttpError('查询任务不存在', HttpStatus.NOT_FOUND)
    return job
  }

  public async getMetadataDatabases(sourceId: string, refresh = false): Promise<MetadataResponse<MetadataDatabase[]>> {
    return this.metadataService.getDatabases(this.requireSource(sourceId), refresh)
  }

  public async getMetadataSchemas(sourceId: string, database: string, refresh = false): Promise<MetadataResponse<MetadataSchema[]>> {
    return this.metadataService.getSchemas(this.requireSource(sourceId), database, refresh)
  }

  public async getMetadataTables(sourceId: string, database: string, schema: string, refresh = false): Promise<MetadataResponse<MetadataTable[]>> {
    return this.metadataService.getTables(this.requireSource(sourceId), database, schema, refresh)
  }

  public async getMetadataColumns(sourceId: string, params: {
    database: string
    schema: string
    table: string
  }, refresh = false): Promise<MetadataResponse<MetadataColumn[]>> {
    if (params.table.trim() === '')
      throw new HttpError('缺少表名')
    return this.metadataService.getColumns(this.requireSource(sourceId), params, refresh)
  }

  private requireSource(id: string): DataSourceConfig {
    const source = this.store.findSource(id)
    if (source == null)
      throw new HttpError('数据源不存在', HttpStatus.NOT_FOUND)
    return source
  }

  private async testSource(source: DataSourceConfig, options: TestSourceOptions): Promise<ConnectionTestResult> {
    const startedAt = vipDayjs.getCurrentTimestamp()
    let probe: ProbeResult
    try {
      probe = await this.probeSource(source)
    }
    catch (error) {
      probe = { success: false, message: getErrorMessage(error, '连接失败') }
    }
    const elapsedMs = vipDayjs.getCurrentTimestamp() - startedAt
    const testedAt = vipDayjs.formatCurrentDateToStr()
    let result: ConnectionTestResult

    if (!probe.success) {
      result = {
        success: false,
        elapsedMs,
        message: maskSecrets(source, probe.message ?? '连接失败'),
        testedAt,
      }
    }
    else {
      const info = await this.resolveServerInfo(source, probe)
      result = {
        success: true,
        elapsedMs,
        serverVersion: info.serverVersion,
        charset: info.charset,
        testedAt,
      }
    }

    // 新建表单的草稿测试不改动已保存状态；维护中的数据源测试失败时仍保留维护状态
    if (options.persistStatus) {
      const existing = this.store.findSource(source.id)
      if (existing != null) {
        const nextStatus = result.success
          ? DataSourceStatus.Normal
          : existing.status === DataSourceStatus.Maintenance
            ? DataSourceStatus.Maintenance
            : DataSourceStatus.Abnormal
        this.store.updateSourceStatus(source.id, nextStatus, result.message)
      }
    }

    const logMessage = result.success
      ? `连接成功，服务端版本 ${result.serverVersion ?? '-'}，编码 ${result.charset ?? '-'}`
      : `连接失败：${result.message ?? '未知错误'}`
    this.store.appendLog({
      sourceId: source.id,
      sourceName: source.name,
      type: LogType.ConnectionTest,
      success: result.success,
      elapsedMs: result.elapsedMs,
      message: maskSecrets(source, logMessage),
      sql: getProbeSql(source.type),
    })
    return result
  }

  // 探测统一走 executeConnector，HTTP 类型额外直连一次以读取状态码、Server 与 Content-Type 响应头
  private async probeSource(source: DataSourceConfig): Promise<ProbeResult> {
    if (source.type === DataSourceType.HttpApi)
      return this.probeHttpSource(source)
    const response = normalizeResponse(await executeConnector(source, getProbeSql(source.type)))
    return {
      success: response.success,
      message: response.success ? undefined : (cleanMessage(response.message) ?? '连接失败'),
      data: response.data,
    }
  }

  private async probeHttpSource(source: DataSourceConfig): Promise<ProbeResult> {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), DEFAULT_HTTP_PROBE_TIMEOUT_MS)
    try {
      const url = new URL(source.url ?? '')
      const params = parseJsonObject(source.params)
      for (const [key, value] of Object.entries(params))
        url.searchParams.set(key, String(value))
      const headers = new Headers()
      const rawHeaders = parseJsonObject(source.headers)
      for (const [key, value] of Object.entries(rawHeaders))
        headers.set(key, String(value))
      const method = (source.method ?? 'GET').toUpperCase()
      const body = method === 'GET' || method === 'HEAD'
        ? undefined
        : (source.body != null && source.body !== '' ? source.body : undefined)
      const response = await fetch(url, {
        method,
        headers,
        body,
        signal: controller.signal,
      })
      await response.body?.cancel().catch(() => undefined)
      const contentType = response.headers.get('content-type') ?? ''
      const charsetMatch = /charset=([^;]+)/i.exec(contentType)
      if (!response.ok) {
        return {
          success: false,
          message: `HTTP ${response.status} ${response.statusText}`.trim(),
        }
      }
      return {
        success: true,
        serverVersion: response.headers.get('server') ?? 'HTTP API',
        charset: charsetMatch?.[1]?.trim() ?? 'utf-8',
      }
    }
    catch (error) {
      if (error instanceof Error && error.name === 'AbortError')
        return { success: false, message: '连接超时' }
      return { success: false, message: getErrorMessage(error, 'HTTP 请求失败') }
    }
    finally {
      clearTimeout(timer)
    }
  }

  private async resolveServerInfo(source: DataSourceConfig, probe: ProbeResult): Promise<{
    serverVersion?: string
    charset?: string
  }> {
    if (probe.serverVersion != null || probe.charset != null) {
      return {
        serverVersion: probe.serverVersion ?? DataSourceTypeLabel[source.type],
        charset: probe.charset,
      }
    }
    switch (source.type) {
      case DataSourceType.MySQL:
        return {
          serverVersion: await this.execScalar(source, 'SELECT VERSION() AS version') ?? DataSourceTypeLabel[source.type],
          charset: await this.execScalar(source, 'SELECT @@character_set_database AS charset') ?? 'utf8mb4',
        }
      case DataSourceType.PostgreSQL:
      case DataSourceType.Kingbase:
        return {
          serverVersion: await this.execScalar(source, 'SHOW server_version') ?? DataSourceTypeLabel[source.type],
          charset: await this.execScalar(source, 'SHOW server_encoding') ?? 'UTF8',
        }
      case DataSourceType.ClickHouse:
        return {
          serverVersion: await this.execScalar(source, 'SELECT version() AS version') ?? DataSourceTypeLabel[source.type],
          charset: 'UTF-8',
        }
      case DataSourceType.SQLServer:
        return {
          serverVersion: await this.execScalar(source, 'SELECT CAST(SERVERPROPERTY(\'ProductVersion\') AS VARCHAR(50)) AS version') ?? DataSourceTypeLabel[source.type],
          charset: await this.execScalar(source, 'SELECT CAST(SERVERPROPERTY(\'Collation\') AS VARCHAR(100)) AS charset') ?? 'UTF-8',
        }
      case DataSourceType.Oracle:
      case DataSourceType.DaMeng:
        return {
          serverVersion: await this.execScalar(source, 'SELECT banner AS version FROM v$version WHERE ROWNUM = 1') ?? DataSourceTypeLabel[source.type],
          charset: source.type === DataSourceType.Oracle
            ? await this.execScalar(source, 'SELECT value AS charset FROM nls_database_parameters WHERE parameter = \'NLS_CHARACTERSET\'')
            : undefined,
        }
      case DataSourceType.IBMDB2:
        return {
          serverVersion: await this.execScalar(source, 'SELECT service_level AS version FROM TABLE(sysproc.env_get_inst_info())') ?? DataSourceTypeLabel[source.type],
          charset: undefined,
        }
      case DataSourceType.MongoDB:
        return {
          serverVersion: DataSourceTypeLabel[source.type],
          charset: 'UTF-8',
        }
      case DataSourceType.Csv: {
        const count = Array.isArray(probe.data) ? probe.data.length : 0
        return {
          serverVersion: `CSV（${count} 行）`,
          charset: source.encoding === 'utf8' ? 'UTF-8' : source.encoding === 'gbk' ? 'GBK' : '自动识别',
        }
      }
      default:
        return {
          serverVersion: DataSourceTypeLabel[source.type],
          charset: 'UTF-8',
        }
    }
  }

  private async execScalar(source: DataSourceConfig, sql: string): Promise<string | undefined> {
    try {
      const response = await executeConnector(source, sql)
      if (!response.success)
        return undefined
      return readFirstValue(response.data, ['version', 'charset', 'server_version', 'server_encoding', 'value'])
    }
    catch {
      return undefined
    }
  }

  private buildSource(input: Record<string, unknown>, existing?: DataSourceConfig): DataSourceConfig {
    const nameInput = typeof input.name === 'string' ? input.name.trim() : ''
    const name = nameInput !== '' ? nameInput : existing?.name ?? ''
    if (name === '')
      throw new HttpError('数据源名称不能为空')

    const typeInput = typeof input.type === 'string' ? input.type : existing?.type
    const type = DataSourceTypeOrder.find(item => item === typeInput)
    if (type == null)
      throw new HttpError('数据源类型不合法')

    const now = vipDayjs.formatCurrentDateToStr()
    const config: DataSourceConfig = {
      id: existing?.id ?? generateId('ds'),
      name,
      type,
      description: existing?.description ?? DataSourceTypeLabel[type],
      status: existing?.status ?? DataSourceStatus.Normal,
      address: existing?.address,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    }

    const configRecord = config as unknown as Record<string, string | number | undefined>
    const existingRecord = existing as unknown as Record<string, string | number | undefined> | undefined
    for (const field of getDataSourceFields(type)) {
      const raw = input[field.key]
      const existingValue = existingRecord?.[field.key]
      let value: string | number | undefined

      if (field.type === 'password') {
        if (typeof raw === 'string' && raw !== '' && raw !== '******')
          value = raw
        else
          value = existingValue
      }
      else if (field.type === 'number') {
        const rawText = typeof raw === 'number' ? String(raw) : typeof raw === 'string' ? raw.trim() : ''
        if (rawText === '') {
          value = existingValue ?? field.defaultValue
        }
        else {
          const parsed = Number(rawText)
          if (!Number.isFinite(parsed))
            throw new HttpError(`${field.label}必须是数字`)
          value = parsed
        }
      }
      else {
        if (typeof raw === 'string' && raw.trim() !== '')
          value = raw.trim()
        else if (typeof raw === 'number')
          value = String(raw)
        else
          value = existingValue ?? field.defaultValue
      }

      if (field.required === true && (value === undefined || value === ''))
        throw new HttpError(`${field.label}不能为空`)
      if (field.key === 'port' && typeof value === 'number' && (value < 1 || value > 65535))
        throw new HttpError('端口必须在 1-65535 之间')
      if (field.type === 'select' && value != null && !field.options?.some(option => option.value === String(value)))
        throw new HttpError(`${field.label}不合法`)
      if (isJsonField(field.key) && typeof value === 'string' && value !== '')
        this.validateJsonField(field.key, field.label, value)

      if (value !== undefined)
        configRecord[field.key] = value
    }
    return config
  }

  private validateJsonField(key: string, label: string, value: string): void {
    let parsed: unknown
    try {
      parsed = JSON.parse(value)
    }
    catch {
      throw new HttpError(`${label}不是合法的 JSON`)
    }
    if (key !== 'body' && (parsed == null || typeof parsed !== 'object' || Array.isArray(parsed)))
      throw new HttpError(`${label}需要填写 JSON 对象`)
  }
}
