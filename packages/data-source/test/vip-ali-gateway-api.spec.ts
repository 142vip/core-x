import { VipAliGatewayApi } from '@142vip/data-source'
import { describe, expect, it, jest } from '@jest/globals'

// 在 SDK 边界模拟响应，避免把 DNS 失败或签名过期误判为预期的网关错误。
jest.mock('aliyun-api-gateway', () => ({
  Client: class {
    async get() {
      return { method: 'get' }
    }

    async post() {
      throw new Error('gateway unavailable')
    }
  },
}))

describe('vip-ali-gateway-api', () => {
  const api = new VipAliGatewayApi()
  const options = {
    appKey: 'test-key',
    appSecret: 'test-secret',
    url: 'https://gateway.invalid/items',
  }

  it('GET 返回网关数据', async () => {
    const response = await api.getConnectionData({ ...options, method: 'get' })
    expect(response).toEqual({ success: true, data: { method: 'get' } })
  })

  it('POST 请求失败时保留网关错误信息', async () => {
    const response = await api.getConnectionData({ ...options, method: 'post' })
    expect(response.success).toBe(false)
    expect(response.message).toContain('gateway unavailable')
  })
})
