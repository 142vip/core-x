import type { ClickHouseOptions } from '@142vip/data-source'
import { VipClickhouse } from '@142vip/data-source'
import { beforeAll, expect, it } from '@jest/globals'
import { describeLive, getDatabaseOptions } from './live'

describeLive('vip-clickhouse', () => {
  const client = new VipClickhouse()
  let options: ClickHouseOptions

  beforeAll(() => {
    const connection = getDatabaseOptions('CLICKHOUSE', 8123)
    options = {
      ...connection,
      querySql: 'select 1',
    }
  })

  it('连接数据库成功，返回查询结果', async () => {
    const response = await client.getConnectionData(options)
    expect(response.success).toBe(true)
    expect(response.data).toEqual([{ 1: 1 }])
  })

  it('密码错误时返回失败', async () => {
    const response = await client.getConnectionData({
      ...options,
      password: `${options.password}-invalid`,
    })
    expect(response.success).toBe(false)
  })
})
