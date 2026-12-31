import type { OracleOptions } from '@142vip/data-source'
import { arch } from 'node:os'
import { VipOracle } from '@142vip/data-source'
import { beforeAll, describe, expect, it } from '@jest/globals'
import { describeLive, getDatabaseOptions } from './live'

// 旧版 Oracle 需要 x64 环境下的 Instant Client。
const describeOracle = arch() === 'x64' ? describeLive : describe.skip

describeOracle('vip-oracle', () => {
  const client = new VipOracle()
  let options: OracleOptions

  beforeAll(() => {
    const connection = getDatabaseOptions('ORACLE', 1521)
    options = {
      ...connection,
      sid: connection.database,
      querySql: 'select 1 as n from dual',
    }
  })

  it('连接数据库成功，返回查询结果', async () => {
    const response = await client.getConnectionData(options)
    expect(response.success).toBe(true)
    expect(response.data).toEqual([{ N: 1 }])
  })

  it('密码错误时返回失败', async () => {
    const response = await client.getConnectionData({
      ...options,
      password: `${options.password}-invalid`,
    })
    expect(response.success).toBe(false)
  })
})
