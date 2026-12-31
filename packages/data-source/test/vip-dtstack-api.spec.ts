import { VipDtStackApi, VipHttpApi } from '@142vip/data-source'
import { afterEach, describe, expect, it, jest } from '@jest/globals'

describe('vip-dtstack-api', () => {
  const api = new VipDtStackApi()

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it.each(['GET', 'POST'] as const)('%s 构造网关请求并透传响应', async (method) => {
    const result = { success: true, data: [{ id: 1 }] }
    const request = jest.spyOn(VipHttpApi.prototype, 'getConnectionData').mockResolvedValue(result)
    const response = await api.getConnectionData({
      url: 'https://gateway.invalid',
      method,
      apiId: 1,
      appKey: 2,
      appSecret: 'test-secret',
      pathParams: '/items',
      headerParams: { 'X-Request-Id': 'test' },
      queryParams: { page: 1 },
      bodyParams: method === 'POST' ? { size: 10 } : {},
    })

    expect(request).toHaveBeenCalledWith({
      url: 'https://gateway.invalid/items',
      method,
      params: { page: 1 },
      data: method === 'POST' ? { size: 10 } : {},
      headers: expect.objectContaining({
        'X-Request-Id': 'test',
        'X-Auth-Key': 2,
        'X-Auth-ActionId': 1,
        'X-Auth-Signature': expect.stringMatching(/^[a-f0-9]{32}$/),
      }),
    })
    expect(response).toEqual(result)
  })
})
