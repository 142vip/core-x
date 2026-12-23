import type { IncomingMessage, ServerResponse } from 'node:http'
import { Buffer } from 'node:buffer'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
import { HttpStatus, vipDayjs, vipLogger } from '@142vip/utils'
import { DataSourceService, DataSourceStore, getDataSourceTypeMetas, getErrorMessage, HttpError, MetadataService } from 'data-source-demo'
import { LogType, QueryStatus } from 'data-source-demo/enums'
import { PUBLIC_DIR } from './config.js'
import { QueryManager } from './query.manager.js'

const CONTENT_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
}

function sendJson(res: ServerResponse, statusCode: number, body: unknown): void {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(body))
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return value != null && typeof value === 'object' && !Array.isArray(value)
}

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const chunks: Buffer[] = []
  let size = 0
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk))
    size += buffer.byteLength
    if (size > 2 * 1024 * 1024)
      throw new HttpError('请求体过大', HttpStatus.PAYLOAD_TOO_LARGE)
    chunks.push(buffer)
  }
  const text = Buffer.concat(chunks).toString('utf8').trim()
  if (text === '')
    return {}
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  }
  catch {
    throw new HttpError('请求体 JSON 格式错误')
  }
  if (!isPlainRecord(parsed))
    throw new HttpError('请求体必须是 JSON 对象')
  return parsed
}

function parseBoolean(value: string | null): boolean {
  return value === '1' || value === 'true'
}

function parseLogType(value: string): LogType | undefined {
  if (value === LogType.ConnectionTest || value === LogType.Query)
    return value
  return undefined
}

function serveStatic(req: IncomingMessage, res: ServerResponse, pathname: string): void {
  const method = req.method ?? 'GET'
  if (method !== 'GET' && method !== 'HEAD')
    throw new HttpError('不支持的请求方法', HttpStatus.METHOD_NOT_ALLOWED)
  if (pathname === '/favicon.ico') {
    res.statusCode = HttpStatus.NO_CONTENT
    res.end()
    return
  }
  let path = pathname === '/' ? '/index.html' : pathname
  try {
    path = decodeURIComponent(path)
  }
  catch {
    throw new HttpError('路径不合法', HttpStatus.BAD_REQUEST)
  }
  const filePath = resolve(PUBLIC_DIR, `.${path}`)
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(`${PUBLIC_DIR}${sep}`))
    throw new HttpError('路径不合法', HttpStatus.BAD_REQUEST)
  if (!existsSync(filePath) || statSync(filePath).isDirectory())
    throw new HttpError('资源不存在', HttpStatus.NOT_FOUND)
  const contentType = CONTENT_TYPES[extname(filePath)] ?? 'application/octet-stream'
  res.statusCode = HttpStatus.OK
  res.setHeader('Content-Type', contentType)
  res.setHeader('Cache-Control', 'no-cache')
  if (method === 'HEAD') {
    res.end()
    return
  }
  res.end(readFileSync(filePath))
}

function createServices(): { service: DataSourceService } {
  const store = new DataSourceStore()
  const metadataService = new MetadataService()
  const queryManager = new QueryManager((job) => {
    const source = store.findSource(job.sourceId)
    const message = job.status === QueryStatus.Success
      ? `查询成功，返回 ${job.rows?.length ?? 0} 行`
      : job.status === QueryStatus.Cancelled
        ? '查询已取消'
        : `查询失败：${job.message ?? '未知错误'}`
    store.appendLog({
      sourceId: job.sourceId,
      sourceName: source?.name ?? '未知数据源',
      type: LogType.Query,
      success: job.status === QueryStatus.Success,
      elapsedMs: job.elapsedMs ?? 0,
      message,
      sql: job.sql,
    })
  })
  return {
    service: new DataSourceService(store, queryManager, metadataService),
  }
}

