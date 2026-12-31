import type { DamengOptions } from '@142vip/data-source'
import { VipDameng } from '@142vip/data-source'
import { beforeAll, expect, it } from '@jest/globals'
import { describeLive, getDatabaseOptions } from './live'

describeLive('vip-dameng', () => {
  const client = new VipDameng()
  let options: DamengOptions

  beforeAll(() => {
    const connection = getDatabaseOptions('DAMENG', 5236)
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
