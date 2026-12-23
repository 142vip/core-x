import type { LogType } from './data-source.enums.js'
import type { DataSourceConfig, DataSourceLog } from './data-source.interface.js'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { vipDayjs } from '@142vip/utils'
import { DATA_DIR } from '../config.js'
import { DataSourceStatus } from './data-source.enums.js'
import { createSeedLogs, createSeedSources } from './data-source.seed.js'
import { generateId, maskSecrets } from './data-source.utils.js'

interface StoreData {
  sources: DataSourceConfig[]
  logs: DataSourceLog[]
}

export interface AppendLogInput {
  sourceId: string
  sourceName: string
  type: LogType
  success: boolean
  elapsedMs: number
  message: string
  sql?: string
}

export interface LogFilter {
  sourceId?: string
  type?: LogType
  limit?: number
}

const MAX_LOGS = 500
const STORE_FILE = resolve(DATA_DIR, 'store.json')

/**
 * 本地 JSON 存储：数据源配置与连接 / 查询日志
 */
export class DataSourceStore {
  private sources: DataSourceConfig[] = []
  private logs: DataSourceLog[] = []

  constructor() {
    this.load()
  }

  public listSources(): DataSourceConfig[] {
    return this.sources
  }

  public findSource(id: string): DataSourceConfig | undefined {
    return this.sources.find(source => source.id === id)
  }

  public createSource(source: DataSourceConfig): DataSourceConfig {
    this.sources.push(source)
    this.save()
    return source
  }

  public updateSourceStatus(id: string, status: DataSourceStatus, message?: string): void {
    const source = this.findSource(id)
    if (source == null)
      return
    source.status = status
    source.statusMessage = message
    source.lastTestedAt = vipDayjs.formatCurrentDateToStr()
    this.save()
  }

  public appendLog(input: AppendLogInput): DataSourceLog {
    const source = this.findSource(input.sourceId)
    const log: DataSourceLog = {
      id: generateId('log'),
      sourceId: input.sourceId,
      sourceName: input.sourceName,
      type: input.type,
      success: input.success,
      elapsedMs: input.elapsedMs,
      message: maskSecrets(source ?? {}, input.message),
      sql: input.sql == null ? undefined : maskSecrets(source ?? {}, input.sql),
      createdAt: vipDayjs.formatCurrentDateToStr(),
    }
    this.logs.push(log)
    if (this.logs.length > MAX_LOGS)
      this.logs = this.logs.slice(this.logs.length - MAX_LOGS)
    this.save()
    return log
  }

  public listLogs(filter: LogFilter = {}): DataSourceLog[] {
    let logs = [...this.logs].reverse()
    if (filter.sourceId != null && filter.sourceId !== '')
      logs = logs.filter(log => log.sourceId === filter.sourceId)
    if (filter.type != null)
      logs = logs.filter(log => log.type === filter.type)
    if (filter.limit != null && filter.limit > 0)
      logs = logs.slice(0, filter.limit)
    return logs
  }

  private load(): void {
    if (existsSync(STORE_FILE)) {
      try {
        const data = JSON.parse(readFileSync(STORE_FILE, 'utf8')) as StoreData
        if (Array.isArray(data.sources) && Array.isArray(data.logs)) {
          this.sources = data.sources
          this.logs = data.logs
          return
        }
      }
      catch {
        // 本地存储损坏时回退初始数据
      }
    }
    this.sources = createSeedSources()
    this.logs = createSeedLogs()
    this.save()
  }

  private save(): void {
    if (!existsSync(DATA_DIR))
      mkdirSync(DATA_DIR, { recursive: true })
    const data: StoreData = { sources: this.sources, logs: this.logs }
    writeFileSync(STORE_FILE, `${JSON.stringify(data, null, 2)}\n`, 'utf8')
  }
}
