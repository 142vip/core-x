import type { DataSourceConfig } from './data-source.interface.js'

export interface QueryWorkerData {
  source: DataSourceConfig
  sql: string
}

export interface QueryWorkerMessage {
  success: boolean
  data?: unknown
  message?: string
  elapsedMs: number
}