async function handleApi(
  service: DataSourceService,
  req: IncomingMessage,
  res: ServerResponse,
  url: URL,
): Promise<void> {
  const method = req.method ?? 'GET'
  const pathname = url.pathname

  if (method === 'GET' && pathname === '/api/health') {
    sendJson(res, HttpStatus.OK, {
      success: true,
      data: {
        name: '数据源管理控制台',
        time: vipDayjs.formatCurrentDateToStr(),
      },
    })
    return
  }

  if (method === 'GET' && pathname === '/api/data-source-types') {
    sendJson(res, HttpStatus.OK, { success: true, data: getDataSourceTypeMetas() })
    return
  }

  if (pathname === '/api/data-sources') {
    if (method === 'GET') {
      sendJson(res, HttpStatus.OK, { success: true, data: service.listSources() })
      return
    }
    if (method === 'POST') {
      const body = await readJsonBody(req)
      const created = service.createSource(body)
      sendJson(res, HttpStatus.CREATED, { success: true, data: created })
      return
    }
    throw new HttpError('不支持的请求方法', HttpStatus.METHOD_NOT_ALLOWED)
  }

  if (method === 'POST' && pathname === '/api/data-sources/test') {
    const body = await readJsonBody(req)
    const result = await service.testDraftSource({
      sourceId: typeof body.sourceId === 'string' ? body.sourceId : undefined,
      config: isPlainRecord(body.config) ? body.config : undefined,
    })
    sendJson(res, HttpStatus.OK, { success: true, data: result })
    return
  }

  const testMatch = /^\/api\/data-sources\/([^/]+)\/test$/.exec(pathname)
  if (testMatch != null && method === 'POST') {
    const result = await service.testExistingSource(decodeURIComponent(testMatch[1]))
    sendJson(res, HttpStatus.OK, { success: true, data: result })
    return
  }

  const sourceMatch = /^\/api\/data-sources\/([^/]+)$/.exec(pathname)
  if (sourceMatch != null && method === 'GET') {
    const detail = service.getSourceDetail(decodeURIComponent(sourceMatch[1]))
    sendJson(res, HttpStatus.OK, { success: true, data: detail })
    return
  }

  if (pathname === '/api/query' && method === 'POST') {
    const body = await readJsonBody(req)
    const sourceId = typeof body.sourceId === 'string' ? body.sourceId : ''
    const sql = typeof body.sql === 'string' ? body.sql : ''
    if (sourceId === '')
      throw new HttpError('请选择数据源')
    const job = service.startQuery(sourceId, sql)
    sendJson(res, HttpStatus.ACCEPTED, { success: true, data: job })
    return
  }

  const queryMatch = /^\/api\/query\/([^/]+)$/.exec(pathname)
  if (queryMatch != null && method === 'GET') {
    const job = service.getQuery(decodeURIComponent(queryMatch[1]))
    sendJson(res, HttpStatus.OK, { success: true, data: job })
    return
  }

  const cancelMatch = /^\/api\/query\/([^/]+)\/cancel$/.exec(pathname)
  if (cancelMatch != null && method === 'POST') {
    const job = service.cancelQuery(decodeURIComponent(cancelMatch[1]))
    sendJson(res, HttpStatus.OK, { success: true, data: job })
    return
  }

  if (method === 'GET' && pathname.startsWith('/api/metadata/')) {
    const sourceId = url.searchParams.get('sourceId') ?? ''
    if (sourceId === '')
      throw new HttpError('缺少 sourceId')
    const refresh = parseBoolean(url.searchParams.get('refresh'))
    const operation = pathname.slice('/api/metadata/'.length)
    if (operation === 'databases') {
      sendJson(res, HttpStatus.OK, await service.getMetadataDatabases(sourceId, refresh))
      return
    }
    if (operation === 'schemas') {
      const database = url.searchParams.get('database') ?? ''
      if (database === '')
        throw new HttpError('缺少 database')
      sendJson(res, HttpStatus.OK, await service.getMetadataSchemas(sourceId, database, refresh))
      return
    }
    if (operation === 'tables') {
      const database = url.searchParams.get('database') ?? ''
      const schema = url.searchParams.get('schema') ?? ''
      if (database === '' || schema === '')
        throw new HttpError('缺少 database 或 schema')
      sendJson(res, HttpStatus.OK, await service.getMetadataTables(sourceId, database, schema, refresh))
      return
    }
    if (operation === 'columns') {
      const database = url.searchParams.get('database') ?? ''
      const schema = url.searchParams.get('schema') ?? ''
      const table = url.searchParams.get('table') ?? ''
      if (database === '' || schema === '' || table === '')
        throw new HttpError('缺少 database、schema 或 table')
      sendJson(res, HttpStatus.OK, await service.getMetadataColumns(sourceId, { database, schema, table }, refresh))
      return
    }
    throw new HttpError('接口不存在', HttpStatus.NOT_FOUND)
  }

  if (method === 'GET' && pathname === '/api/logs') {
    const sourceId = url.searchParams.get('sourceId') ?? undefined
    const typeValue = url.searchParams.get('type') ?? ''
    const type = parseLogType(typeValue)
    if (typeValue !== '' && type == null)
      throw new HttpError('日志类型不合法')
    const limitValue = Number(url.searchParams.get('limit') ?? 100)
    const limit = Number.isFinite(limitValue) && limitValue > 0 ? Math.min(limitValue, 500) : 100
    sendJson(res, HttpStatus.OK, {
      success: true,
      data: service.listLogs({ sourceId, type, limit }),
    })
    return
  }

  throw new HttpError('接口不存在', HttpStatus.NOT_FOUND)
}

/**
 * 创建 HTTP 服务处理函数
 */
export function createApp(): (req: IncomingMessage, res: ServerResponse) => void {
  const { service } = createServices()
  return (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost')
    const handle = url.pathname.startsWith('/api/')
      ? handleApi(service, req, res, url)
      : Promise.resolve().then(() => serveStatic(req, res, url.pathname))
    void handle.catch((error: unknown) => {
      if (res.writableEnded)
        return
      if (error instanceof HttpError) {
        sendJson(res, error.statusCode, { success: false, message: error.message })
        return
      }
      vipLogger.error(`[data-source-demo] ${getErrorMessage(error, '服务内部错误')}`)
      sendJson(res, HttpStatus.INTERNAL_SERVER_ERROR, {
        success: false,
        message: '服务内部错误',
      })
    })
  }
}
