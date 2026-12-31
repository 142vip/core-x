import { VipDTableApi, VipHttpApi } from '@142vip/data-source'
import { afterEach, describe, expect, it, jest } from '@jest/globals'

describe('vip-dtable-api', () => {
  const api = new VipDTableApi()
  const options = { apiKey: 'test-key', tableId: 'items', viewId: 'list', maxRecords: 2 }

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it.each(['getConnectionData', 'getConnectionDataByConcurrency'] as const)('%s 按页合并记录，保留不足一页的尾批', async (method) => {
    // 首次请求只取总数，后续两页只应提取每条记录的 fields。
    const request = jest.spyOn(VipHttpApi.prototype, 'getConnectionData')
      .mockRejectedValue(new Error('意外的分页请求'))
      .mockResolvedValueOnce({ success: true, data: { total: 3 } })
      .mockResolvedValueOnce({ success: true, data: { records: [{ fields: { id: 1 } }, { fields: { id: 2 } }] } })
      .mockResolvedValueOnce({ success: true, data: { records: [{ fields: { id: 3 } }] } })

    const response = await api[method](options)
    expect(response).toEqual({ success: true, data: [{ id: 1 }, { id: 2 }, { id: 3 }] })
    expect(request).toHaveBeenCalledTimes(3)
    expect(request.mock.calls.slice(1).map(([config]) => config.params)).toEqual([
      { view_id: 'list', page: 1, size: 2 },
      { view_id: 'list', page: 2, size: 2 },
    ])
  })

  it('空表不再请求分页数据', async () => {
    const request = jest.spyOn(VipHttpApi.prototype, 'getConnectionData')
      .mockResolvedValue({ success: true, data: { total: 0 } })
    const response = await api.getConnectionData(options)
    expect(response).toEqual({ success: true, data: [] })
    expect(request).toHaveBeenCalledTimes(1)
  })
})
