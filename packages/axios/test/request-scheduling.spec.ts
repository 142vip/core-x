import { CanceledError, createDebouncedRequest, createThrottledRequest, isCancel } from '@142vip/axios'
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals'

describe('请求调度', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('最后一次输入重新计时，替换掉的调用以取消结束', async () => {
    const send = jest.fn(async (text: string) => text)
    const search = createDebouncedRequest(send, 400)
    const first = search('vi').catch(isCancel)
    await jest.advanceTimersByTimeAsync(300)
    const last = search('vip')
    await expect(first).resolves.toBe(true)
    await jest.advanceTimersByTimeAsync(399)
    expect(send).not.toHaveBeenCalled()
    await jest.advanceTimersByTimeAsync(1)
    await expect(last).resolves.toBe('vip')
    expect(send).toHaveBeenCalledTimes(1)
  })

  it('请求已发出时取消旧请求，旧响应不能覆盖新结果', async () => {
    const send = jest.fn(async (text: string, signal: AbortSignal) => {
      if (text === 'old')
        await new Promise<void>(resolve => signal.addEventListener('abort', () => resolve()))
      return text
    })
    const search = createDebouncedRequest(send, 10)
    const first = search('old')
    await jest.advanceTimersByTimeAsync(10)
    const last = search('new')
    await expect(first).rejects.toBeInstanceOf(CanceledError)
    expect(send.mock.calls[0]?.[1].aborted).toBe(true)
    await jest.advanceTimersByTimeAsync(10)
    await expect(last).resolves.toBe('new')
  })

  it('外部取消只影响当前搜索，不影响另一个搜索框', async () => {
    const send = jest.fn(async (text: string) => text)
    const search = createDebouncedRequest(send, 10)
    const other = createDebouncedRequest(send, 10)
    const controller = new AbortController()
    const first = search('a', controller.signal)
    const second = other('b')
    controller.abort()
    await expect(first).rejects.toBeInstanceOf(CanceledError)
    await expect(search('c', controller.signal)).rejects.toBeInstanceOf(CanceledError)
    await jest.advanceTimersByTimeAsync(10)
    await expect(second).resolves.toBe('b')
    expect(send).toHaveBeenCalledTimes(1)
  })

  it('按时间窗口排队，单次错误不阻断后续任务', async () => {
    const send = jest.fn(async (page: number) => {
      if (page === 2)
        throw new Error('page 2')
      return page
    })
    const load = createThrottledRequest(send, { limit: 1, interval: 100 })
    const results = Promise.allSettled([load(1), load(2), load(3)])
    expect(send).toHaveBeenCalledTimes(1)
    await jest.advanceTimersByTimeAsync(99)
    expect(send).toHaveBeenCalledTimes(1)
    await jest.advanceTimersByTimeAsync(1)
    expect(send).toHaveBeenCalledTimes(2)
    await jest.advanceTimersByTimeAsync(100)
    await expect(results).resolves.toEqual([
      { status: 'fulfilled', value: 1 },
      { status: 'rejected', reason: new Error('page 2') },
      { status: 'fulfilled', value: 3 },
    ])
  })

  it('取消批次时清空队列，并将同一信号传给已启动的请求', async () => {
    const controller = new AbortController()
    const { signal } = controller
    const send = jest.fn(async (page: number, requestSignal?: AbortSignal) => {
      await new Promise<void>(resolve => requestSignal?.addEventListener('abort', () => resolve()))
      requestSignal?.throwIfAborted()
      return page
    })
    const load = createThrottledRequest(send, { limit: 1, interval: 100, signal })
    const active = load(1)
    const pending = load(2)
    controller.abort()
    await expect(active).rejects.toBe(signal.reason)
    await expect(pending).rejects.toBe(signal.reason)
    await expect(load(3)).rejects.toBe(signal.reason)
    await jest.advanceTimersByTimeAsync(100)
    expect(send).toHaveBeenCalledTimes(1)
    expect(send).toHaveBeenCalledWith(1, signal)
  })

  it('拒绝无效的等待时间和配额', () => {
    const send = async (id: number) => id
    expect(() => createDebouncedRequest(send, -1)).toThrow(RangeError)
    expect(() => createThrottledRequest(send, { limit: 0, interval: 100 })).toThrow(RangeError)
    expect(() => createThrottledRequest(send, { limit: 1, interval: 0 })).toThrow(RangeError)
  })
})
