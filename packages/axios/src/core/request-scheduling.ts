import { CanceledError } from 'axios'
import pThrottle from 'p-throttle'

/**
 * 每个搜索框创建一次。新输入取消上一次等待或请求，回调须将 signal 传给 Axios。
 * 被取消的调用以 CanceledError 结束，不会收到下一次搜索的结果。
 */
export function createDebouncedRequest<Input, Result>(
  request: (input: Input, signal: AbortSignal) => Promise<Result>,
  wait: number,
) {
  if (!Number.isFinite(wait) || wait < 0)
    throw new RangeError('wait 必须是非负的毫秒数')

  let current: AbortController | undefined
  return async (input: Input, signal?: AbortSignal): Promise<Result> => {
    if (signal?.aborted)
      throw new CanceledError()

    current?.abort()
    const controller = new AbortController()
    current = controller
    const cancel = () => controller.abort()
    signal?.addEventListener('abort', cancel, { once: true })
    try {
      return await new Promise<Result>((resolve, reject) => {
        const timer = setTimeout(async () => {
          try {
            const result = await request(input, controller.signal)
            resolve(result)
          }
          catch (error) {
            reject(error)
          }
        }, wait)
        // 即使请求没有及时响应取消，也不能让旧结果覆盖新输入。
        controller.signal.addEventListener('abort', () => {
          clearTimeout(timer)
          reject(new CanceledError())
        }, { once: true })
      })
    }
    finally {
      signal?.removeEventListener('abort', cancel)
      if (current === controller)
        current = undefined
    }
  }
}

export interface RequestThrottleOptions {
  /** 每个时间窗口允许启动的请求数。 */
  limit: number
  /** 窗口长度，单位为毫秒。 */
  interval: number
  /** 默认采用滑动窗口；设为 false 时按固定窗口分批放行。 */
  strict?: boolean
  /** 取消整批任务，包括排队中的调用。 */
  signal?: AbortSignal
}

/** 按启动频率排队，每个调用独立返回。并发数和重试由调用方另行控制。 */
export function createThrottledRequest<Input, Result>(
  request: (input: Input, signal?: AbortSignal) => Promise<Result>,
  options: RequestThrottleOptions,
): (input: Input) => Promise<Result> {
  const { limit, interval, strict = true, signal } = options
  if (!Number.isSafeInteger(limit) || limit < 1 || !Number.isSafeInteger(interval) || interval < 1)
    throw new RangeError('limit 和 interval 必须是正整数')

  const throttle = pThrottle({ limit, interval, strict, signal })
  const run = throttle(async (input: Input) => await request(input, signal))
  return async (input: Input) => {
    // p-throttle 会清空已排队的调用；已取消的批次也不能再接收新请求。
    signal?.throwIfAborted()
    return await run(input)
  }
}
