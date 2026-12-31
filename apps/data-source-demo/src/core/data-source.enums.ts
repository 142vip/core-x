/**
 * 数据源类型，与 @142vip/data-source 连接器一一对应
 */
export enum DataSourceType {
  MySQL = 'mysql',
  PostgreSQL = 'postgresql',
  Oracle = 'oracle',
  SQLServer = 'sqlserver',
  MongoDB = 'mongodb',
  ClickHouse = 'clickhouse',
  DaMeng = 'dameng',
  Kingbase = 'kingbase',
  IBMDB2 = 'db2',
  HttpApi = 'http',
  AliGateway = 'ali-gateway',
  DTable = 'dtable',
  RealtimeApi = 'realtime-api',
  Csv = 'csv',
}

/**
 * 数据源运行状态
 */
export enum DataSourceStatus {
  Normal = 'normal',
  Maintenance = 'maintenance',
  Abnormal = 'abnormal',
}

/**
 * 控制台日志类型
 */
export enum LogType {
  ConnectionTest = 'connection-test',
  Query = 'query',
}

/**
 * 查询任务状态
 */
export enum QueryStatus {
  Running = 'running',
  Success = 'success',
  Failed = 'failed',
  Cancelled = 'cancelled',
}

/**
 * 查询结果列的数据类型（按取值自动识别）
 */
export enum QueryColumnType {
  Number = 'number',
  Boolean = 'boolean',
  Datetime = 'datetime',
  Json = 'json',
  Text = 'varchar',
}

export const DataSourceTypeLabel: Record<DataSourceType, string> = {
  [DataSourceType.MySQL]: 'MySQL',
  [DataSourceType.PostgreSQL]: 'PostgreSQL',
  [DataSourceType.Oracle]: 'Oracle',
  [DataSourceType.SQLServer]: 'SQL Server',
  [DataSourceType.MongoDB]: 'MongoDB',
  [DataSourceType.ClickHouse]: 'ClickHouse',
  [DataSourceType.DaMeng]: '达梦',
  [DataSourceType.Kingbase]: '金仓',
  [DataSourceType.IBMDB2]: 'IBM DB2',
  [DataSourceType.HttpApi]: 'HTTP API',
  [DataSourceType.AliGateway]: '阿里云网关',
  [DataSourceType.DTable]: 'DTable',
  [DataSourceType.RealtimeApi]: '实时计算 API',
  [DataSourceType.Csv]: 'CSV',
}

export const DataSourceStatusLabel: Record<DataSourceStatus, string> = {
  [DataSourceStatus.Normal]: '正常',
  [DataSourceStatus.Maintenance]: '维护中',
  [DataSourceStatus.Abnormal]: '异常',
}

export const DataSourceTypeOrder: DataSourceType[] = [
  DataSourceType.MySQL,
  DataSourceType.PostgreSQL,
  DataSourceType.Oracle,
  DataSourceType.SQLServer,
  DataSourceType.MongoDB,
  DataSourceType.ClickHouse,
  DataSourceType.DaMeng,
  DataSourceType.Kingbase,
  DataSourceType.IBMDB2,
  DataSourceType.HttpApi,
  DataSourceType.AliGateway,
  DataSourceType.DTable,
  DataSourceType.RealtimeApi,
  DataSourceType.Csv,
]
