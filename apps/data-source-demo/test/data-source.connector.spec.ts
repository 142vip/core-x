import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import * as dataSource from '@142vip/data-source'
import { VipCsv } from '@142vip/data-source'

/**
 * 校验 @142vip/data-source 对外导出的连接器类完整，且 demo 目录下的 CSV 能被 VipCsv 正确解析
 */
describe('@142vip/data-source 连接器', () => {
  it('14 类连接器均已导出', () => {
    const exported: Readonly<Record<string, unknown>> = { ...dataSource }
    const connectorNames = [
      'VipMysql',
      'VipPostgreSql',
      'VipOracle',
      'VipSqlServer',
      'VipMongo',
      'VipClickhouse',
      'VipDameng',
      'VipKingBase',
      'VipIbmDB',
      'VipHttpApi',
      'VipAliGatewayApi',
      'VipDTableApi',
      'VipDtStackApi',
      'VipCsv',
    ]
    expect(connectorNames.filter(name => typeof exported[name] !== 'function')).toEqual([])
  })

  it('vipCsv 能解析 demo/export.csv', async () => {
    const file = readFileSync(resolve(__dirname, '../demo/export.csv'))
    const result = await new VipCsv().getConnectionData({ file, encode: 'utf8' })
    expect(result.success).toBe(true)
    const rows = Array.isArray(result.data) ? result.data : []
    expect(rows).toHaveLength(8)
    expect(rows[0]).toMatchObject({
      客户编号: 'C1001',
      客户名称: '青禾数据科技有限公司',
      联系人: '储凡',
    })
  })
})
