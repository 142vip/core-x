import type { DataSourceConnectionOptions } from '@142vip/data-source'
import process from 'node:process'
import { describe } from '@jest/globals'

// 普通单测不依赖实验室网络。显式联调时，配置错误和连接失败都应使测试失败。
export const describeLive = process.env.DATA_SOURCE_LIVE === '1' ? describe : describe.skip

export function getDatabaseOptions(name: string, defaultPort: number) {
  const prefix = `DATA_SOURCE_${name}_`
  function required(key: string): string {
    const value = process.env[prefix + key]
    if (!value)
      throw new Error(`数据库联调缺少环境变量 ${prefix}${key}`)
    return value
  }

  const port = Number(process.env[`${prefix}PORT`] ?? defaultPort)
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw new Error(`${prefix}PORT 不是有效端口`)

  const connection: Omit<DataSourceConnectionOptions, 'querySql'> = {
    host: required('HOST'),
    port,
    username: required('USER'),
    password: required('PASSWORD'),
  }

  return { ...connection, database: process.env[`${prefix}DATABASE`] ?? 'test' }
}
