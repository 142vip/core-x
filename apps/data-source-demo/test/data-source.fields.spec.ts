import { DataSourceType } from '../src/core/data-source.enums.js'
import { getDataSourceFields, getDataSourceTypeMetas, isJsonField } from '../src/core/data-source.fields.js'

describe('data-source.fields', () => {
  it('返回 14 类数据源元信息', () => {
    const metas = getDataSourceTypeMetas()
    expect(metas).toHaveLength(14)
    expect(metas[0].type).toBe(DataSourceType.MySQL)
    expect(metas.every(meta => meta.fields.length > 0)).toBe(true)
  })

  it('动态字段按数据源类型区分', () => {
    const mongoKeys = getDataSourceFields(DataSourceType.MongoDB).map(field => field.key)
    expect(mongoKeys).toContain('collection')
    expect(mongoKeys).not.toContain('database')

    const csvKeys = getDataSourceFields(DataSourceType.Csv).map(field => field.key)
    expect(csvKeys).toEqual(['filePath', 'encoding'])
    expect(getDataSourceFields(DataSourceType.Csv)[1].options?.map(option => option.value)).toEqual(['auto', 'utf8', 'gbk'])

    const httpMethod = getDataSourceFields(DataSourceType.HttpApi).find(field => field.key === 'method')
    expect(httpMethod?.options?.map(option => option.value)).toEqual(['GET', 'POST', 'PUT', 'DELETE'])
  })

  it('识别 JSON 文本字段', () => {
    expect(isJsonField('headers')).toBe(true)
    expect(isJsonField('queryParams')).toBe(true)
    expect(isJsonField('database')).toBe(false)
  })
})
