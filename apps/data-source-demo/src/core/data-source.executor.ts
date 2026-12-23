import type {
  AliGatewayApiOptions,
  ClickHouseOptions,
  CSVOptions,
  DamengOptions,
  DTableApiOptions,
  DTStackAPIOptions,
  HttpApiOptions,
  IbmDBOptions,
  KingBaseOptions,
  MongoDBOptions,
  MysqlOptions,
  OracleOptions,
  PostgreSqlOptions,
  SqlServerOptions,
} from '@142vip/data-source'
import type { DataSourceConfig, DataSourceParseResponse } from './data-source.interface.js'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { isAbsolute, resolve } from 'node:path'
import { ROOT_DIR } from '../config.js'
import { DataSourceType } from './data-source.enums.js'
import { getErrorMessage, parseJsonObject, parseJsonValue } from './data-source.utils.js'

// 包产物 ESM 对 pg 的具名导出存在互操作问题，这里统一使用其 CJS 构建
const require = createRequire(import.meta.url)
const {
  VipAliGatewayApi,
  VipClickhouse,
  VipCsv,
  VipDameng,
  VipDTableApi,
  VipDtStackApi,
  VipHttpApi,
  VipIbmDB,
  VipKingBase,
  VipMongo,
  VipMysql,
  VipOracle,
  VipPostgreSql,
  VipSqlServer,
} = require('@142vip/data-source') as typeof import('@142vip/data-source')

function sqlBaseOptions(source: DataSourceConfig, querySql: string): {
  host: string
  port: number
  username: string
  password: string
  querySql: string
} {
  return {
    host: source.host ?? '',
    port: source.port ?? 0,
    username: source.username ?? '',
    password: source.password ?? '',
    querySql,
  }
}

function toOptions<T>(source: DataSourceConfig, sql: string, build: (base: ReturnType<typeof sqlBaseOptions>) => T): T {
  return build(sqlBaseOptions(source, sql))
}

function buildHttpOptions(source: DataSourceConfig): HttpApiOptions {
  return {
    url: source.url ?? '',
    method: (source.method ?? 'GET') as HttpApiOptions['method'],
    headers: parseJsonObject(source.headers) as HttpApiOptions['headers'],
    params: parseJsonObject(source.params),
    data: parseJsonValue(source.body),
  }
}

function buildCsvOptions(source: DataSourceConfig): CSVOptions {
  const filePath = source.filePath ?? ''
  const absolutePath = isAbsolute(filePath) ? filePath : resolve(ROOT_DIR, filePath)
  return {
    file: readFileSync(absolutePath),
    encode: source.encoding ?? 'auto',
  }
}

/**
 * 按数据源类型调用 @142vip/data-source 中对应的连接器
 */
export async function executeConnector(source: DataSourceConfig, sql: string): Promise<DataSourceParseResponse> {
  try {
    switch (source.type) {
      case DataSourceType.MySQL:
        return await new VipMysql().getConnectionData(toOptions<MysqlOptions>(source, sql, base => ({
          ...base,
          database: source.database ?? '',
        })))
      case DataSourceType.PostgreSQL:
        return await new VipPostgreSql().getConnectionData(toOptions<PostgreSqlOptions>(source, sql, base => ({
          ...base,
          database: source.database ?? '',
        })))
      case DataSourceType.Oracle:
        return await new VipOracle().getConnectionData(toOptions<OracleOptions>(source, sql, base => ({
          ...base,
          serviceName: source.database ?? 'ORCL',
        })))
      case DataSourceType.SQLServer:
        return await new VipSqlServer().getConnectionData(toOptions<SqlServerOptions>(source, sql, base => ({
          ...base,
          database: source.database ?? '',
        })))
      case DataSourceType.MongoDB: {
        const filter = sql.trim() === '' ? {} : parseJsonObject(sql)
        return await new VipMongo().getConnectionData({
          host: source.host ?? '',
          port: source.port ?? 0,
          username: source.username ?? '',
          password: source.password ?? '',
          database: source.database ?? 'test',
          table: source.collection ?? '',
          findFilter: filter,
        } satisfies MongoDBOptions)
      }
      case DataSourceType.ClickHouse:
        return await new VipClickhouse().getConnectionData(toOptions<ClickHouseOptions>(source, sql, base => ({
          ...base,
          database: source.database ?? '',
        })))
      case DataSourceType.DaMeng:
        return await new VipDameng().getConnectionData(toOptions<DamengOptions>(source, sql, base => base))
      case DataSourceType.Kingbase:
        return await new VipKingBase().getConnectionData(toOptions<KingBaseOptions>(source, sql, base => ({
          ...base,
          database: source.database ?? '',
        })))
      case DataSourceType.IBMDB2:
        return await new VipIbmDB().getConnectionData(toOptions<IbmDBOptions>(source, sql, base => ({
          ...base,
          database: source.database ?? '',
        })))
      case DataSourceType.HttpApi: {
        const response = await new VipHttpApi().getConnectionData<unknown>(buildHttpOptions(source))
        // 目标接口若不是统一结构，直接把响应体回传
        if (typeof response.success === 'boolean')
          return response
        return { success: true, data: response }
      }
      case DataSourceType.AliGateway:
        return await new VipAliGatewayApi().getConnectionData({
          appKey: source.appKey ?? '',
          appSecret: source.appSecret ?? '',
          method: (source.method ?? 'post').toLowerCase() as AliGatewayApiOptions['method'],
          url: source.url ?? '',
          bodyParams: parseJsonObject(source.bodyParams),
          headerParams: parseJsonObject(source.headerParams),
        })
      case DataSourceType.DTable:
        return await new VipDTableApi().getConnectionData({
          apiKey: source.apiKey ?? '',
          tableId: source.tableId ?? '',
          viewId: source.viewId ?? '',
          maxRecords: source.maxRecords ?? 1000,
        } satisfies DTableApiOptions)
      case DataSourceType.RealtimeApi: {
        const appKey = Number(source.appKey ?? 0)
        if (!Number.isFinite(appKey))
          return { success: false, message: 'App Key 必须是数字' }
        return await new VipDtStackApi().getConnectionData({
          apiId: source.apiId ?? 0,
          appKey,
          appSecret: source.appSecret ?? '',
          url: source.url ?? '',
          method: (source.method ?? 'GET') as DTStackAPIOptions['method'],
          pathParams: source.pathParams ?? '',
          headerParams: parseJsonObject(source.headerParams),
          bodyParams: parseJsonObject(source.bodyParams),
          queryParams: parseJsonObject(source.queryParams),
        })
      }
      case DataSourceType.Csv:
        return await new VipCsv().getConnectionData(buildCsvOptions(source))
    }
  }
  catch (error) {
    return { success: false, message: getErrorMessage(error) }
  }
}
