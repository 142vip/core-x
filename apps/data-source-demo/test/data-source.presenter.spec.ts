import type { DataSourceConfig } from '../src/core/data-source.interface.js'
import { DataSourceStatus, DataSourceType } from '../src/core/data-source.enums.js'
import { getDisplayParams, getSourceAddress, toClientSource } from '../src/core/data-source.presenter.js'

function createSource(patch: Partial<DataSourceConfig>): DataSourceConfig {
  return {
    id: 'ds-test',
    name: '测试数据源',
    type: DataSourceType.MySQL,
    description: 'MySQL 8.0',
    status: DataSourceStatus.Normal,
    createdAt: '2026-08-05 10:00:00',
    updatedAt: '2026-08-05 10:00:00',
    ...patch,
  }
}

describe('data-source.presenter', () => {
  it('按类型推导连接地址', () => {
    expect(getSourceAddress(createSource({ address: '127.0.0.1:3306' }))).toBe('127.0.0.1:3306')
    expect(getSourceAddress(createSource({ host: '127.0.0.1', port: 5432 }))).toBe('127.0.0.1:5432')
    expect(getSourceAddress(createSource({ type: DataSourceType.Csv, filePath: 'demo/export.csv' }))).toBe('demo/export.csv')
    expect(getSourceAddress(createSource({ type: DataSourceType.HttpApi, url: 'http://127.0.0.1:8080/api/orders' }))).toBe('127.0.0.1:8080')
  })

  it('不同数据源类型展示对应连接参数', () => {
    const mysqlParams = getDisplayParams(createSource({
      host: '127.0.0.1',
      port: 3306,
      username: 'app_reader',
      database: 'trade',
    }))
    expect(mysqlParams.map(item => item.label)).toEqual(['主机地址', '端口', '用户名', '默认数据库'])
    expect(mysqlParams[3].value).toBe('trade')

    const mongoParams = getDisplayParams(createSource({
      type: DataSourceType.MongoDB,
      host: '127.0.0.1',
      port: 27017,
      username: 'app_reader',
      collection: 'customers',
    }))
    expect(mongoParams.map(item => item.label)).toEqual(['主机地址', '端口', '用户名', '集合名'])
    expect(mongoParams[3].value).toBe('customers')
  })

  it('返回前端时对密码类字段脱敏', () => {
    const source = createSource({
      host: '127.0.0.1',
      port: 3306,
      username: 'root',
      password: '123456',
      database: 'trade',
    })
    const client = toClientSource(source)
    expect(client.password).toBe('******')
    expect(client.typeLabel).toBe('MySQL')
    expect(client.statusLabel).toBe('正常')
    expect(client.address).toBe('127.0.0.1:3306')
    expect(client.displayParams).toHaveLength(4)

    const empty = toClientSource(createSource({ password: '' }))
    expect(empty.password).toBe('')
  })
})
