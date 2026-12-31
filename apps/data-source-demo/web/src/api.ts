import type {
  ClientDataSource,
  ConnectionTestResult,
  DataSourceConfig,
  DataSourceDetail,
  DataSourceLog,
  DataSourceTypeMeta,
  MetadataColumn,
  MetadataDatabase,
  MetadataResponse,
  MetadataSchema,
  MetadataTable,
  QueryJobView,
} from 'data-source-demo'
import type { LogType } from 'data-source-demo/enums'
import { isPreview, previewApi } from './preview'

interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  // 静态站不允许把数据源配置、SQL 等内容发往托管站点。
  if (isPreview)
    throw new Error('此操作需要在本地启动数据源服务')

  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  }
  const response = await fetch(path, config)
  let body: T
  try {
    body = await response.json() as T
  }
  catch {
    throw new Error(`请求失败（HTTP ${response.status}）`)
  }
  if (!response.ok) {
    const message = (body as { message?: string } | null)?.message
    throw new Error(message || `请求失败（HTTP ${response.status}）`)
  }
  return body
}

async function requestData<T>(path: string, options: RequestInit = {}): Promise<T> {
  const body = await request<ApiResponse<T>>(path, options)
  return body.data
}

export interface LogQuery {
  sourceId?: string
  type?: LogType | ''
  limit?: number
}

function toSearchParams(params: Record<string, string | number | undefined>): string {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '')
      search.set(key, String(value))
  }
  return search.toString()
}

const serverApi = {
  listSources(): Promise<ClientDataSource[]> {
    return requestData<ClientDataSource[]>('/api/data-sources')
  },
  getSourceTypes(): Promise<DataSourceTypeMeta[]> {
    return requestData<DataSourceTypeMeta[]>('/api/data-source-types')
  },
  getSource(id: string): Promise<DataSourceDetail> {
    return requestData<DataSourceDetail>(`/api/data-sources/${encodeURIComponent(id)}`)
  },
  createSource(config: Record<string, unknown>): Promise<ClientDataSource> {
    return requestData<ClientDataSource>('/api/data-sources', {
      method: 'POST',
      body: JSON.stringify(config),
    })
  },
  testDraft(payload: { config?: Record<string, unknown> }): Promise<ConnectionTestResult> {
    return requestData<ConnectionTestResult>('/api/data-sources/test', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },
  testSource(id: string): Promise<ConnectionTestResult> {
    return requestData<ConnectionTestResult>(`/api/data-sources/${encodeURIComponent(id)}/test`, {
      method: 'POST',
    })
  },
  startQuery(sourceId: string, sql: string): Promise<QueryJobView> {
    return requestData<QueryJobView>('/api/query', {
      method: 'POST',
      body: JSON.stringify({ sourceId, sql }),
    })
  },
  getQuery(queryId: string): Promise<QueryJobView> {
    return requestData<QueryJobView>(`/api/query/${encodeURIComponent(queryId)}`)
  },
  cancelQuery(queryId: string): Promise<QueryJobView> {
    return requestData<QueryJobView>(`/api/query/${encodeURIComponent(queryId)}/cancel`, {
      method: 'POST',
    })
  },
  listLogs(params: LogQuery = {}): Promise<DataSourceLog[]> {
    const query = toSearchParams({
      sourceId: params.sourceId,
      type: params.type,
      limit: params.limit,
    })
    return requestData<DataSourceLog[]>(`/api/logs${query === '' ? '' : `?${query}`}`)
  },
  metadataDatabases(sourceId: string, refresh = false): Promise<MetadataResponse<MetadataDatabase[]>> {
    const query = toSearchParams({ sourceId, refresh: refresh ? '1' : undefined })
    return request<MetadataResponse<MetadataDatabase[]>>(`/api/metadata/databases?${query}`)
  },
  metadataSchemas(sourceId: string, database: string, refresh = false): Promise<MetadataResponse<MetadataSchema[]>> {
    const query = toSearchParams({ sourceId, database, refresh: refresh ? '1' : undefined })
    return request<MetadataResponse<MetadataSchema[]>>(`/api/metadata/schemas?${query}`)
  },
  metadataTables(sourceId: string, database: string, schema: string, refresh = false): Promise<MetadataResponse<MetadataTable[]>> {
    const query = toSearchParams({ sourceId, database, schema, refresh: refresh ? '1' : undefined })
    return request<MetadataResponse<MetadataTable[]>>(`/api/metadata/tables?${query}`)
  },
  metadataColumns(sourceId: string, database: string, schema: string, table: string, refresh = false): Promise<MetadataResponse<MetadataColumn[]>> {
    const query = toSearchParams({ sourceId, database, schema, table, refresh: refresh ? '1' : undefined })
    return request<MetadataResponse<MetadataColumn[]>>(`/api/metadata/columns?${query}`)
  },
}

export const api: typeof serverApi = isPreview ? { ...serverApi, ...previewApi } : serverApi

export type { DataSourceConfig }
