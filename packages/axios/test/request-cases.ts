import type { VipAxiosInstance } from '@142vip/axios'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { HttpMethod, HttpStatus } from '@142vip/axios'
import { afterAll, beforeAll, describe, expect, it } from '@jest/globals'

/** Axios 与 Egg 插件共用请求契约。待 Egg 启动完成后，再在用例中取实例。 */
export function testAxiosRequests(getClient: () => VipAxiosInstance) {
  // 保留真实的 HTTP 收发和 JSON 序列化，不依赖第三方示例站的网络或数据。
  const server = createServer((request, response) => {
    const url = new URL(request.url ?? '/', 'http://localhost')
    response.setHeader('Content-Type', 'application/json')
    if (request.method === HttpMethod.GET) {
      const posts = [{ id: 1, userId: 2 }, { id: 2, userId: 3 }]
      if (url.pathname === '/posts')
        response.end(JSON.stringify(posts))
      else if (url.pathname === '/posts/1')
        response.end(JSON.stringify(posts[0]))
      else if (url.pathname === '/posts/1/comments')
        response.end(JSON.stringify([{ postId: 1 }]))
      else if (url.pathname === '/comments')
        response.end(JSON.stringify({ postId: url.searchParams.get('postId') }))
      else
        response.writeHead(HttpStatus.NOT_FOUND).end()
      return
    }

    let body = ''
    request.setEncoding('utf8')
    request.on('data', (chunk: string) => {
      body += chunk
    })
    request.on('end', () => {
      response.statusCode = request.method === HttpMethod.POST ? HttpStatus.CREATED : HttpStatus.OK
      response.setHeader('X-Method', request.method ?? '')
      response.setHeader('X-Path', url.pathname)
      response.end(body)
    })
  })
  let origin: string

  beforeAll(async () => {
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const address = server.address()
    if (!address || typeof address === 'string')
      throw new Error('未获取到本地 HTTP 测试端口')
    origin = `http://127.0.0.1:${address.port}`
  })

  afterAll(async () => {
    if (server.listening) {
      server.close()
      await once(server, 'close')
    }
  })

  it('GET 列表', async () => {
    const response = await getClient().get(`${origin}/posts`)
    expect(response.status).toBe(HttpStatus.OK)
    expect(response.data).toHaveLength(2)
  })

  it('GET 子资源', async () => {
    const response = await getClient().get(`${origin}/posts/1/comments`)
    expect(response.status).toBe(HttpStatus.OK)
    expect(response.data).toEqual([{ postId: 1 }])
  })

  it('GET 路由参数', async () => {
    const response = await getClient().get(`${origin}/posts/1`)
    expect(response.status).toBe(HttpStatus.OK)
    expect(response.data).toEqual({ id: 1, userId: 2 })
  })

  it('GET 查询参数', async () => {
    const response = await getClient().get(`${origin}/comments`, { params: { postId: 2 } })
    expect(response.status).toBe(HttpStatus.OK)
    expect(response.data).toEqual({ postId: '2' })
  })

  describe.each([HttpMethod.POST, HttpMethod.PUT, HttpMethod.PATCH])('%s 请求', (method) => {
    const path = method === HttpMethod.POST ? '/posts' : '/posts/1'
    const data = { title: '测试文章', body: '内容', userId: 1 }
    const status = method === HttpMethod.POST ? HttpStatus.CREATED : HttpStatus.OK

    it.each([
      { name: '实例', send: () => getClient() },
      { name: 'request', send: () => getClient().request },
    ])('通过 $name 发送请求体并解析响应', async ({ send }) => {
      const request = send()
      const response = await request({ method, url: origin + path, data })
      expect(response.status).toBe(status)
      expect(response.headers['x-method']).toBe(method)
      expect(response.headers['x-path']).toBe(path)
      expect(response.data).toEqual(data)
    })
  })

  describe('请求 URI', () => {
    const url = 'https://example.test/posts/1'

    it('无参数时保持原地址', () => {
      expect(getClient().getUri({ url })).toBe(url)
    })

    it('请求体不拼接到地址', () => {
      expect(getClient().getUri({ url, data: { a: 1 } })).toBe(url)
    })

    it('查询参数拼接到地址', () => {
      expect(getClient().getUri({ url, params: { a: 1, b: 2 } })).toBe(`${url}?a=1&b=2`)
    })
  })
}
