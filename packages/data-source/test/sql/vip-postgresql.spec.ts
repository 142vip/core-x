import type { PostgreSqlOptions } from '@142vip/data-source'
import { VipPostgreSql } from '@142vip/data-source'
import { beforeAll, expect, it } from '@jest/globals'
import { describeLive, getDatabaseOptions } from './live'

describeLive('vip-postgresql', () => {
  const client = new VipPostgreSql()
  let options: PostgreSqlOptions

  beforeAll(() => {
    const connection = getDatabaseOptions('POSTGRESQL', 5432)
    options = {
      ...connection,
      querySql: 'select 1',
    }
  })

  it('连接数据库成功，返回查询结果', async () => {
    const response = await client.getConnectionData(options)
    expect(response.success).toBe(true)
    expect(response.data).toEqual([{ '?column?': 1 }])
  })

  it('密码错误时返回失败', async () => {
    const response = await client.getConnectionData({
      ...options,
      password: `${options.password}-invalid`,
    })
    expect(response.success).toBe(false)
  })
})
