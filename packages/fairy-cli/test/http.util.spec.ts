import { HttpStatus } from '@142vip/utils'
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals'

import { fetchJson, fetchText } from '../src/utils/http.util'

describe('http.util', () => {
  const fetchMock = jest.fn<typeof fetch>()
  const originalFetch = globalThis.fetch

  beforeEach(() => {
    fetchMock.mockReset()
    globalThis.fetch = fetchMock
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
  })

  it('fetchJson 解析 2xx JSON 响应', async () => {
    fetchMock.mockResolvedValue(Response.json({ ok: true }))

    await expect(fetchJson<{ ok: boolean }>('https://example.com/api')).resolves.toEqual({ ok: true })
  })

  it('fetchText 读取 2xx 文本响应', async () => {
    fetchMock.mockResolvedValue(new Response('sync-log'))

    await expect(fetchText('https://example.com/log')).resolves.toBe('sync-log')
  })

  it('非 2xx 时抛出 FairyHttpError', async () => {
    fetchMock.mockResolvedValue(new Response('not found', { status: HttpStatus.NOT_FOUND }))

    await expect(fetchJson('https://example.com/missing')).rejects.toMatchObject({
      name: 'FairyHttpError',
      status: HttpStatus.NOT_FOUND,
      url: 'https://example.com/missing',
      message: 'HTTP 404 https://example.com/missing: not found',
    })
  })

  it('跳过 HTML 错误页，纯文本错误只保留单行摘要', async () => {
    fetchMock
      .mockResolvedValueOnce(new Response('Cloudflare', {
        status: HttpStatus.TOO_MANY_REQUESTS,
        headers: { 'content-type': 'text/html; charset=utf-8' },
      }))
      .mockResolvedValueOnce(new Response(`error\n${'x'.repeat(300)}`, { status: HttpStatus.BAD_GATEWAY }))
    await expect(fetchText('https://example.com')).rejects.toMatchObject({ message: 'HTTP 429 https://example.com' })
    await expect(fetchText('https://example.com')).rejects.toMatchObject({
      message: `HTTP 502 https://example.com: error ${'x'.repeat(194)}`,
    })
  })
})
