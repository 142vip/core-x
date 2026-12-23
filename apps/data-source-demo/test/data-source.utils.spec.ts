import { DataSourceType } from '../src/core/data-source.enums.js'
import {
  cleanMessage,
  generateId,
  getErrorMessage,
  isSqlDataSource,
  maskSecrets,
  parseJsonObject,
  parseJsonValue,
  readFirstValue,
} from '../src/core/data-source.utils.js'

describe('data-source.utils', () => {
  it('日志与 SQL 中的密码字段统一脱敏', () => {
    const source = {
      password: 'p@ssw0rd',
      appSecret: 'secret-key',
      apiKey: 'api-key-001',
    }
    const masked = maskSecrets(source, 'connect postgres://root:p@ssw0rd@127.0.0.1:5432/ds_demo?password=p@ssw0rd appSecret=secret-key apiKey=api-key-001')
    expect(masked).not.toContain('p@ssw0rd')
    expect(masked).not.toContain('secret-key')
    expect(masked).not.toContain('api-key-001')
    expect(masked).toContain('postgres://root:******@127.0.0.1:5432/ds_demo')
    expect(masked).toContain('password=******')
  })

  it('未配置密码时不改动原文', () => {
    expect(maskSecrets({}, 'connect ECONNREFUSED 127.0.0.1:3306')).toBe('connect ECONNREFUSED 127.0.0.1:3306')
  })

  it('清理连接器错误文案中的 JSON 引号', () => {
    expect(cleanMessage('"connect ECONNREFUSED 127.0.0.1:3306"')).toBe('connect ECONNREFUSED 127.0.0.1:3306')
    expect(cleanMessage('  连接超时  ')).toBe('连接超时')
    expect(cleanMessage(undefined)).toBeUndefined()
  })

  it('解析 JSON 对象并校验类型', () => {
    expect(parseJsonObject('')).toEqual({})
    expect(parseJsonObject('{"page":1}')).toEqual({ page: 1 })
    expect(() => parseJsonObject('[1,2]')).toThrow('需要填写 JSON 对象')
    expect(() => parseJsonObject('"text"')).toThrow('需要填写 JSON 对象')
    expect(parseJsonValue('')).toBeUndefined()
    expect(parseJsonValue('[1,2]')).toEqual([1, 2])
  })

  it('提取错误信息与首行字段值', () => {
    expect(getErrorMessage(new Error('连接失败'))).toBe('连接失败')
    expect(getErrorMessage('超时', '默认')).toBe('超时')
    const emptyError = new Error('占位')
    emptyError.message = ''
    expect(getErrorMessage(emptyError, '默认')).toBe('默认')
    expect(readFirstValue([{ version: '15.15' }], ['version'])).toBe('15.15')
    expect(readFirstValue([{ value: 1 }], ['version'])).toBe('1')
    expect(readFirstValue([], ['version'])).toBeUndefined()
  })

  it('区分 SQL 数据源与生成编号', () => {
    expect(isSqlDataSource(DataSourceType.PostgreSQL)).toBe(true)
    expect(isSqlDataSource(DataSourceType.MySQL)).toBe(true)
    expect(isSqlDataSource(DataSourceType.MongoDB)).toBe(false)
    expect(isSqlDataSource(DataSourceType.Csv)).toBe(false)
    expect(generateId('query')).toMatch(/^query-/)
  })
})
