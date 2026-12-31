import type { DataSourceConfig, QueryJobView, QueryWorkerMessage } from 'data-source-demo'
import { Worker } from 'node:worker_threads'
import { vipDayjs } from '@142vip/utils'
import { generateId, getErrorMessage, toQueryResult } from 'data-source-demo'
import { QueryStatus } from 'data-source-demo/enums'

type FinishCallback = (job: QueryJobView) => void

/**
 * 查询任务管理：每个查询运行在独立 worker 中，取消时直接终止 worker 释放底层连接
 */
export class QueryManager {
  private readonly jobs = new Map<string, QueryJobView>()
  private readonly workers = new Map<string, Worker>()
  private readonly startedAt = new Map<string, number>()

  constructor(private readonly onFinish: FinishCallback) {}

  public start(source: DataSourceConfig, sql: string): QueryJobView {
    const id = generateId('query')
    const job: QueryJobView = {
      id,
      sourceId: source.id,
      status: QueryStatus.Running,
      sql,
      createdAt: vipDayjs.formatCurrentDateToStr(),
    }
    this.jobs.set(id, job)
    this.startedAt.set(id, vipDayjs.getCurrentTimestamp())
    this.prune()

    const worker = new Worker(new URL('./query.worker.js', import.meta.url), {
      workerData: { source, sql },
    })
    this.workers.set(id, worker)

    worker.on('message', (message: QueryWorkerMessage) => {
      if (message.success) {
        const result = toQueryResult(message.data)
        this.finish(id, {
          status: QueryStatus.Success,
          elapsedMs: message.elapsedMs,
          columns: result.columns,
          rows: result.rows,
        })
      }
      else {
        this.finish(id, {
          status: QueryStatus.Failed,
          elapsedMs: message.elapsedMs,
          message: message.message ?? '查询执行失败',
        })
      }
    })
    worker.on('error', (error) => {
      this.finish(id, {
        status: QueryStatus.Failed,
        elapsedMs: this.getElapsedMs(id),
        message: getErrorMessage(error, '查询进程异常'),
      })
    })
    worker.on('exit', (code) => {
      if (code !== 0) {
        this.finish(id, {
          status: QueryStatus.Failed,
          elapsedMs: this.getElapsedMs(id),
          message: `查询进程异常退出（code=${code}）`,
        })
      }
    })

    return job
  }

  public get(id: string): QueryJobView | undefined {
    return this.jobs.get(id)
  }

  public cancel(id: string): QueryJobView | undefined {
    const job = this.jobs.get(id)
    if (job == null)
      return undefined
    if (job.status === QueryStatus.Running) {
      this.finish(id, {
        status: QueryStatus.Cancelled,
        elapsedMs: this.getElapsedMs(id),
        message: '查询已取消，底层连接已关闭',
      })
    }
    return job
  }

  private finish(id: string, patch: Partial<QueryJobView>): void {
    const job = this.jobs.get(id)
    if (job == null || job.status !== QueryStatus.Running)
      return
    Object.assign(job, patch)
    const worker = this.workers.get(id)
    if (worker != null) {
      this.workers.delete(id)
      void worker.terminate()
    }
    this.startedAt.delete(id)
    this.onFinish(job)
  }

  private getElapsedMs(id: string): number {
    const startedAt = this.startedAt.get(id)
    if (startedAt == null)
      return 0
    return vipDayjs.getCurrentTimestamp() - startedAt
  }

  private prune(): void {
    if (this.jobs.size <= 100)
      return
    for (const [id, job] of this.jobs) {
      if (this.jobs.size <= 100)
        break
      if (job.status !== QueryStatus.Running) {
        this.jobs.delete(id)
        this.startedAt.delete(id)
      }
    }
  }
}
