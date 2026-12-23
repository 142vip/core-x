import { Buffer } from 'node:buffer'
import { QueryColumnType } from '../src/core/data-source.enums.js'
import { inferColumnType, toQueryResult } from '../src/core/query.utils.js'

describe('query.utils', () => {
  it('按取值识别列类型', () => {
    expect(inferColumnType(1)).toBe(QueryColumnType.Number)
    expect(inferColumnType(1n)).toBe(QueryColumnType.Number)
    expect(inferColumnType(true)).toBe(QueryColumnType.Boolean)
    expect(inferColumnType(new Date(2026, 7, 4))).toBe(QueryColumnType.Datetime)
    expect(inferColumnType('2026-08-04 12:30:00')).toBe(QueryColumnType.Datetime)
    expect(inferColumnType('订单')).toBe(QueryColumnType.Text)
    expect(inferColumnType({ total: 1 })).toBe(QueryColumnType.Json)
    expect(inferColumnType(null)).toBe(QueryColumnType.Text)
  })

  it('整理对象行数据并补齐缺失字段', () => {
    const result = toQueryResult([
      { dt: new Date(2026, 7, 4), cnt: 1284, payload: { ok: true }, empty: null },
      { cnt: 1156, extra: 1n, buffer: Buffer.from('abc') },
    ])
    expect(result.columns).toEqual([
      { name: 'dt', type: QueryColumnType.Datetime },
      { name: 'cnt', type: QueryColumnType.Number },
      { name: 'payload', type: QueryColumnType.Json },
      { name: 'empty', type: QueryColumnType.Text },
      { name: 'extra', type: QueryColumnType.Number },
      { name: 'buffer', type: QueryColumnType.Text },
    ])
    expect(result.rows[0]).toEqual({
      dt: '2026-08-04',
      cnt: 1284,
      payload: '{"ok":true}',
      empty: null,
      extra: null,
      buffer: null,
    })
    expect(result.rows[1]).toEqual({
      dt: null,
      cnt: 1156,
      payload: null,
      empty: null,
      extra: '1',
      buffer: '[Buffer 3 bytes]',
    })
  })

  it('非对象结果包装为 value 列', () => {
    expect(toQueryResult(null)).toEqual({ columns: [], rows: [] })
    expect(toQueryResult([])).toEqual({ columns: [], rows: [] })
    expect(toQueryResult(['a', 'b'])).toEqual({
      columns: [{ name: 'value', type: QueryColumnType.Text }],
      rows: [{ value: 'a' }, { value: 'b' }],
    })
  })

  it('带时分的日期按日期时间格式化', () => {
    const result = toQueryResult([{ create_time: new Date(2026, 7, 4, 9, 30, 0) }])
    expect(result.rows[0].create_time).toBe('2026-08-04 09:30:00')
  })
})
