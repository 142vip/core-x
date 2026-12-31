import type { QueryWorkerData, QueryWorkerMessage } from 'data-source-demo'
import { parentPort, workerData } from 'node:worker_threads'
import { vipDayjs } from '@142vip/utils'
import { cleanMessage, executeConnector, getErrorMessage } from 'data-source-demo'

async function runQuery(): Promise<void> {
  const { source, sql } = workerData as QueryWorkerData
  const startedAt = vipDayjs.getCurrentTimestamp()
  let message: QueryWorkerMessage
  try {
    const response = await executeConnector(source, sql)
    message = {
      success: response.success,
      data: response.success ? response.data : undefined,
      message: cleanMessage(response.message),
      elapsedMs: vipDayjs.getCurrentTimestamp() - startedAt,
    }
  }
  catch (error) {
    message = {
      success: false,
      message: getErrorMessage(error, '查询执行失败'),
      elapsedMs: vipDayjs.getCurrentTimestamp() - startedAt,
    }
  }
  parentPort?.postMessage(message)
}

void runQuery()
