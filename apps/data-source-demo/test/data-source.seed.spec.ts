import { DataSourceTypeOrder } from '../src/core/data-source.enums.js'
import { getDataSourceFields } from '../src/core/data-source.fields.js'
import { createSeedLogs, createSeedSources } from '../src/core/data-source.seed.js'

describe('data-source.seed', () => {
  it('14 个示例数据源覆盖全部连接器类型', () => {
    const sources = createSeedSources()
    expect(sources).toHaveLength(DataSourceTypeOrder.length)
    expect(new Set(sources.map(source => source.id)).size).toBe(sources.length)
    expect(sources.map(source => source.type).sort()).toEqual([...DataSourceTypeOrder].sort())
    expect(sources.every(source => getDataSourceFields(source.type).length > 0)).toBe(true)
  })

  it('初始日志关联的示例数据源均存在', () => {
    const sourceIds = new Set(createSeedSources().map(source => source.id))
    const logs = createSeedLogs()
    expect(logs.length).toBeGreaterThan(0)
    expect(logs.every(log => sourceIds.has(log.sourceId))).toBe(true)
  })
})
