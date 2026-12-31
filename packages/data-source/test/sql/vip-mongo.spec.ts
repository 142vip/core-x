import type { MongoDBOptions } from '@142vip/data-source'
import { VipMongo } from '@142vip/data-source'
import { beforeAll, expect, it } from '@jest/globals'
import { describeLive, getDatabaseOptions } from './live'

describeLive('vip-mongo', () => {
  const client = new VipMongo()
  let options: MongoDBOptions

  beforeAll(() => {
    const connection = getDatabaseOptions('MONGO', 27017)
    options = {
      ...connection,
      table: 'test',
      findOptions: { limit: 1 },
    }
  })

  it('连接数据库成功，返回查询结果', async () => {
    const response = await client.getConnectionData(options)
    expect(response.success).toBe(true)
    expect(response.data).toBeDefined()
    expect(response.data).toBeInstanceOf(Array)
    expect(response.data?.length).toBeGreaterThan(0)
    expect(response.data?.[0]).toHaveProperty('_id')
  })

  it('密码错误时返回失败', async () => {
    const response = await client.getConnectionData({
      ...options,
      password: `${options.password}-invalid`,
    })
    expect(response.success).toBe(false)
  })
})
